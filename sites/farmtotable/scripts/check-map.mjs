// Checks docs/url-map.csv against the site's source before the build, so the
// map and the site cannot drift apart:
//   - every row is kept, 301, 410, or new, and a path listed twice says the same both times;
//   - no path ends in a slash (as coloradofarmtotable.org writes them);
//   - every kept or new row has a page or file here at the same path, and every
//     page here is a kept or new row;
//   - every 301 goes to a kept page in one hop, and none goes to the home page;
//   - every 410 row says why, and no 410 path has a page;
//   - the redirects in routing.json are exactly the 301 rows
//     (node scripts/redirects.mjs writes them).
//   node scripts/check-map.mjs            (exit 1 on any finding)
import fs from 'node:fs';
import { urlMap, sourceOf } from './lib/csv.mjs';
const rows = urlMap();
const bad = [];
const pages = new Set();
const add = (p, f) => {
  if (pages.has(p)) bad.push(`${p}: two files build this page (${f})`);
  if (p !== '/' && !/^\/[a-z0-9_-]+(\/[a-z0-9_-]+)*(\.pdf)?$/.test(p)) bad.push(`${f}: ${p} is not small letters, digits, and hyphens between slashes`);
  pages.add(p);
};
const md = (d) => (fs.existsSync(d) ? fs.readdirSync(d).filter((x) => x.endsWith('.md')).map((x) => x.slice(0, -3)) : []);
for (const f of fs.readdirSync('src/pages', { recursive: true }).filter((x) => x.endsWith('.astro') && !/^(admin|404|gone)\b|\[/.test(x))) add('/' + f.replace(/(^|\/)index\.astro$|\.astro$/, ''), f);
for (const id of md('src/content/articles')) add(`/${id}`, `articles/${id}.md`);
for (const id of md('src/content/pages')) add(`/${id}`, `pages/${id}.md`);
for (const id of md('src/content/posts')) add(`/post/${id}`, `posts/${id}.md`);
for (const c of JSON.parse(fs.readFileSync('src/content/settings/categories.json', 'utf8')).categories) add(`/blog/categories/${c.id}`, 'categories.json');
// A tag keeps its list unless the map sends it to a category (blog/tags/[tag].astro).
const moved = new Set(rows.filter((r) => r.status === '301' && r.old.startsWith('/blog/tags/')).map((r) => r.old));
for (const t of JSON.parse(fs.readFileSync('src/content/settings/categories.json', 'utf8')).tags) if (!moved.has(`/blog/tags/${t.id}`)) add(`/blog/tags/${t.id}`, 'categories.json');
for (const f of fs.existsSync('public/_files/ugd') ? fs.readdirSync('public/_files/ugd') : []) add(`/_files/ugd/${f}`, f);

const seen = new Map();
for (const r of rows) {
  if (!['kept', '301', '410', 'new'].includes(r.status)) bad.push(`${r.old}: status "${r.status}" is not kept, 301, 410, or new`);
  const was = seen.get(r.old);
  if (was) bad.push(`${r.old}: listed twice; keep one row and say why in its notes`);
  seen.set(r.old, r);
  if (!r.old.startsWith('/')) bad.push(`${r.old}: not a path`);
  if (r.old !== '/' && r.old.endsWith('/')) bad.push(`${r.old}: written with a slash at the end`);
  if (r.status !== '301' && r.target && r.target !== r.old) bad.push(`${r.old}: a ${r.status} row names another path`);
  if (!r.notes) bad.push(`${r.old}: no note saying why`);
}
const here = new Set(rows.filter((r) => r.status === 'kept' || r.status === 'new').map((r) => r.old));
for (const p of here) if (!pages.has(p)) bad.push(`${p}: ${seen.get(p).status} in the map, but no page here builds it`);
for (const p of pages) if (!here.has(p)) bad.push(`${p}: a page here, but not a kept or new row in the map. A page that never was on coloradofarmtotable.org is a "new" row.`);
for (const r of rows.filter((x) => x.status === '410')) if (pages.has(r.old)) bad.push(`${r.old}: marked 410, but a page builds it`);
for (const r of rows.filter((x) => x.status === '301')) {
  const t = (r.target || '').replace(/#.*$/, '');
  if (!t) { bad.push(`${r.old}: 301 with no target`); continue; }
  if (t === '/') bad.push(`${r.old}: redirects to the home page`);
  else if (seen.get(t)?.status === '301') bad.push(`${r.old}: ${t} redirects again (a chain)`);
  else if (!here.has(t)) bad.push(`${r.old}: ${t} is not a page here`);
}
const want = [...new Set(rows.filter((r) => r.status === '301').map((r) => `${sourceOf(r.old)} ${r.target} 301`))].sort();
const have = (JSON.parse(fs.readFileSync('routing.json', 'utf8')).redirects || []).map((r) => `${r.source} ${r.destination} ${r.statusCode}`).sort();
if (want.join('\n') !== have.join('\n')) bad.push(`routing.json redirects differ from the map (run node scripts/redirects.mjs): the map has ${want.length}, routing.json has ${have.length}`);
const n = (s) => rows.filter((r) => r.status === s).length;
if (bad.length) { console.log(bad.map((b) => 'FAIL ' + b).join('\n')); console.log(`check-map: ${bad.length} problem(s)`); process.exit(1); }
console.log(`check-map: ${rows.length} rows (${n('kept')} kept, ${n('new')} new, ${n('301')} redirected, ${n('410')} gone), ${pages.size} pages and files here, routing.json in step`);
