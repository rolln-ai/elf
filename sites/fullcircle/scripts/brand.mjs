// Writes the logo files, favicons, and app icons from Full Circle's own logo
// (src/assets/brand). Run: node scripts/brand.mjs
import sharp from 'sharp';
const mark = 'src/assets/brand/logo-mark-purple.png';
const seal = 'src/assets/brand/logo-seal-purple.png';
await sharp(mark).resize(100, 100, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).webp({ quality: 90 }).toFile('public/logo-mark.webp');
await sharp(seal).resize({ width: 260 }).webp({ quality: 90 }).toFile('public/logo-seal.webp');
// Icons: the mark on the page's warm white, in a circle of breathing room.
const bg = { r: 251, g: 248, b: 242, alpha: 1 };
for (const [name, s] of [['favicon-32.png', 32], ['apple-touch-icon.png', 180], ['icon-512.png', 512]]) {
  const inner = Math.round(s * (s <= 32 ? 0.94 : 0.8));
  const m = await sharp(mark).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  await sharp({ create: { width: s, height: s, channels: 4, background: bg } }).composite([{ input: m, gravity: 'center' }]).png().toFile(`public/${name}`);
}
console.log('brand files written');
