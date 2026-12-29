// Makes public/photos, public/animals, and public/paint from docs/photos and docs/cutouts. Run after adding a picture:
//   node scripts/photos.mjs
import fs from 'node:fs';
import sharp from 'sharp';

const FRAME = [0.085, 0.09, 0.83, 0.81]; // the prints on display are photographed in black frames
// name: [source, crop as fractions (left, top, width, height), or nothing for the whole picture]
const PHOTOS = {
  portrait: ['scott-as-marine', [0.03, 0.02, 0.94, 0.96]], 'scott-carving': ['coyote-being-carved'], 'carving-dust': ['shed-bear-dust'], 'carousel-panorama': ['carousel-panorama'],
  'carousel-warm': ['carousel-wide-warm'], 'carousel-at-night': ['carousel-at-night'], maker: ['../../concepts/gpt/assets/maker'], 'building-and-sign': ['building-and-sign'], 'first-rabbit': ['first-rabbit'],
  'giraffe-bare': ['giraffe-in-bare-wood'], 'giraffe-painted': ['giraffe-painted'], gears: ['gears'], rafters: ['maintenance-in-the-rafters'], 'ring-work': ['volunteers-repairing'],
  garden: ['garden-volunteer'], parade: ['parade-volunteers'], ramp: ['ramp-and-wheelchair'], rider: ['rider-hugging-rooster'], 'workshop-wall': ['workshop-wall'], aspens: ['aspens-nederland'],
  'party-table': ['party-table'], 'story-booth': ['story-booth'], 'pig-mayor': ['pig-mayor'], 'giraffe-mayor': ['giraffe-mayor'], 'moose-close-up': ['moose-close-up'], 'zebra-on-carousel': ['zebra-on-carousel'],
  'peacock-close-up': ['peacock-close-up'], 'staff-and-board': ['staff-and-board-2022'], 'butterfly-outside': ['butterfly-outside'], 'fire-morning': ['fire-morning'], 'podcast-cover': ['podcast-cover'],
  tortoise: ['tortoise'], sloth: ['sloth'], beehive: ['beehive'], cherubs: ['cherubs'], 'wolf-owl': ['wolf-owl', [0.13, 0.04, 0.74, 0.92]], macaw: ['macaw'], 'moose-tools': ['moose-tools'], wall: ['somewhere-else-giraffe'],
  'giraffe-sketch': ['shed-giraffe-sketch'], 'window-ocean': ['window-ocean', [0.02, 0.12, 0.96, 0.8]], 'window-scarlet': ['window-scarlet', [0.02, 0.05, 0.96, 0.85]],
  'board-church-photo': ['board-church', [0.02, 0.05, 0.96, 0.9]], 'board-boat': ['board-boat', [0.02, 0.05, 0.96, 0.9]], 'board-milkmaid': ['board-milkmaid', [0.02, 0.05, 0.96, 0.9]], 'board-lighthouse': ['rounding-board-lighthouse', [0.03, 0.06, 0.94, 0.84]],
  ...Object.fromEntries(['patent', 'looff-first', 'saltair', 'arriving', 'mirrors', '1986', 'disassemble', 'assembled', 'animals-await'].map((n) => [`ex-${n}`, [`ex-${n}`, FRAME]])),
  ...Object.fromEntries(fs.readdirSync('docs/photos').filter((f) => /^shed-(?!bear-dust|giraffe-sketch)/.test(f)).map((f) => [f.slice(0, -5), [f.slice(0, -5)]])),
};
const OVALS = ['board-gorillas', 'board-rhinos', 'board-whales', 'rounding-board-elephants', 'rounding-board-leopards'];
const SIZES = [480, 900, 1500];
for (const d of ['photos', 'animals', 'paint', 'images']) fs.mkdirSync(`public/${d}`, { recursive: true });
const dims = {};
const save = async (img, name, dir = 'photos', sizes = SIZES) => {
  const buf = await img.png().toBuffer(), m = await sharp(buf).metadata(), out = [];
  for (const w of sizes) {
    if (out.length && w > m.width * 1.05 && out.at(-1) >= m.width) break;
    const width = Math.min(w, m.width);
    await sharp(buf).resize(width).webp({ quality: dir === 'animals' ? 82 : 76, alphaQuality: 90 }).toFile(`public/${dir}/${name}-${width}.webp`);
    out.push(width);
    if (width === m.width) break;
  }
  dims[`${dir}/${name}`] = { w: m.width, h: m.height, sizes: out };
};
await Promise.all(Object.entries(PHOTOS).map(async ([name, [src, crop]]) => {
  let img = sharp(`docs/photos/${src}.webp`);
  if (crop) {
    const { width: w, height: h } = await img.metadata(), [l, t, cw, ch] = crop;
    img = img.extract({ left: Math.round(l * w), top: Math.round(t * h), width: Math.round(cw * w), height: Math.round(ch * h) });
  }
  await save(img, name);
}));
// The endangered animals are ovals on white. Cut the white away.
await Promise.all(OVALS.map(async (n) => {
  const { data, info } = await sharp(`docs/photos/${n}.webp`).trim({ background: '#fff', threshold: 12 }).toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const mask = Buffer.from(`<svg width="${w}" height="${h}"><ellipse cx="${w / 2}" cy="${h / 2}" rx="${w / 2 - 2}" ry="${h / 2 - 2}" fill="#fff"/></svg>`);
  await save(sharp(await sharp(data).ensureAlpha().composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer()), n.replace('rounding-', ''));
}));

// Animals, and a swatch of each one's own paint for its name. The swatch is darkened until its brightest pixel
// still reaches 3.2:1 on the wood ground, which is enough for display type.
const lin = (c) => (c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
const srgb = (l) => 255 * (l <= 0.0031308 ? l * 12.92 : 1.055 * l ** (1 / 2.4) - 0.055);
const lum = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const MAX = (lum(0xf0, 0xc1, 0x8f) + 0.05) / 3.25 - 0.05;
// Where to take the swatch when the middle of the animal is mostly saddle (left, top, width, height).
const SWATCH = { pig: [0.56, 0.3, 0.36, 0.3], moose: [0.3, 0.3, 0.6, 0.45] };
export async function swatch(file, out, [l, t, w, h] = [0.2, 0.25, 0.6, 0.5]) {
  const { width: W, height: H } = await sharp(file).metadata();
  const { data, info } = await sharp(file).ensureAlpha().extract({ left: Math.round(W * l), top: Math.round(H * t), width: Math.round(W * w), height: Math.round(H * h) }).resize(900).raw().toBuffer({ resolveWithObject: true });
  let r = 0, g = 0, b = 0, n = 0;
  for (let i = 0; i < data.length; i += 4) if (data[i + 3] > 240) { r += data[i]; g += data[i + 1]; b += data[i + 2]; n++; }
  const avg = [r / n, g / n, b / n], px = Buffer.alloc(info.width * info.height * 3);
  for (let i = 0, o = 0; i < data.length; i += 4, o += 3) {
    const a = data[i + 3] / 255, c = [0, 1, 2].map((k) => data[i + k] * a + avg[k] * (1 - a)), l = lum(...c) || 1e-4;
    const to = MAX * 0.97 * (l / (l + 0.18)) * 1.18, k = Math.min(to, MAX * 0.97) / l;
    let v = c.map((x) => lin(x) * k);
    const grey = v[0] * 0.2126 + v[1] * 0.7152 + v[2] * 0.0722;
    v = v.map((x) => Math.max(0, grey + (x - grey) * 1.25)); // keep the color from going muddy
    const l2 = v[0] * 0.2126 + v[1] * 0.7152 + v[2] * 0.0722, f = l2 > MAX * 0.97 ? (MAX * 0.97) / l2 : 1;
    v.forEach((x, j) => { px[o + j] = Math.min(255, srgb(x * f)); });
  }
  await sharp(px, { raw: { width: info.width, height: info.height, channels: 3 } }).webp({ quality: 72 }).toFile(out);
}
const cut = fs.readdirSync('docs/cutouts').filter((f) => f.endsWith('.webp') && !/mermaid|twirling/.test(f)).map((f) => f.slice(0, -5));
await Promise.all(cut.map(async (n) => { await save(sharp(`docs/cutouts/${n}.webp`), n, 'animals', [360, 820]); await swatch(`docs/cutouts/${n}.webp`, `public/paint/${n}.webp`, SWATCH[n]); }));
for (const f of ['bear', 'wood', 'paint', 'grain']) fs.copyFileSync(`concepts/gpt/assets/${f}.webp`, `public/images/${f}.webp`);
await sharp('concepts/gpt/assets/bear.webp').resize(720).webp({ quality: 80 }).toFile('public/images/bear-720.webp');
fs.copyFileSync('concepts/gpt/assets/sprig.svg', 'public/images/sprig.svg');
await sharp('docs/brand/logo-badge.png').resize(160).webp({ quality: 88 }).toFile('public/images/badge.webp');
await sharp('docs/brand/logo-badge.png').resize(64).png().toFile('public/favicon.png');
for (const n of ['alpaca', 'elephant', 'gorilla', 'pig', 'zebra']) await sharp(`docs/drawings/${n}.webp`).resize(640).webp({ quality: 70 }).toFile(`public/images/color-${n}.webp`);
for (const n of ['dog', 'dolphin']) await sharp(`docs/photos/coloring-${n}.webp`).resize(640).webp({ quality: 70 }).toFile(`public/images/color-${n}.webp`);
fs.writeFileSync('src/content/pictures.json', JSON.stringify(dims, Object.keys(dims).sort().concat(['w', 'h', 'sizes']), 0).replace(/\},/g, '},\n') + '\n');
console.log(`photos: ${Object.keys(dims).length} pictures`);
