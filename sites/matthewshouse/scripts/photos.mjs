// Copy the chosen photos from docs/photos/_raw (see fetch-photos.mjs) into
// docs/photos with descriptive names, auto-rotated, at most 2400 px on the long
// edge, JPEG q82 (logos stay PNG in photos/brand/). Writes photos/_photos.json
// with each file's source URL, pages, and the site's own alt or file name.
// Run from the repo root: node sites/farmtotable/scripts/photos.mjs
import sharp from 'sharp';
import fs from 'node:fs';
const RAW = 'sites/farmtotable/docs/photos/_raw/', OUT = 'sites/farmtotable/docs/photos/';
const man = JSON.parse(fs.readFileSync(RAW + '_manifest.json', 'utf8'));
const pick = {
  '005': 'farmer-on-old-red-tractor', '006': 'tj-beside-new-red-tractor', '007': 'cabbage-field-blue-sky',
  '008': 'crew-in-field-under-mountains', '009': 'tj-shows-volunteers-broccoli', '010': 'volunteers-packing-cabbage-bins',
  '012': 'chamber-ribbon-cutting-banner', '013': 'harvest-crew-red-tractor-peaks', '014': 'cabbages-in-harvest-box',
  '015': 'volunteer-cutting-cabbage', '016': 'red-tractor-broccoli-rows', '017': 'hands-holding-broccoli-crowns',
  '018': 'broccoli-harvest-snowy-peak', '019': 'tj-greenhouse-seedling-tray', '021': 'tj-crouching-in-broccoli',
  '022': 'cabbage-rows-30-years-text', '025': 'volunteer-holding-yellow-squash', '027': 'greenhouse-seedling-benches',
  '032': 'janie-allen-volunteer', '033': 'james-oberheide-squash-crate', '034': 'hands-transplanting-seedlings',
  '039': 'transplanter-crew-1', '041': 'community-action-fair-table', '042': 'red-tractor-cabbage-field',
  '043': 'young-corn-rows-mountains', '044': 'volunteer-driving-red-tractor', '045': 'transplanter-crew-2',
  '046': 'transplanter-crew-3', '047': 'transplanter-crew-4', '048': 'volunteer-loading-red-trailer',
  '049': 'woman-holding-cabbage', '050': 'volunteer-with-produce-basket', '051': 'allison-groom',
  '053': 'frank-haas-volunteer', '086': 'new-tractor-2010s', '091': 'earth-to-table-dinner-hall',
  '092': 'earth-to-table-guests-laughing', '094': 'earth-to-table-table', '096': 'earth-to-table-buffet-line',
  '098': 'earth-to-table-auction', '108': 'acorn-squash-bin-mountains', '109': 'broccoli-crowns-pile',
  '110': 'volunteer-harvesting-cabbage', '112': 'farm-sunset-title-text', '116': 'cabbage-head-closeup',
  '123': 'man-with-yellow-squash-trailer', '124': 'volunteers-harvest-poster-text', '131': 'kelly-church',
  '132': 'leslee-alexander', '133': 'dan-mackeben', '134': 'patricia-murphy', '135': 'tory-stephens',
  '136': 'patric-hardin-broccoli',
};
const brand = { '004': 'logo-seal', '114': 'harvest-circle-logo' };
fs.mkdirSync(OUT + 'brand', { recursive: true });
const out = [];
for (const m of man) {
  if (!m.file) continue;
  const id = m.id;
  const base = { id, src: m.src, pages: m.pages.map((p) => p.replace('https://www.coloradofarmtotable.org', '') || '/'), siteAlt: m.alt || '' };
  if (brand[id]) {
    const f = `brand/${brand[id]}.png`;
    const info = await sharp(RAW + m.file).resize({ width: 1600, withoutEnlargement: true }).png().toFile(OUT + f);
    out.push({ file: f, width: info.width, height: info.height, ...base });
  } else if (pick[id]) {
    const f = `${pick[id]}.jpg`;
    const meta = await sharp(RAW + m.file, { failOn: 'none' }).metadata();
    const info = await sharp(RAW + m.file, { failOn: 'none' }).rotate().resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true }).flatten({ background: '#ffffff' }).jpeg({ quality: 82, mozjpeg: true }).toFile(OUT + f);
    out.push({ file: f, width: info.width, height: info.height, original: `${meta.width}x${meta.height}`, ...base });
  }
}
fs.writeFileSync(OUT + '_photos.json', JSON.stringify(out, null, 2));
console.log('photos', out.length);
