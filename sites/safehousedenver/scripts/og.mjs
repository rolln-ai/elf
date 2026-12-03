// Share card and icons, built from SafeHouse Denver's own logo and hero
// photograph in the v2 art direction (docs/v2/art-direction-v2.md): their
// "I'M A SURVIVOR." photo on top, a purple band with their sentence and the
// crisis line under it.
//   pnpm og  ->  public/og/home.png, public/favicon.ico, favicon-32.png,
//                apple-touch-icon.png, icon-512.png
// No web app manifest on purpose: a home-screen icon would reveal a visit.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = path.join(root, 'public');
fs.mkdirSync(path.join(pub, 'og'), { recursive: true });
const logoPath = path.join(root, 'src/assets/brand/safehouse-logo.webp');
const heroPath = path.join(root, 'src/assets/hero/im-a-survivor.png');
const ground = '#FFFFFF';
const purple = '#8A4A95';

// Icons: the house mark from the logo, on white.
const mark = await sharp(logoPath).extract({ left: 412, top: 0, width: 216, height: 224 }).png().toBuffer();
const icon = async (size) => {
  const m = await sharp(mark).resize(Math.round(size * 0.8), Math.round(size * 0.8), { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: ground } }).composite([{ input: m, gravity: 'center' }]).png();
};
await (await icon(512)).toFile(path.join(pub, 'icon-512.png'));
await (await icon(180)).toFile(path.join(pub, 'apple-touch-icon.png'));
await (await icon(32)).toFile(path.join(pub, 'favicon-32.png'));
// favicon.ico: a PNG-in-ICO wrapper around the 48px icon.
const png48 = await (await icon(48)).toBuffer();
const head = Buffer.alloc(22);
head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4);
head.writeUInt8(48, 6); head.writeUInt8(48, 7); head.writeUInt8(0, 8); head.writeUInt8(0, 9);
head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12); head.writeUInt32LE(png48.length, 14); head.writeUInt32LE(22, 18);
fs.writeFileSync(path.join(pub, 'favicon.ico'), Buffer.concat([head, png48]));

// Share card, 1200×630: the hero photograph (1200×420, the top 875px of the full width,
// so her head and the whole phrase fit) over a 210px purple band.
// Satori can't read WOFF2, so it uses TTF builds of Open Sans in
// scripts/fonts/ (build-time only, never served).
const PHOTO_H = 420;
const photo = await sharp(heroPath).extract({ left: 0, top: 15, width: 2500, height: 875 }).resize(1200, PHOTO_H, { fit: 'fill' }).jpeg({ quality: 86 }).toBuffer();
const fontDir = path.join(root, 'scripts/fonts');
const bold = fs.readFileSync(path.join(fontDir, 'OpenSans-ExtraBold.ttf'));
const semi = fs.readFileSync(path.join(fontDir, 'OpenSans-SemiBold.ttf'));
const svg = await satori(
  {
    type: 'div',
    props: {
      style: { width: 1200, height: 630, display: 'flex', flexDirection: 'column', fontFamily: 'Open Sans', color: '#fff', background: purple },
      children: [
        { type: 'img', props: { src: `data:image/jpeg;base64,${photo.toString('base64')}`, width: 1200, height: PHOTO_H, style: { width: 1200, height: PHOTO_H } } },
        {
          type: 'div',
          props: {
            style: { display: 'flex', flexGrow: 1, alignItems: 'center', justifyContent: 'space-between', padding: '0 56px' },
            children: [
              { type: 'div', props: { style: { display: 'flex', fontSize: 40, fontWeight: 800, lineHeight: 1.08, textTransform: 'uppercase', maxWidth: 560 }, children: 'You will be heard, believed and supported.' } },
              {
                type: 'div',
                props: {
                  style: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start' },
                  children: [
                    { type: 'div', props: { style: { display: 'flex', fontSize: 22, fontWeight: 600 }, children: 'SafeHouse Denver · 24-Hour Crisis Line' } },
                    { type: 'div', props: { style: { display: 'flex', fontSize: 60, fontWeight: 800, lineHeight: 1.1 }, children: '(303) 318-9989' } },
                  ],
                },
              },
            ],
          },
        },
      ],
    },
  },
  { width: 1200, height: 630, fonts: [{ name: 'Open Sans', data: bold, weight: 800 }, { name: 'Open Sans', data: semi, weight: 600 }] },
);
fs.writeFileSync(path.join(pub, 'og/home.png'), new Resvg(svg).render().asPng());
console.log('og + icons written');
