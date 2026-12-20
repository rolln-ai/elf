// Builds the concept's images from sites/farmtotable/docs/photos.
// Run from the repo root: node sites/farmtotable/concepts/fable-alt/tools/build-assets.mjs
// Photos come in two sizes only: walls (full width of the page) and chips (the size of a word).
import sharp from 'sharp';
import fs from 'node:fs';

const P = 'sites/farmtotable/docs/photos';
const OUT = 'sites/farmtotable/concepts/fable-alt/assets';
fs.mkdirSync(OUT, { recursive: true });

// Walls: [key, source, extract {left, top, width, height} or null for the whole photo]
const walls = [
  ['wall-harvest', 'harvest-crew-red-tractor-peaks.jpg', { left: 0, top: 330, width: 2400, height: 1050 }],
  ['wall-tote', 'cabbages-in-harvest-box.jpg', null],
  ['wall-tractor', 'farmer-on-old-red-tractor.jpg', { left: 0, top: 800, width: 2400, height: 1600 }],
  ['wall-broccoli', 'broccoli-harvest-snowy-peak.jpg', null],
  ['wall-field', 'crew-in-field-under-mountains.jpg', { left: 0, top: 300, width: 2400, height: 1400 }],
];
for (const [key, src, ex] of walls) {
  let img = sharp(`${P}/${src}`).rotate();
  if (ex) img = img.extract(ex);
  const buf = await img.toBuffer();
  for (const w of [2000, 1000]) {
    const info = await sharp(buf).resize({ width: w }).webp({ quality: w === 2000 ? 74 : 72 }).toFile(`${OUT}/${key}-${w}.webp`);
    console.log(key, `${info.width}x${info.height}`, Math.round(info.size / 1024) + ' KB');
  }
}

// Chips: 480x288 (5:3), cropped to the thing the word beside them names.
const chips = [
  ['chip-seedling', 'hands-transplanting-seedlings.jpg', { left: 560, top: 430, width: 1500, height: 900 }],
  ['chip-broccoli', 'broccoli-crowns-pile.jpg', { left: 0, top: 300, width: 890, height: 534 }],
  ['chip-cabbage', 'cabbage-head-closeup.jpg', { left: 0, top: 230, width: 576, height: 346 }],
  ['chip-new-tractor', 'tj-beside-new-red-tractor.jpg', { left: 200, top: 40, width: 440, height: 264 }],
  ['chip-tj', 'tj-greenhouse-seedling-tray.jpg', { left: 110, top: 50, width: 440, height: 264 }],
  ['chip-cutting', 'volunteer-harvesting-cabbage.jpg', { left: 0, top: 30, width: 776, height: 466 }],
  ['chip-squash', 'acorn-squash-bin-mountains.jpg', { left: 0, top: 730, width: 1751, height: 1051 }],
];
for (const [key, src, ex] of chips) {
  const info = await sharp(`${P}/${src}`).rotate().extract(ex).resize(480, 288, { fit: 'cover' }).webp({ quality: 78 }).toFile(`${OUT}/${key}.webp`);
  console.log(key, `${info.width}x${info.height}`, Math.round(info.size / 1024) + ' KB');
}

// Seal: the PNG is transparent outside the ring and has small holes in the field rows.
// Put Green Field behind the ring so the holes don't show the page color, and save small.
const trimmed = await sharp(`${P}/brand/logo-seal.png`).trim().resize({ width: 360 }).png().toBuffer();
const tm = await sharp(trimmed).metadata();
const back = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${tm.width}" height="${tm.height}"><ellipse cx="${tm.width / 2}" cy="${tm.height / 2}" rx="${tm.width / 2 - 8}" ry="${tm.height / 2 - 8}" fill="#006A3A"/></svg>`);
const seal = await sharp(back).composite([{ input: trimmed }]).webp({ quality: 90, alphaQuality: 100 }).toFile(`${OUT}/seal.webp`);
console.log('seal', `${seal.width}x${seal.height}`, Math.round(seal.size / 1024) + ' KB');
