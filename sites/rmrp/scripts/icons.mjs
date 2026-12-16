// Cuts the site icons from the diamond in RMRP's own logo
// (docs/photos/brand/logo-dark-text.png): the bird, the sky, and the
// foothills, on the page's cream.
//   node scripts/icons.mjs
import sharp from 'sharp';
import fs from 'node:fs';
const logo = 'docs/photos/brand/logo-dark-text.png';
const box = { left: 8, top: 20, width: 504, height: 504 };
// The diamond, and everything left of its center, where a wing reaches past the frame.
const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="504" height="504"><path fill="#fff" d="M0 0H252L504 252L252 504H0Z"/></svg>`);
const cream = /--cream: (#[0-9a-f]{6})/.exec(fs.readFileSync('src/styles/tokens.css', 'utf8'))[1];
const diamond = await sharp(await sharp(logo).extract(box).png().toBuffer()).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
const icon = async (size, file, share) => {
  const art = await sharp(diamond).resize({ width: Math.round(size * share), kernel: 'lanczos3' }).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: cream } }).composite([{ input: art, gravity: 'center' }]).png().toFile(`public/${file}`);
};
await icon(512, 'icon-512.png', 0.9);
await icon(192, 'icon-192.png', 0.9);
await icon(180, 'apple-touch-icon.png', 0.88);
// The browser tab: the diamond alone, with no ground.
await sharp(diamond).resize(32, 32, { kernel: 'lanczos3' }).sharpen().png().toFile('public/favicon-32.png');
console.log('icons: favicon-32.png, icon-192.png, apple-touch-icon.png, and icon-512.png written');
