// Cuts the site icons from WMMI's round cog badge (src/assets/brand/logo-footer.png),
// on logo black, the header's ground. The cog is never animated.
//   node scripts/icons.mjs
import sharp from 'sharp';
const badge = await sharp('src/assets/brand/logo-footer.png').trim().png().toBuffer();
const BLACK = { r: 0x23, g: 0x1f, b: 0x20, alpha: 1 };
const icon = async (size, file, share) => {
  const art = await sharp(badge).resize({ width: Math.round(size * share), height: Math.round(size * share), fit: 'inside' }).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: BLACK } }).composite([{ input: art, gravity: 'center' }]).png().toFile(`public/${file}`);
};
await icon(512, 'icon-512.png', 0.86);
await icon(192, 'icon-192.png', 0.86);
await icon(180, 'apple-touch-icon.png', 0.82);
await icon(32, 'favicon-32.png', 1);
console.log('icons: favicon-32.png, icon-192.png, apple-touch-icon.png, and icon-512.png written');
