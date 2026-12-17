// Cuts the share images (1200 by 630) from ESC's own photos. Each card in
// src/lib/share.json is one photo at the right and ESC's white logo on black at
// the left, so nothing ever covers a face. The default card is the home page's
// first screen: the young violinist on black. No words are drawn and nobody
// is named. Nothing is fetched.
//   node scripts/og.mjs            (every card)
//   node scripts/og.mjs summer     (only the cards named)
import sharp from 'sharp';
import fs from 'node:fs';
const every = JSON.parse(fs.readFileSync('src/lib/share.json', 'utf8')).cards;
const only = process.argv.slice(2);
for (const k of only) if (!every[k]) { console.error(`og: no card named "${k}" in src/lib/share.json`); process.exit(2); }
const photos = 'src/assets/photos', SIDE = 790, W = 1200, H = 630;
const ground = () => sharp({ create: { width: W, height: H, channels: 3, background: '#000' } });
const logo = await sharp(`${photos}/logo-white.webp`).resize({ width: 320 }).png().toBuffer({ resolveWithObject: true });
for (const card of (only.length ? only : Object.keys(every)).map((k) => every[k])) {
  let layers;
  if (card.layout === 'player') {
    // ESC's violinist cutout stands on black at the right, cut off by the card's foot
    const tall = 760;
    const girl = await sharp(`${photos}/${card.photo}.webp`).resize({ height: tall }).png().toBuffer({ resolveWithObject: true });
    const cut = await sharp(girl.data).extract({ left: 0, top: 0, width: girl.info.width, height: H - 30 }).png().toBuffer();
    layers = [{ input: cut, left: W - SIDE + Math.round((SIDE - girl.info.width) / 2), top: 30 }, { input: logo.data, left: Math.round((W - SIDE - 320) / 2), top: Math.round((H - logo.info.height) / 2) }];
  } else {
    const photo = await sharp(`${photos}/${card.photo}.webp`).resize(SIDE, H, { fit: 'cover', position: card.position }).toBuffer();
    layers = [{ input: photo, left: W - SIDE, top: 0 }, { input: logo.data, left: Math.round((W - SIDE - 320) / 2), top: Math.round((H - logo.info.height) / 2) }];
  }
  await ground().composite(layers).jpeg({ quality: 84, mozjpeg: true }).toFile(`public/${card.file}`);
  console.log(`${card.file} written`);
}
