// Cuts the share images (1200 by 630) from La Puente's own photos. Each card
// in src/lib/share.json names a photo with real faces in it and the corner that
// is clear of them (tl, tr, bl, or br). La Puente's own logo goes there on a linen plate.
// No other words are drawn and nobody is named (docs/photos.md). Nothing is fetched.
//   node scripts/og.mjs            (every card)
//   node scripts/og.mjs events     (only the cards named)
import sharp from 'sharp';
import fs from 'node:fs';
const every = JSON.parse(fs.readFileSync('src/lib/share.json', 'utf8')).cards;
const only = process.argv.slice(2);
for (const k of only) if (!every[k]) { console.error(`og: no card named "${k}" in src/lib/share.json`); process.exit(2); }
const cards = only.length ? Object.fromEntries(only.map((k) => [k, every[k]])) : every;
const LOGO = 250, PAD = [22, 16], EDGE = 28;
const linen = /--linen: (#[0-9a-f]{6})/.exec(fs.readFileSync('src/styles/tokens.css', 'utf8'))[1];
const logo = await sharp('docs/photos/brand/logo-house-line.png').resize({ width: LOGO }).png().toBuffer({ resolveWithObject: true });
const w = LOGO + PAD[0] * 2, h = logo.info.height + PAD[1] * 2;
const plate = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="14" fill="${linen}"/></svg>`))
  .composite([{ input: logo.data, left: PAD[0], top: PAD[1] }]).png().toBuffer();
for (const [name, card] of Object.entries(cards)) {
  if (!['tl', 'tr', 'bl', 'br'].includes(card.corner)) { console.error(`og: ${name} needs a corner: tl, tr, bl, or br`); process.exit(2); }
  let img = sharp(`docs/photos/${card.photo}.jpg`);
  // crop: the part of the photo to keep, as [left, top, width, height] in its own pixels
  if (card.crop) { const [left, top, width, height] = card.crop; img = img.extract({ left, top, width, height }); }
  const photo = await img.resize(1200, 630, { fit: 'cover', position: card.position ?? 'attention' }).toBuffer();
  await sharp(photo).composite([{ input: plate, left: card.corner[1] === 'l' ? EDGE : 1200 - EDGE - w, top: card.corner[0] === 't' ? EDGE : 630 - EDGE - h }]).jpeg({ quality: 82, mozjpeg: true }).toFile(`public/${card.file}`);
  console.log(`${card.file} written`);
}
