// Cuts the site icons from CFTT's seal (src/assets/brand/logo-seal.png), on corn,
// the poster's ground.
//   node scripts/icons.mjs
import sharp from 'sharp';
const seal = await sharp('src/assets/brand/logo-seal.png').trim().png().toBuffer();
const CORN = { r: 0xe6, g: 0x98, b: 0x05, alpha: 1 };
const icon = async (size, file, share, background = CORN) => {
  const art = await sharp(seal).resize({ width: Math.round(size * share), height: Math.round(size * share), fit: 'inside' }).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background } }).composite([{ input: art, gravity: 'center' }]).png().toFile(`public/${file}`);
};
await icon(512, 'icon-512.png', 0.84);
await icon(192, 'icon-192.png', 0.84);
await icon(180, 'apple-touch-icon.png', 0.8);
await sharp(seal).resize(32, 32, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile('public/favicon-32.png');
console.log('icons: favicon-32.png, icon-192.png, apple-touch-icon.png, and icon-512.png written');
