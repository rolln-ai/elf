// Cuts the site icons from Mt. Carmel's own logo (src/assets/brand/mt-carmel-logo.png):
// the four-pointed star, without the words or the M's swash beside it.
//   node scripts/icons.mjs
import sharp from 'sharp';
const logo = 'src/assets/brand/mt-carmel-logo.png';
const { height } = await sharp(logo).metadata();
// The star is symmetric, and the M's swash crosses its right arm, so the left
// half (up to the centre line at x 197) is kept and mirrored for the right.
const left = await sharp(logo).extract({ left: 0, top: 0, width: 197, height }).png().toBuffer();
const right = await sharp(left).flop().png().toBuffer();
const star = await sharp({ create: { width: 394, height, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([{ input: left, left: 0, top: 0 }, { input: right, left: 197, top: 0 },
    // where the swash curled over the centre, the arms' own green meets
    { input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="394" height="${height}"><ellipse cx="197" cy="212" rx="18" ry="30" fill="rgb(77,163,95)"/></svg>`), left: 0, top: 0 }]).png().toBuffer()
  .then((b) => sharp(b).trim().png().toBuffer());
const icon = async (size, file, share, bg = '#fff') => {
  const art = await sharp(star).resize({ height: Math.round(size * share) }).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: bg } }).composite([{ input: art, gravity: 'center' }]).png().toFile(`public/${file}`);
};
await icon(512, 'icon-512.png', 0.88);
await icon(192, 'icon-192.png', 0.88);
await icon(180, 'apple-touch-icon.png', 0.84);
await sharp(star).resize(32, 32, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } }).png().toFile('public/favicon-32.png');
console.log('icons: favicon-32.png, icon-192.png, apple-touch-icon.png, and icon-512.png written');
