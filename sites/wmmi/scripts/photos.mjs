// Copies the photos the site uses into src/assets/photos as WebP sources, at
// most 2000 px on the long side, with no camera or place metadata. Astro makes
// the AVIF and WebP sizes the pages serve from these. Run it again after adding
// a name to a list; it never fetches anything.
//   node scripts/photos.mjs
//
// Sources, in order of preference:
//   concepts/opus/assets   Opus's own crops for "Post & Beam" (the buoyancy photo
//                          is cut inside the site's painted white edge there)
//   concepts/fable/assets  pass-inreach-girl-minerals.webp: the handwritten name
//                          tag is blurred on Fable's copy, and only that copy is used
//   docs/photos            WMMI's own uploads, saved during the kickoff crawl
//   docs/photos/extra      image files fetched for inner pages under the build
//                          brief's image rule (cdn.firespring.com, one at a time)
import sharp from 'sharp';
import fs from 'node:fs';

const OPUS = ['corliss-engine-hall', 'docent-kids-machine-hall', 'fluorescent-mineral-room', 'grounds-crew-chainsaws', 'reynolds-house', 'stamp-mill-tramway', 'steam-camp-buoyancy'];
const DOCS = [
  'american-mineralogist-spines', 'band-western-saloon-night', 'black-steam-engine', 'boiler-and-belt-engine', 'carbide-lamps',
  'cfi-steam-shovel', 'corliss-engine-hall-wide', 'corliss-flywheel', 'corliss-governor-gauges', 'cornwall-pumping-engine',
  'engine-and-mural', 'engine-crosshead-detail', 'fluorescent-minerals-close', 'gold-panning-hands', 'gray-steam-pump',
  'homeschool-surveying-campus', 'kids-gold-panning-trough', 'mine-drift', 'mine-drift-2', 'mine-locomotive', 'miners-lamps-shelf',
  'morning-glory-hoist', 'museum-library', 'ore-cars-3664', 'osgood-steam-shovel-1920', 'red-generator', 'reynolds-dining-room',
  'saloon-night-card-table', 'stamp-mill-stairs', 'steam-camp-glass', 'tank-engine-indoors', 'three-at-saloon-bar',
  'usgs-annual-reports', 'volunteer-electronics-table', 'yellow-dozer',
];
// Crops cut from one of the photos above, as fractions of its height. The home
// page's lead photo drops the rafters above the guide's cap, so the guide's and
// the children's faces sit high in the crop and show on a laptop's first screen
// (design review D2). The full frame stays for the Volunteer page.
const CROPS = [{ name: 'docent-kids-hall-crop', from: 'docent-kids-machine-hall', top: 220 / 825 }];
const out = (name) => `src/assets/photos/${name}.webp`;
const write = (input, name) => sharp(input).rotate().resize(2000, 2000, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 80 }).toFile(out(name));
fs.mkdirSync('src/assets/photos', { recursive: true });
let n = 0;
for (const name of OPUS) if (!fs.existsSync(out(name))) { await write(`concepts/opus/assets/${name}.webp`, name); n++; }
if (!fs.existsSync(out('inreach-girl-minerals'))) { await write('concepts/fable/assets/pass-inreach-girl-minerals.webp', 'inreach-girl-minerals'); n++; }
for (const name of DOCS) if (!fs.existsSync(out(name))) { await write(`docs/photos/${name}.jpg`, name); n++; }
for (const c of CROPS) if (!fs.existsSync(out(c.name))) {
  const src = out(c.from);
  const { width, height } = await sharp(src).metadata();
  const top = Math.round(height * c.top);
  await sharp(src).extract({ left: 0, top, width, height: height - top }).webp({ quality: 82 }).toFile(out(c.name));
  n++;
}
if (fs.existsSync('docs/photos/extra')) {
  for (const f of fs.readdirSync('docs/photos/extra').filter((f) => /\.(jpe?g|png)$/i.test(f))) {
    const name = f.replace(/\.\w+$/, '');
    if (!fs.existsSync(out(name))) { await write(`docs/photos/extra/${f}`, name); n++; }
  }
}
console.log(`photos: ${n} files written`);
