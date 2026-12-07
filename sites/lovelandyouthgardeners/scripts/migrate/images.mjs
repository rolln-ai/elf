// Downloads every LYG image referenced by the crawled pages (their Square CDN)
// into src/assets/lyg/ at up to 1400 px wide, and writes docs/crawl/images.json
// (CDN file name -> local file). Images are only resized, never edited.
//   node scripts/migrate/images.mjs
import fs from 'node:fs';
import sharp from 'sharp';
const CDN = 'https://e1e4c142545787b1aab7.cdn6.editmysite.com/uploads/b/e1e4c142545787b1aab7e39046902c8c4eb9f08616b2d509187a0638e35949a2/';
const names = new Set();
for (const f of fs.readdirSync('docs/crawl/pages')) {
  const md = fs.readFileSync(`docs/crawl/pages/${f}`, 'utf8');
  for (const m of md.matchAll(/e1e4c142545787b1aab7e39046902c8c4eb9f08616b2d509187a0638e35949a2\/([^?\s"]+?)(?=\?|\)(?!_)|\s|")/g)) names.add(m[1]);
}
for (const p of JSON.parse(fs.readFileSync('docs/crawl/pages.json', 'utf8'))) for (const i of p.imgs || []) {
  const m = i.src.match(/e1e4c142545787b1aab7e39046902c8c4eb9f08616b2d509187a0638e35949a2\/([^?]+)/); if (m) names.add(m[1]);
}
fs.mkdirSync('src/assets/lyg', { recursive: true });
const map = fs.existsSync('docs/crawl/images.json') ? JSON.parse(fs.readFileSync('docs/crawl/images.json', 'utf8')) : {};
const slugify = (n) => decodeURIComponent(n).replace(/\.[a-z]+$/i, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
const queue = [...names].filter((n) => !map[n]);
async function one(n) {
  const r = await fetch(`${CDN}${n}?width=1800&optimize=medium`);
  if (!r.ok) { console.log('fail', r.status, n); return; }
  const buf = Buffer.from(await r.arrayBuffer());
  const img = sharp(buf).rotate();
  const meta = await img.metadata();
  const alpha = meta.hasAlpha && /png/i.test(meta.format);
  const file = `${slugify(n)}.${alpha ? 'png' : 'jpg'}`;
  const pipe = img.resize({ width: 1400, withoutEnlargement: true });
  await (alpha ? pipe.png() : pipe.flatten({ background: '#fff' }).jpeg({ quality: 74, mozjpeg: true })).toFile(`src/assets/lyg/${file}`);
  map[n] = file;
}
for (let i = 0; i < queue.length; i += 8) await Promise.all(queue.slice(i, i + 8).map(one));
fs.writeFileSync('docs/crawl/images.json', JSON.stringify(map, null, 1));
console.log(Object.keys(map).length, 'images');
