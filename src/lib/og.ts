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
    // Static SOFT 100 / WONK 1 / opsz 144 instances of the page's display cut
    // (satori can't read variable fonts). Rebuilt by scripts/subset-fonts.sh.
    readFile(join(process.cwd(), 'src/assets/og/fraunces-soft-800.woff')).then((data) => ({ name: 'Fraunces', data, weight: 800 as const, style: 'normal' as const })),
    readFile(join(process.cwd(), 'src/assets/og/fraunces-soft-600.woff')).then((data) => ({ name: 'Fraunces', data, weight: 600 as const, style: 'normal' as const })),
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
  wall: '#1e140d',
  wallDark: '#140d08',
  night: '#17223f',
  ridgeFar: '#24335d',
  ridgeNear: '#1c2a4f',
  paper: '#f5ecdc',
  paperDim: '#eadfca',
  paperMute: '#c6b192',
  ink: '#241d2c',
  inkSoft: '#4b4152',
  kraft: '#c69a68',
  cranberry: '#b8293f',
  wine: '#5a1622',
  pine: '#285a4b',
  gold: '#e3a93c',
  candle: '#ffc561',
  wood: '#5a3a22',
  woodHi: '#7a5233',
};

const uri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;

/** The walnut plank wall, full card. */
export function wallSvg() {
  let boards = '';
  for (let x = 0; x < 1200; x += 148) {
    boards += `<rect x="${x}" y="0" width="148" height="630" fill="${(x / 148) % 2 ? '#22170f' : C.wall}"/><rect x="${x}" y="0" width="2" height="630" fill="#000" opacity=".35"/>`;
  }
  return uri(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">${boards}</svg>`);
}

/** The workshop window: flat night, a few still stars, the Front Range with snow. */
export function windowSvg(w: number, h: number) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 600 360" preserveAspectRatio="xMidYMax slice">
<rect width="600" height="360" fill="${C.night}"/>
<g fill="#f4eedf"><circle cx="74" cy="58" r="1.8"/><circle cx="188" cy="96" r="1.4"/><circle cx="262" cy="38" r="2"/><circle cx="402" cy="74" r="1.5"/><circle cx="520" cy="44" r="1.8"/></g>
<path fill="${C.ridgeFar}" d="M0 214 52 186l38 14 46-52 34 26 40-44 44 36 30-18 52 50 40-30 38 20 54-66 48 44 34-12 50 46 40-22 V360H0Z"/>
<path fill="#e9e4d6" opacity=".85" d="m136 148 34 26 6-7-40-31-8 9Zm74-18 44 36 5-4-49-40-6 7Zm244 2 48 44 5-6-53-48-9 10Z"/>
<path fill="${C.ridgeNear}" d="M0 262 70 230l46 18 40-26 58 34 40-16 64 30 52-34 52 26 46-14 62 32 52-30 44 22 74-28 V360H0Z"/>
<rect x="295" y="0" width="10" height="360" fill="${C.wood}"/><rect x="0" y="160" width="600" height="10" fill="${C.wood}"/>
</svg>`;
  return uri(svg);
}

/** Parcels on a sill. `lit` is the index of a parcel with its lid off. */
export function shelfSvg(width: number, lit = -1) {
  const parcels = [
    { w: 120, h: 96, fill: C.kraft, ribbon: C.cranberry },
    { w: 92, h: 128, fill: C.cranberry, ribbon: C.paper },
    { w: 150, h: 78, fill: C.pine, ribbon: C.candle },
    { w: 108, h: 108, fill: '#2c3a63', ribbon: '#e0475e' },
    { w: 96, h: 120, fill: C.gold, ribbon: C.cranberry },
  ];
  const base = 180;
  let x = 26;
  let body = '';
  parcels.forEach((p, i) => {
    if (x + p.w > width - 16) return;
    const y = base - p.h;
    const cx = x + p.w / 2;
    const lid = 18;
    if (i === lit) body += `<ellipse cx="${cx}" cy="${base}" rx="${p.w * 0.8}" ry="12" fill="${C.candle}" opacity=".45"/>`;
    body += `<rect x="${x}" y="${y + lid}" width="${p.w}" height="${p.h - lid}" rx="3" fill="${p.fill}"/>`;
    body += `<rect x="${cx - 7}" y="${y + lid}" width="14" height="${p.h - lid}" fill="${p.ribbon}"/>`;
    body += `<rect x="${x}" y="${y + lid + (p.h - lid) * 0.5 - 7}" width="${p.w}" height="14" fill="${p.ribbon}"/>`;
    body += `<rect x="${x}" y="${base - 8}" width="${p.w}" height="8" fill="#000" opacity=".12"/>`;
    if (i === lit) {
      body += `<g transform="rotate(22 ${x + p.w} ${y - 24})"><rect x="${x + p.w * 0.35}" y="${y - 34}" width="${p.w + 10}" height="${lid + 2}" rx="3" fill="${p.fill}"/><rect x="${x + p.w * 0.35 + p.w / 2 - 2}" y="${y - 34}" width="14" height="${lid + 2}" fill="${p.ribbon}"/></g>`;
    } else {
      body += `<rect x="${x - 6}" y="${y}" width="${p.w + 12}" height="${lid + 2}" rx="3" fill="${p.fill}"/>`;
      body += `<rect x="${cx - 7}" y="${y}" width="14" height="${lid + 2}" fill="${p.ribbon}"/>`;
      body += `<path d="M${cx} ${y} c-10 -16 -32 -26 -40 -16 s 8 22 40 16 Z M${cx} ${y} c10 -16 32 -26 40 -16 s -8 22 -40 16 Z" fill="${p.ribbon}"/>`;
      body += `<ellipse cx="${cx}" cy="${y}" rx="7" ry="6" fill="${p.ribbon}"/>`;
    }
    x += p.w + 24;
  });
  return uri(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="210" viewBox="0 0 ${width} 210">${body}<rect x="0" y="${base}" width="${width}" height="6" fill="${C.woodHi}"/><rect x="0" y="${base + 6}" width="${width}" height="20" fill="${C.wood}"/><rect x="0" y="${base + 26}" width="${width}" height="4" fill="#2e1c10"/></svg>`);
}

export async function render(tree: Node) {
  const svg = await satori(tree as any, { width: 1200, height: 630, fonts: await fonts() });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true, quality: 92, effort: 8 }).toBuffer();
}

export { C };
