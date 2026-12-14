// Checks docs/url-map.csv against the site's source before the build, so the
// map and the config cannot drift apart:
//   - every row is kept, 301, or 410, and no old path is listed twice;
//   - every kept row has a page here at the same path (a page file or a story
//     in src/content/posts), or, for a document, a file in public/; and every
//     page and story here is a kept row;
//   - every 301 goes to a kept page, in one hop (never to another 301 or a
//     410), and never to the home page; a row that only adds the trailing
//     slash is the one exception to "ends in a slash";
//   - a document that redirects is not also in public/ (run
//     node scripts/documents.mjs after copying documents in);
//   - no 410 path has a page;
//   - the redirects in vercel.json are exactly the 301 rows
//     (node scripts/redirects.mjs writes them).
//   node scripts/check-map.mjs            (exit 1 on any finding)
import fs from 'node:fs';
import path from 'node:path';
import { urlMap, isFile, isBare, sourceOf } from './lib/csv.mjs';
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
    if (/^\/(404|gone)\.astro$/.test(rel) || /^\/(admin|api)\//.test(rel)) continue;
    pages.add(rel.replace(/index\.astro$/, '').replace(/\.astro$/, '/'));
  }
};
walk('src/pages');
for (const f of fs.readdirSync('src/content/posts')) {
  const m = f.match(/^([a-z0-9-]+)\.md$/);
  if (!m) { bad.push(`src/content/posts/${f}: name is not small letters, digits, and hyphens, ending .md`); continue; }
  if (pages.has(`/${m[1]}/`)) bad.push(`src/content/posts/${f}: a page already has the address /${m[1]}/`);
  pages.add(`/${m[1]}/`);
}

const seen = new Map();
for (const r of rows) {
  if (!['kept', '301', '410'].includes(r.status)) bad.push(`${r.old}: status "${r.status}" is not kept, 301, or 410`);
  if (seen.has(r.old)) bad.push(`${r.old}: listed twice`);
  seen.set(r.old, r);
  if (!r.old.startsWith('/')) bad.push(`${r.old}: not a path`);
  if (r.status === 'kept' && !r.old.endsWith('/') && !isFile(r.old)) bad.push(`${r.old}: a kept page needs a trailing slash`);
  if (!r.notes) bad.push(`${r.old}: no note saying why`);
}
const kept = new Set(pathRows.filter((r) => r.status === 'kept').map((r) => r.old));
const here = (p) => fs.existsSync(`public${decodeURIComponent(p)}`);
for (const p of kept) {
  if (isFile(p)) { if (!here(p)) bad.push(`${p}: kept in the map, but the file is not in public/`); }
  else if (!pages.has(p)) bad.push(`${p}: kept in the map, but no page here builds it`);
}
for (const r of pathRows.filter((x) => x.status !== 'kept' && isFile(x.old))) if (here(r.old)) bad.push(`${r.old}: the file is in public/, so it would be served instead of the ${r.status}. Run node scripts/documents.mjs.`);
for (const p of pages) if (!kept.has(p)) bad.push(`${p}: a page here, but not a kept row in the map`);
for (const r of pathRows.filter((x) => x.status === '410')) if (pages.has(r.old)) bad.push(`${r.old}: marked 410, but a page builds it`);
for (const r of pathRows.filter((x) => x.status === '301')) {
  const t = r.target.replace(/#.*$/, '');
  if (!t) { bad.push(`${r.old}: 301 with no target`); continue; }
  if (t === '/') bad.push(`${r.old}: redirects to the home page`);
  if (!t.startsWith('/') || !t.endsWith('/')) bad.push(`${r.old}: target ${t} is not a path with a trailing slash`);
  else if (seen.get(t)?.status === '301') bad.push(`${r.old}: ${t} redirects again (a chain)`);
  else if (seen.get(t)?.status === '410') bad.push(`${r.old}: ${t} is gone`);
  else if (!kept.has(t)) bad.push(`${r.old}: ${t} is not a kept page`);
}

// vercel.json says the same as the map
const want = pathRows.filter((r) => r.status === '301' && !isBare(r)).map((r) => `${sourceOf(r.old)} ${r.target} 301`).sort();
const have = (JSON.parse(fs.readFileSync('vercel.json', 'utf8')).redirects || []).map((r) => `${r.source} ${r.destination} ${r.statusCode}`).sort();
if (want.join('\n') !== have.join('\n')) {
  const missing = want.filter((x) => !have.includes(x)), extra = have.filter((x) => !want.includes(x));
  bad.push(`vercel.json redirects differ from the map (run node scripts/redirects.mjs): ${missing.length} missing, ${extra.length} extra${[...missing, ...extra].length ? ': ' + [...missing.map((x) => '+ ' + x), ...extra.map((x) => '- ' + x)].slice(0, 6).join('; ') : ''}`);
}

const n = (s) => pathRows.filter((r) => r.status === s).length;
if (bad.length) { console.log(bad.map((b) => 'FAIL ' + b).join('\n')); console.log(`check-map: ${bad.length} problem(s)`); process.exit(1); }
console.log(`check-map: ${rows.length} rows (${n('kept')} kept, ${n('301')} redirected, ${n('410')} gone), ${pages.size} pages here, vercel.json in step`);
