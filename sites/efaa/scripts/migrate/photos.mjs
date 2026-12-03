// Copies the chosen EFAA people photos from docs/crawl/photos/ (downloaded
// by scripts/photos.py from www.efaa.org on Dec 3, 2026) into src/assets/photos/
// at a maximum of 2000 px. Astro then makes the responsive AVIF/WebP sizes.
// Each photo's source URL and where EFAA used it is in docs/inventory.md, "Photos".
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../..');
const src = path.join(root, 'docs/crawl/photos');
const out = path.join(root, 'src/assets/photos');
fs.mkdirSync(out, { recursive: true });

export const CHOSEN = {
  'telma-and-children': '5343-Telma-scaled.jpg',
  'staff-outside': '5209-ACP_EFAA_1574-scaled.jpg',
  'que-jones-and-son': '3791-ACP_EFAA_1066-scaled.jpg',
  'johanna-ricardo-family': '5770-johanna13-DEFINITELY-USE-THIS-ONE-1.jpg',
  'johanna-ricardo-birthday': '5771-johanna5-DEFINITELY-USE-THIS-ONE.jpg',
  'robert': '5914-Robert-cover-story-scaled.jpg',
  'matt-and-rory': '5907-Rory-Matt-10-year-volunteer-anniversary-scaled.jpg',
  'beth-volunteer': '5345-Beth.jpg',
  'fhc-graduates-spring-2026': '11234-FHC-Spring-2026-Grads-1-scaled.jpg',
  'lights-of-december-2025': '11041-2025-12-13-17.42.03-scaled.jpg',
  'food-bank-volunteer-boxes': '5206-ACP_EFAA_0341-scaled.jpg',
  'food-bank-shopping': '5207-ACP_EFAA_0137-scaled.jpg',
  'lobby-welcome': '5217-ACP_EFAA_1413-1-scaled.jpg',
  'food-bank-stocking': '5218-ACP_EFAA_0364-1-scaled.jpg',
  'resource-navigator': '5208-ACP_EFAA_0078-scaled.jpg',
  'produce-volunteer': '2945-fullsizeoutput_1bf0-scaled.jpeg',
  'staff-2026': '9961-EFAA-Staff-Retreat-Group-2resize-scaled.jpg',
  'swing': '3716-ACP_EFAA_0959-scaled.jpg',
  'onek-portrait': '6094-EFAA_Stills_OneKCreative_May2022_10-scaled.jpg',
};

for (const [name, file] of Object.entries(CHOSEN)) {
  const from = fs.readdirSync(src).find((f) => f === file) ?? fs.readdirSync(src).find((f) => f.startsWith(file.split('-')[0] + '-'));
  if (!from) { console.error('missing', file); continue; }
  await sharp(path.join(src, from), { failOn: 'none' }).rotate().resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(out, name + '.jpg'));
  console.log(name, '<-', from);
}
