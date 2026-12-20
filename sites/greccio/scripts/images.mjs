// Turns Greccio's own images into the site's: nothing is fetched here.
//
// 1. docs/photos/*.jpg (the kickoff's photo set) become src/assets/photos/*.webp,
//    at most 2000 px on the long side. The build makes the smaller sizes.
// 2. Two post photos that docs/photos does not have come from docs/photos/_raw/
//    (scripts/fetch-images.mjs).
// 3. Every newsletter, annual report, and press release page that Greccio posted as a
//    picture of text becomes readable slices in src/assets/newsletters/, named
//    <post>-<nn>.webp, in the order the post shows them. A tall page is cut where a
//    row of pixels is blank, so no line of type is split. Writes
//    scripts/newsletter-slices.json, which scripts/posts.mjs reads.
//   node scripts/images.mjs
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
const PHOTOS = 'src/assets/photos', NEWS = 'src/assets/newsletters', RAW = 'docs/photos/_raw';
fs.mkdirSync(PHOTOS, { recursive: true });
fs.mkdirSync(NEWS, { recursive: true });
fs.mkdirSync('src/assets/brand', { recursive: true });

let n = 0;
for (const f of fs.readdirSync('docs/photos').filter((x) => x.endsWith('.jpg'))) {
  const out = `${PHOTOS}/${f.replace(/\.jpg$/, '.webp')}`;
  if (fs.existsSync(out)) continue;
  await sharp(`docs/photos/${f}`).rotate().resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true }).webp({ quality: 80 }).toFile(out);
  n++;
}
fs.copyFileSync('docs/photos/brand/greccio-logo-fullcolor.png', 'src/assets/brand/greccio-logo-fullcolor.png');
const EXTRA = {
  'f9df9e_5b269a9c08fa4ea286de90010c07bb2f_mv2.jpg': 'teller-county-apartments-balconies',
  'f9df9e_d57c31f0841d411a81df2fd8ebf4b2e3_mv2.jpg': 'kittyhawk-renovation-sign',
};
for (const [raw, name] of Object.entries(EXTRA)) {
  const out = `${PHOTOS}/${name}.webp`;
  if (!fs.existsSync(out)) { await sharp(`${RAW}/${raw}`).rotate().resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true }).webp({ quality: 80 }).toFile(out); n++; }
}
console.log(`images: ${n} photos written to ${PHOTOS}`);

// Pages of text, by post, in the order docs/crawl/_images.json lists them for that post.
const images = JSON.parse(fs.readFileSync('docs/crawl/_images.json', 'utf8'));
const isText = (i) => (i.width >= 1200 && i.height / i.width > 2.2) || (i.height === 2000 && (i.width === 1545 || i.width === 1414));
const byPost = new Map();
for (const i of images.filter(isText)) {
  for (const p of i.pages.filter((x) => x.includes('/post/'))) {
    const slug = p.split('/post/')[1];
    if (!byPost.has(slug)) byPost.set(slug, []);
    byPost.get(slug).push(i);
  }
}
/** Row y with the least ink near `at`: a blank row between lines of type. */
function cutNear(data, width, at, reach) {
  let best = at, low = Infinity;
  for (let y = Math.max(1, at - reach); y < at + reach; y++) {
    let sum = 0, sq = 0;
    for (let x = 0; x < width; x += 2) { const v = data[y * width + x]; sum += v; sq += v * v; }
    const k = width / 2, varc = sq / k - (sum / k) ** 2;
    // Prefer a blank row closest to the target.
    const score = varc + Math.abs(y - at) * 0.02;
    if (score < low) { low = score; best = y; }
  }
  return best;
}
const slices = {};
let s = 0;
for (const [slug, list] of byPost) {
  slices[slug] = [];
  let k = 0;
  for (const i of list) {
    const raw = path.join(RAW, i.uri.replace(/~/g, '_'));
    if (!fs.existsSync(raw)) { console.log(`images: missing ${raw} for ${slug}`); continue; }
    const scale = i.width > 2000 ? 0.5 : 1;
    const width = Math.round(i.width * scale), height = Math.round(i.height * scale);
    const base = sharp(raw).resize({ width }).flatten({ background: '#ffffff' });
    const buf = await base.clone().png().toBuffer();
    const cuts = [0];
    if (height > 2200) {
      const { data } = await sharp(buf).greyscale().raw().toBuffer({ resolveWithObject: true });
      const parts = Math.ceil(height / 1600);
      const step = height / parts;
      for (let p = 1; p < parts; p++) cuts.push(cutNear(data, width, Math.round(step * p), 220));
    }
    cuts.push(height);
    for (let c = 0; c < cuts.length - 1; c++) {
      k++;
      const name = `${slug}-${String(k).padStart(2, '0')}.webp`;
      const out = `${NEWS}/${name}`;
      const top = cuts[c], h = cuts[c + 1] - cuts[c];
      if (!fs.existsSync(out)) await sharp(buf).extract({ left: 0, top, width, height: h }).webp({ quality: 78 }).toFile(out);
      slices[slug].push({ file: `/newsletters/${name}`, width, height: h, from: i.uri });
      s++;
    }
  }
}
fs.writeFileSync('scripts/newsletter-slices.json', JSON.stringify(slices, null, 1) + '\n');
console.log(`images: ${s} newsletter slices for ${byPost.size} posts in ${NEWS}`);
