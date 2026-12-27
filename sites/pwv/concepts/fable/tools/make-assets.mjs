// Copies the photos this concept uses from sites/pwv/docs/photos into assets/
// as WebP, at their true size or smaller. Nothing is upscaled.
// Run from the repo root: node sites/pwv/concepts/fable/tools/make-assets.mjs
import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.resolve(here, '../../../docs/photos');
const out = path.resolve(here, '../assets');

const jobs = [
  // [source, output name, width, quality]
  ['restoration-team-cheering.jpg', 'restoration-team-cheering-830.webp', 830, 84],
  ['patrollers-talk-with-hiker.jpg', 'patrollers-talk-with-hiker-799.webp', 799, 82],
  ['crew-hillside-rock-steps.jpg', 'crew-hillside-rock-steps-1280.webp', 1280, 78],
  ['crew-hillside-rock-steps.jpg', 'crew-hillside-rock-steps-720.webp', 720, 78],
  ['group-hike-strip.jpg', 'group-hike-strip-1989.webp', 1989, 80],
  ['kids-in-nature-creek-talk.jpg', 'kids-in-nature-creek-talk-1024.webp', 1024, 80],
  ['kids-in-nature-creek-talk.jpg', 'kids-in-nature-creek-talk-640.webp', 640, 78],
  ['log-bridge-creek-wide.jpg', 'log-bridge-creek-1600.webp', 1600, 76],
  ['log-bridge-creek-wide.jpg', 'log-bridge-creek-900.webp', 900, 76],
];

for (const [file, name, width, quality] of jobs) {
  const info = await sharp(path.join(src, file))
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 6 })
    .toFile(path.join(out, name));
  console.log(name, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)} KB`);
}

const badge = await sharp(path.join(src, 'brand/pwv-badge.png'))
  .resize({ width: 240, withoutEnlargement: true })
  .webp({ quality: 92, alphaQuality: 100, effort: 6 })
  .toFile(path.join(out, 'pwv-badge-240.webp'));
console.log('pwv-badge-240.webp', `${badge.width}x${badge.height}`, `${Math.round(badge.size / 1024)} KB`);
