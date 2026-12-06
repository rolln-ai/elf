// Prepares comp photos from LAC's own images (downloaded from lakewoodarts.org's Squarespace CDN).
// usage (from repo root): node sites/lakewoodarts/concepts/fable/scripts/prep-assets.mjs <srcdir>
// Concept A gets ink-on-paper duotones (a gradient map, so faces stay clear). Concept B gets plain color crops.
import sharp from 'sharp';
const src = process.argv[2];
const F = 'sites/lakewoodarts/concepts/fable';
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

// stops: shadow ink, mid ink, paper
async function duotone(file, out, { w, h, pos = 'centre', stops, gamma = 1 }) {
  const { data, info } = await sharp(`${src}/${file}`).rotate().resize(w, h, { fit: 'cover', position: pos })
    .grayscale().normalise({ lower: 2, upper: 98 }).raw().toBuffer({ resolveWithObject: true });
  const [s, m, p] = stops.map(hex);
  const o = Buffer.alloc(info.width * info.height * 3);
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5);
  for (let i = 0; i < info.width * info.height; i++) {
    let t = Math.pow(data[i * info.channels] / 255, gamma) + rnd() * 0.07; // grain, like a riso screen
    t = Math.min(1, Math.max(0, t));
    const c = t < 0.5 ? mix(s, m, t / 0.5) : mix(m, p, (t - 0.5) / 0.5);
    o[i * 3] = c[0]; o[i * 3 + 1] = c[1]; o[i * 3 + 2] = c[2];
  }
  await sharp(o, { raw: { width: info.width, height: info.height, channels: 3 } }).jpeg({ quality: 82 }).toFile(`${F}/${out}`);
}
const color = (file, out, w, h, pos = 'centre') =>
  sharp(`${src}/${file}`).rotate().resize(w, h, { fit: 'cover', position: pos }).jpeg({ quality: 80 }).toFile(`${F}/${out}`);

const TEAL = '#12303A', SKY = '#2FB4EE', PAPER = '#F3EDE0', VERM = '#E8541E', DEEP = '#5A1E0C';
await duotone('easel.jpg', 'concept-a/assets/easel-duo.jpg', { w: 1040, h: 1300, pos: 'top', stops: [TEAL, SKY, PAPER], gamma: 0.9 });
await duotone('family.jpg', 'concept-a/assets/family-duo.jpg', { w: 1400, h: 960, stops: [DEEP, VERM, PAPER], gamma: 0.85 });
await duotone('barb.jpg', 'concept-a/assets/barb-duo.jpg', { w: 900, h: 900, pos: 'right', stops: [TEAL, SKY, PAPER], gamma: 0.9 });
await duotone('printer.jpg', 'concept-a/assets/printer-duo.jpg', { w: 900, h: 1100, pos: 'top', stops: [TEAL, '#5E8A7A', PAPER], gamma: 0.9 });
await sharp(`${src}/logo.jpg`).png().toFile(`${F}/concept-a/assets/lac-logo.png`);
await sharp(`${src}/logo.jpg`).png().toFile(`${F}/concept-b/assets/lac-logo.png`);

await color('barb.jpg', 'concept-b/assets/barb.jpg', 1000, 750);
await color('family.jpg', 'concept-b/assets/family.jpg', 1000, 750);
await color('printer.jpg', 'concept-b/assets/printer.jpg', 720, 900, 'top');
await color('two.jpg', 'concept-b/assets/two.jpg', 720, 900, 'centre');
await color('easel.jpg', 'concept-b/assets/easel.jpg', 720, 960, 'top');
await color('kitchen.jpg', 'concept-b/assets/kitchen.jpg', 800, 600);
await color('gallery2.jpg', 'concept-b/assets/community-walls.jpg', 1200, 800);
await color('panels.jpg', 'concept-b/assets/panels.jpg', 1000, 640);
await color('hardhats.jpg', 'concept-b/assets/hardhats.jpg', 800, 600);
await color('exterior.jpg', 'concept-b/assets/exterior.jpg', 1000, 660);
console.log('done');
