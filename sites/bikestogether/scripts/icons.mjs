// Cuts the site icons from the tree mark in The Matthews House logo
// (src/assets/brand/logo-tree-icon.png), on paper, the page's ground.
//   node scripts/icons.mjs
import sharp from 'sharp';
const tree = await sharp('src/assets/brand/logo-tree-icon.png').trim().png().toBuffer();
const PAPER = { r: 0xfb, g: 0xf8, b: 0xf0, alpha: 1 };
const icon = async (size, file, share, background = PAPER) => {
  const art = await sharp(tree).resize({ width: Math.round(size * share), height: Math.round(size * share), fit: 'inside' }).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background } }).composite([{ input: art, gravity: 'center' }]).png().toFile(`public/${file}`);
};
await icon(512, 'icon-512.png', 0.84);
await icon(192, 'icon-192.png', 0.84);
await icon(180, 'apple-touch-icon.png', 0.8);
await icon(32, 'favicon-32.png', 0.96, { r: 0, g: 0, b: 0, alpha: 0 });
console.log('icons: favicon-32.png, icon-192.png, apple-touch-icon.png, and icon-512.png written');
