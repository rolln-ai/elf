// Crops and resizes the photos this concept uses, from sites/riogrande/docs/photos.
// Run from the repo root: timeout 120 node sites/riogrande/concepts/fable/screens/photos.mjs
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.resolve(here, '../../../docs/photos');
const brand = path.resolve(here, '../../../docs/brand');
const out = path.resolve(here, '../img');

// name, source, crop [left, top, width, height], output widths
const jobs = [
  ['lead', 'willow-planting-excavator', [0, 60, 1600, 960], [1600, 800]],
  ['lead-strip', 'willow-planting-excavator', [470, 300, 1130, 470], [1130, 800]],
  // The one real pair. Both are cut to 3:2 with the horizon at the same height.
  ['bank-before', 'streambank-before', [0, 0, 1600, 1067], [1600, 800]],
  ['bank-2022', 'streambank-after', [0, 50, 1600, 1067], [1600, 800]],
  ['diversion', 'diversion-whitewater', [0, 0, 1600, 900], [1600, 800]],
  ['trash', 'trash-removal-tires', [0, 60, 1600, 1000], [1600, 800]],
  ['burned', 'burned-forest-west-fork', [0, 0, 1000, 667], [1000, 640]],
  ['beaver-structure', 'beaver-dam-analog-2026', [0, 60, 1280, 853], [1280, 640]],
  ['canal-dam', 'diversion-tour', [0, 330, 1600, 870], [1600, 800]],
  ['restored-reach', 'golden-cottonwoods-wide', [0, 130, 1600, 640], [1600]],
  ['restored-reach-phone', 'golden-cottonwoods-wide', [560, 60, 1040, 780], [800]],
  ['dozer', 'dozer-bank-shaping', [0, 40, 1600, 1000], [1600, 800]],
  ['volunteers', 'volunteers-planting-willows', [0, 0, 1600, 1063], [1600, 800]],
  ['daniel-boyes', 'staff-daniel-boyes', [470, 60, 1000, 1000], [480, 240]],
];

for (const [name, file, [left, top, width, height], widths] of jobs) {
  for (const w of widths) {
    await sharp(path.join(src, `${file}.webp`))
      .extract({ left, top, width, height })
      .resize({ width: Math.min(w, width) })
      .webp({ quality: 76 })
      .toFile(path.join(out, `${name}-${w}.webp`));
  }
}

// The logo is never redrawn. The header uses a straight crop of its three waves, with the four
// corners where the arched words poke into the crop painted white. The footer uses the whole lockup.
const white = (left, top, width, height) => ({
  input: { create: { width, height, channels: 3, background: '#ffffff' } }, left, top,
});
const waves = await sharp(path.join(brand, 'rghrp-logo.png'))
  .extract({ left: 90, top: 215, width: 690, height: 150 })
  .composite([white(0, 0, 112, 36), white(630, 0, 60, 30), white(0, 98, 90, 52), white(610, 126, 80, 24)])
  .png().toBuffer();
await sharp(waves).trim().resize({ width: 320 }).webp({ lossless: true }).toFile(path.join(out, 'logo-waves.webp'));
await sharp(path.join(brand, 'rghrp-logo.png')).trim().resize({ width: 520 }).webp({ lossless: true }).toFile(path.join(out, 'logo-lockup.webp'));
console.log('photos written to', out);
