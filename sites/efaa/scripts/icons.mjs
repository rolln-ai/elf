// Favicons and the default share card, from EFAA's own roundel and photo.
//   node scripts/icons.mjs
// Share card (1200x630): Telma's photo on the left, white on the right with
// the roundel and EFAA's name. No text on the photo (art direction, section 7).
import sharp from 'sharp';
import fs from 'node:fs';

const roundel = 'public/brand/efaa-roundel.png';
const square = (size) => sharp(roundel).resize(size, size, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } });
await square(32).png().toFile('public/favicon-32.png');
fs.copyFileSync('public/favicon-32.png', 'public/favicon.ico'); // PNG-in-.ico is accepted by every current browser
await sharp(roundel).resize(180, 180, { fit: 'contain', background: '#ffffff' }).flatten({ background: '#ffffff' }).png().toFile('public/apple-touch-icon.png');
await square(192).png().toFile('public/icon-192.png');
await square(512).png().toFile('public/icon-512.png');

fs.mkdirSync('public/og', { recursive: true });
const photo = await sharp('src/assets/photos/telma-and-children.jpg').resize(660, 630, { fit: 'cover', position: 'north' }).toBuffer();
const mark = await sharp(roundel).resize(150, 150, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } }).toBuffer();
const text = Buffer.from(`<svg width="540" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect x="60" y="250" width="96" height="8" fill="#B08018"/>
  <text x="60" y="320" font-family="Helvetica Neue, Arial, sans-serif" font-size="38" font-weight="700" fill="#0E1B33">Emergency Family</text>
  <text x="60" y="366" font-family="Helvetica Neue, Arial, sans-serif" font-size="38" font-weight="700" fill="#0E1B33">Assistance Association</text>
  <text x="60" y="420" font-family="Helvetica Neue, Arial, sans-serif" font-size="26" fill="#44506A">Changing lives</text>
  <text x="60" y="456" font-family="Helvetica Neue, Arial, sans-serif" font-size="26" fill="#44506A">one family at a time.</text>
</svg>`);
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#ffffff' } })
  .composite([{ input: photo, left: 0, top: 0 }, { input: text, left: 660, top: 0 }, { input: mark, left: 720, top: 70 }])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile('public/og/home.jpg');
console.log('icons and og/home.jpg written');
