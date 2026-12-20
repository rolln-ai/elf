// Cuts the share images (1200 by 630) from CFTT's own photos, listed in
// src/lib/share.json. Each card is the photo alone, with no words over it, so
// nothing ever covers a face, and nobody is named. Nothing is fetched.
//   node scripts/og.mjs            (every card)
//   node scripts/og.mjs tractor    (only the cards named)
import sharp from 'sharp';
import fs from 'node:fs';
const SHARE = 'src/lib/share.json';
const share = JSON.parse(fs.readFileSync(SHARE, 'utf8'));
const only = process.argv.slice(2);
for (const k of only) if (!share.cards[k]) { console.error(`og: no card named "${k}" in ${SHARE}`); process.exit(2); }
for (const card of (only.length ? only : Object.keys(share.cards)).map((k) => share.cards[k])) {
  await sharp(`src/assets/photos/${card.photo}.webp`)
    .resize(1200, 630, { fit: 'cover', position: 'centre' })
    .jpeg({ quality: 82, mozjpeg: true }).toFile(`public/${card.file}`);
  console.log(`${card.file} written`);
}
