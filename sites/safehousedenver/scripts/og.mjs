// Share card and icons, built from SafeHouse Denver's own logo and the art
// direction (paper ground, the roofline, their sentence in Literata).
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
const paper = '#FAF6F1';

// Icons: the house mark from the logo, on paper.
const mark = await sharp(logoPath).extract({ left: 412, top: 0, width: 216, height: 224 }).png().toBuffer();
const icon = async (size) => {
  const m = await sharp(mark).resize(Math.round(size * 0.8), Math.round(size * 0.8), { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: paper } }).composite([{ input: m, gravity: 'center' }]).png();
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

// Share card, 1200×630. Satori can't read WOFF2, so it uses the TTF builds of
// the same two OFL fonts in scripts/fonts/ (build-time only, never served).
const fontDir = path.join(root, 'scripts/fonts');
const lit = fs.readFileSync(path.join(fontDir, 'Literata-Medium.ttf'));
const han = fs.readFileSync(path.join(fontDir, 'HankenGrotesk-SemiBold.ttf'));
const logo = `data:image/png;base64,${(await sharp(logoPath).resize({ height: 90 }).png().toBuffer()).toString('base64')}`;
const svg = await satori(
  {
    type: 'div',
    props: {
      style: { width: 1200, height: 630, background: paper, display: 'flex', flexDirection: 'column', padding: '64px 80px', position: 'relative', boxSizing: 'border-box', fontFamily: 'Literata', color: '#281A2C' },
      children: [
        { type: 'svg', props: { width: 430, height: 40, style: { flexShrink: 0 }, viewBox: '0 0 430 40', children: [{ type: 'path', props: { d: 'M1 39 L132 2 L300 26 L429 26', fill: 'none', stroke: '#8A4A95', strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round' } }] } },
        { type: 'div', props: { style: { fontSize: 76, lineHeight: 1.08, letterSpacing: '-0.015em', maxWidth: 900, marginTop: 48 }, children: 'You will be heard, believed and supported.' } },
        {
          type: 'div',
          props: {
            style: { position: 'absolute', left: 80, right: 80, bottom: 56, height: 110, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' },
            children: [
              { type: 'div', props: { style: { display: 'flex', flexDirection: 'column', fontFamily: 'Hanken', fontSize: 26, lineHeight: 1.2 }, children: [{ type: 'div', props: { style: { display: 'flex' }, children: '24-Hour Crisis Line' } }, { type: 'div', props: { style: { display: 'flex', fontSize: 52, color: '#5E2B66', lineHeight: 1.1 }, children: '(303) 318-9989' } }] } },
              { type: 'img', props: { src: logo, height: 90, width: 214, style: { width: 214, height: 90 } } },
            ],
          },
        },
      ],
    },
  },
  { width: 1200, height: 630, fonts: [{ name: 'Literata', data: lit, weight: 500 }, { name: 'Hanken', data: han, weight: 600 }] },
);
fs.writeFileSync(path.join(pub, 'og/home.png'), new Resvg(svg).render().asPng());
console.log('og + icons written');
