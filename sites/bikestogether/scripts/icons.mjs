// Cuts the site icons from the chainring badge in Bikes Together's logo
// (src/assets/brand/logo-badge-white.png), white on black, the header's ground.
//   node scripts/icons.mjs
import sharp from 'sharp';
const badge = await sharp('src/assets/brand/logo-badge-white.png').trim().png().toBuffer();
const NIGHT = { r: 0, g: 0, b: 0, alpha: 1 };
const icon = async (size, file, share) => {
  const art = await sharp(badge).resize({ width: Math.round(size * share), height: Math.round(size * share), fit: 'inside' }).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: NIGHT } }).composite([{ input: art, gravity: 'center' }]).png().toFile(`public/${file}`);
};
await icon(512, 'icon-512.png', 0.84);
await icon(192, 'icon-192.png', 0.84);
await icon(180, 'apple-touch-icon.png', 0.8);
await icon(32, 'favicon-32.png', 0.98);
console.log('icons: favicon-32.png, icon-192.png, apple-touch-icon.png, and icon-512.png written');
