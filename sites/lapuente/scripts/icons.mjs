// Draws the site icons from the house in La Puente's own logo
// (docs/photos/brand/logo-house-line.png): the house alone, in the brand
// brown, on linen. The corners are square: phones round them.
//   node scripts/icons.mjs
import sharp from 'sharp';
const logo = 'docs/photos/brand/logo-house-line.png';
// The house without the trees and the name: [left, top, width, height] in the logo's own pixels.
const house = { left: 136, top: 2, width: 204, height: 104 };
const brown = { r: 0x3f, g: 0x27, b: 0x10 };
const linen = { r: 0xf5, g: 0xe9, b: 0xdf, alpha: 1 };
const lines = await sharp(logo).extract(house).extractChannel('alpha').toBuffer();
const drawn = await sharp({ create: { width: house.width, height: house.height, channels: 3, background: brown } }).joinChannel(lines).png().toBuffer();
const icon = async (size, file) => {
  const inner = Math.round(size * 0.84);
  const art = await sharp(drawn).resize({ width: inner, kernel: 'lanczos3' }).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: linen } }).composite([{ input: art, gravity: 'center' }]).png().toFile(`public/${file}`);
};
await icon(512, 'icon-512.png');
await icon(192, 'icon-192.png');
await icon(180, 'apple-touch-icon.png');
// At 32 pixels the fine lines would vanish, so the small icon is drawn larger and sharpened down.
const small = await sharp(drawn).resize({ width: 120 }).png().toBuffer();
const large = await sharp({ create: { width: 128, height: 128, channels: 4, background: linen } }).composite([{ input: small, gravity: 'center' }]).png().toBuffer();
await sharp(large).resize(32, 32, { kernel: 'lanczos3' }).sharpen().png().toFile('public/favicon-32.png');
console.log('icons: favicon-32.png, icon-192.png, apple-touch-icon.png, and icon-512.png written');
