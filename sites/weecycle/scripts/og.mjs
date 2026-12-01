// Builds the 1200×630 share images in public/og/ from WeeCycle's own photos:
// the page title in Catamaran 900, the WeeCycle logo, and one uncropped photo.
// No frame, no eyebrow, no masks. Run with `pnpm og` (not part of the build).
// Card text lives in src/lib/og-cards.json so pages reuse it for og:image:alt.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'public/og');
const nm = (p) => path.join(root, 'node_modules', p);
const PAGES = JSON.parse(await fs.readFile(path.join(root, 'src/lib/og-cards.json'), 'utf8'));

const C = { paper: '#fff8f0', ink: '#2b1e36', orangeDeep: '#a64b05' };
const fonts = [
  { name: 'Catamaran', data: await fs.readFile(nm('@fontsource/catamaran/files/catamaran-latin-900-normal.woff')), weight: 900, style: 'normal' },
];
const logo = `data:image/png;base64,${(await sharp(path.join(root, 'src/assets/brand/logo-weecycle.png')).resize({ width: 440 }).png().toBuffer()).toString('base64')}`;

// Fit the whole photo (no crop) inside a box.
async function photo(name, boxW, boxH) {
  const file = path.join(root, 'src/assets/photos', `${name}.jpg`);
  const { width, height } = await sharp(file).metadata();
  const scale = Math.min(boxW / width, boxH / height);
  const w = Math.round(width * scale);
  const h = Math.round(height * scale);
  const buf = await sharp(file).resize(w, h).jpeg({ quality: 82 }).toBuffer();
  return { src: `data:image/jpeg;base64,${buf.toString('base64')}`, w, h };
}

const h = (type, style, children) => ({ type, props: { style, children } });

async function render(p) {
  const img = await photo(p.photo, 470, 534);
  const title = p.slug === 'home' ? null : p.title;
  const size = (p.title.length > 34 ? 62 : p.title.length > 22 ? 76 : 92);
  const tree = h('div', { width: 1200, height: 630, display: 'flex', background: C.paper, fontFamily: 'Catamaran', padding: 48 }, [
    h('div', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 1104 - img.w - 48, height: 534 }, [
      { type: 'img', props: { src: logo, width: 220, height: 56 } },
      title
        ? h('div', { display: 'block', fontSize: size, lineHeight: 0.9, letterSpacing: -2, color: C.ink, width: 1104 - img.w - 48 }, title)
        : h('div', { display: 'flex', flexDirection: 'column', fontSize: 84, lineHeight: 0.88, letterSpacing: -3, color: C.ink }, [
            h('div', { display: 'flex' }, 'Connecting'),
            h('div', { display: 'flex', color: C.orangeDeep }, 'wee ones'),
            h('div', { display: 'flex' }, 'to baby'),
            h('div', { display: 'flex' }, 'essentials'),
          ]),
    ]),
    h('div', { display: 'flex', width: img.w + 48, height: 534, justifyContent: 'flex-end', alignItems: 'flex-end' }, [
      { type: 'img', props: { src: img.src, width: img.w, height: img.h } },
    ]),
  ]);
  const svg = await satori(tree, { width: 1200, height: 630, fonts });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
  const optimized = await sharp(png).png({ compressionLevel: 9 }).toBuffer();
  await fs.writeFile(path.join(out, `${p.slug}.png`), optimized);
  return optimized.length;
}

await fs.mkdir(out, { recursive: true });
for (const p of PAGES) {
  const bytes = await render(p);
  console.log(`og/${p.slug}.png ${(bytes / 1024).toFixed(0)} KB`);
}
