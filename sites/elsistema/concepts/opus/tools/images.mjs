// Resize the photos this concept uses. Run from the repo root:
//   node sites/elsistema/concepts/opus/tools/images.mjs
import sharp from 'sharp';
const SRC = 'sites/elsistema/docs/photos/';
const OUT = 'sites/elsistema/concepts/opus/assets/';
const jobs = [
  ['afterschool-violins-and-cellos.jpg', 'hero-strings', [2000, 1000]],
  ['girl-paper-violin-delighted.jpg', 'paper-violin', [1000, 640]],
  ['preschool-drums-excited.jpg', 'preschool-drums', [1400, 800]],
  ['spring-concert-violins.jpg', 'spring-concert', [2000, 1000]],
  ['students-esc-shirts-group.jpg', 'esc-shirts', [1400, 800]],
  ['volunteers-outside-music-center.jpg', 'volunteers', [1400, 800]],
];
for (const [file, name, widths] of jobs) {
  for (const w of widths) {
    await sharp(SRC + file).resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 72 }).toFile(`${OUT}${name}-${w}.webp`);
  }
}
await sharp(SRC + 'brand/ElSistemaCOSiteLogo.png').resize({ height: 160 }).png({ compressionLevel: 9 }).toFile(OUT + 'esc-logo.png');
console.log('done');
