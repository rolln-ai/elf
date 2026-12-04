// Builds the favicon and touch icons from PCCC's own logo. Run: node scripts/icons.mjs
// The share image (og.jpg) is built by scripts/og.mjs.
import sharp from 'sharp';
import fs from 'node:fs';
const logo = 'public/logo.png';
const meta = await sharp(logo).metadata();
// The mark (the cross with two Cs) is the left ~16% of the 2018 logo.
const cut = await sharp(logo).extract({ left: 0, top: 0, width: Math.round(meta.width * 0.16), height: meta.height }).png().toBuffer();
const mark = await sharp(cut).trim().toBuffer();
const square = async (size, pad) => {
  const inner = await sharp(mark).resize(size - pad * 2, size - pad * 2, { fit: 'contain', background: '#ffffff' }).toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: '#ffffff' } }).composite([{ input: inner, left: pad, top: pad }]).png();
};
await (await square(180, 18)).toFile('public/apple-touch-icon.png');
await (await square(512, 48)).toFile('public/icon-512.png');
await (await square(32, 2)).toFile('public/favicon-32.png');
// favicon.ico: a single 32px PNG wrapped in an ICO header
const png = await (await square(32, 2)).toBuffer();
const h = Buffer.alloc(22);
h.writeUInt16LE(0, 0); h.writeUInt16LE(1, 2); h.writeUInt16LE(1, 4);
h.writeUInt8(32, 6); h.writeUInt8(32, 7); h.writeUInt8(0, 8); h.writeUInt8(0, 9);
h.writeUInt16LE(1, 10); h.writeUInt16LE(32, 12); h.writeUInt32LE(png.length, 14); h.writeUInt32LE(22, 18);
fs.writeFileSync('public/favicon.ico', Buffer.concat([h, png]));

console.log('icons written. The share image is built by scripts/og.mjs.');
