// Run from the repo root: node sites/mtcarmel/concepts/opus/tools/make-assets.mjs
import sharp from 'sharp';
const SRC = 'sites/mtcarmel/docs/photos/';
const OUT = 'sites/mtcarmel/concepts/opus/assets/';
const jobs = [
  ['emilys-garden-dusk-lamps.jpg', 'garden-dusk', [2000, 1000]],
  ['kids-cooking-class.jpg', 'kids-cooking', [1200, 800]],
  ['folklorico-dancers.jpg', 'folklorico', [1400, 800]],
  ['legacy-brick-path.jpg', 'legacy-bricks', [1000, 700]],
  ['church-front-from-street.jpg', 'church-front', [1280, 800]],
  ['roof-collapse-cross-and-mountains.jpg', 'roof-collapse', [1280, 800]],
  ['sister-blandina-gardens-statue.jpg', 'blandina-gardens', [2000, 1000]],
  ['chapel-pews.jpg', 'chapel-pews', [1600, 900]],
];
for (const [file, name, widths] of jobs) {
  for (const w of widths) {
    const info = await sharp(SRC + file).resize({ width: w, withoutEnlargement: true }).webp({ quality: 74 }).toFile(`${OUT}${name}-${w}.webp`);
    console.log(name, w, info.width + 'x' + info.height, Math.round(info.size / 1024) + 'KB');
  }
}
const logo = await sharp(SRC + 'brand/mt-carmel-logo.png').resize({ width: 640 }).png({ compressionLevel: 9, palette: true }).toFile(OUT + 'mt-carmel-logo.png');
console.log('logo', logo.width + 'x' + logo.height, Math.round(logo.size / 1024) + 'KB');
