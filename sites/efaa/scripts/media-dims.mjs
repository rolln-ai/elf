// Writes src/lib/media-dims.json: width and height of every image under
// public/media/, so migrated content images get explicit dimensions (design
// review 12, Lighthouse "unsized images"). Run after adding images:
//   node scripts/media-dims.mjs
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dir = path.join(root, 'public/media');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const out = {};
for (const f of walk(dir).filter((f) => /\.(webp|jpe?g|png)$/i.test(f))) {
  const m = await sharp(f).metadata();
  out['/' + path.relative(path.join(root, 'public'), f).split(path.sep).join('/')] = [m.width, m.height];
}
fs.writeFileSync(path.join(root, 'src/lib/media-dims.json'), JSON.stringify(out));
console.log(Object.keys(out).length, 'images');
