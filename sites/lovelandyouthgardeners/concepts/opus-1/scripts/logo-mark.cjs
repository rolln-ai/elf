// Cuts the LYG fists mark out of the "What's happening at LYG?" graphic on their homepage:
// paints out the lettering, makes the white ground transparent, and trims.
// usage: node .../logo-mark.cjs <in.png> <out.png>
const sharp = require('sharp');
(async () => {
  const [inp, out] = process.argv.slice(2);
  const base = await sharp(inp).resize(900).flatten({ background: '#ffffff' }).toBuffer();
  const mask = Buffer.from(`<svg width="900" height="654"><polygon fill="#fff" points="0,0 560,0 498,112 468,150 400,160 330,170 250,196 190,214 150,242 112,270 80,300 30,330 0,330"/></svg>`);
  const { data, info } = await sharp(base).composite([{ input: mask }]).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const m = Math.min(data[i], data[i + 1], data[i + 2]);
    if (m > 240) data[i + 3] = 0; else if (m > 215) data[i + 3] = Math.round(255 * (240 - m) / 25);
  }
  await sharp(data, { raw: info }).trim().png().toFile(out);
})();
