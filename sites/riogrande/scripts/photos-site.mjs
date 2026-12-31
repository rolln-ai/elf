#!/usr/bin/env node
// Makes the site's photo sizes from the vetted set in docs/photos/ (each opened at full size and checked for readable names first, docs/photos.md).
// Writes public/photos/<name>-<width>.webp and src/content/photos.json. Existing files are kept, so delete one to remake it.
import fs from 'node:fs';
import sharp from 'sharp';

const PHOTOS = 'docs/photos', OUT = 'public/photos';
const WIDTHS = [480, 800, 1200, 1600];
fs.mkdirSync(OUT, { recursive: true });
const manifest = {};
for (const f of fs.readdirSync(PHOTOS).filter((f) => f.endsWith('.webp')).sort()) {
  const name = f.slice(0, -5), src = `${PHOTOS}/${f}`;
  const { width, height } = await sharp(src).metadata();
  const sizes = WIDTHS.filter((w) => w <= width);
  if (!sizes.length || sizes[sizes.length - 1] < width) sizes.push(width);
  for (const w of sizes) {
    const dest = `${OUT}/${name}-${w}.webp`;
    if (!fs.existsSync(dest)) await sharp(src).resize(w).webp({ quality: 74 }).toFile(dest);
  }
  manifest[name] = { w: width, h: height, sizes };
}
fs.writeFileSync('src/content/photos.json', JSON.stringify(manifest, null, 1) + '\n');
console.log(`photos: ${Object.keys(manifest).length} photos.`);
