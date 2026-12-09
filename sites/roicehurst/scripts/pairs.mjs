// Crops each "person & pet" photo from docs/photos so the gap between the
// person and the pet sits at exactly 50% of the width. The site splits every
// pair photo on that line (src/components/Pair.astro).
// Run after changing a seam: node scripts/pairs.mjs
import sharp from 'sharp';
import fs from 'node:fs';

const src = 'docs/photos/';
const out = 'src/assets/pairs/';
fs.mkdirSync(out, { recursive: true });

// seam: where the person ends and the pet begins, as a fraction of the source width.
// half: how much of the source width to keep on each side of the seam.
// top/bottom: the vertical crop, as fractions of the source height.
const pairs = [
  { name: 'killian-and-cypher', file: 'staff-killian-odom-and-cypher.jpg', seam: 0.585, half: 0.415, top: 0.03, bottom: 0.74 },
  { name: 'amber-and-big-rufus', file: 'staff-amber-dawson-and-big-rufus.jpg', seam: 0.445, half: 0.42, top: 0, bottom: 1 },
  // Aubrey crouches right behind Andy: there is no gap to split on, so this one is kept whole (wholePairs in src/lib/photos.ts).
  { name: 'aubrey-and-andy', file: 'staff-aubrey-romero-and-andy.png', seam: 0.5, half: 0.5, top: 0, bottom: 1 },
  { name: 'volunteer-and-dog', file: 'volunteer-girl-and-dog-at-kiddie-pool.jpg', seam: 0.55, half: 0.44, top: 0, bottom: 0.97 },
  { name: 'leigh-and-rune', file: 'staff-leigh-ashman-and-rune-2400.jpg', seam: 0.555, half: 0.44, top: 0.03, bottom: 0.75 },
  { name: 'caitlyn-and-spoinkey', file: 'staff-caitlyn-murphy-and-spoinkey.jpg', seam: 0.592, half: 0.405, top: 0.02, bottom: 1 },
  { name: 'zebulon-and-juniper', file: 'staff-zebulon-miracle-and-juniper.png', seam: 0.5, half: 0.5, top: 0, bottom: 1 },
  { name: 'leonard-and-jack', file: 'volunteer-leonard-with-jack-shepherd-at-kennels.jpg', seam: 0.5, half: 0.46, top: 0.08, bottom: 1 },
];

// Two separate portraits set side by side, so one sits on each side of the seam.
const joins = [
  { name: 'behavior-dog-and-cat', a: 'behavior-studio-shih-tzu-calendar-portrait.jpeg', b: 'behavior-studio-orange-fold-cat-calendar-portrait.jpeg', size: 1100 },
];
for (const j of joins) {
  const [a, b] = await Promise.all([j.a, j.b].map((f) => sharp(src + f).resize(j.size, j.size, { fit: 'cover' }).toBuffer()));
  const info = await sharp({ create: { width: j.size * 2, height: j.size, channels: 3, background: '#000' } })
    .composite([{ input: a, left: 0, top: 0 }, { input: b, left: j.size, top: 0 }]).jpeg({ quality: 90, mozjpeg: true }).toFile(`${out}${j.name}.jpg`);
  console.log(j.name, `${info.width}x${info.height}`, Math.round(info.size / 1024) + ' KB');
}

for (const p of pairs) {
  const meta = await sharp(src + p.file).metadata();
  const left = Math.max(0, Math.round((p.seam - p.half) * meta.width));
  const width = Math.min(meta.width - left, Math.round(p.half * 2 * meta.width));
  const top = Math.round(p.top * meta.height);
  const height = Math.round((p.bottom - p.top) * meta.height);
  const info = await sharp(src + p.file).extract({ left, top, width, height }).resize({ width: Math.min(width, 2200) }).jpeg({ quality: 90, mozjpeg: true }).toFile(`${out}${p.name}.jpg`);
  console.log(p.name, `${info.width}x${info.height}`, Math.round(info.size / 1024) + ' KB');
}
