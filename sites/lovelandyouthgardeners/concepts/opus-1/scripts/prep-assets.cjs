// Crops LYG's own photos (downloaded from lovelandyouthgardeners.org, width=2400) for the comps.
// usage (repo root, sharp on NODE_PATH): node sites/lovelandyouthgardeners/concepts/opus-1/scripts/prep-assets.cjs <srcdir>
// Crops are set by hand as fractions of the original (x, y, w, h) so faces sit clear of every edge.
const sharp = require('sharp');
const src = process.argv[2];
const F = 'sites/lovelandyouthgardeners/concepts/opus-1';
async function crop(id, out, W, H, [fx, fy, fw, fh] = [0, 0, 1, 1]) {
  const img = sharp(`${src}/${id}.img`).rotate();
  const m = await img.metadata();
  const left = Math.round(fx * m.width), top = Math.round(fy * m.height);
  const width = Math.round(fw * m.width), height = Math.round(fh * m.height);
  await sharp(`${src}/${id}.img`).rotate().extract({ left, top, width: Math.min(width, m.width - left), height: Math.min(height, m.height - top) })
    .resize(W, H, { fit: 'cover', position: 'centre' }).jpeg({ quality: 80, mozjpeg: true }).toFile(`${F}/${out}`);
}
(async () => {
  // Concept A: The Plot
  await crop('p022', 'concept-a/assets/teen-tall.jpg', 760, 1200, [0.38, 0.0, 0.62, 0.92]);
  await crop('p022', 'concept-a/assets/teen-wide.jpg', 780, 560, [0.30, 0.02, 0.68, 0.46]);
  await crop('p024', 'concept-a/assets/volunteer.jpg', 640, 480, [0, 0.08, 1, 0.72]);
  await crop('p050', 'concept-a/assets/chickens.jpg', 640, 480, [0.05, 0.1, 0.9, 0.8]);
  await crop('p048', 'concept-a/assets/bees.jpg', 640, 480, [0, 0.0, 1, 1]);
  await crop('p035', 'concept-a/assets/dome.jpg', 640, 480, [0.0, 0.05, 1, 0.9]);
  await crop('p046', 'concept-a/assets/sail.jpg', 640, 480, [0.0, 0.0, 1, 1]);
  await crop('p007', 'concept-a/assets/stand.jpg', 640, 480, [0.0, 0.1, 1, 0.6]);
  await crop('p012', 'concept-a/assets/beds.jpg', 640, 480, [0.0, 0.0, 1, 1]);
  await crop('p065', 'concept-a/assets/path.jpg', 1200, 700, [0.0, 0.1, 1, 0.85]);
  // Concept B: Farm Stand
  await crop('p026', 'concept-b/assets/bouquet.jpg', 820, 1100, [0.0, 0.03, 1, 0.97]);
  await crop('p026', 'concept-b/assets/bouquet-m.jpg', 780, 760, [0.0, 0.10, 1, 0.62]);
  await crop('p051', 'concept-b/assets/squash.jpg', 640, 800, [0.0, 0.10, 1, 0.8]);
  await crop('p007', 'concept-b/assets/stand.jpg', 900, 1000, [0.0, 0.08, 1, 0.75]);
  await crop('p036', 'concept-b/assets/market.jpg', 960, 720);
  await crop('p084', 'concept-b/assets/honey.jpg', 600, 600, [0, 0.15, 1, 0.75]);
  await crop('p050', 'concept-b/assets/eggs.jpg', 600, 600, [0.05, 0.05, 0.9, 0.95]);
  await crop('p003', 'concept-b/assets/veg.jpg', 600, 600, [0, 0.35, 1, 0.65]);
  await crop('p006', 'concept-b/assets/flowers.jpg', 600, 600, [0, 0.0, 1, 0.7]);
  await crop('p010', 'concept-b/assets/carrots.jpg', 600, 600, [0.2, 0, 0.6, 1]);
  await crop('p019', 'concept-b/assets/squashes.jpg', 600, 600);
  await sharp(`${src}/p095.img`).resize(900).png().toFile(`${F}/concept-a/assets/logo.png`);
  await sharp(`${src}/p095.img`).resize(900).png().toFile(`${F}/concept-b/assets/logo.png`);
  console.log('done');
})();
