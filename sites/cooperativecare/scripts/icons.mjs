// Builds the favicon, touch icon and share image from PCCC's own logo and hero
// photo. Run: node scripts/icons.mjs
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

// Share image 1200x630: ice ground, PCCC's headline, the hero photo with the sign.
const W = 1200, H = 630;
const photo = await sharp('src/assets/photos/family.jpg').resize(460, 630, { fit: 'cover', position: 'top' }).toBuffer();
const esc = (s) => s.replace(/&/g, '&amp;');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <rect x="0" y="${H - 10}" width="740" height="10" fill="#02d3c9"/>
  <g font-family="Georgia, serif" font-weight="700" fill="#0c3349" font-size="54">
    <text x="64" y="232">We do something</text><text x="64" y="294">every day that</text><text x="64" y="356">brings people closer</text><text x="64" y="418">to a better tomorrow.</text>
  </g>
  <rect x="560" y="440" width="350" height="130" rx="6" fill="#fff" stroke="#0c3349" stroke-width="3"/>
  <text x="582" y="484" font-family="Georgia, serif" font-weight="700" font-size="24" fill="#0c3349">Open Monday to Thursday</text>
  <text x="582" y="516" font-family="Georgia, serif" font-weight="700" font-size="24" fill="#155475">9am to 1pm</text>
  <text x="582" y="550" font-family="Arial, sans-serif" font-size="18" fill="#0c3349">326 West 8th Street, Pueblo</text>
</svg>`;
const logoSmall = await sharp(logo).resize({ height: 64 }).toBuffer();
await sharp({ create: { width: W, height: H, channels: 3, background: '#e8f5f5' } })
  .composite([{ input: photo, left: W - 460, top: 0 }, { input: Buffer.from(svg).subarray(0), left: 0, top: 0, blend: 'over' }, { input: logoSmall, left: 64, top: 56 }])
  .png({ compressionLevel: 9, palette: false }).toFile('public/og.png');
console.log('icons and og.png written');
