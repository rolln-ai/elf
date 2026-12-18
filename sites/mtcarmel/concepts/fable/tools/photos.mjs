// Run from the repo root: node sites/mtcarmel/concepts/fable/tools/photos.mjs
// Resizes the org's own photos from sites/mtcarmel/docs/photos/ into this concept's assets/.
import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.resolve(here, '../../../docs/photos');
const out = path.resolve(here, '../assets');
const jobs = [
  ['emilys-garden-dusk-lamps.jpg', 'garden-dusk-lamps', [2000, 1000], 74],
  ['kids-cooking-class.jpg', 'kids-cooking-class', [1540, 800], 76],
  ['folklorico-dancers.jpg', 'folklorico-dancers', [1431, 800], 78],
  ['outdoor-stage-dusk-concert.jpg', 'outdoor-stage-dusk', [1200, 760], 74],
  ['emilys-garden-overhead.jpg', 'garden-overhead', [1800, 900], 74],
  ['sister-blandina-gardens-statue.jpg', 'sister-blandina-statue', [1400, 800], 74],
  ['roof-collapse-cross-and-mountains.jpg', 'roof-collapse', [1280, 700], 76],
  ['legacy-brick-path.jpg', 'legacy-brick-path', [1100, 700], 74],
];
for (const [file, name, widths, q] of jobs) {
  for (const w of widths) {
    const info = await sharp(path.join(src, file)).resize({ width: w, withoutEnlargement: true }).webp({ quality: q, effort: 6 }).toFile(path.join(out, `${name}-${w}.webp`));
    console.log(`${name}-${w}.webp`, info.width, info.height, Math.round(info.size / 1024) + ' KB');
  }
}
const logo = await sharp(path.join(src, 'brand/mt-carmel-logo.png')).resize({ width: 520 }).png({ compressionLevel: 9 }).toFile(path.join(out, 'mt-carmel-logo.png'));
console.log('mt-carmel-logo.png', logo.width, logo.height, Math.round(logo.size / 1024) + ' KB');
