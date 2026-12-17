// Cuts the site icons from ESC's own logo
// (docs/photos/brand/ElSistemaCOSiteLogo.png): the violin, without the words
// on either side of its neck. The browser tab shows its body alone.
//   node scripts/icons.mjs
import sharp from 'sharp';
const logo = 'docs/photos/brand/ElSistemaCOSiteLogo.png';
// The neck runs down between the two S's, so it is kept by a narrow window and the body by a wide one.
const { width, height } = await sharp(logo).metadata();
const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><path fill="#fff" d="M505 0H785V380H505ZM585 370H708V722H585ZM410 715H885V${height}H410Z"/></svg>`);
const violin = await sharp(await sharp(logo).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer()).trim().png().toBuffer();
const icon = async (size, file, share) => {
  const art = await sharp(violin).resize({ height: Math.round(size * share) }).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: '#fff' } }).composite([{ input: art, gravity: 'center' }]).png().toFile(`public/${file}`);
};
await icon(512, 'icon-512.png', 0.86);
await icon(192, 'icon-192.png', 0.86);
await icon(180, 'apple-touch-icon.png', 0.82);
const v = await sharp(violin).metadata();
const top = Math.round(v.height * (718 - 108) / (1252 - 108));
const body = await sharp(violin).extract({ left: 0, top, width: v.width, height: v.height - top }).png().toBuffer();
await sharp(body).resize(32, 32, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } }).png().toFile('public/favicon-32.png');
console.log('icons: favicon-32.png, icon-192.png, apple-touch-icon.png, and icon-512.png written');
