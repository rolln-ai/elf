#!/usr/bin/env node
// Turn PWV's curated photos (docs/photos/*.jpg) into WebP files 480, 900, 1200, and 1600 px wide in public/photos/.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const src = 'docs/photos';
const out = 'public/photos';
fs.mkdirSync(out, { recursive: true });
const used = [
  'patrol-rock-wall-canyon', 'sawyers-big-log', 'wildflower-trail-hiker', 'bridge-little-beaver-finished', 'patrollers-talk-with-hiker',
  'public-workday-digging-wide', 'crew-setting-rocks', 'map-and-compass-class', 'spring-training-outdoors', 'patroller-in-meadow-wide',
  'mounted-patrol-pack-horses', 'rider-and-deer', 'log-bridge-creek-wide', 'crew-hillside-rock-steps', 'sawyer-cutting-downed-tree', 'raking-trail-burn-area',
  'kids-in-nature-stream-net', 'fireweed-after-burn', 'creek-tumbling-rocks-wide', 'group-in-meadow-wide', 'restoration-team-cheering',
  'trailhead-table-family', 'volunteers-climbing-trail', 'rawah-peaks-wide', 'crosscut-saw-by-river',
];
// Trim dark edges from the original files: [left, top, right, bottom] in pixels.
const trim = {};
const quality = {};
// First names on hard hats, softened in the copies the pages use: [left, top, width, height] in the original (docs/photos.md).
const blur = {
  'crosscut-saw-by-river': [[478, 20, 56, 26]], 'crew-setting-rocks': [[344, 205, 70, 40], [582, 358, 72, 40]], 'public-workday-digging-wide': [[414, 230, 106, 72], [676, 336, 106, 92]],
  'volunteers-climbing-trail': [[370, 74, 38, 26], [440, 74, 66, 46]], 'sawyer-cutting-downed-tree': [[98, 102, 42, 28]], 'restoration-team-cheering': [[720, 260, 54, 36]],
};
async function open(name, box) {
  const base = await sharp(path.join(src, `${name}.jpg`)).extract(box).png().toBuffer();
  const parts = await Promise.all((blur[name] ?? []).map(async ([left, top, width, height]) => {
    const mask = Buffer.from(`<svg width="${width}" height="${height}"><defs><radialGradient id="g"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`);
    return { input: await sharp(base).extract({ left, top, width, height }).blur(Math.max(4, height / 7)).ensureAlpha().composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer(), left, top };
  }));
  return sharp(base).composite(parts).png().toBuffer();
}
const sizes = {};
for (const f of used.map((n) => `${n}.jpg`)) {
  const name = f.replace(/\.jpg$/, '');
  const full = await sharp(path.join(src, f)).metadata();
  const [l, t, r, b] = trim[name] ?? [0, 0, 0, 0];
  const meta = { width: full.width - l - r, height: full.height - t - b };
  const picture = await open(name, { left: l, top: t, width: meta.width, height: meta.height });
  for (const w of [480, 900, 1200, 1600]) {
    if (w > 900 && w < 1600 && w >= meta.width) continue;
    const target = path.join(out, `${name}-${w}.webp`);
    if (!fs.existsSync(target)) {
      await sharp(picture).resize({ width: Math.min(w, meta.width) }).webp({ quality: quality[name] ?? 74, effort: 6 }).toFile(target);
    }
  }
  sizes[name] = { width: meta.width, height: meta.height };
}
fs.writeFileSync('src/content/photo-sizes.json', JSON.stringify(sizes, null, 2) + '\n');
console.log(`photos: ${Object.keys(sizes).length} photos in ${out}`);
