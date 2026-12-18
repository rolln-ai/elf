// Checks docs/url-map.csv against the site's source before the build, so the
// map and the site cannot drift apart:
//   - every row is kept, 301, 410, or new, and no path is listed twice;
//   - no path ends in a slash (as mtcarmelcenter.org writes them);
//   - every kept or new row has a page here at the same path, and every page
//     here is a kept or new row;
//   - every 301 goes to a kept page in one hop, and only /home goes to the home page;
//   - no 410 path has a page;
//   - the redirects in routing.json are exactly the 301 rows
//     (node scripts/redirects.mjs writes them).
//   node scripts/check-map.mjs            (exit 1 on any finding)
import fs from 'node:fs';
import { parse } from 'yaml';
import { urlMap, sourceOf } from './lib/csv.mjs';
const rows = urlMap();
const bad = [];

// The pages this site builds: every page file, each page JSON that [page].astro
// builds, each event, and the files in public/s, where Squarespace kept them.
const pages = new Set();
const add = (p, f) => {
  if (pages.has(p)) bad.push(`${p}: two files build this page (${f})`);
  if (p !== '/' && !/^\/[a-z0-9_-]+(\/[a-z0-9_-]+)*$/.test(p)) bad.push(`${f}: ${p} is not small letters, digits, and hyphens between slashes`);
  pages.add(p);
};
for (const f of fs.readdirSync('src/pages', { recursive: true }).filter((x) => x.endsWith('.astro') && !/^(admin|404|gone)\b|\[/.test(x))) add('/' + f.replace(/(^|\/)index\.astro$|\.astro$/, ''), f);
const front = (f) => parse(fs.readFileSync(f, 'utf8').match(/^---\n([\s\S]*?)\n---\n/)[1]);
const OWN = new Set(['home', 'our-team', 'event-spaces', 'sponsorship-opportunities', 'newsletter', 'event-calendar', 'wellness-programs']);
for (const f of fs.readdirSync('src/content/pages').filter((x) => x.endsWith('.json') && !OWN.has(x.slice(0, -5)))) add(`/${f.slice(0, -5)}`, f);
for (const f of fs.readdirSync('src/content/events').filter((x) => x.endsWith('.md'))) { front(`src/content/events/${f}`); add(`/event-calendar/${f.slice(0, -3)}`, f); }
for (const f of fs.readdirSync('public/s')) pages.add(`/s/${f}`);

const seen = new Map();
for (const r of rows) {
  if (!['kept', '301', '410', 'new'].includes(r.status)) bad.push(`${r.old}: status "${r.status}" is not kept, 301, 410, or new`);
  if (seen.has(r.old)) bad.push(`${r.old}: listed twice`);
  seen.set(r.old, r);
  if (!r.old.startsWith('/')) bad.push(`${r.old}: not a path`);
  if (r.old !== '/' && r.old.endsWith('/')) bad.push(`${r.old}: written with a slash at the end`);
  if (r.status !== '301' && r.target && r.target !== r.old) bad.push(`${r.old}: a ${r.status} row names another path`);
  if (!r.notes) bad.push(`${r.old}: no note saying why`);
}
const here = new Set(rows.filter((r) => r.status === 'kept' || r.status === 'new').map((r) => r.old));
for (const p of here) if (!pages.has(p)) bad.push(`${p}: ${seen.get(p).status} in the map, but no page here builds it`);
for (const p of pages) if (!here.has(p)) bad.push(`${p}: a page here, but not a kept or new row in the map. A page that never was on mtcarmelcenter.org is a "new" row.`);
for (const r of rows.filter((x) => x.status === '410')) if (pages.has(r.old)) bad.push(`${r.old}: marked 410, but a page builds it`);
for (const r of rows.filter((x) => x.status === '301')) {
  const t = (r.target || '').replace(/#.*$/, '');
  if (!t) { bad.push(`${r.old}: 301 with no target`); continue; }
  if (t === '/' && r.old !== '/home') bad.push(`${r.old}: redirects to the home page`);
  else if (seen.get(t)?.status === '301') bad.push(`${r.old}: ${t} redirects again (a chain)`);
  else if (t !== '/' && !here.has(t)) bad.push(`${r.old}: ${t} is not a page here`);
}
const want = rows.filter((r) => r.status === '301').map((r) => `${sourceOf(r.old)} ${r.target} 301`).sort();
const have = (JSON.parse(fs.readFileSync('routing.json', 'utf8')).redirects || []).map((r) => `${r.source} ${r.destination} ${r.statusCode}`).sort();
if (want.join('\n') !== have.join('\n')) bad.push(`routing.json redirects differ from the map (run node scripts/redirects.mjs): the map has ${want.length}, routing.json has ${have.length}`);

const n = (s) => rows.filter((r) => r.status === s).length;
if (bad.length) { console.log(bad.map((b) => 'FAIL ' + b).join('\n')); console.log(`check-map: ${bad.length} problem(s)`); process.exit(1); }
console.log(`check-map: ${rows.length} rows (${n('kept')} kept, ${n('new')} new, ${n('301')} redirected, ${n('410')} gone), ${pages.size} pages here, routing.json in step`);
