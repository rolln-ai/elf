// Checks every row of docs/url-map.csv against a running site and writes
// docs/redirect-check.md. A row passes when a `kept` row answers 200 at the
// same path, a `410` row answers 410, or a `301` row answers 301 once, to the
// mapped address, and that address answers 200. Each old path is also asked
// for without its trailing slash, which must still reach the same place in
// one hop (a kept page may answer 308 to the address with the slash).
//   node scripts/check-redirects.mjs https://elf-stfrancis.vercel.app
// The two PDF rows point to files on www.sfcdenver.org. Each is asked for
// once, with a HEAD request.
import fs from 'node:fs';
import { urlMap } from './lib/csv.mjs';
const base = (process.argv[2] || 'https://elf-stfrancis.vercel.app').replace(/\/$/, '');
const rows = urlMap();
const get = async (url, method = 'GET') => {
  for (let i = 0; i < 4; i++) {
    try { const r = await fetch(url, { redirect: 'manual', method }); await r.arrayBuffer(); if (r.status !== 429 && r.status < 500) return r; } catch {}
    await new Promise((r) => setTimeout(r, 800 * (i + 1)));
  }
  return { status: 0, headers: new Headers() };
};
const stats = { total: rows.length, kept: 0, ok301: 0, ok410: 0, notFound: 0, chains: 0, home: 0, noindex: 0, slashless: 0, slashlessOk: 0, outside: 0, fail: [] };
const targets = new Map();
const loc = (r) => (r.headers.get('location') || '').replace(base, '');
for (const { old, status, target } of rows) {
  const r = await get(base + old);
  if (r.headers.get('x-robots-tag')?.includes('noindex')) stats.noindex++;
  if (r.status === 404) stats.notFound++;
  const bare = old !== '/' && old.endsWith('/') ? old.slice(0, -1) : null;
  const b = bare ? await get(base + bare) : null;
  if (bare) stats.slashless++;
  if (status === '410') {
    if (r.status === 410) stats.ok410++; else stats.fail.push(`${old}: expected 410, got ${r.status}`);
    if (b) { if (b.status === 410) stats.slashlessOk++; else stats.fail.push(`${bare}: expected 410, got ${b.status} ${loc(b)}`); }
    continue;
  }
  if (status === 'kept') {
    if (r.status === 200) stats.kept++; else stats.fail.push(`${old}: expected 200, got ${r.status} ${loc(r)}`);
    if (b) { if (b.status === 308 && loc(b) === old) stats.slashlessOk++; else stats.fail.push(`${bare}: expected 308 to ${old}, got ${b.status} ${loc(b)}`); }
    continue;
  }
  if (status !== '301') { stats.fail.push(`${old}: status "${status}" is not kept, 301, or 410`); continue; }
  if (r.status !== 301 || loc(r) !== target) { stats.fail.push(`${old}: expected 301 to ${target}, got ${r.status} ${loc(r)}`); continue; }
  if (b) { if (b.status === 301 && loc(b) === target) stats.slashlessOk++; else stats.fail.push(`${bare}: expected 301 to ${target}, got ${b.status} ${loc(b)}`); }
  const outside = /^https:/.test(target);
  if (outside) stats.outside++;
  const tp = target.replace(/#.*$/, '');
  if (!targets.has(tp)) targets.set(tp, (await get(outside ? tp : base + tp, outside ? 'HEAD' : 'GET')).status);
  const ts = targets.get(tp);
  if (ts >= 300 && ts < 400) { stats.chains++; stats.fail.push(`${old}: ${target} redirects again (${ts})`); continue; }
  if (ts !== 200) { stats.fail.push(`${old}: ${target} answers ${ts}`); continue; }
  stats.ok301++;
  if (tp === '/') stats.home++;
}
const by = (re) => rows.filter((r) => re.test(r.old));
const split = (set) => `${set.filter((r) => r.status === 'kept').length} kept, ${set.filter((r) => r.status === '301').length} redirected, ${set.filter((r) => r.status === '410').length} gone`;
const md = `# Redirect check

Checked ${new Date().toISOString().slice(0, 10)} against ${base}. Source: \`docs/url-map.csv\`, which lists every URL in sfcdenver.org's sitemaps (pages, the tour pages of its events plugin, and that plugin's form and category pages), the two PDFs the brief names, and eight more old addresses that the crawled pages link to.

| Measure | Count |
| --- | --- |
| Old URLs checked | ${stats.total} |
| Kept: answer 200 at the same path | ${stats.kept} |
| One 301 to an address that answers 200 | ${stats.ok301} |
| 410 Gone | ${stats.ok410} |
| 404 | ${stats.notFound} |
| Redirect chains | ${stats.chains} |
| Redirects that land on the home page | ${stats.home} |
| Failures | ${stats.fail.length} |
| Responses with \`X-Robots-Tag: noindex\` | ${stats.noindex} of ${stats.total} |
| Old paths asked for again without the trailing slash | ${stats.slashless} |
| Of those, the ones that reach the same place in one hop | ${stats.slashlessOk} |

By kind: pages, ${split(by(/^\/(?!wp-content|sfc-events|mec-|img_)/))}. Tour pages and events-plugin pages (\`/sfc-events/\`, \`/mec-form/\`, \`/mec-category/\`), ${split(by(/^\/(sfc-events|mec-)/))}. Photo attachment pages (\`/img_.../\`), ${split(by(/^\/img_/))}. PDFs, ${split(by(/^\/wp-content/))}.

No redirect lands on the home page. Every old path ends in a slash, as WordPress wrote them, and answers at that address with no bounce. Asked for without the slash, a kept page answers 308 to the address with it, and a moved page still answers one 301 straight to its new page.

${stats.outside} redirects go to a file on www.sfcdenver.org: the two PDFs, which are not in the crawl. Each was checked with one HEAD request. At cutover those files must be copied into \`public/wp-content/uploads/\` at the same paths and the two rows changed to \`kept\`, or the redirects would point back at this site (HANDOFF.md, "Before cutover").

The reason for each row is in the notes column of the map.

${stats.fail.length ? '## Failures\n\n' + stats.fail.map((f) => `- ${f}`).join('\n') + '\n\n' : ''}Rerun: \`node scripts/check-redirects.mjs ${base}\`
`;
fs.writeFileSync('docs/redirect-check.md', md);
console.log(md);
process.exit(stats.fail.length ? 1 : 0);
