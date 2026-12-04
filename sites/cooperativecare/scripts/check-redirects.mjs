// Requests every old cooperativecare.org path in docs/url-map.csv against a deployed
// site and checks it: kept paths answer 200, 301 paths answer one permanent
// redirect to the mapped page which answers 200 (no chains, no homepage
// landings), 410 paths answer 410. Each path is also tried with the opposite
// trailing slash. Writes docs/redirect-check.md and docs/redirect-check.csv.
//
//   node scripts/check-redirects.mjs https://cooperativecare.elf.rolln.ai
//   node scripts/check-redirects.mjs http://localhost:4330      (scripts/serve-local.mjs)
//
// With --alias, every old path (and a few with query strings) is also
// requested on the old preview host, which must answer exactly one 301 to the
// same path and query on the main host.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const aliasAt = args.indexOf('--alias');
const alias = aliasAt >= 0 ? args.splice(aliasAt, 2)[1].replace(/\/$/, '') : null;
const base = (args[0] || 'https://cooperativecare.elf.rolln.ai').replace(/\/$/, '');
const csv = fs.readFileSync(path.join(root, 'docs/url-map.csv'), 'utf8');

function parseCsv(text) {
  const rows = [];
  let row = [], field = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (ch === '"') q = false;
      else field += ch;
    } else if (ch === '"') q = true;
    else if (ch === ',') { row.push(field); field = ''; }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.some((c) => c !== '')) rows.push(row);
      row = [];
    } else field += ch;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  const [head, ...body] = rows;
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])));
}

const rows = parseCsv(csv);
const isFile = (p) => /\.[a-z0-9]+$/i.test(p);
const toggle = (p) => (p === '/' || isFile(p) || p.includes('?') ? null : p.endsWith('/') ? p.slice(0, -1) : p + '/');
const strip = (u) => u.replace(/#.*$/, '');

async function get(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { redirect: 'manual', headers: { 'User-Agent': 'cooperativecare-redirect-check' } });
      await res.arrayBuffer().catch(() => {});
      return { status: res.status, location: res.headers.get('location') };
    } catch (e) {
      if (attempt === 2) return { status: 0, location: null, error: String(e) };
      await new Promise((r) => setTimeout(r, 500 * (attempt + 1)));
    }
  }
}

const cache = new Map();
const fetchOnce = (url) => {
  if (!cache.has(url)) cache.set(url, get(url));
  return cache.get(url);
};

async function check(row, reqPath, variant) {
  const first = await fetchOnce(base + encodeURI(reqPath).replace(/%25/g, '%'));
  const out = { old_path: row.old_path, requested: reqPath, variant, expected: row.status, expected_target: row.new_path, status: first.status, location: first.location || '', final_status: '', result: 'ok', problem: '' };
  const fail = (msg) => { out.result = 'FAIL'; out.problem = msg; return out; };

  if (row.status === '410') {
    if (first.status === 410) return out;
    // the slash-less form may take one 301 to the canonical URL, which must answer 410
    if (first.status === 301 && first.location) {
      const loc = new URL(first.location, base + reqPath);
      const second = await fetchOnce(base + loc.pathname);
      out.final_status = second.status;
      if (loc.pathname === row.old_path && second.status === 410) return out;
      return fail(`redirects to ${loc.pathname}, which answers ${second.status}`);
    }
    return fail(`expected 410, got ${first.status}`);
  }

  if (first.status === 200) {
    if (row.status === 'kept') return out;
    // The slash variant of a slash-only redirect ("/donate" -> "/donate/") is the target itself.
    if (variant !== 'as published' && strip(row.new_path) === reqPath) return out;
    return fail('expected a 301, got 200');
  }
  // Vercel's edge collapses "//" in a path with a 308 before any project rule
  // runs, so a double-slash path cannot be one hop. Follow that platform hop and
  // require the collapsed path to take one 301 to the mapped page.
  if (first.status === 308 && reqPath.includes('//') && first.location) {
    const collapsed = new URL(first.location, base + '/').pathname;
    const hop = await fetchOnce(base + collapsed);
    const land = hop.location ? new URL(hop.location, base) : null;
    const final = land ? await fetchOnce(base + land.pathname) : { status: 0 };
    out.final_status = final.status;
    if (hop.status === 301 && land && strip(land.pathname + land.hash) === strip(row.new_path).replace(/#.*/, '') + (row.new_path.includes('#') ? '' : '') && final.status === 200 || (hop.status === 301 && land && land.pathname === new URL(row.new_path, base).pathname && final.status === 200)) {
      out.result = 'PLATFORM'; out.problem = `Vercel collapses // with a 308 to ${collapsed}, then one 301 to ${land.pathname}`; return out;
    }
    return fail(`double-slash path: platform 308 to ${collapsed}, then ${hop.status}`);
  }
  if (![301, 308].includes(first.status)) return fail(`got ${first.status}${first.error ? ' ' + first.error : ''}`);
  if (first.status === 308) out.problem = 'permanent 308 (platform trailing-slash), not 301';

  const loc = new URL(first.location, base + reqPath);
  // An absolute target (none today) must be reached in exactly one 301 with that exact Location.
  // must be reached in exactly one 301 with that exact Location.
  if (row.status === '301' && /^https?:\/\//.test(row.new_path)) {
    // Vercel passes an old query string through (/?page_id=5801 -> …?page_id=5801); the page must still match.
    const same = loc.href === row.new_path || (reqPath.includes('?') && loc.origin + loc.pathname === new URL(row.new_path).origin + new URL(row.new_path).pathname);
    if (!same) return fail(`expected Location ${row.new_path}, got ${loc.href}`);
    if (first.status !== 301) return fail(`expected 301, got ${first.status}`);
    out.final_status = 'external';
    return out;
  }
  const want = row.status === 'kept' ? row.old_path : row.new_path;
  const wantUrl = new URL(want, base);
  const landing = loc.pathname + loc.search;
  if (loc.origin !== new URL(base).origin) return fail(`redirects off-site to ${loc.href}`);
  // Vercel passes an old URL's query string through to the target
  // (/?p=2202 -> /get-help/?p=2202). For query-string rows, the page is
  // what must match; the landing (with its query) must still answer 200.
  const sameTarget = reqPath.includes('?') ? loc.pathname === wantUrl.pathname : strip(landing) === strip(wantUrl.pathname + wantUrl.search);
  if (!sameTarget) return fail(`lands on ${landing}${loc.hash}, expected ${want}`);
  if (loc.pathname === '/' && wantUrl.pathname !== '/') return fail('lands on the homepage');

  const second = await fetchOnce(base + landing);
  out.final_status = second.status;
  if ([301, 302, 307, 308].includes(second.status)) return fail(`redirect chain: ${landing} redirects again to ${second.location}`);
  if (second.status !== 200) return fail(`target ${landing} answers ${second.status}`);
  return out;
}

const jobs = [];
for (const row of rows) {
  jobs.push([row, row.old_path, 'as published']);
  const t = toggle(row.old_path);
  if (t) jobs.push([row, t, row.old_path.endsWith('/') ? 'no trailing slash' : 'trailing slash']);
}

const results = [];
const CONCURRENCY = 8;
let i = 0;
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (i < jobs.length) {
      const job = jobs[i++];
      results.push(await check(...job));
    }
  }),
);
results.sort((a, b) => a.old_path.localeCompare(b.old_path) || a.variant.localeCompare(b.variant));

// Old preview host: one 301 to the same path and query on the main host.
const aliasResults = [];
if (alias) {
  const paths = [...new Set(rows.map((r) => r.old_path)), '/?utm_source=check', '/donate/?utm_source=check&utm_medium=test', '/get-help/food-bank/?a=1'];
  let k = 0;
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      while (k < paths.length) {
        const p = paths[k++];
        const reqUrl = alias + encodeURI(strip(p)).replace(/%25/g, '%');
        const r = await get(reqUrl);
        const want = new URL(strip(p), base).href;
        const got = r.location ? new URL(r.location, reqUrl).href : '';
        const ok = r.status === 301 && decodeURI(got) === decodeURI(want);
        aliasResults.push({ old_path: p, requested: alias + p, variant: 'old preview host', expected: '301', expected_target: want, status: r.status, location: r.location || '', final_status: '', result: ok ? 'ok' : 'FAIL', problem: ok ? '' : `expected one 301 to ${want}` });
      }
    }),
  );
  aliasResults.sort((a, b) => a.old_path.localeCompare(b.old_path));
  results.push(...aliasResults);
}

const by = (k) => rows.filter((r) => r.status === k).length;
const fails = results.filter((r) => r.result === 'FAIL');
const r308 = results.filter((r) => r.result === 'ok' && r.status === 308);
const homepage = results.filter((r) => r.variant !== 'old preview host' && r.result === 'ok' && [301, 308].includes(r.status) && r.location && new URL(r.location, base).origin === new URL(base).origin && new URL(r.location, base).pathname === '/');
const groups = {};
for (const r of rows) groups[(r.source || 'map').split('+')[0]] = (groups[(r.source || 'map').split('+')[0]] || 0) + 1;
const unmapped = rows.filter((r) => !['kept', '301', '410'].includes(r.status));
const now = new Date().toLocaleString('en-US', { timeZone: 'America/Denver', dateStyle: 'medium', timeStyle: 'short' });

const md = `# Redirect check

Checked ${now} (America/Denver) against ${base} with \`node scripts/check-redirects.mjs ${base}\`.
${/localhost/.test(base) ? `
> **Local run.** This run used \`scripts/serve-local.mjs\`, which serves the production build and applies \`vercel.json\` through Vercel's own \`@vercel/routing-utils\`, with the redirects ahead of the Astro adapter's trailing-slash rule as on Vercel. Re-run against https://cooperativecare.elf.rolln.ai after the first deploy and replace this file.
` : ''}

## Summary

- Old paths inventoried in [url-map.csv](url-map.csv): **${rows.length}**
- Status breakdown: **${by('kept')} kept**, **${by('301')} 301**, **${by('410')} 410**
- Unmapped paths: **${unmapped.length}**
- Requests made: **${results.length}** (each path as published, plus its opposite trailing-slash form where that applies${alias ? ', plus the old preview host requests below' : ''})
- Passed: **${results.filter((r) => r.result === 'ok').length}**
- Failed: **${fails.length}**
- Platform exceptions (Vercel collapses \`//\` with a 308 first, then one 301): **${results.filter((r) => r.result === 'PLATFORM').length}** requests${results.some((r) => r.result === 'PLATFORM') ? ` for ${[...new Set(results.filter((r) => r.result === 'PLATFORM').map((r) => r.old_path))].join(', ')}` : ''}
- Redirects that land on the homepage: **${homepage.length}**${homepage.length ? ` (requests for ${[...new Set(homepage.map((h) => h.old_path))].join(', ')}, which was itself a homepage URL)` : ''}
- Platform 308s (trailing-slash normalisation instead of a 301): **${r308.length}**
${alias ? `- Old preview host ${alias}: **${aliasResults.length}** requests (every old path, plus query-string samples), **${aliasResults.filter((r) => r.result === 'ok').length}** answered one 301 to the same path and query on ${base}\n` : ''}
A pass means one of three outcomes:

- A kept path answers 200 directly.
- A 301 path answers exactly one 301 whose \`Location\` is the mapped page, and that page answers 200. No second redirect, and no homepage landing unless the old URL was the homepage.
- A 410 path answers 410 (its slash-less form may take one 301 to the canonical URL, which answers 410).

## Where the paths came from

| Source | Paths |
| --- | ---: |
${Object.entries(groups).sort((a, b) => b[1] - a[1]).map(([k, v]) => `| ${({ sitemap: 'WordPress sitemaps (pages, posts, categories)', shortlink: 'Query-string URLs (?p=, ?page_id=, ?attachment_id=)', attachment: 'Media attachment pages (WordPress REST media)', probe: 'Feeds, archive pages and the search URL probed on cooperativecare.org', rest: 'WordPress REST API links (pages, posts, history, categories, tags)', 'content-link': 'Links inside EFAA’s own content', crawl: 'Links found in the pages, and legacy redirects', media: 'Files in the media library that no page links to', pdf: 'PDFs linked from pages and posts', case: 'Mixed-case variants of section pages', robots: 'robots.txt and sitemap index' })[k] || k} | ${v} |`).join('\n')}

Not inventoried on purpose (see docs/inventory.md and HANDOFF.md):

- Image files under \`/wp-content/uploads/\`. The images this site uses are re-hosted under \`/media/\` and \`/_astro/\`.
- WordPress system paths such as \`/wp-admin/\`, \`/wp-login.php\`, \`/wp-json/\` and \`/xmlrpc.php\`. They are not published pages.
- Links that were already 404 or 403 on cooperativecare.org (docs/crawl/url-map-leftovers.json, "alreadyBroken").

## Failures

${fails.length ? '| Requested | Variant | Expected | Got | Problem |\n| --- | --- | --- | --- | --- |\n' + fails.map((f) => `| \`${f.requested}\` | ${f.variant} | ${f.expected} ${f.expected_target} | ${f.status} ${f.location} | ${f.problem} |`).join('\n') : 'None.'}

## Full results

Every request and its outcome is in [redirect-check.csv](redirect-check.csv).
`;

fs.writeFileSync(path.join(root, 'docs/redirect-check.md'), md);
const head = ['old_path', 'requested', 'variant', 'expected', 'expected_target', 'status', 'location', 'final_status', 'result', 'problem'];
const q = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
fs.writeFileSync(path.join(root, 'docs/redirect-check.csv'), [head.join(','), ...results.map((r) => head.map((h) => q(r[h])).join(','))].join('\n') + '\n');
console.log(`${rows.length} paths, ${results.length} requests, ${fails.length} failed, ${r308.length} platform 308s`);
process.exit(fails.length ? 1 : 0);
