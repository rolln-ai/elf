// Draws the PNG icons from public/favicon.svg (the logo's three figures on
// paper). The touch and share icons have square corners: phones round them.
//   node scripts/icons.mjs
import sharp from 'sharp';
import fs from 'node:fs';
const svg = fs.readFileSync('public/favicon.svg', 'utf8');
const square = Buffer.from(svg.replace(' rx="56"', ''));
await sharp(Buffer.from(svg), { density: 300 }).resize(32, 32).png().toFile('public/favicon-32.png');
await sharp(square, { density: 300 }).resize(180, 180).png().toFile('public/apple-touch-icon.png');
await sharp(square, { density: 600 }).resize(512, 512).png().toFile('public/icon-512.png');
console.log('icons: favicon-32.png, apple-touch-icon.png, and icon-512.png written');
