// Favicons and app icons from their logo (src/assets/brand/logo-icon.png),
// centred on stucco. Run once after a logo change: node scripts/icons.mjs
import sharp from 'sharp';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
const src = fileURLToPath(new URL('../src/assets/brand/logo-icon.png', import.meta.url));
const out = (f) => new URL('../public/' + f, import.meta.url);
async function square(size, pad = 0.08, bg = { r: 246, g: 241, b: 230, alpha: 1 }) {
  const inner = Math.round(size * (1 - pad * 2));
  const logo = await sharp(src).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: bg } }).composite([{ input: logo, gravity: 'center' }]).png({ compressionLevel: 9 }).toBuffer();
}
fs.writeFileSync(out('favicon-32.png'), await square(32, 0.02, { r: 0, g: 0, b: 0, alpha: 0 }));
fs.writeFileSync(out('apple-touch-icon.png'), await square(180));
fs.writeFileSync(out('icon-192.png'), await square(192));
fs.writeFileSync(out('icon-512.png'), await square(512));
// favicon.ico: a single 48px PNG inside an ICO container.
const png48 = await square(48, 0.02, { r: 0, g: 0, b: 0, alpha: 0 });
const hdr = Buffer.alloc(22);
hdr.writeUInt16LE(0, 0); hdr.writeUInt16LE(1, 2); hdr.writeUInt16LE(1, 4);
hdr.writeUInt8(48, 6); hdr.writeUInt8(48, 7); hdr.writeUInt8(0, 8); hdr.writeUInt8(0, 9);
hdr.writeUInt16LE(1, 10); hdr.writeUInt16LE(32, 12); hdr.writeUInt32LE(png48.length, 14); hdr.writeUInt32LE(22, 18);
fs.writeFileSync(out('favicon.ico'), Buffer.concat([hdr, png48]));
fs.writeFileSync(out('site.webmanifest'), JSON.stringify({ name: 'Westside CARES', short_name: 'Westside CARES', icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }], theme_color: '#f6f1e6', background_color: '#f6f1e6', display: 'browser' }, null, 2) + '\n');
console.log('icons written');
