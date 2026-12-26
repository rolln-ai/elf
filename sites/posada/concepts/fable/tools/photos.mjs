// Crops and compresses the photos this concept uses, from sites/posada/docs/photos/ into assets/.
// Run from the repo root: node sites/posada/concepts/fable/tools/photos.mjs
// Every crop keeps the whole group in frame. Nobody is cut out of a photo they stand in.
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(path.join(process.env.ELF_ROOT || process.cwd(), 'package.json'));
const sharp = require('sharp');

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.resolve(here, '../../../docs/photos');
const out = path.resolve(here, '../assets');

// left, top, width, and height are in source pixels. widths are the output widths.
const jobs = [
  // Lead photo: the family of seven, hats to boots, 8:5.
  { file: 'family-winter-coats-subaru.jpg', name: 'family-winter-coats', crop: [0, 110, 2400, 1500], widths: [2000, 1000], q: 74 },
  // The fair lineup: 6, 3, and 3 columns at one height (6:5, 3:5, 3:5).
  { file: 'fair-grill-crew.jpg', name: 'fair-grill-crew', crop: [0, 0, 1920, 1600], widths: [1200, 700], q: 72 },
  { file: 'fair-haircut-sangre-tent.jpg', name: 'fair-haircut-tent', crop: [0, 0, 1440, 2400], widths: [720], q: 72 },
  { file: 'fair-haircut-under-trees.jpg', name: 'fair-haircut-trees', crop: [590, 0, 960, 1600], widths: [720], q: 72 },
  // The homes lineup: 5, 3, and 4 columns at one height.
  { file: 'rio-sacramento-apartments.jpg', name: 'rio-sacramento', crop: [6, 0, 833, 633], widths: [833], q: 78 },
  { file: 'castle-royal-units.jpg', name: 'castle-royal', crop: [330, 0, 500, 633], widths: [500], q: 78 },
  { file: 'sunset-senior-lawn-gazebo.jpg', name: 'sunset-senior', crop: [150, 0, 666, 633], widths: [666], q: 78 },
  // Beside the programs: a row of chairs on a patio, 5:4.
  { file: 'patio-adirondack-chairs.jpg', name: 'patio-chairs', crop: [0, 620, 1800, 1440], widths: [1000], q: 72 },
  // Get Involved: donated clothing and the Posada banner.
  { file: 'stand-down-clothing-room.jpg', name: 'clothing-room', crop: [240, 120, 1680, 1680], widths: [1200, 700], q: 72 },
];

for (const j of jobs) {
  const [left, top, width, height] = j.crop;
  for (const w of j.widths) {
    const target = path.join(out, `${j.name}-${w}.webp`);
    const info = await sharp(path.join(src, j.file))
      .extract({ left, top, width, height })
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: j.q, effort: 6 })
      .toFile(target);
    console.log(`${j.name}-${w}.webp ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)} KB`);
  }
}

// Logo: trim the empty canvas, keep the transparent ground.
for (const [file, name] of [['logo-horizontal-color.png', 'posada-logo']]) {
  const info = await sharp(path.join(src, 'brand', file)).trim().resize({ width: 640 }).png({ compressionLevel: 9 }).toFile(path.join(out, `${name}.png`));
  console.log(`${name}.png ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)} KB`);
}
