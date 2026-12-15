// Cuts the share images (1200 by 630) from La Puente's own photos. Each card
// in src/lib/share.json names a photo with real faces in it. No words are
// drawn on the photo and nobody is named (docs/photos.md). Nothing is fetched.
//   node scripts/og.mjs            (every card)
//   node scripts/og.mjs events     (only the cards named)
import sharp from 'sharp';
import fs from 'node:fs';
const every = JSON.parse(fs.readFileSync('src/lib/share.json', 'utf8')).cards;
const only = process.argv.slice(2);
for (const k of only) if (!every[k]) { console.error(`og: no card named "${k}" in src/lib/share.json`); process.exit(2); }
const cards = only.length ? Object.fromEntries(only.map((k) => [k, every[k]])) : every;
for (const card of Object.values(cards)) {
  let img = sharp(`docs/photos/${card.photo}.jpg`);
  // crop: the part of the photo to keep, as [left, top, width, height] in its own pixels
  if (card.crop) { const [left, top, width, height] = card.crop; img = img.extract({ left, top, width, height }); }
  await img.resize(1200, 630, { fit: 'cover', position: card.position ?? 'attention' }).jpeg({ quality: 82, mozjpeg: true }).toFile(`public/${card.file}`);
  console.log(`${card.file} written`);
}
