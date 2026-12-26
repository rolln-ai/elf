#!/usr/bin/env node
// Turn Posada's curated photos (docs/photos/*.jpg) into WebP files 480, 900, 1200, and 1600 px wide in public/photos/.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const src = 'docs/photos';
const out = 'public/photos';
fs.mkdirSync(out, { recursive: true });
// Only the photos the pages use. The home page's own crops (public/photos/*-<width>.webp) were made for its lineups.
const used = [
  'fair-pointing-the-way', 'elko-cottage-porch', 'renovated-kitchen', 'patio-adirondack-chairs', 'patio-garden-umbrella',
  'mural-butterflies-wall', 'shared-living-room', 'rio-sacramento-apartments', 'brick-fourplex', 'castle-royal-units',
  'sunset-senior-lawn-gazebo', 'apartments-gated-trees', 'stand-down-clothing-room', 'fair-smiling-pair',
  'fair-haircut-kids-table', 'fair-haircut-under-trees', 'fair-food-volunteers', 'fair-haircut-young-barber', 'fair-grill-apron', 'staff-group-holding-bowls',
];
// Two photos carry dark edges or corners from the original files. Trim them: [left, top, right, bottom] in pixels.
const trim = { 'staff-group-holding-bowls': [12, 0, 16, 0], 'fair-food-volunteers': [0, 14, 40, 99] };
// Leaves, stone, and wood grain make these files heavy, so they get a little more compression.
const quality = { 'elko-cottage-porch': 50, 'patio-adirondack-chairs': 60, 'fair-grill-apron': 60 };
const sizes = {};
for (const f of used.map((n) => `${n}.jpg`)) {
  const name = f.replace(/\.jpg$/, '');
  const full = await sharp(path.join(src, f)).metadata();
  const [l, t, r, b] = trim[name] ?? [0, 0, 0, 0];
  const meta = { width: full.width - l - r, height: full.height - t - b };
  for (const w of [480, 900, 1200, 1600]) {
    if (w > 900 && w < 1600 && w >= meta.width) continue;
    const target = path.join(out, `${name}-${w}.webp`);
    if (!fs.existsSync(target)) {
      await sharp(path.join(src, f)).extract({ left: l, top: t, width: meta.width, height: meta.height }).resize({ width: Math.min(w, meta.width) }).webp({ quality: quality[name] ?? 74, effort: 6 }).toFile(target);
    }
  }
  sizes[name] = { width: meta.width, height: meta.height };
}
fs.writeFileSync('src/content/photo-sizes.json', JSON.stringify(sizes, null, 2) + '\n');
console.log(`photos: ${Object.keys(sizes).length} photos in ${out}`);
