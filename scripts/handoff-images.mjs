// Extra handoff images from a day's captures, in the same quiet style as
// `pnpm capture <slug> compare` (off-white card, small Before / After captions
// with each host above the screenshots, rounded corners, no type on a page).
//
//   node scripts/handoff-images.mjs <slug>
//
// Writes to handoff/:
//   <slug>-before-after-16x9.png    1600×900, before | after (desktop, top of the page)
//   <slug>-before-after-square.png  1600×1600, before stacked over after (desktop first screens)
//   <slug>-after-mobile.png         the rebuild's phone first screen, on the same card
import { existsSync } from 'node:fs';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const slug = process.argv[2];
if (!/^[a-z0-9-]+$/.test(slug ?? '')) {
  console.error('usage: node scripts/handoff-images.mjs <slug>');
  process.exit(1);
}
const CAPS = join(ROOT, 'src/content/days', slug, 'captures');
const OUT = join(ROOT, 'handoff');
const need = (f) => {
  const p = join(CAPS, f);
  if (!existsSync(p)) {
    console.error(`missing ${p}: run pnpm capture ${slug} before/after first`);
    process.exit(1);
  }
  return p;
};
const manifest = existsSync(join(CAPS, 'captures.json')) ? JSON.parse(await readFile(join(CAPS, 'captures.json'), 'utf8')) : {};
const host = (p) => {
  const u = manifest.files?.[`${p}-desktop-first.webp`]?.url;
  return u ? new URL(u).host.replace(/^www\./, '') : '';
};
const PAD = 28, GAP = 16, R = 8, CAP = 34, BG = '#f7f4ee';
const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const caption = (x, y, label, sub) =>
  `<text x="${x}" y="${y}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="16" fill="#241d2c"><tspan font-weight="700">${esc(label)}</tspan><tspan fill="#6b6370" dx="8">${esc(sub)}</tspan></text>`;
async function panel(file, w, h) {
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="${R}"/></svg>`);
  const edge = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="${R}" fill="none" stroke="#d9d1c4"/></svg>`);
  return sharp(file).resize({ width: w, height: h, fit: 'cover', position: 'top' }).composite([{ input: mask, blend: 'dest-in' }, { input: edge }]).png().toBuffer();
}
async function write(name, W, H, svgText, layers) {
  let png = await sharp({ create: { width: W, height: H, channels: 4, background: BG } })
    .composite([{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${svgText}</svg>`) }, ...layers])
    .png({ compressionLevel: 9 })
    .toBuffer();
  for (const colours of [256, 192, 128]) {
    if (png.length < 1_500_000) break;
    png = await sharp(png).png({ palette: true, colours, quality: 90, effort: 10, compressionLevel: 9 }).toBuffer();
  }
  await mkdir(OUT, { recursive: true });
  const out = join(OUT, name);
  await writeFile(out, png);
  const meta = await sharp(png).metadata();
  console.log(`${out}  ${meta.width}×${meta.height}  ${(png.length / 1024).toFixed(0)} KB`);
}

// 16:9, side by side. Taller than the email image, so it uses the top of each
// whole-page capture (1440 px wide) instead of the 900 px first screen.
{
  const W = 1600, H = 900;
  const colW = (W - 2 * PAD - GAP) / 2;
  const imgH = H - 2 * PAD - CAP;
  const [l, r] = await Promise.all([panel(need('before-desktop-full.webp'), colW, imgH), panel(need('after-desktop-full.webp'), colW, imgH)]);
  await write(`${slug}-before-after-16x9.png`, W, H, caption(PAD + 2, PAD + 21, 'Before', host('before')) + caption(PAD + colW + GAP + 2, PAD + 21, 'After', host('after')), [
    { input: l, left: PAD, top: PAD + CAP },
    { input: r, left: PAD + colW + GAP, top: PAD + CAP },
  ]);
}

// Square, before stacked over after (desktop first screens, top-aligned crop).
{
  const W = 1600, H = 1600;
  const imgW = W - 2 * PAD;
  const imgH = Math.floor((H - 2 * PAD - 2 * CAP - GAP) / 2);
  const top2 = PAD + CAP + imgH + GAP;
  const [a, b] = await Promise.all([panel(need('before-desktop-first.webp'), imgW, imgH), panel(need('after-desktop-first.webp'), imgW, imgH)]);
  await write(`${slug}-before-after-square.png`, W, H, caption(PAD + 2, PAD + 21, 'Before', host('before')) + caption(PAD + 2, top2 + 21, 'After', host('after')), [
    { input: a, left: PAD, top: PAD + CAP },
    { input: b, left: PAD, top: top2 + CAP },
  ]);
}

// The rebuild's phone first screen alone (390×844 at 2×).
{
  const f = need('after-mobile-first.webp');
  const { width, height } = await sharp(f).metadata();
  const W = width + 2 * PAD, H = height + 2 * PAD + CAP;
  const p = await panel(f, width, height);
  await write(`${slug}-after-mobile.png`, W, H, caption(PAD + 2, PAD + 21, 'After', host('after')), [{ input: p, left: PAD, top: PAD + CAP }]);
}
