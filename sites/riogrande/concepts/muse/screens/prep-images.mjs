// Copy and resize only the photos this concept uses, plus the logo.
// Run from the repo root: node sites/riogrande/concepts/muse/screens/prep-images.mjs
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const concept = path.resolve(here, '..');
const docs = path.resolve(concept, '../../docs');
const out = path.join(concept, 'img');
await mkdir(out, { recursive: true });

const photos = [
  'volunteers-planting-willows',
  'volunteers-bank-planting',
  'willow-planting-excavator',
  'canal-gate-crew',
  'beaver-dam-analog-2026',
  'water-leaders-guides',
  'staff-team-river-snow',
  'staff-seth-armentrout',
];

for (const name of photos) {
  const src = path.join(docs, 'photos', `${name}.webp`);
  for (const width of [1600, 800]) {
    const dest = path.join(out, `${name}-${width}.webp`);
    const info = await sharp(src)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(dest);
    console.log(dest, info.width + 'x' + info.height, Math.round(info.size / 1024) + 'KB');
  }
}

// Full logo lockup for the footer, and the waves alone for the header.
// The crop is taken from the org's own PNG. Nothing is redrawn.
const logo = path.join(docs, 'brand', 'rghrp-logo.png');
await sharp(logo).png().toFile(path.join(out, 'rghrp-logo.png'));
const meta = await sharp(logo).metadata();
console.log('logo', meta.width + 'x' + meta.height);
await sharp(logo)
  .extract({ left: 135, top: 248, width: 630, height: 88 })
  .png()
  .toFile(path.join(out, 'rghrp-waves.png'));
console.log('waves crop done');
