// Writes the favicons and app icons from Concrete Couch's own flying couch
// mark (docs/photos/brand/flying-couch.svg): cream on charcoal.
// Run: node scripts/brand.mjs
import sharp from 'sharp';
import fs from 'node:fs';
const svg = fs.readFileSync('docs/photos/brand/flying-couch.svg', 'utf8').replace('<g>', '<g fill="#FFF9F2">');
const char = { r: 0x40, g: 0x3e, b: 0x3d, alpha: 1 };
for (const [name, s] of [['favicon-32.png', 32], ['apple-touch-icon.png', 180], ['icon-512.png', 512]]) {
  const inner = Math.round(s * (s <= 32 ? 0.94 : 0.78));
  const m = await sharp(Buffer.from(svg), { density: 600 }).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  await sharp({ create: { width: s, height: s, channels: 4, background: char } }).composite([{ input: m, gravity: 'center' }]).png().toFile(`public/${name}`);
}
console.log('brand files written');
