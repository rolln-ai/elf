// Checks every row of docs/url-map.csv against a running site and writes
// docs/redirect-check.md. La Puente's addresses have no trailing slash, so:
//   - a `kept` or `new` row passes when its exact path answers 200 with no
//     redirect, and the same path written with a trailing slash reaches it in
//     one hop (one 308 to the exact path, never a chain);
//   - a `301` row passes when it answers 301 once, to the mapped page, and
//     that page answers 200 (never the home page);
//   - a `410` row passes when it answers 410.
// On a preview host every answer (pages, redirects, and the 404) must also
// carry both "noindex" and "nofollow" in X-Robots-Tag. On La Puente's own
// domain, where INDEXABLE=1 takes the header off, that part is counted only.
//   node scripts/check-redirects.mjs https://lapuente.elf.rolln.ai
import fs from 'node:fs';
import { urlMap } from './lib/csv.mjs';
const base = (process.argv[2] || 'https://lapuente.elf.rolln.ai').replace(/\/$/, '');
const rows = urlMap().filter((r) => r.old.startsWith('/'));
const get = async (url) => {
  for (let i = 0; i < 4; i++) {
    try { const r = await fetch(url, { redirect: 'manual' }); await r.arrayBuffer(); if (r.status !== 429 && r.status < 500) return r; } catch {}
    await new Promise((r) => setTimeout(r, 800 * (i + 1)));
  }
  return { status: 0, headers: new Headers() };
};
const s = { total: rows.length, ok200: 0, ok301: 0, ok410: 0, notFound: 0, chains: 0, home: 0, noindex: 0, slashed: 0, slashedOk: 0, asked: 0, hidden: 0, fail: [] };
const loc = (r) => (r.headers.get('location') || '').replace(base, '');
const demo = !/^(www\.)?lapuentehome\.org$/.test(new URL(base).hostname);
const robots = (r, what) => {
  s.asked++;
  const d = new Set((r.headers.get('x-robots-tag') || '').toLowerCase().split(',').map((x) => x.trim()).filter(Boolean));
  const missing = ['noindex', 'nofollow'].filter((x) => !d.has(x));
  if (!missing.length) { s.hidden++; return true; }
  if (demo) s.fail.push(`${what}: the ${r.status} answer has no ${missing.map((m) => `"${m}"`).join(' or ')} in X-Robots-Tag`);
  return false;
};
{
  const lost = '/no-such-page-redirect-check';
  const r = await get(base + lost);
  if (r.status !== 404) s.fail.push(`${lost}: expected 404, got ${r.status} ${loc(r)}`);
  robots(r, lost);
}
for (const { old, status, target } of rows) {
  const r = await get(base + old);
  if (robots(r, old)) s.noindex++;
  if (r.status === 404) s.notFound++;
  if (status === '410') { if (r.status === 410) s.ok410++; else s.fail.push(`${old}: expected 410, got ${r.status}`); continue; }
  if (status === 'kept' || status === 'new') {
    if (r.status === 200) s.ok200++; else s.fail.push(`${old}: expected 200 with no redirect, got ${r.status} ${loc(r)}`);
    if (old !== '/') {
      s.slashed++;
      const b = await get(`${base}${old}/`);
      robots(b, `${old}/`);
      if (b.status === 308 && loc(b) === old) s.slashedOk++; else s.fail.push(`${old}/: expected one 308 to ${old}, got ${b.status} ${loc(b)}`);
    }
    continue;
  }
  if (status !== '301') { s.fail.push(`${old}: status "${status}" is not kept, new, 301, or 410`); continue; }
  if (r.status !== 301 || loc(r) !== target) { s.fail.push(`${old}: expected 301 to ${target}, got ${r.status} ${loc(r)}`); continue; }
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

Checked ${new Date().toISOString().slice(0, 10)} against ${base}. Source: \`docs/url-map.csv\`: the ${n('kept')} paths in lapuentehome.org's sitemap, all kept at the same address, and ${n('new')} new page (\`/get-help\`).

| Measure | Count |
| --- | --- |
| Paths checked | ${s.total} |
| Answer 200 at the exact path, with no redirect | ${s.ok200} |
| One 301 to a page that answers 200 | ${s.ok301} |
| 410 Gone | ${s.ok410} |
| 404 | ${s.notFound} |
| Redirect chains | ${s.chains} |
| Redirects that land on the home page | ${s.home} |
| Failures | ${s.fail.length} |
| Paths asked for again with a trailing slash | ${s.slashed} |
| Of those, the ones that reach the exact path in one 308 | ${s.slashedOk} |
| Paths answered with both \`noindex\` and \`nofollow\` in \`X-Robots-Tag\` | ${s.noindex} of ${s.total} |
| Every answer asked for (the paths, the same paths with a slash, and a made-up address for the 404) with both | ${s.hidden} of ${s.asked} |

No old address moves, so there are no 301s and nothing lands on the home page. La Puente's Webflow site writes every address without a trailing slash, and so does this one: the exact old path answers 200, and the same path with a slash added answers one 308 to it.

${demo ? 'This is a preview host, so an answer without both `noindex` and `nofollow` counts as a failure.' : 'This is La Puente\'s own domain, where the header is taken off at cutover, so a missing `noindex` or `nofollow` is counted and not failed.'}

The reason for each row is in the notes column of the map.

${s.fail.length ? '## Failures\n\n' + s.fail.map((f) => `- ${f}`).join('\n') + '\n\n' : ''}Rerun: \`node scripts/check-redirects.mjs ${base}\`
`;
fs.writeFileSync('docs/redirect-check.md', md);
console.log(md);
process.exit(s.fail.length ? 1 : 0);
