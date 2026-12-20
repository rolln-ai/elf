// Cuts the site icons from Greccio's own logo (src/assets/brand/greccio-logo-fullcolor.png):
// the blue GH monogram at its left, without the words.
//   node scripts/icons.mjs
import sharp from 'sharp';
const logo = 'src/assets/brand/greccio-logo-fullcolor.png';
const { height } = await sharp(logo).metadata();
const mark = await sharp(logo).extract({ left: 0, top: 0, width: 606, height }).png().toBuffer().then((b) => sharp(b).trim().png().toBuffer());
const icon = async (size, file, share) => {
  const art = await sharp(mark).resize({ width: Math.round(size * share), height: Math.round(size * share), fit: 'inside' }).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: '#ffffff' } }).composite([{ input: art, gravity: 'center' }]).png().toFile(`public/${file}`);
};
await icon(512, 'icon-512.png', 0.8);
await icon(192, 'icon-192.png', 0.8);
await icon(180, 'apple-touch-icon.png', 0.76);
await sharp(mark).resize(32, 32, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } }).png().toFile('public/favicon-32.png');
console.log('icons: favicon-32.png, icon-192.png, apple-touch-icon.png, and icon-512.png written');
