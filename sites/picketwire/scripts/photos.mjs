#!/usr/bin/env node
// Turns Picketwire's photos (docs/photos/) into three WebP sizes in public/photos/, and records their shapes.
import fs from 'node:fs';
import sharp from 'sharp';
const NAMES = ['stage-innkeepers-lamplight', 'stage-tricorn-top-hat-trio', 'stage-young-man-red-flag', 'stage-woman-in-cap', 'putting-up-the-sign-tall', 'rehearsal-facing-red-seats', 'auditorium-from-balcony-trusses', 'orchestra-pit-two-pianists', 'cast-first-rehearsal-young-company', 'portrait-leather-chair-01', 'portrait-leather-chair-09', 'portrait-leather-chair-13', 'portrait-leather-chair-11', 'portrait-by-the-mantel-07'];
const OLD = { 'bermuda-1': 'cast-pirates-and-passengers-group', 'christmas-story-1': 'stage-leg-lamp', 'christmas-story-2': 'stage-living-room-family', 'footloose-1': 'stage-three-dancers-blue-light', 'les-mis-1': 'stage-ballroom-teal-gown', 'les-mis-2': 'stage-three-holding-hands-ensemble', 'les-mis-3': 'stage-ensemble-aprons-line', 'les-mis-4': 'stage-ensemble-blue-kerchiefs', 'les-mis-5': 'stage-singer-garden-gate', 'les-mis-6': 'stage-crowd-on-steps', 'matilda-1': 'cast-first-rehearsal-young-company', 'wisdom-1': 'stage-bw-woman-with-book', 'wisdom-2': 'stage-bw-two-women-seated' };
const sizes = {};
fs.rmSync('public/photos', { recursive: true, force: true }); fs.mkdirSync('public/photos', { recursive: true });
await Promise.all([...NAMES.map((n) => [n, n]), ...Object.entries(OLD)].map(async ([out, src]) => {
  const img = sharp(`docs/photos/${src}.jpg`), { width } = await img.metadata();
  for (const [tag, w] of [['', 1600], ['-m', 960], ['-s', 480]]) {
    const info = await img.clone().resize({ width: Math.min(w, width) }).webp({ quality: 78 }).toFile(`public/photos/${out}${tag}.webp`);
    if (!tag) sizes[out] = { w: info.width, h: info.height };
  }
}));
fs.writeFileSync('src/content/photo-sizes.json', JSON.stringify(sizes, null, 1) + '\n');
console.log(`${Object.keys(sizes).length} photos`);
