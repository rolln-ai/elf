// Makes the icons from St. Francis Center's own seal (docs/photos/brand).
// Run once, or after the seal changes: node scripts/brand.mjs
import sharp from 'sharp';
const seal = 'docs/photos/brand/logo.jpg';
for (const [size, file] of [[32, 'public/favicon-32.png'], [180, 'public/apple-touch-icon.png'], [512, 'public/icon-512.png']]) {
  await sharp(seal).resize(size, size, { fit: 'contain', background: '#ffffff' }).png({ compressionLevel: 9 }).toFile(file);
}
// The white seal on the Day Center doors and beside the closing ask.
const white = await sharp('public/img/seal-white.webp').metadata();
if (white.width > 480) {
  const buf = await sharp('public/img/seal-white.webp').resize(480, 480).webp({ quality: 78, alphaQuality: 80 }).toBuffer();
  await sharp(buf).toFile('public/img/seal-white.webp');
}
console.log('icons written');
