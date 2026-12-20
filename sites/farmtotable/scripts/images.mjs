// Turns CFTT's own photos into the site's: nothing is fetched here.
//
// 1. docs/photos/*.jpg (the kickoff's photo set) become src/assets/photos/*.webp,
//    at most 2000 px on the long side. The build makes the smaller sizes. Left
//    out: the yellow-squash portrait (its T-shirt slogan reads at any size) and
//    the three photos with words baked in (docs/photos.md).
// 2. A few post and article photos that docs/photos does not have come from
//    docs/photos/_raw/ (scripts/fetch-images.mjs), under plain names.
// 3. The seal goes to src/assets/brand/.
//   node scripts/images.mjs
import sharp from 'sharp';
import fs from 'node:fs';
const PHOTOS = 'src/assets/photos', RAW = 'docs/photos/_raw';
fs.mkdirSync(PHOTOS, { recursive: true });
fs.mkdirSync('src/assets/brand', { recursive: true });
const SKIP = new Set(['volunteer-holding-yellow-squash.jpg', 'cabbage-rows-30-years-text.jpg', 'farm-sunset-title-text.jpg', 'volunteers-harvest-poster-text.jpg']);
export const EXTRA = {
  '5c9309_0c9d45dcf62447cc9f8cb6ea02808680_mv2.jpg': 'garden-foundation-grant-stage',
  '5c9309_1888df3932024b0fa8f2f44fb58d7d2c_mv2.jpg': 'earth-to-table-musician-hall',
  '5c9309_bc09766cbf9c43cb96c8190b6e223123_mv2.jpg': 'earth-to-table-strawberry-salads',
  '5c9309_c4197c6c7b634ad6bb4f4209cc73382d_mv2.jpg': 'earth-to-table-speaker',
  '5c9309_c6d970a3200b4ba3b7fe0f5ce8b062a6_mv2.jpg': 'earth-to-table-guitarist',
  '5c9309_3108423a8e0b487cafa736a07c342c77_mv2.jpg': 'st-george-church-visit',
  '5c9309_8c2c570ac50a4b99b764d5e50a6935f2_mv2.jpg': 'st-george-community-meal',
  '5c9309_52c3a6fd29a54dc2954541e5ad21f4eb_mv2.jpg': 'farm-field-volunteers-hoeing',
  '5c9309_78acd4d04c42439385396682f1e1e3ec_mv2.jpg': 'farm-field-furrows',
  '5c9309_87d955be962147ab9b5e0891ba6939b5_mv2.jpg': 'garden-greens-harvest',
  '5c9309_9a46c34a699446aab4774b3e887d1d65_mv2.jpg': 'worm-bin',
  '5c9309_c82af095733c455ea8f515f53bc51abe_mv2.jpg': 'laurie-kari',
  '5c9309_0bde97b992a346e3a489c916d7428761_mv2.jpg': 'logo-designer-family',
};
let n = 0;
const out = async (src, name) => {
  const file = `${PHOTOS}/${name}.webp`;
  if (fs.existsSync(file)) return;
  await sharp(src).rotate().resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true }).webp({ quality: 80 }).toFile(file);
  n++;
};
for (const f of fs.readdirSync('docs/photos').filter((x) => x.endsWith('.jpg') && !SKIP.has(x))) await out(`docs/photos/${f}`, f.replace(/\.jpg$/, ''));
for (const [raw, name] of Object.entries(EXTRA)) {
  if (fs.existsSync(`${RAW}/${raw}`)) await out(`${RAW}/${raw}`, name);
  else if (!fs.existsSync(`${PHOTOS}/${name}.webp`)) console.log(`images: ${RAW}/${raw} is missing. Run node scripts/fetch-images.mjs.`);
}
fs.copyFileSync('docs/photos/brand/logo-seal.png', 'src/assets/brand/logo-seal.png');
console.log(`images: ${n} photos written to ${PHOTOS}`);
