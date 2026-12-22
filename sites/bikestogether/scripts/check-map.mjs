// Checks docs/url-map.csv against the site's source before the build, so the
// map and the site cannot drift apart:
//   - every row is kept, 301, 410, or new, and no path is listed twice;
//   - every path is written with no trailing slash, as bikestogether.org writes
//     them, except a row for the slashed form of a kept page (/about/);
//   - every kept or new row has a page here at the same path, and every page
//     here is a kept or new row;
//   - every 301 goes to a kept page in one hop, or to one of the org's own PDFs
//     on www.bikestogether.org (listed in src/lib/link-hosts.json), and never to
//     the home page;
//   - no 410 path has a page;
//   - the redirects in routing.json are exactly the 301 rows
//     (node scripts/redirects.mjs writes them).
//   node scripts/check-map.mjs            (exit 1 on any finding)
import fs from 'node:fs';
import { parse } from 'yaml';
import { urlMap, sourceOf, exactOf } from './lib/csv.mjs';
const hosts = JSON.parse(fs.readFileSync('src/lib/link-hosts.json', 'utf8'));
const rows = urlMap();
const bad = [];

// The pages this site builds: every page in src/pages (not the 404, the 410
// page, the editor, or a [dynamic] route), each at its file name with no slash.
const pages = new Set();
const add = (p, f) => {
  if (pages.has(p)) bad.push(`${p}: two files build this page (${f})`);
  if (p !== '/' && !/^(\/[a-z0-9_-]+)+$/.test(p)) bad.push(`${f}: ${p} is not small letters, digits, and hyphens after slashes`);
  pages.add(p);
};
for (const f of fs.readdirSync('src/pages', { recursive: true }).filter((x) => x.endsWith('.astro') && !/^(admin|404|gone)\b|\[/.test(x))) add('/' + f.replace(/(^|\/)index\.astro$/, '$1').replace(/\.astro$/, ''), f);
const slashed = (r) => r.old.length > 1 && r.old.endsWith('/');
// A row for an address with a query ("/program-referral/?*") stands for its page with any query.
const query = (r) => /\?\*$/.test(r.old);

const seen = new Map();
for (const r of rows) {
  if (!['kept', '301', '410', 'new'].includes(r.status)) bad.push(`${r.old}: status "${r.status}" is not kept, 301, 410, or new`);
  if (seen.has(r.old)) bad.push(`${r.old}: listed twice`);
  seen.set(r.old, r);
  if (!r.old.startsWith('/')) bad.push(`${r.old}: not a path`);
  if (slashed(r) && (r.status !== '301' || r.target !== r.old.slice(0, -1))) bad.push(`${r.old}: a slashed row is a 301 to its own page without the slash`);
  if (query(r) && (r.status !== 'kept' || r.target !== r.old.slice(0, -2))) bad.push(`${r.old}: a query row is kept, at its own page`);
  if (r.status === '410' && r.target) bad.push(`${r.old}: a 410 row has no new path`);
  if (r.status === 'kept' && !query(r) && r.target !== r.old) bad.push(`${r.old}: a kept row keeps its own path`);
  if (!r.notes) bad.push(`${r.old}: no note saying why`);
}
const here = new Set(rows.filter((r) => (r.status === 'kept' || r.status === 'new') && !query(r)).map((r) => r.old));
for (const r of rows.filter(query)) if (!here.has(r.target)) bad.push(`${r.old}: its page ${r.target} is not a kept row`);
for (const p of here) if (!pages.has(p)) bad.push(`${p}: ${seen.get(p).status} in the map, but no page here builds it`);
for (const p of pages) if (!here.has(p)) bad.push(`${p}: a page here, but not a kept or new row in the map. A page that never was on bikestogether.org is a "new" row.`);
for (const r of rows.filter((x) => x.status === '410')) if (pages.has(r.old)) bad.push(`${r.old}: marked 410, but a page builds it`);
for (const r of rows.filter((x) => x.status === '301')) {
  const t = (r.target || '').replace(/#.*$/, '');
  if (!t) { bad.push(`${r.old}: 301 with no target`); continue; }
  if (t === '/') bad.push(`${r.old}: redirects to the home page`);
  else if (seen.get(t)?.status === '301') bad.push(`${r.old}: ${t} redirects again (a chain)`);
  else if (/^https:/.test(t) ? !hosts.documents.includes(t) || t !== `https://www.bikestogether.org${r.old}` : !here.has(t)) bad.push(`${r.old}: ${t} is not a page here, nor the org's own copy of this file`);
}
const want = rows.filter((r) => r.status === '301').map((r) => `${slashed(r) ? exactOf(r.old) : sourceOf(r.old)} ${r.target} 301`).sort();
const have = (JSON.parse(fs.readFileSync('routing.json', 'utf8')).redirects || []).map((r) => `${r.source} ${r.destination} ${r.statusCode}`).sort();
if (want.join('\n') !== have.join('\n')) bad.push(`routing.json redirects differ from the map (run node scripts/redirects.mjs): the map has ${want.length}, routing.json has ${have.length}`);

const n = (s) => rows.filter((r) => r.status === s).length;
if (bad.length) { console.log(bad.map((b) => 'FAIL ' + b).join('\n')); console.log(`check-map: ${bad.length} problem(s)`); process.exit(1); }
console.log(`check-map: ${rows.length} rows (${n('kept')} kept, ${n('new')} new, ${n('301')} redirected, ${n('410')} gone), ${pages.size} pages here, routing.json in step`);
