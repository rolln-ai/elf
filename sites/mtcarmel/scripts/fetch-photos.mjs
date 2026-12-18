// Download every image on mtcarmelcenter.org's non-event pages (from the crawl's
// _images.json plus the sitemap's image entries for those pages) into
// docs/photos/_raw/ (gitignored), at the largest size Squarespace serves.
// Run from the repo root: node sites/mtcarmel/scripts/fetch-photos.mjs
import fs from 'node:fs';
import path from 'node:path';
const CRAWL = 'sites/mtcarmel/docs/crawl', RAW = 'sites/mtcarmel/docs/photos/_raw';
fs.mkdirSync(RAW, { recursive: true });
const imgs = JSON.parse(fs.readFileSync(path.join(CRAWL, '_images.json'), 'utf8'));
const want = new Map();
for (const [src, v] of Object.entries(imgs)) {
  if (!/squarespace-cdn/.test(src)) continue;
  const pages = v.pages.filter((p) => !/\/event-calendar\/./.test(p));
  if (!pages.length) continue;
  want.set(src.split('?')[0], { alt: v.alt, dims: v.dims, pages });
}
const sm = await (await fetch('https://www.mtcarmelcenter.org/sitemap.xml', { headers: { 'user-agent': 'Mozilla/5.0' } })).text();
for (const m of sm.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
  const loc = m[1].match(/<loc>([^<]+)/)[1];
  if (/\/event-calendar\/./.test(loc)) continue;
  for (const im of m[1].matchAll(/<image:image>([\s\S]*?)<\/image:image>/g)) {
    const src = im[1].match(/<image:loc>([^<]+)/)?.[1]; if (!src) continue;
    const title = im[1].match(/<image:title>([^<]+)/)?.[1] || '';
    const key = src.split('?')[0];
    const cur = want.get(key) || { alt: '', dims: '', pages: [] };
    if (!cur.pages.includes(loc)) cur.pages.push(loc);
    cur.title ||= title;
    want.set(key, cur);
  }
}
const manifest = [];
let n = 0;
for (const [src, v] of want) {
  n++;
  const base = decodeURIComponent(src.split('/').pop()).replace(/[^\w.-]+/g, '_');
  const file = `${String(n).padStart(3, '0')}_${base}`;
  try {
    const r = await fetch(src + '?format=2500w', { headers: { 'user-agent': 'Mozilla/5.0' } });
    if (!r.ok) { manifest.push({ src, file: null, status: r.status, ...v }); continue; }
    const buf = Buffer.from(await r.arrayBuffer());
    fs.writeFileSync(path.join(RAW, file), buf);
    manifest.push({ src, file, bytes: buf.length, ...v });
  } catch (e) { manifest.push({ src, file: null, error: e.message, ...v }); }
  await new Promise((r) => setTimeout(r, 250));
}
fs.writeFileSync(path.join(RAW, '_manifest.json'), JSON.stringify(manifest, null, 2));
console.log('images', manifest.length, 'saved', manifest.filter((m) => m.file).length);
