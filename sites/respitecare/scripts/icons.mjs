// Draws the logos and favicons in public/ from Respite Care's own brand files
// (docs/photos/brand). Run it again if the logo changes:
//   node scripts/icons.mjs
import sharp from 'sharp';
const brand = 'docs/photos/brand';
// header logo (horizontal, color) at twice its largest display width
await sharp(`${brand}/RC-Logo_Color-03.png`).resize({ width: 480 }).png({ compressionLevel: 9, palette: true }).toFile('public/img/logo.png');
// footer logo (stacked, white) for the navy footer
await sharp(`${brand}/RC-Logo_White-02.png`).resize({ width: 300 }).png({ compressionLevel: 9, palette: true }).toFile('public/img/logo-white.png');
// favicons: the figure-and-heart mark, centered on white with a little room
const mark = async (size, pad) => {
  const inner = Math.round(size * (1 - pad * 2));
  const m = await sharp(`${brand}/zoomed-in-logo.png`).resize({ width: inner, height: inner, fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } }).toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: { r: 255, g: 255, b: 255, alpha: 1 } } }).composite([{ input: m, gravity: 'center' }]).png({ compressionLevel: 9 });
};
await (await mark(32, 0.02)).toFile('public/favicon-32.png');
await (await mark(180, 0.1)).toFile('public/apple-touch-icon.png');
await (await mark(512, 0.1)).toFile('public/icon-512.png');
console.log('icons: logos and favicons written');
