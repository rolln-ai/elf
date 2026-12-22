// Copies the photos the site uses from docs/photos (Bikes Together's own Wix
// uploads, saved at their original size during the kickoff crawl) into
// src/assets/photos as WebP sources, at most 1800 px on the long side, and
// the refurbished-bike shots into src/assets/bikes at most 800 px. Astro
// makes the AVIF and WebP sizes the pages serve from these. Run it again after
// adding a name to the list; it never fetches anything.
//   node scripts/photos.mjs
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
const PHOTOS = [
  'class-mac-teaching', 'people-repairing-bike', 'two-women-thumbs-up', 'class-student-at-stand', 'sun-valley-shop',
  'person-repairing-through-spokes', 'mechanic-through-spokes', 'tools-and-plants', 'as-is-bikes-sidewalk',
  'customer-laughing-parts-bins', 'shop-interior', 'wheel-rims', 'volunteer-with-wheel', 'class-around-stand',
  'toddler-trike-sidewalk', 'instructor-with-student', 'class-student-ii', 'gem-red-beanie-wheel', 'kids-arms-up-clinic',
  'two-at-blue-frame', 'kid-bmx-with-mechanic', 'class-circle-in-shop', 'juan-hub-lesson', 'history-park-hill-scrapbook-1',
  'tool-wall-pro', 'class-around-stand-home', 'class-student-through-wheel',
  'staff-steph-frances', 'staff-colin-alber', 'staff-molly-delandsheer', 'staff-lowen-pingenot', 'staff-kaylan-gray',
  'staff-charlotte-aycrigg', 'staff-jordan-van-wyck', 'staff-mac-liman', 'staff-laurie-allyn', 'staff-lili-rankova',
  'staff-jamal-reed', 'staff-ellen-viedt',
];
let n = 0;
for (const name of PHOTOS) {
  const out = `src/assets/photos/${name}.webp`;
  if (fs.existsSync(out)) continue;
  await sharp(`docs/photos/${name}.jpg`).rotate().resize(1800, 1800, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 78 }).toFile(out);
  n++;
}
for (const f of fs.readdirSync('docs/photos/refurb-bikes').filter((f) => f.endsWith('.jpg') && f !== '32660b0b.jpg')) {
  const out = `src/assets/bikes/${path.basename(f, '.jpg')}.webp`;
  if (fs.existsSync(out)) continue;
  await sharp(`docs/photos/refurb-bikes/${f}`).rotate().resize(800, 800, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 72 }).toFile(out);
  n++;
}
console.log(`photos: ${n} files written`);
