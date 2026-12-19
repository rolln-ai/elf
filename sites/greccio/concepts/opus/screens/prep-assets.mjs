// Resize Greccio's own photos into ./assets (run from repo root).
import { createRequire } from 'module';
const sharp = createRequire(process.cwd() + '/package.json')('sharp');
const src = 'sites/greccio/docs/photos/';
const out = 'sites/greccio/concepts/opus/assets/';
const jobs = [
  ['woman-smiling-outside-apartments.jpg', 2000],
  ['gordon-and-thea-at-home.jpg', 1600],
  ['resident-gardener-santa-fe-garden.jpg', 1600],
  ['food-pantry-volunteer-team.jpg', 1600],
  ['the-atrium-aerial-pikes-peak.jpg', 2000],
  ['jet-wing-flats-rendering.jpg', 1000],
  ['opening-day-1990s-porch-balloons.jpg', 975],
  ['adopt-a-family-wrapped-gifts.jpg', 900],
];
for (const [f, w] of jobs) {
  await sharp(src + f).resize({ width: w, withoutEnlargement: true }).webp({ quality: 74 }).toFile(out + f.replace('.jpg', '.webp'));
}
await sharp(src + 'brand/greccio-logo-fullcolor.png').resize({ width: 640 }).png({ compressionLevel: 9 }).toFile(out + 'greccio-logo.png');
console.log('done');
