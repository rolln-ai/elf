// Resize and compress the photos this concept uses. Run from the repo root:
//   node sites/greccio/concepts/fable-alt/screens/prep-assets.mjs
import sharp from 'sharp';
const src = 'sites/greccio/docs/photos/';
const out = 'sites/greccio/concepts/fable-alt/assets/';
const jobs = [
  ['leasing-meeting-greccio-office.jpg', 1400],
  ['the-atrium-aerial-pikes-peak.jpg', 2000],
  ['valley-view-place-woodland-park.jpg', 1600],
  ['valley-view-teller-county-snow.jpg', 1600],
  ['food-pantry-volunteer-team.jpg', 1600],
  ['gordon-sorting-eggs-at-pantry.jpg', 1200],
  ['opening-day-1990s-porch-balloons.jpg', 900],
  ['gordon-and-thea-at-home.jpg', 1600],
];
for (const [file, width] of jobs) {
  const name = file.replace('.jpg', '.webp');
  const info = await sharp(src + file).resize({ width, withoutEnlargement: true }).webp({ quality: 76 }).toFile(out + name);
  console.log(name, info.width + 'x' + info.height, Math.round(info.size / 1024) + ' KB');
}
const logo = await sharp(src + 'brand/greccio-logo-fullcolor.png').resize({ width: 640 }).png({ compressionLevel: 9 }).toFile(out + 'greccio-logo.png');
console.log('greccio-logo.png', logo.width + 'x' + logo.height, Math.round(logo.size / 1024) + ' KB');
