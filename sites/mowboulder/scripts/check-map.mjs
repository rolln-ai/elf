// Checks docs/url-map.csv against the site's source before the build, so the
// map and the config cannot drift apart:
//   - every row is kept, 301, or 410, and no old path is listed twice;
//   - every kept row has a page here at the same path (a page file, a blog
//     post in src/content/posts, or the CMS at /admin/), and every page and
//     post here is a kept row;
//   - every 301 goes to a kept page or to a full https address, in one hop
//     (never to another 301 or a 410), and never to the home page;
//   - no 410 path has a page;
//   - the redirects in vercel.json are exactly the 301 rows
//     (node scripts/redirects.mjs writes them).
//   node scripts/check-map.mjs            (exit 1 on any finding)
import fs from 'node:fs';
import path from 'node:path';
import { urlMap } from './lib/csv.mjs';
const rows = urlMap();
const bad = [];
const pathRows = rows.filter((r) => r.old.startsWith('/'));

// pages in the source
const pages = new Set();
const walk = (d) => {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) { if (!f.startsWith('[')) walk(p); continue; }
    if (!f.endsWith('.astro')) continue;
    const rel = p.slice('src/pages'.length).replace(/\\/g, '/');
    if (/^\/(404|gone)\.astro$/.test(rel)) continue;
    pages.add(rel.replace(/index\.astro$/, '').replace(/\.astro$/, '/'));
  }
};
walk('src/pages');
for (const f of fs.readdirSync('src/content/posts')) {
  const m = f.match(/^(\d{4})-(\d{2})-(.+)\.md$/);
  if (!m) { bad.push(`src/content/posts/${f}: name is not YYYY-MM-slug.md`); continue; }
  pages.add(`/${m[1]}/${m[2]}/${m[3]}/`);
}

const seen = new Map();
for (const r of rows) {
  if (!['kept', '301', '410'].includes(r.status)) bad.push(`${r.old}: status "${r.status}" is not kept, 301, or 410`);
  if (seen.has(r.old)) bad.push(`${r.old}: listed twice`);
  seen.set(r.old, r);
  if (!r.old.startsWith('/') && !/^https:\/\/www\.mowboulder\.org\/$/.test(r.old)) bad.push(`${r.old}: not a path`);
  if (r.old.startsWith('/') && !r.old.endsWith('/')) bad.push(`${r.old}: no trailing slash`);
  if (!r.notes) bad.push(`${r.old}: no note saying why`);
}
const kept = new Set(pathRows.filter((r) => r.status === 'kept').map((r) => r.old));
for (const p of kept) if (!pages.has(p)) bad.push(`${p}: kept in the map, but no page here builds it`);
for (const p of pages) if (!kept.has(p)) bad.push(`${p}: a page here, but not a kept row in the map`);
for (const r of pathRows.filter((x) => x.status === '410')) if (pages.has(r.old)) bad.push(`${r.old}: marked 410, but a page builds it`);
for (const r of pathRows.filter((x) => x.status === '301')) {
  const t = r.target.replace(/#.*$/, '');
  if (!t) { bad.push(`${r.old}: 301 with no target`); continue; }
  if (t === '/' || /^https:\/\/(www\.)?mowboulder\.org\/?$/.test(t)) bad.push(`${r.old}: redirects to the home page`);
  if (/^https:\/\//.test(t)) continue;
  if (!t.startsWith('/') || !t.endsWith('/')) bad.push(`${r.old}: target ${t} is not a path with a trailing slash`);
  else if (seen.get(t)?.status === '301') bad.push(`${r.old}: ${t} redirects again (a chain)`);
  else if (seen.get(t)?.status === '410') bad.push(`${r.old}: ${t} is gone`);
  else if (!kept.has(t)) bad.push(`${r.old}: ${t} is not a kept page`);
}

// vercel.json says the same as the map
const esc = (p) => decodeURIComponent(p).replace(/[()[\]{}?+*:\\]/g, (m) => '\\' + m).replace(/ /g, '%20');
const want = pathRows.filter((r) => r.status === '301').map((r) => `${esc(r.old.replace(/\/$/, ''))}{/}? ${r.target} 301`).sort();
const have = (JSON.parse(fs.readFileSync('vercel.json', 'utf8')).redirects || []).map((r) => `${r.source} ${r.destination} ${r.statusCode}`).sort();
if (want.join('\n') !== have.join('\n')) {
  const missing = want.filter((x) => !have.includes(x)), extra = have.filter((x) => !want.includes(x));
  bad.push(`vercel.json redirects differ from the map (run node scripts/redirects.mjs): ${missing.length} missing, ${extra.length} extra${[...missing, ...extra].length ? ': ' + [...missing.map((x) => '+ ' + x), ...extra.map((x) => '- ' + x)].slice(0, 6).join('; ') : ''}`);
}

const n = (s) => pathRows.filter((r) => r.status === s).length;
if (bad.length) { console.log(bad.map((b) => 'FAIL ' + b).join('\n')); console.log(`check-map: ${bad.length} problem(s)`); process.exit(1); }
console.log(`check-map: ${rows.length} rows (${n('kept')} kept, ${n('301')} redirected, ${n('410')} gone, ${rows.length - pathRows.length} for the domain), ${pages.size} pages here, vercel.json in step`);
