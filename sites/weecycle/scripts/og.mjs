// Builds the 1200×630 share images in public/og/ from WeeCycle's own photos.
// Runs before `astro build` (see package.json). Edit PAGES to add a page.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'public/og');
const nm = (p) => path.join(root, 'node_modules', p);

const PAGES = [
  { slug: 'home', title: 'Connecting wee ones to baby essentials', kicker: 'WeeCycle · Colorado', photo: 'girl-pink-coat-truck', pos: '74% 50%' },
  { slug: 'get-help', title: 'Diapers, formula and baby gear for Colorado families', kicker: 'Get Help', photo: 'handing-diapers', pos: '50% 40%' },
  { slug: 'distribution-calendar', title: 'Mobile Baby Essentials distribution calendar', kicker: 'Get Help', photo: 'distribution-table', pos: '50% 50%' },
  { slug: 'partners', title: 'Find baby gear and support through our partners', kicker: 'Get Help', photo: 'market-families', pos: '50% 50%' },
  { slug: 'get-involved', title: 'Donate gear, time and funds', kicker: 'Get Involved', photo: 'volunteer-group', pos: '50% 35%' },
  { slug: 'gear-donations', title: 'Donate cribs, car seats, strollers and diapers', kicker: 'Gear Drop Off', photo: 'warehouse-diapers', pos: '50% 40%' },
  { slug: 'volunteer', title: 'Volunteer with WeeCycle', kicker: 'Donate Time', photo: 'young-volunteers', pos: '50% 40%' },
  { slug: 'donate', title: 'Give little ones a little more', kicker: 'Donate', photo: 'baby-and-mom', pos: '50% 35%' },
  { slug: 'about', title: 'Recycling baby gear for Colorado families since 2007', kicker: 'About Us', photo: 'team-at-van', pos: '50% 50%' },
  { slug: 'programs', title: 'Essential Baby Gear and Environmental Preservation', kicker: 'Programs', photo: 'sorting-clothes', pos: '50% 40%' },
  { slug: 'contact', title: 'Contact WeeCycle', kicker: '5590 Joliet St., Denver', photo: 'van-market', pos: '50% 50%' },
];

const C = { peachSeam: '#f8ae6e', cream: '#fff8f0', ink: '#2b1e36', plum: '#4b3a5c', plumSoft: '#73627e', orange: '#ee7a10' };

const fonts = [
  { name: 'Catamaran', data: await fs.readFile(nm('@fontsource/catamaran/files/catamaran-latin-900-normal.woff')), weight: 900, style: 'normal' },
  { name: 'Atkinson', data: await fs.readFile(nm('@fontsource/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-700-normal.woff')), weight: 700, style: 'normal' },
];

const logo = `data:image/png;base64,${(await sharp(path.join(root, 'src/assets/brand/logo-weecycle.png')).resize({ width: 440 }).png().toBuffer()).toString('base64')}`;

// The WeeCycle logo heart: photo masked to the heart, plum line, orange arrow.
const HEART_CLOSED = 'M300 518 C 170 438 52 342 52 210 C 52 118 120 56 200 56 C 248 56 284 82 300 120 C 316 82 352 56 400 56 C 480 56 548 118 548 210 C 548 342 430 438 300 518 Z';
const HEART_LINE = 'M300 518 C 170 438 52 342 52 210 C 52 118 120 56 200 56 C 248 56 284 82 300 120 C 316 82 352 56 400 56 C 480 56 548 118 548 210 C 548 300 500 362 452 410';
const ART_W = 600, ART_H = 560;
async function heartArt(name, pos) {
  const [fx, fy] = pos.split(' ').map((v) => parseFloat(v) / 100);
  const file = path.join(root, 'src/assets/photos', `${name}.jpg`);
  const { width, height } = await sharp(file).metadata();
  // photo box = heart bounds scaled 84% around the centre (matches the site)
  const bw = Math.round(496 * 0.84), bh = Math.round(462 * 0.84);
  const scale = Math.max(bw / width, bh / height);
  const rw = Math.round(width * scale), rh = Math.round(height * scale);
  const left = Math.round(Math.min(Math.max(fx * rw - bw / 2, 0), rw - bw));
  const top = Math.round(Math.min(Math.max(fy * rh - bh / 2, 0), rh - bh));
  const photo = await sharp(file).resize(rw, rh).extract({ left, top, width: bw, height: bh }).toBuffer();
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${bw}" height="${bh}" viewBox="52 56 496 462" preserveAspectRatio="none"><path d="${HEART_CLOSED}" fill="#fff"/></svg>`);
  const masked = await sharp(photo).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
  const line = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${ART_W}" height="${ART_H}" viewBox="0 0 ${ART_W} ${ART_H}"><g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="15"><path d="${HEART_LINE}" stroke="#73627e"/><path d="M548 210 C 548 300 500 362 452 410" stroke="#ee7a10"/><path d="M490 407 L452 410 L455 372" stroke="#ee7a10"/></g></svg>`);
  const art = await sharp({ create: { width: ART_W, height: ART_H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([
      { input: masked, left: Math.round(300 - bw / 2), top: Math.round(287 - bh / 2) },
      { input: line, left: 0, top: 0 },
    ])
    .png()
    .toBuffer();
  return `data:image/png;base64,${art.toString('base64')}`;
}


const h = (type, style, children) => ({ type, props: { style, children } });

async function render(p) {
  const art = await heartArt(p.photo, p.pos);
  const tree = h('div', { width: 1200, height: 630, display: 'flex', background: C.cream, position: 'relative', fontFamily: 'Atkinson' }, [
    // stitched seam inset from the edge
    h('div', { position: 'absolute', left: 18, top: 18, width: 1164, height: 594, borderRadius: 18, border: `3px dashed ${C.peachSeam}`, display: 'flex' }),
    h('div', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '62px 0 58px 72px', width: 600 }, [
      { type: 'img', props: { src: logo, width: 236, height: 61 } },
      h('div', { display: 'flex', flexDirection: 'column' }, [
        h('div', { display: 'flex', alignItems: 'center', fontSize: 26, color: C.plumSoft, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 14 }, [
          h('div', { width: 36, height: 0, borderTop: `5px dashed ${C.orange}`, marginRight: 14, display: 'flex' }),
          p.kicker,
        ]),
        h('div', { fontFamily: 'Catamaran', fontSize: p.title.length > 40 ? 54 : 66, lineHeight: 1.0, color: C.plum, width: 500, display: 'block' }, p.title),
      ]),
      h('div', { display: 'flex', fontSize: 24, color: C.ink }, 'Diapers · Formula · Cribs · Car seats · Strollers'),
    ]),
    { type: 'img', props: { src: art, width: 540, height: 504, style: { position: 'absolute', right: 40, top: 63 } } },
  ]);
  const svg = await satori(tree, { width: 1200, height: 630, fonts });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
  const optimized = await sharp(png).png({ compressionLevel: 9, palette: false }).toBuffer();
  await fs.writeFile(path.join(out, `${p.slug}.png`), optimized);
  return optimized.length;
}

await fs.mkdir(out, { recursive: true });
for (const p of PAGES) {
  const bytes = await render(p);
  console.log(`og/${p.slug}.png ${(bytes / 1024).toFixed(0)} KB`);
}
