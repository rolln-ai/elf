// Checks docs/url-map.csv against the site's source before the build, so the
// map and the site cannot drift apart:
//   - every row is kept, 301, 410, or new, and no path is listed twice;
//   - a page path has no trailing slash (lapuentehome.org serves none);
//   - every kept or new row has a page here at the same path, and every page
//     here is a kept or new row;
//   - every 301 goes to a kept page in one hop, and never to the home page;
//   - no 410 path has a page;
//   - the redirects in vercel.json are exactly the 301 rows
//     (node scripts/redirects.mjs writes them).
//   node scripts/check-map.mjs            (exit 1 on any finding)
import fs from 'node:fs';
import { urlMap, sourceOf } from './lib/csv.mjs';
const rows = urlMap();
const bad = [];

// The pages this site builds: the home page, Get help, each file in
// src/content/pages (by its "path"), and each event (by its file name).
const pages = new Set(['/', '/get-help']);
for (const f of fs.readdirSync('src/content/pages', { recursive: true }).filter((x) => x.endsWith('.json'))) {
  const page = JSON.parse(fs.readFileSync(`src/content/pages/${f}`, 'utf8'));
  if (page.path !== `/${f.replace(/\\/g, '/').replace(/\.json$/, '')}`) bad.push(`src/content/pages/${f}: its "path" is ${page.path}, which does not match where the file sits`);
  if (pages.has(page.path)) bad.push(`${page.path}: two files build this page`);
  pages.add(page.path);
}
for (const f of fs.readdirSync('src/content/events').filter((x) => x.endsWith('.json'))) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*\.json$/.test(f)) bad.push(`src/content/events/${f}: name is not small letters, digits, and hyphens`);
  pages.add(`/event/${f.slice(0, -5)}`);
}

const seen = new Map();
for (const r of rows) {
  if (!['kept', '301', '410', 'new'].includes(r.status)) bad.push(`${r.old}: status "${r.status}" is not kept, 301, 410, or new`);
  if (seen.has(r.old)) bad.push(`${r.old}: listed twice`);
  seen.set(r.old, r);
  if (!r.old.startsWith('/')) bad.push(`${r.old}: not a path`);
  if (r.old !== '/' && r.old.endsWith('/')) bad.push(`${r.old}: written with a trailing slash; La Puente's addresses have none`);
  if (!r.notes) bad.push(`${r.old}: no note saying why`);
}
const here = new Set(rows.filter((r) => r.status === 'kept' || r.status === 'new').map((r) => r.old));
for (const p of here) if (!pages.has(p)) bad.push(`${p}: ${seen.get(p).status} in the map, but no page here builds it`);
for (const p of pages) if (!here.has(p)) bad.push(`${p}: a page here, but not a kept or new row in the map. An event that never was on lapuentehome.org is a "new" row.`);
for (const r of rows.filter((x) => x.status === '410')) if (pages.has(r.old)) bad.push(`${r.old}: marked 410, but a page builds it`);
for (const r of rows.filter((x) => x.status === '301')) {
  const t = (r.target || '').replace(/#.*$/, '');
  if (!t) { bad.push(`${r.old}: 301 with no target`); continue; }
  if (t === '/') bad.push(`${r.old}: redirects to the home page`);
  else if (seen.get(t)?.status === '301') bad.push(`${r.old}: ${t} redirects again (a chain)`);
  else if (!here.has(t)) bad.push(`${r.old}: ${t} is not a page here`);
}
const want = rows.filter((r) => r.status === '301').map((r) => `${sourceOf(r.old)} ${r.target} 301`).sort();
const have = (JSON.parse(fs.readFileSync('vercel.json', 'utf8')).redirects || []).map((r) => `${r.source} ${r.destination} ${r.statusCode}`).sort();
if (want.join('\n') !== have.join('\n')) bad.push(`vercel.json redirects differ from the map (run node scripts/redirects.mjs): the map has ${want.length}, vercel.json has ${have.length}`);

const n = (s) => rows.filter((r) => r.status === s).length;
if (bad.length) { console.log(bad.map((b) => 'FAIL ' + b).join('\n')); console.log(`check-map: ${bad.length} problem(s)`); process.exit(1); }
console.log(`check-map: ${rows.length} rows (${n('kept')} kept, ${n('new')} new, ${n('301')} redirected, ${n('410')} gone), ${pages.size} pages here, vercel.json in step`);
