// Poster art for the current shows: a two-ink print cut from each show's own
// flyer or artwork, as LAC published it. A show with no art key in
// src/content/settings/shows.json prints as a type-only poster instead.
// Output: public/print/poster-<key>-<640|320>.<avif|webp>, 4:3.
// usage (from sites/lakewoodarts): node scripts/posters.mjs
import sharp from 'sharp';
import { duotone, INK } from './lib-print.mjs';

const M = 'public/media/';
const OUT = 'public/print/';
// key: one or two panels. Each panel is [file, crop in source pixels, mid ink].
const POSTERS = {
  // the dot and vase tiles from LAC's Handmade Gift Market flyer
  market: [['f62e306c-market-flyer.webp', { left: 0, top: 322, width: 700, height: 276 }, INK.verm]],
  // Aaron Edward Bradley's boardwalk and Gene Barber's heron, from the Community Walls show
  walls: [
    ['c86f82a5-balmeddie-bridge-8x12-metal-35-00.webp', { left: 100, top: 300, width: 610, height: 780 }, INK.sky],
    ['8a5671db-gene-barber-blue-heron-reflections-metal-print-1.webp', { left: 40, top: 0, width: 540, height: 697 }, INK.sky],
  ],
  // the poured-paint artwork on LAC's Artist's Choice banner
  choice: [['11a7330e-artist-choicebanner.webp', { left: 652, top: 318, width: 318, height: 212 }, INK.verm]],
};

for (const [key, panels] of Object.entries(POSTERS)) {
  for (const w of [640, 320]) {
    const h = Math.round((w * 3) / 4);
    const pw = Math.round(w / panels.length);
    const parts = [];
    for (const [i, [file, crop, mid]] of panels.entries()) {
      const src = await sharp(M + file).extract(crop).toBuffer();
      const d = await duotone(src, { width: i === panels.length - 1 ? w - pw * i : pw, height: h, mid });
      parts.push({ input: await d.png().toBuffer(), left: pw * i, top: 0 });
    }
    const img = sharp({ create: { width: w, height: h, channels: 3, background: INK.paper } }).composite(parts);
    const buf = await img.png().toBuffer();
    await sharp(buf).avif({ quality: 56 }).toFile(`${OUT}poster-${key}-${w}.avif`);
    await sharp(buf).webp({ quality: 74 }).toFile(`${OUT}poster-${key}-${w}.webp`);
  }
}
console.log(Object.keys(POSTERS).length, 'posters');
