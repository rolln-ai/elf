// Cuts the share images (1200 by 630) from Greccio's own photos. Each card in
// src/lib/share.json is one photo at the right and the Greccio logo on white at
// the left, so nothing ever covers a face. No words are drawn and nobody is
// named. Nothing is fetched.
//   node scripts/og.mjs            (every card)
//   node scripts/og.mjs pantry     (only the cards named)
import sharp from 'sharp';
import fs from 'node:fs';
const every = JSON.parse(fs.readFileSync('src/lib/share.json', 'utf8')).cards;
const only = process.argv.slice(2);
for (const k of only) if (!every[k]) { console.error(`og: no card named "${k}" in src/lib/share.json`); process.exit(2); }
const photos = 'src/assets/photos', SIDE = 760, W = 1200, H = 630, LOGO = 360;
const logo = await sharp('src/assets/brand/greccio-logo-fullcolor.png').resize({ width: LOGO }).png().toBuffer({ resolveWithObject: true });
for (const card of (only.length ? only : Object.keys(every)).map((k) => every[k])) {
  const photo = await sharp(`${photos}/${card.photo}.webp`).resize(SIDE, H, { fit: 'cover', position: card.position ?? 'centre' }).toBuffer();
  await sharp({ create: { width: W, height: H, channels: 3, background: '#ffffff' } })
    .composite([{ input: photo, left: W - SIDE, top: 0 }, { input: logo.data, left: Math.round((W - SIDE - LOGO) / 2), top: Math.round((H - logo.info.height) / 2) }])
    .jpeg({ quality: 84, mozjpeg: true }).toFile(`public/${card.file}`);
  console.log(`${card.file} written`);
}
