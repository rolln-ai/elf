// Checks every row of docs/url-map.csv against a running site and writes
// docs/redirect-check.md. The Matthews House's addresses end in a slash, so:
//   - a `kept` row passes when its exact path answers 200 with no redirect,
//     and the same path without the slash reaches it in one hop (one 308);
//   - a `301` row passes when it answers 301 once, to the mapped page, and
//     that page answers 200 (never the home page). Without the slash it must
//     also take one hop;
//   - a `410` row passes when it answers 410.
// On a preview host every answer (pages, redirects, 410s, and the 404) must
// also carry both "noindex" and "nofollow" in X-Robots-Tag. On thematthewshouse.org, where
// INDEXABLE=1 takes the header off, that part is counted only.
//   node scripts/check-redirects.mjs https://matthewshouse.elf.rolln.ai
import fs from 'node:fs';
import { urlMap } from './lib/csv.mjs';
const base = (process.argv[2] || 'https://matthewshouse.elf.rolln.ai').replace(/\/$/, '');
const rows = urlMap().filter((r) => r.old.startsWith('/'));
// A 429 or 5xx is retried, except where a 503 is the answer asked for (the
// demo's sign-in addresses, security review S3): there the first answer counts.
const get = async (url, { want503 = false } = {}) => {
  for (let i = 0; i < 4; i++) {
    try { const r = await fetch(url, { redirect: 'manual' }); await r.arrayBuffer(); if ((r.status !== 429 && r.status < 500) || (want503 && r.status === 503)) return r; } catch {}
    await new Promise((r) => setTimeout(r, 800 * (i + 1)));
  }
  return { status: 0, headers: new Headers() };
};
const s = { total: rows.length, ok200: 0, ok301: 0, ok410: 0, notFound: 0, chains: 0, home: 0, noindex: 0, slashed: 0, slashedOk: 0, asked: 0, hidden: 0, fail: [] };
const loc = (r) => (r.headers.get('location') || '').replace(base, '');
const demo = !/^(www\.)?thematthewshouse\.org$/.test(new URL(base).hostname);
const robots = (r, what) => {
  s.asked++;
  const d = new Set((r.headers.get('x-robots-tag') || '').toLowerCase().split(',').map((x) => x.trim()).filter(Boolean));
  const missing = ['noindex', 'nofollow'].filter((x) => !d.has(x));
  if (!missing.length) { s.hidden++; return true; }
  if (demo) s.fail.push(`${what}: the ${r.status} answer has no ${missing.map((m) => `"${m}"`).join(' or ')} in X-Robots-Tag`);
  return false;
};
{
  const lost = '/no-such-page-redirect-check/';
  const r = await get(base + lost);
  if (r.status !== 404) s.fail.push(`${lost}: expected 404, got ${r.status} ${loc(r)}`);
  robots(r, lost);
}
// Security review S3: the editor's sign-in starts and ends at the handlers' own paths, with the
// slash. On a preview host each must answer 503 itself, with no redirect first.
const signIn = { start: 0, ok: 0 };
if (demo) for (const p of ['/api/auth/', '/api/callback/']) {
  const r = await get(base + p, { want503: true });
  signIn.start++;
  robots(r, p);
  if (r.status === 503 && !r.headers.get('location')) signIn.ok++; else s.fail.push(`${p}: expected 503 with no redirect, got ${r.status} ${loc(r)}`);
}
for (const { old, status, target } of rows) {
  const r = await get(base + old);
  if (robots(r, old)) s.noindex++;
  if (r.status === 404) s.notFound++;
  if (status === '410') { if (r.status === 410) s.ok410++; else s.fail.push(`${old}: expected 410, got ${r.status}`); continue; }
  if (status === 'kept' || status === 'new') {
    if (r.status === 200) s.ok200++; else s.fail.push(`${old}: expected 200 with no redirect, got ${r.status} ${loc(r)}`);
    // A row with a query (/program-referral/?*) has no slash-less twin to ask for.
    if (old !== '/' && old.endsWith('/')) {
      const bare = old.replace(/\/$/, '');
      s.slashed++;
      const b = await get(base + bare);
      robots(b, bare);
      if (b.status === 308 && loc(b) === old) s.slashedOk++; else s.fail.push(`${bare}: expected one 308 to ${old}, got ${b.status} ${loc(b)}`);
    }
    continue;
  }
  if (status !== '301') { s.fail.push(`${old}: status "${status}" is not kept, new, 301, or 410`); continue; }
  if (r.status !== 301 || loc(r) !== target) { s.fail.push(`${old}: expected 301 to ${target}, got ${r.status} ${loc(r)}`); continue; }
  {
    const bare = old.replace(/\/$/, '');
    s.slashed++;
    const b = await get(base + bare);
    robots(b, bare);
    if (b.status === 301 && loc(b) === target) s.slashedOk++; else s.fail.push(`${bare}: expected one 301 to ${target}, got ${b.status} ${loc(b)}`);
  }
  const tp = target.replace(/#.*$/, '');
  const t = await get(base + tp);
  robots(t, tp);
  if (t.status >= 300 && t.status < 400) { s.chains++; s.fail.push(`${old}: ${target} redirects again (${t.status})`); continue; }
  if (t.status !== 200) { s.fail.push(`${old}: ${target} answers ${t.status}`); continue; }
  s.ok301++;
  if (tp === '/') { s.home++; s.fail.push(`${old}: redirects to the home page`); }
}
const n = (st) => rows.filter((r) => r.status === st).length;
const md = `# Redirect check

Checked ${new Date().toISOString().slice(0, 10)} against ${base}. Source: \`docs/url-map.csv\`, all ${s.total} old addresses on thematthewshouse.org: ${n('kept')} kept, ${n('301')} moved, and ${n('410')} gone.

| Measure | Count |
| --- | --- |
| Paths checked | ${s.total} |
| Answer 200 at the exact path, with no redirect | ${s.ok200} of ${n('kept')} kept |
| One 301 to a page that answers 200 | ${s.ok301} of ${n('301')} moved |
| 410 Gone | ${s.ok410} of ${n('410')} gone |
| 404 | ${s.notFound} |
| Redirect chains | ${s.chains} |
| Redirects that land on the home page | ${s.home} |
| Failures | ${s.fail.length} |
| Kept and moved paths asked for again without the trailing slash | ${s.slashed} |
| Of those, the ones that take one hop | ${s.slashedOk} |
| Paths answered with both \`noindex\` and \`nofollow\` in \`X-Robots-Tag\` | ${s.noindex} of ${s.total} |
| Editor sign-in addresses (\`/api/auth/\`, \`/api/callback/\`) that answer 503 directly, with no redirect | ${demo ? `${signIn.ok} of ${signIn.start}` : 'not asked on the own domain'} |
| Every answer asked for (the paths, the paths without a slash, the redirect targets, the sign-in addresses, and a made-up address for the 404) with both | ${s.hidden} of ${s.asked} |

The Matthews House's WordPress site writes every address with a trailing slash, and so does this one. A kept path without the slash takes one 308 to it. A moved path takes one 301 either way.

${demo ? 'This is a preview host, so an answer without both `noindex` and `nofollow` counts as a failure.' : "This is The Matthews House's own domain, where the header is taken off at cutover, so a missing `noindex` or `nofollow` is counted and not failed."}

The reason for each row is in the notes column of the map.

${s.fail.length ? '## Failures\n\n' + s.fail.map((f) => `- ${f}`).join('\n') + '\n\n' : ''}Rerun: \`node scripts/check-redirects.mjs ${base}\`
`;
fs.writeFileSync('docs/redirect-check.md', md);
console.log(md);
process.exit(s.fail.length ? 1 : 0);
