// Prints LAC's photos the way the site shows them (see scripts/lib-print.mjs).
//   hero prints: a four-ink composite plus one image per ink plate, for the press
//   section photos: a two-ink print and the same crop in full color (shown on request)
// Output goes to public/print/ and the sizes to src/lib/prints.json.
// usage (from sites/lakewoodarts): node scripts/prints.mjs
import fs from 'node:fs';
import sharp from 'sharp';
import { separate, composite, plateRGB, duotone, INK } from './lib-print.mjs';

const SRC = 'src/assets/photos';
const OUT = 'public/print';
fs.mkdirSync(OUT, { recursive: true });
const manifest = {};

// name, file, crop position (sharp `position`), sizes are [w, h] at 2x and 1x
const HERO = [
  ['easel', 'easel.jpg', 'top'],
  ['class', 'family.jpg', 'centre'],
  ['studio', 'barb.jpg', 'right'],
  ['visit', 'two.jpg', 'centre'],
];
for (const [name, file, position] of HERO) {
  for (const [w, h] of [[912, 1120], [456, 560]]) {
    const sep = await separate(`${SRC}/${file}`, { width: w, height: h, position });
    await composite(sep).avif({ quality: 58 }).toFile(`${OUT}/${name}-full-${w}.avif`);
    await composite(sep).webp({ quality: 76 }).toFile(`${OUT}/${name}-full-${w}.webp`);
    for (const ink of ['sky', 'verm', 'sun', 'teal']) await plateRGB(sep, ink).webp({ quality: 72 }).toFile(`${OUT}/${name}-p-${ink}-${w}.webp`);
  }
  manifest[name] = { w: 912, h: 1120, kind: 'hero' };
}

// name, file, [w, h] at 2x, position, inks for the two-ink print
const DUO = [
  ['family', 'family.jpg', [1240, 860], 'centre'],
  ['printer', 'printer.jpg', [900, 1100], 'top'],
  ['barb', 'barb.jpg', [1100, 860], 'right'],
  ['two', 'two.jpg', [900, 1100], 'centre'],
  ['easel', 'easel.jpg', [900, 1100], 'top'],
  ['kitchen', 'kitchen.jpg', [960, 720], 'centre'],
  ['group', 'group.jpg', [960, 720], 'centre'],
  ['hardhats', 'hardhats.jpg', [1100, 825], 'centre'],
  ['three', 'three.jpg', [500, 278], 'centre'],
  ['exterior', 'exterior.jpg', [1240, 828], 'centre', [INK.sky, INK.teal]],
  ['gallery1', 'gallery1.jpg', [1240, 828], 'centre', [INK.sky, INK.teal]],
  ['gallery2', 'gallery2.jpg', [1240, 828], 'centre', [INK.sky, INK.teal]],
  ['panels', 'panels.jpg', [1240, 786], 'centre', [INK.sky, INK.teal]],
];
for (const [name, file, [w, h], position, inks] of DUO) {
  for (const s of [1, 0.5]) {
    const ww = Math.round(w * s), hh = Math.round(h * s);
    const opts = { width: ww, height: hh, position, ...(inks ? { mid: inks[0], shadow: inks[1] } : {}) };
    const d = await duotone(`${SRC}/${file}`, opts);
    await d.clone().avif({ quality: 56 }).toFile(`${OUT}/${name}-duo-${ww}.avif`);
    await d.clone().webp({ quality: 74 }).toFile(`${OUT}/${name}-duo-${ww}.webp`);
    await sharp(`${SRC}/${file}`).rotate().resize(ww, hh, { fit: 'cover', position }).webp({ quality: 74 }).toFile(`${OUT}/${name}-color-${ww}.webp`);
  }
  manifest[name + '-duo'] = { w, h, kind: 'duo' };
}
fs.writeFileSync('src/lib/prints.json', JSON.stringify(manifest, null, 1) + '\n');
console.log(Object.keys(manifest).length, 'prints');
