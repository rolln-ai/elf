// Cuts the share images (1200 by 630) from Bikes Together's own photos:
// the cards listed in src/lib/share.json. Each card is the photo over a black
// band with the white wordmark, and no words over the photo, so nothing ever
// covers a face, and nobody is named. Nothing is fetched.
//   node scripts/og.mjs            (every card)
//   node scripts/og.mjs shelter    (only the cards named)
//   node scripts/og.mjs --check    (fail if a card is missing; run in the build)
import sharp from 'sharp';
import fs from 'node:fs';
const SHARE = 'src/lib/share.json';
const share = JSON.parse(fs.readFileSync(SHARE, 'utf8'));
const args = process.argv.slice(2);
const only = args.filter((a) => !a.startsWith('--'));
for (const k of only) if (!share.cards[k]) { console.error(`og: no card named "${k}" in ${SHARE}`); process.exit(2); }
const cards = Object.values(share.cards);
if (args.includes('--check')) {
  const missing = cards.filter((c) => !fs.existsSync(`public/${c.file}`));
  for (const c of missing) console.error(`og: public/${c.file} is missing. Run pnpm og.`);
  const unused = Object.keys(share.cards).filter((k) => k !== 'default' && !Object.values(share.pages).includes(k));
  for (const k of unused) console.error(`og: the card ${k} is on no page in ${SHARE}`);
  console.log(`og: ${cards.length - missing.length} of ${cards.length} share cards present, each on a page`);
  process.exit(missing.length || unused.length ? 1 : 0);
}
const W = 1200, H = 630, BAND = 112, NAVY = '#000000';
const logo = await sharp('src/assets/brand/logo-wordmark-white.png').trim().resize({ height: BAND - 36 }).png().toBuffer();
const find = (name) => ['jpg', 'webp', 'png'].map((x) => `src/assets/photos/${name}.${x}`).find((f) => fs.existsSync(f));
for (const c of (only.length ? only.map((k) => share.cards[k]) : cards)) {
  const file = find(c.photo);
  if (!file) { console.error(`og: no photo ${c.photo} in src/assets/photos`); process.exit(1); }
  let img = sharp(file);
  if (c.crop) { const m = await sharp(file).metadata(); const [x, y, w, h] = c.crop; img = sharp(await img.extract({ left: Math.round(x * m.width), top: Math.round(y * m.height), width: Math.round(w * m.width), height: Math.round(h * m.height) }).toBuffer()); }
  const photo = await img.resize(W, H - BAND, c.fit === 'contain' ? { fit: 'contain', background: NAVY } : { fit: 'cover', position: c.position ?? 'attention' }).flatten({ background: NAVY }).toBuffer();
  await sharp({ create: { width: W, height: H, channels: 3, background: NAVY } })
    .composite([{ input: photo, top: 0, left: 0 }, { input: logo, top: H - BAND + 18, left: 48 }])
    .jpeg({ quality: 82, mozjpeg: true }).toFile(`public/${c.file}`);
  console.log(`${c.file} written`);
}
