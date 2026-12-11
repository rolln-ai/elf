// Resizes the org's own photos from docs/photos into this concept's assets folder.
// Run from the repo root: node sites/stfrancis/concepts/fable/assets/_build.mjs
import sharp from 'sharp';
const P = 'sites/stfrancis/docs/photos/', B = P + 'brand/', O = 'sites/stfrancis/concepts/fable/assets/';
const jobs = [
  ['portrait-under-awning.jpg', 'door-curtis', [1600, 900]],
  ['information-desk.jpg', 'day-center', [1798, 900]],
  ['outreach-on-the-street.jpg', 'outreach', [1800, 900]],
  ['employment-desk.jpg', 'employment', [1400, 800]],
  ['key-held-up.jpg', 'keys', [1500, 800]],
  ['key-in-door.jpg', 'key-in-door', [2000, 1000]],
  ['volunteer-laundry.jpg', 'volunteer', [1400, 800]],
];
for (const [src, name, widths] of jobs) {
  for (const w of widths) {
    await sharp(P + src).resize({ width: w, withoutEnlargement: true }).webp({ quality: 82 }).toFile(`${O}${name}-${w}.webp`);
  }
}
// The real Employment Services double door, cut into its two leaves.
const door = { top: 147, height: 638 };
await sharp(P + 'employment-door.jpg').extract({ left: 810, width: 278, ...door }).resize({ width: 556 }).webp({ quality: 80 }).toFile(O + 'employment-door-left.webp');
await sharp(P + 'employment-door.jpg').extract({ left: 1088, width: 290, ...door }).resize({ width: 580 }).webp({ quality: 80 }).toFile(O + 'employment-door-right.webp');
// Seal: white linework on transparent (as on the green key fob), and the olive-ring seal with white removed.
{
  const { data, info } = await sharp(B + 'StFranLogo_bw.png').resize(640).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(data.length);
  for (let i = 0; i < data.length; i += 4) {
    const lum = (data[i] + data[i + 1] + data[i + 2]) / 3;
    out[i] = out[i + 1] = out[i + 2] = 255;
    out[i + 3] = Math.round((255 - lum) * (data[i + 3] / 255));
  }
  await sharp(out, { raw: info }).webp({ quality: 90, alphaQuality: 95 }).toFile(O + 'seal-white.webp');
}
{
  const { data, info } = await sharp(B + 'logo.jpg').resize(400).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(data.length);
  for (let i = 0; i < data.length; i += 4) {
    const a = 1 - Math.min(data[i], data[i + 1], data[i + 2]) / 255;
    for (let c = 0; c < 3; c++) out[i + c] = a > 0.02 ? Math.max(0, Math.min(255, Math.round((data[i + c] - (1 - a) * 255) / a))) : 0;
    out[i + 3] = Math.round(a * 255);
  }
  await sharp(out, { raw: info }).webp({ quality: 90, alphaQuality: 95 }).toFile(O + 'seal.webp');
  await sharp(out, { raw: info }).resize(96).png().toFile(O + 'favicon.png');
}
