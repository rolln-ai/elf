// Checks every row of docs/url-map.csv against a running site and writes
// docs/redirect-check.md. A row passes when a `kept` row answers 200 at the
// same path, a `410` row answers 410, or a `301` row answers 301 once, to the
// mapped path, and that path answers 200.
//   node scripts/check-redirects.mjs https://elf-concretecouch.vercel.app
import fs from 'node:fs';
import { urlMap } from './lib/csv.mjs';
const base = (process.argv[2] || 'https://elf-concretecouch.vercel.app').replace(/\/$/, '');
const rows = urlMap();
const get = async (p) => {
  for (let i = 0; i < 4; i++) {
    try { const r = await fetch(base + p, { redirect: 'manual', method: 'GET' }); await r.arrayBuffer(); if (r.status !== 429 && r.status < 500) return r; } catch {}
    await new Promise((r) => setTimeout(r, 800 * (i + 1)));
  }
  return { status: 0, headers: new Headers() };
};
const stats = { total: rows.length, kept: 0, ok301: 0, ok410: 0, notFound: 0, chains: 0, home: 0, noindex: 0, fail: [] };
const targets = new Map();
let i = 0;
const work = async () => {
  while (i < rows.length) {
    const { old, status, target } = rows[i++];
    const r = await get(old);
    if (r.headers.get('x-robots-tag')?.includes('noindex')) stats.noindex++;
    if (r.status === 404) stats.notFound++;
    if (status === '410') {
      if (r.status === 410) stats.ok410++; else stats.fail.push(`${old}: expected 410, got ${r.status}`);
      continue;
    }
    if (status === 'kept') {
      if (r.status === 200) stats.kept++; else stats.fail.push(`${old}: expected 200, got ${r.status} ${r.headers.get('location') || ''}`);
      continue;
    }
    if (status !== '301') { stats.fail.push(`${old}: status "${status}" is not kept, 301, or 410`); continue; }
    const loc = (r.headers.get('location') || '').replace(base, '');
    if (r.status !== 301 || loc !== target) { stats.fail.push(`${old}: expected 301 to ${target}, got ${r.status} ${loc}`); continue; }
    const tp = target.replace(/#.*$/, '');
    if (!targets.has(tp)) targets.set(tp, get(tp).then((t) => t.status));
    const ts = await targets.get(tp);
    if (ts >= 300 && ts < 400) { stats.chains++; stats.fail.push(`${old}: ${target} redirects again (${ts})`); continue; }
    if (ts !== 200) { stats.fail.push(`${old}: ${target} answers ${ts}`); continue; }
    stats.ok301++;
    if (tp === '/') stats.home++;
  }
};
await Promise.all(Array.from({ length: 6 }, work));
const homeRows = rows.filter((r) => r.status === '301' && r.target === '/').map((r) => `\`${r.old}\` (${r.notes})`);
const by = (pre) => rows.filter((r) => r.old.startsWith(pre));
const split = (set) => `${set.filter((r) => r.status === 'kept').length} kept, ${set.filter((r) => r.status === '301').length} redirected, ${set.filter((r) => r.status === '410').length} gone`;
const other = rows.filter((r) => !/^\/(event-details-registration|product-page|category|post|profile|_files)\//.test(r.old));
const md = `# Redirect check

Checked ${new Date().toISOString().slice(0, 10)} against ${base}. Source: \`docs/url-map.csv\`, which lists every URL in concretecouch.org's sitemaps (pages, Wix Events registration pages, store products and categories, blog posts, and member profiles) and the three PDFs its pages link to.

| Measure | Count |
| --- | --- |
| Old URLs checked | ${stats.total} |
| Kept: answer 200 at the same path | ${stats.kept} |
| One 301 to a page that answers 200 | ${stats.ok301} |
| 410 Gone | ${stats.ok410} |
| 404 | ${stats.notFound} |
| Redirect chains | ${stats.chains} |
| Redirects that land on the home page | ${stats.home} |
| Failures | ${stats.fail.length} |
| Responses with \`X-Robots-Tag: noindex\` | ${stats.noindex} of ${stats.total} |

By kind: pages, ${split(other)}. Event registration pages (\`/event-details-registration/\`), ${split(by('/event-details-registration/'))}. Store products and categories, ${split(rows.filter((r) => /^\/(product-page|category)\//.test(r.old)))}. Blog posts, ${split(by('/post/'))}. Member profiles, ${split(by('/profile/'))}. PDFs, ${split(by('/_files/'))}.

${stats.home ? `Home page landings: ${homeRows.join(', ')}.` : 'No redirect lands on the home page.'}

An event registration page goes to the page for its program, project, or festival, where upcoming dates are listed. A one-off event that is over and has no page to carry it answers 410, and so do the Wix template pages, the placeholder store, the three generic blog posts, and member profiles. The reason for each is in the notes column of the map.

${stats.fail.length ? '## Failures\n\n' + stats.fail.map((f) => `- ${f}`).join('\n') + '\n\n' : ''}Rerun: \`node scripts/check-redirects.mjs ${base}\`
`;
fs.writeFileSync('docs/redirect-check.md', md);
console.log(md);
process.exit(stats.fail.length ? 1 : 0);
