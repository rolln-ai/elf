// Writes the logo files, favicons, and app icons from Roice-Hurst's own logo
// files in docs/photos/brand. Run: node scripts/brand.mjs
import sharp from 'sharp';
const face = 'docs/photos/brand/rh-face-logo-1080.png';
const word = 'docs/photos/brand/logo-wordmark-transparent-400.png';
await sharp(word).webp({ quality: 92, alphaQuality: 100 }).toFile('public/logo-wordmark.webp');
await sharp(face).resize(360, 360).webp({ quality: 90, alphaQuality: 100 }).toFile('public/logo-face.webp');
const white = { r: 255, g: 255, b: 255, alpha: 1 };
for (const [name, s] of [['favicon-32.png', 32], ['apple-touch-icon.png', 180], ['icon-512.png', 512]]) {
  const inner = Math.round(s * (s <= 32 ? 0.96 : 0.84));
  const m = await sharp(face).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  await sharp({ create: { width: s, height: s, channels: 4, background: white } }).composite([{ input: m, gravity: 'center' }]).png().toFile(`public/${name}`);
}
console.log('brand files written');
