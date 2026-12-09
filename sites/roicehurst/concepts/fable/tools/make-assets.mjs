// Builds the concept's images from the shared photo folder.
// Run from the repo root: node sites/roicehurst/concepts/fable/tools/make-assets.mjs
// Each pair photo is cropped so the gap between the person and the pet sits at exactly 50% of the width.
import sharp from 'sharp';
import fs from 'node:fs';

const src = 'sites/roicehurst/docs/photos/';
const out = 'sites/roicehurst/concepts/fable/assets/';
fs.mkdirSync(out, { recursive: true });

// seam: where the person ends and the pet begins, as a fraction of the source width.
// half: how much of the source width to keep on each side of the seam. top/bottom: vertical crop.
const pairs = [
  { name: 'killian-and-cypher', file: 'staff-killian-odom-and-cypher.jpg', seam: 0.585, half: 0.415, top: 0.03, bottom: 0.74, widths: [2200, 1100] },
  { name: 'amber-and-big-rufus', file: 'staff-amber-dawson-and-big-rufus.jpg', seam: 0.445, half: 0.42, top: 0.0, bottom: 1.0, widths: [1300, 760] },
  { name: 'caitlyn-and-spoinkey', file: 'staff-caitlyn-murphy-and-spoinkey.jpg', seam: 0.592, half: 0.405, top: 0.02, bottom: 1.0, widths: [1300, 760] },
  { name: 'leigh-and-rune', file: 'staff-leigh-ashman-and-rune-2400.jpg', seam: 0.555, half: 0.44, top: 0.02, bottom: 1.0, widths: [1300, 760] },
  { name: 'volunteer-and-dog', file: 'volunteer-girl-and-dog-at-kiddie-pool.jpg', seam: 0.55, half: 0.44, top: 0.0, bottom: 0.97, widths: [1300, 760] },
];

for (const p of pairs) {
  const meta = await sharp(src + p.file).metadata();
  const left = Math.round((p.seam - p.half) * meta.width);
  const width = Math.round(p.half * 2 * meta.width);
  const top = Math.round(p.top * meta.height);
  const height = Math.round((p.bottom - p.top) * meta.height);
  for (const w of p.widths) {
    const target = Math.min(w, width);
    const info = await sharp(src + p.file)
      .extract({ left, top, width, height })
      .resize({ width: target })
      .webp({ quality: 78 })
      .toFile(`${out}${p.name}-${w}.webp`);
    console.log(p.name, w, `${info.width}x${info.height}`, Math.round(info.size / 1024) + ' KB');
  }
}

// Whole photos (no seam).
const whole = [
  { name: 'pancake-and-adopter', file: 'happytails-pancake-and-adopter.jpg', width: 640 },
  { name: 'shelter-front-entrance', file: 'campus-shelter-front-entrance.jpg', width: 2200, crop: { top: 0.2, bottom: 0.9 } },
  { name: 'shelter-front-entrance', file: 'campus-shelter-front-entrance.jpg', width: 1000, suffix: '-1000', crop: { top: 0.14, bottom: 0.92, left: 0.14, right: 0.86 } },
];
for (const p of whole) {
  const meta = await sharp(src + p.file).metadata();
  let img = sharp(src + p.file);
  if (p.crop) {
    const left = Math.round((p.crop.left ?? 0) * meta.width);
    const right = Math.round((p.crop.right ?? 1) * meta.width);
    const top = Math.round(p.crop.top * meta.height);
    const bottom = Math.round(p.crop.bottom * meta.height);
    img = img.extract({ left, top, width: right - left, height: bottom - top });
  }
  const info = await img.resize({ width: p.width, withoutEnlargement: true }).webp({ quality: 76 }).toFile(`${out}${p.name}${p.suffix ?? '-' + p.width}.webp`);
  console.log(p.name, `${info.width}x${info.height}`, Math.round(info.size / 1024) + ' KB');
}

// Brand files, untouched apart from resizing.
await sharp(src + 'brand/rh-face-logo-1080.png').resize({ width: 720 }).png({ compressionLevel: 9 }).toFile(out + 'rh-face-logo-720.png');
fs.copyFileSync(src + 'brand/logo-wordmark-transparent-400.png', out + 'logo-wordmark-400.png');
fs.copyFileSync(src + 'brand/favicon-rh-face-192.png', out + 'favicon-192.png');
console.log('brand files copied');
