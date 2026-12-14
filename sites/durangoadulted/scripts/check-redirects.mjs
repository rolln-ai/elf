// Checks every row of docs/url-map.csv against a running site and writes
// docs/redirect-check.md. A row passes when a `kept` row answers 200 at the
// same path, a `410` row answers 410, or a `301` row answers 301 once, to the
// mapped address, and that address answers 200. Each old page path is also
// asked for without its trailing slash, which must still reach the same place
// in one hop (a kept page may answer 308 to the address with the slash).
// A row whose old path is a kept page written without its slash passes on that
// same single 308. Documents (PDFs and Word files) have one address only.
// On a preview host every answer the site gives (pages, redirects, the 410,
// and a 404) must also carry both "noindex" and "nofollow" in X-Robots-Tag;
// one without either fails the check. On the center's own domain, where
// INDEXABLE=1 takes the header off, that part is skipped.
//   node scripts/check-redirects.mjs https://durangoadulted.elf.rolln.ai
import fs from 'node:fs';
import { urlMap, isBare, isFile } from './lib/csv.mjs';
const base = (process.argv[2] || 'https://durangoadulted.elf.rolln.ai').replace(/\/$/, '');
const all = urlMap();
const rows = all.filter((r) => r.old.startsWith('/'));
const get = async (url, method = 'GET') => {
  for (let i = 0; i < 4; i++) {
    try { const r = await fetch(url, { redirect: 'manual', method }); await r.arrayBuffer(); if (r.status !== 429 && r.status < 500) return r; } catch {}
    await new Promise((r) => setTimeout(r, 800 * (i + 1)));
  }
  return { status: 0, headers: new Headers() };
};
const stats = { total: rows.length, kept: 0, ok308: 0, ok301: 0, ok410: 0, notFound: 0, chains: 0, home: 0, noindex: 0, slashless: 0, slashlessOk: 0, outside: 0, asked: 0, hidden: 0, fail: [] };
const targets = new Map();
const loc = (r) => (r.headers.get('location') || '').replace(base, '');
// Both directives, as whole words: "noindex" alone does not pass.
const demo = !/^(www\.)?durangoadulted\.org$/.test(new URL(base).hostname);
const directives = (r) => new Set((r.headers.get('x-robots-tag') || '').toLowerCase().split(',').map((d) => d.trim()).filter(Boolean));
const robots = (r, what) => {
  stats.asked++;
  const d = directives(r), missing = ['noindex', 'nofollow'].filter((x) => !d.has(x));
  if (!missing.length) { stats.hidden++; return true; }
  if (demo) stats.fail.push(`${what}: the ${r.status} answer has no ${missing.map((m) => `"${m}"`).join(' or ')} in X-Robots-Tag (it is ${JSON.stringify(r.headers.get('x-robots-tag'))})`);
  return false;
};
// A made-up address: the site's own 404 must be hidden too.
{
  const lost = '/no-such-page-redirect-check/';
  const r = await get(base + lost);
  if (r.status !== 404) stats.fail.push(`${lost}: expected 404, got ${r.status} ${loc(r)}`);
  robots(r, lost);
}
for (const row of rows) {
  const { old, status, target } = row;
  const r = await get(base + old);
  if (robots(r, old)) stats.noindex++;
  if (r.status === 404) stats.notFound++;
  const bare = old !== '/' && old.endsWith('/') ? old.slice(0, -1) : null;
  const b = bare ? await get(base + bare) : null;
  if (b) robots(b, bare);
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
  if (isBare(row)) {
    const landed = r.status === 308 && loc(r) === target ? await get(base + target) : null;
    if (landed) robots(landed, target);
    const t = landed ? landed.status : 0;
    if (t === 200) stats.ok308++; else stats.fail.push(`${old}: expected one 308 to ${target} and a 200 there, got ${r.status} ${loc(r)}`);
    continue;
  }
  if (r.status !== 301 || loc(r) !== target) { stats.fail.push(`${old}: expected 301 to ${target}, got ${r.status} ${loc(r)}`); continue; }
  if (b) { if (b.status === 301 && loc(b) === target) stats.slashlessOk++; else stats.fail.push(`${bare}: expected 301 to ${target}, got ${b.status} ${loc(b)}`); }
  const outside = /^https:/.test(target);
  if (outside) stats.outside++;
  const tp = target.replace(/#.*$/, '');
  if (!targets.has(tp)) {
    const t = await get(outside ? tp : base + tp, outside ? 'HEAD' : 'GET');
    if (!outside) robots(t, tp);
    targets.set(tp, t.status);
  }
  const ts = targets.get(tp);
  if (ts >= 300 && ts < 400) { stats.chains++; stats.fail.push(`${old}: ${target} redirects again (${ts})`); continue; }
  if (ts !== 200) { stats.fail.push(`${old}: ${target} answers ${ts}`); continue; }
  stats.ok301++;
  if (tp === '/') stats.home++;
}
const stories = new Set(fs.readdirSync('src/content/posts').filter((f) => f.endsWith('.md')).map((f) => `/${f.slice(0, -3)}/`));
const split = (set) => `${set.filter((r) => r.status === 'kept').length} kept, ${set.filter((r) => r.status === '301').length} redirected, ${set.filter((r) => r.status === '410').length} gone`;
const docs = rows.filter((r) => isFile(r.old)), story = rows.filter((r) => stories.has(r.old));
const wp = rows.filter((r) => /^\/(tag|category|author|course|element_category|feed|page|blog\/page)\b/.test(r.old));
const pages = rows.filter((r) => !docs.includes(r) && !story.includes(r) && !wp.includes(r));
const md = `# Redirect check

Checked ${new Date().toISOString().slice(0, 10)} against ${base}. Source: \`docs/url-map.csv\`, which lists every URL in durangoadulted.org's sitemaps, the documents its pages link to, and the older addresses that the crawled pages still link to.

| Measure | Count |
| --- | --- |
| Old URLs checked | ${stats.total} |
| Kept: answer 200 at the same path | ${stats.kept} |
| One 301 to an address that answers 200 | ${stats.ok301} |
| One 308 to the same page with its trailing slash | ${stats.ok308} |
| 410 Gone | ${stats.ok410} |
| 404 | ${stats.notFound} |
| Redirect chains | ${stats.chains} |
| Redirects that land on the home page | ${stats.home} |
| Failures | ${stats.fail.length} |
| Old URLs answered with both \`noindex\` and \`nofollow\` in \`X-Robots-Tag\` | ${stats.noindex} of ${stats.total} |
| Every answer asked for (old URLs, the same paths without a slash, the pages redirects land on, and a made-up address for the 404) with both | ${stats.hidden} of ${stats.asked} |
| Old page paths asked for again without the trailing slash | ${stats.slashless} |
| Of those, the ones that reach the same place in one hop | ${stats.slashlessOk} |

By kind: pages, ${split(pages)}. Stories, ${split(story)}. WordPress tags, categories, authors, courses, feeds, and paged lists, ${split(wp)}. Documents (PDFs and Word files), ${split(docs)}.

${stats.home ? `${stats.home} redirect(s) land on the home page.` : 'No redirect lands on the home page.'} Asked for without its slash, a kept page answers 308 to the address with it, and a moved page still answers one 301 straight to its new page. The ${stats.ok308} rows that are a kept page's address written without its slash are answered by that same 308.

Documents are not in this repository. Each old document address redirects to the section of the page that lists it, and that page links the center's own copy until the files are copied in at cutover (HANDOFF.md, "Removing noindex at cutover").

${demo ? 'This is a preview host, so an answer from the site without both `noindex` and `nofollow` counts as a failure.' : 'This is the center\'s own domain, where the header is taken off at cutover, so a missing `noindex` or `nofollow` is counted and not failed.'} Three answers come from Vercel before the site's own rules and are outside this check: the plain \`http://\` address, the sign-in wall on Vercel's team-only addresses, and a blocked source map (HANDOFF.md, "Removing noindex at cutover").

The reason for each row is in the notes column of the map.

${stats.fail.length ? '## Failures\n\n' + stats.fail.map((f) => `- ${f}`).join('\n') + '\n\n' : ''}Rerun: \`node scripts/check-redirects.mjs ${base}\`
`;
fs.writeFileSync('docs/redirect-check.md', md);
console.log(md);
process.exit(stats.fail.length ? 1 : 0);
