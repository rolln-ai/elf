// Crops and resizes the photos this concept uses, from sites/servicios/docs/photos.
// Run from the repo root: node sites/servicios/concepts/fable/screens/photos.mjs
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.resolve(here, '../../../docs/photos');
const brand = path.resolve(here, '../../../docs/brand');
const out = path.resolve(here, '../img');

// name, source, crop [left, top, width, height], output widths
const jobs = [
  ['wall', 'building-santa-seal', [100, 30, 1620, 450], [1600]],
  ['wall-phone', 'building-santa-seal', [240, 30, 900, 450], [800]],
  ['door-main', 'bag-handoff-elder-2', [720, 0, 1066, 1333], [1066, 640]],
  ['door-sheridan', 'staff-hands-box-smiling', [560, 0, 1066, 1333], [1066, 640]],
  ['door-140', 'handshake-outside', [860, 0, 1066, 1333], [1066, 640]],
  ['door-commerce', 'mural-truck-comida-es-vida', [400, 0, 900, 1125], [900, 640]],
  ['door-pueblo', 'staff-yellow-shirts-building', [0, 0, 1066, 1333], [1066, 640]],
  ['march', 'march-since-1972', [60, 770, 1920, 500], [1600]],
  ['march-phone', 'march-since-1972', [420, 740, 1540, 550], [800]],
  ['tent', 'yellow-tent-booth', [0, 260, 2000, 800], [1600]],
  ['tent-phone', 'yellow-tent-booth', [380, 300, 1300, 867], [800]],
];

for (const [name, file, [left, top, width, height], widths] of jobs) {
  for (const w of widths) {
    const target = path.join(out, `${name}-${w}.webp`);
    await sharp(path.join(src, `${file}.webp`))
      .extract({ left, top, width, height })
      .resize({ width: Math.min(w, width) })
      .webp({ quality: 78 })
      .toFile(target);
  }
}
await sharp(path.join(brand, 'servicios-logo.png')).resize({ width: 240 }).webp({ lossless: true }).toFile(path.join(out, 'seal.webp'));
console.log('photos written to', out);
