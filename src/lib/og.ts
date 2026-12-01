// Share-card renderer: satori lays out text into SVG paths, sharp rasterizes
// to a 1200×630 PNG at build time. No fonts are needed on the build host.
import satori from 'satori';
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
const fontFile = async (pkg: string, file: string) =>
  readFile(join(dirname(require.resolve(`${pkg}/package.json`)), 'files', file));

let fontsP: Promise<{ name: string; data: Buffer; weight: 400 | 600 | 700 | 800; style: 'normal' }[]> | undefined;
function fonts() {
  fontsP ??= Promise.all([
    fontFile('@fontsource/fraunces', 'fraunces-latin-800-normal.woff').then((data) => ({ name: 'Fraunces', data, weight: 800 as const, style: 'normal' as const })),
    fontFile('@fontsource/fraunces', 'fraunces-latin-600-normal.woff').then((data) => ({ name: 'Fraunces', data, weight: 600 as const, style: 'normal' as const })),
    fontFile('@fontsource/atkinson-hyperlegible-next', 'atkinson-hyperlegible-next-latin-400-normal.woff').then((data) => ({ name: 'Atkinson', data, weight: 400 as const, style: 'normal' as const })),
    fontFile('@fontsource/atkinson-hyperlegible-next', 'atkinson-hyperlegible-next-latin-700-normal.woff').then((data) => ({ name: 'Atkinson', data, weight: 700 as const, style: 'normal' as const })),
  ]);
  return fontsP;
}

type Node = { type: string; props: Record<string, unknown> & { children?: unknown } };
export const h = (type: string, style: Record<string, unknown>, children?: unknown, extra: Record<string, unknown> = {}): Node => ({
  type,
  props: { style: { display: 'flex', ...style }, children, ...extra },
});

const C = {
  night0: '#0a0f20',
  night1: '#0f1630',
  night2: '#182246',
  night3: '#24305c',
  paper: '#f5ecdc',
  ink: '#241d2c',
  kraft: '#c69a68',
  cranberry: '#b8293f',
  pine: '#285a4b',
  gold: '#e3a93c',
  candle: '#ffc561',
  glow: '#ffe2a3',
  frost: '#c8d4f0',
  wood: '#5a3a22',
  woodHi: '#7a5233',
};

/** A shelf of wrapped parcels as an SVG data URI. `lit` is the index of a parcel with its lid off. */
export function shelfSvg(width: number, lit = -1) {
  const parcels = [
    { w: 120, h: 96, fill: C.kraft, ribbon: C.cranberry },
    { w: 92, h: 128, fill: C.cranberry, ribbon: C.paper },
    { w: 150, h: 78, fill: C.pine, ribbon: C.candle },
    { w: 108, h: 108, fill: C.night3, ribbon: '#e0475e' },
    { w: 96, h: 120, fill: C.gold, ribbon: C.cranberry },
    { w: 130, h: 90, fill: C.paper, ribbon: C.pine },
  ];
  const base = 180;
  let x = 30;
  let body = '';
  parcels.forEach((p, i) => {
    if (x + p.w > width - 20) return;
    const y = base - p.h;
    const cx = x + p.w / 2;
    const lid = 18;
    if (i === lit) {
      body += `<ellipse cx="${cx}" cy="${y - 10}" rx="${p.w}" ry="${p.h * 0.7}" fill="url(#g)"/>`;
    }
    body += `<rect x="${x}" y="${y + lid}" width="${p.w}" height="${p.h - lid}" rx="3" fill="${p.fill}"/>`;
    body += `<rect x="${cx - 7}" y="${y + lid}" width="14" height="${p.h - lid}" fill="${p.ribbon}"/>`;
    body += `<rect x="${x}" y="${y + lid + (p.h - lid) * 0.5 - 7}" width="${p.w}" height="14" fill="${p.ribbon}"/>`;
    body += `<rect x="${x}" y="${base - 22}" width="${p.w}" height="22" fill="#000" opacity=".22"/>`;
    if (i === lit) {
      body += `<g transform="rotate(24 ${x + p.w} ${y - 30})"><rect x="${x + p.w * 0.35}" y="${y - 40}" width="${p.w + 10}" height="${lid + 2}" rx="3" fill="${p.fill}"/><rect x="${x + p.w * 0.35 + p.w / 2 - 2}" y="${y - 40}" width="14" height="${lid + 2}" fill="${p.ribbon}"/></g>`;
    } else {
      body += `<rect x="${x - 6}" y="${y}" width="${p.w + 12}" height="${lid + 2}" rx="3" fill="${p.fill}"/>`;
      body += `<rect x="${cx - 7}" y="${y}" width="14" height="${lid + 2}" fill="${p.ribbon}"/>`;
      body += `<path d="M${cx} ${y} c-10 -16 -32 -26 -40 -16 s 8 22 40 16 Z M${cx} ${y} c10 -16 32 -26 40 -16 s -8 22 -40 16 Z" fill="${p.ribbon}"/>`;
      body += `<ellipse cx="${cx}" cy="${y}" rx="7" ry="6" fill="${p.ribbon}"/>`;
    }
    x += p.w + 26;
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="210" viewBox="0 0 ${width} 210"><defs><radialGradient id="g"><stop offset="0" stop-color="${C.candle}" stop-opacity=".75"/><stop offset="1" stop-color="${C.candle}" stop-opacity="0"/></radialGradient></defs>${body}<rect x="0" y="${base}" width="${width}" height="6" fill="${C.woodHi}"/><rect x="0" y="${base + 6}" width="${width}" height="20" fill="${C.wood}"/><rect x="0" y="${base + 26}" width="${width}" height="4" fill="#2e1c10"/></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

export function skySvg(moon = true) {
  const stars = Array.from({ length: 60 }, (_, i) => {
    const x = (i * 197) % 1200;
    const y = (i * 89) % 380;
    const r = ((i * 7) % 3) * 0.5 + 0.8;
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${0.35 + ((i * 13) % 10) / 16}"/>`;
  }).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.night0}"/><stop offset=".6" stop-color="${C.night1}"/><stop offset="1" stop-color="${C.night2}"/></linearGradient><radialGradient id="m" cx=".78" cy=".1" r=".6"><stop offset="0" stop-color="#2b3a76"/><stop offset="1" stop-color="#2b3a76" stop-opacity="0"/></radialGradient></defs><rect width="1200" height="630" fill="url(#s)"/><rect width="1200" height="630" fill="url(#m)"/>${stars}${moon ? '<circle cx="1090" cy="88" r="38" fill="#f6e6bd"/><circle cx="1090" cy="88" r="70" fill="#ffe2a3" opacity=".08"/>' : ''}<path d="M0 520 90 480l70 22 95-70 60 38 80-64 70 48 55-30 90 70 80-52 70 34 95-84 85 60 60-22 95 66 80-40 70 36 L1200 500 V630H0Z" fill="#1f2b55"/><path d="M0 566 110 526l80 26 70-40 100 52 70-28 110 46 90-56 90 40 80-22 110 52 90-48 80 34 100-42 L1200 540 V630H0Z" fill="#172248"/></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

export async function render(tree: Node) {
  const svg = await satori(tree as any, { width: 1200, height: 630, fonts: await fonts() });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true, quality: 92, effort: 8 }).toBuffer();
}

export { C };
