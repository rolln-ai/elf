#!/usr/bin/env node
// Makes the site's photo sizes from the vetted set in docs/photos/ and the portraits in docs/photo-pool/portraits/.
// Every source here was opened at full size and checked for readable names first (docs/photos.md).
import fs from 'node:fs';
import sharp from 'sharp';

const PHOTOS = 'docs/photos', OUT = 'public/photos', PEOPLE_IN = 'docs/photo-pool/portraits', PEOPLE = 'public/people';
const WIDTHS = [480, 800, 1200, 1600];
const manifest = {};
for (const f of fs.readdirSync(PHOTOS).filter((f) => f.endsWith('.webp'))) {
  const name = f.slice(0, -5), src = `${PHOTOS}/${f}`;
  const { width, height } = await sharp(src).metadata();
  const sizes = WIDTHS.filter((w) => w <= width);
  for (const w of sizes) {
    const dest = `${OUT}/${name}-${w}.webp`;
    if (!fs.existsSync(dest)) await sharp(src).resize(w).webp({ quality: 76 }).toFile(dest);
  }
  manifest[name] = { w: width, h: height, sizes };
}
fs.writeFileSync('src/content/photos.json', JSON.stringify(manifest, null, 1) + '\n');

// Portraits: square-ish crops are done in CSS; ship two sizes.
if (fs.existsSync(PEOPLE_IN)) {
  for (const f of fs.readdirSync(PEOPLE_IN)) {
    const name = f.replace(/\.\w+$/, ''), src = `${PEOPLE_IN}/${f}`;
    for (const w of [320, 640]) {
      const dest = `${PEOPLE}/${name}-${w}.webp`;
      if (!fs.existsSync(dest)) await sharp(src).resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(dest);
    }
  }
}
console.log(`photos: ${Object.keys(manifest).length} photos, ${fs.readdirSync(PEOPLE).length} portrait files.`);
