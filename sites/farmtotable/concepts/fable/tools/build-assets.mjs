// Builds the concept's images from sites/farmtotable/docs/photos.
// Run from the repo root: node sites/farmtotable/concepts/fable/tools/build-assets.mjs <masks-dir>
// <masks-dir> holds the grayscale subject masks made with tools/lift.swift
// (macOS Vision, VNGenerateForegroundInstanceMaskRequest). Each figure is two
// files of the same size: the scene (the photo) and the part that leaves the frame.
import sharp from 'sharp';
import fs from 'node:fs';

const masks = process.argv[2];
const P = 'sites/farmtotable/docs/photos';
const OUT = 'sites/farmtotable/concepts/fable/assets';
fs.mkdirSync(OUT, { recursive: true });

// crop: region of the source photo. mask: file, and where it sits in the source (for masks made from a tighter crop).
const figures = [
  { key: 'james', src: 'james-oberheide-squash-crate.jpg', crop: [30, 0, 1120, 1206], mask: 'james-oberheide-squash-crate-mask.png', width: 1120 },
  { key: 'broccoli', src: 'hands-holding-broccoli-crowns.jpg', crop: [420, 0, 1540, 1600], mask: 'hands-holding-broccoli-crowns-mask.png', width: 1400 },
  { key: 'tractor', src: 'farmer-on-old-red-tractor.jpg', crop: [60, 580, 2140, 1820], mask: 'farmer-on-old-red-tractor-mask.png', width: 1500 },
  { key: 'cabbage', src: 'volunteer-cutting-cabbage.jpg', crop: [300, 0, 1560, 1584], mask: 'c-cab-mask.png', at: [1250, 150, 700, 800], width: 1400 },
  { key: 'tj', src: 'tj-crouching-in-broccoli.jpg', crop: [0, 0, 843, 1046], mask: 'c-tjbroc-pick-mask.png', at: [0, 560, 843, 486], width: 843 },
];

for (const f of figures) {
  const meta = await sharp(`${P}/${f.src}`).rotate().metadata();
  const W = meta.autoOrient?.width ?? meta.width, H = meta.autoOrient?.height ?? meta.height;
  const [cx, cy, cw, ch] = f.crop;
  const at = f.at ?? [0, 0, W, H];
  // Mask at source size, slightly eroded and feathered so no background rim shows.
  const sized = await sharp(`${masks}/${f.mask}`).resize(at[2], at[3], { fit: 'fill' }).toColourspace('b-w').png().toBuffer();
  const part = await sharp(sized).blur(0.9).linear(1.7, -90).png().toBuffer();
  const full = await sharp({ create: { width: W, height: H, channels: 3, background: '#000' } })
    .composite([{ input: part, left: at[0], top: at[1] }]).png().toBuffer();
  const m = await sharp(full).extract({ left: cx, top: cy, width: cw, height: ch }).toColourspace('b-w').raw().toBuffer();
  const mPng = await sharp(m, { raw: { width: cw, height: ch, channels: 1 } }).png().toBuffer();
  const scene = sharp(`${P}/${f.src}`).rotate().extract({ left: cx, top: cy, width: cw, height: ch });
  const rgb = await scene.clone().removeAlpha().png().toBuffer();
  const h = Math.round(f.width * ch / cw);
  // Resize the photo and the mask separately, then join: sharp resizes before it joins channels.
  const small = await sharp(rgb).resize(f.width, h).png().toBuffer();
  const smallMask = await sharp(mPng).resize(f.width, h, { fit: 'fill' }).toColourspace('b-w').png().toBuffer();
  await sharp(small).webp({ quality: 80 }).toFile(`${OUT}/${f.key}-scene.webp`);
  await sharp(small).joinChannel(smallMask).webp({ quality: 84, alphaQuality: 90 }).toFile(`${OUT}/${f.key}-out.webp`);
  // Report where the lifted part sits, as fractions of the crop, to set the frame insets.
  const data = m, info = { width: cw, height: ch };
  let x0 = info.width, x1 = 0, y0 = info.height, y1 = 0;
  for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) if (data[y * info.width + x] > 128) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  const p = (v) => v.toFixed(3);
  console.log(f.key.padEnd(9), `${f.width}x${h}`, `part: left ${p(x0 / cw)} right ${p(1 - x1 / cw)} top ${p(y0 / ch)} bottom ${p(1 - y1 / ch)}`);
}

await sharp(`${P}/harvest-crew-red-tractor-peaks.jpg`).rotate().resize(2000).webp({ quality: 78 }).toFile(`${OUT}/harvest-crew.webp`);
await sharp(`${P}/harvest-crew-red-tractor-peaks.jpg`).rotate().resize(1000).webp({ quality: 76 }).toFile(`${OUT}/harvest-crew-1000.webp`);

// The seal keeps its own outline. Its field rows are half transparent, so the page puts white behind it, as CFTT's site does.
await sharp(`${P}/brand/logo-seal.png`).resize(360).webp({ quality: 92, alphaQuality: 100 }).toFile(`${OUT}/seal.webp`);
console.log('done');
