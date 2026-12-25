#!/usr/bin/env node
// Turn Manna's curated photos (docs/photos/*.jpg) into 900 px and 1600 px WebP files in public/photos/.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const src = 'docs/photos';
const out = 'public/photos';
fs.mkdirSync(out, { recursive: true });
const sizes = {};
for (const f of fs.readdirSync(src).filter((n) => n.endsWith('.jpg'))) {
  const name = f.replace(/\.jpg$/, '');
  const meta = await sharp(path.join(src, f)).metadata();
  for (const w of [900, 1600]) {
    const target = path.join(out, `${name}-${w}.webp`);
    if (!fs.existsSync(target)) {
      await sharp(path.join(src, f)).rotate().resize({ width: Math.min(w, meta.width) }).webp({ quality: 74 }).toFile(target);
    }
  }
  sizes[name] = { width: meta.width, height: meta.height };
}
fs.writeFileSync('src/content/photo-sizes.json', JSON.stringify(sizes, null, 2) + '\n');
console.log(`photos: ${Object.keys(sizes).length} photos in ${out}`);
