// Prepares concept C comp assets from LYG's own photos (downloaded at width=2400 from lovelandyouthgardeners.org's Square CDN).
// usage: node prep-assets.mjs <srcdir> <outdir>   (outdir = sites/lovelandyouthgardeners/concepts/opus-2/concept-c/assets)
// Photos are resized only (no filters, no overlays). The crest is the LYG logo art with its "What's happening at LYG?" line masked out.
import sharp from 'sharp';
const [src, out] = process.argv.slice(2);
const photos = { p039: 1800, p046: 1600, p049: 1800, p035: 1600, p007: 900, p022: 900, p026: 900, p051: 900, p048: 1000, p050: 1000,
  p056: 900, p003: 900, p011: 900, p054: 1000, p053: 900, p012: 900, p094: 1000, p073: 1200 };
for (const [id, w] of Object.entries(photos)) {
  await sharp(`${src}/${id}`).rotate().resize({ width: w, height: w, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 80, mozjpeg: true }).toFile(`${out}/${id}.jpg`);
}
// Crest: mask the hand-lettered line (white polygon in 1024-wide coordinates, scaled x2), then crop to the art.
const pts = [[20,340],[100,335],[165,282],[215,242],[250,207],[330,186],[420,176],[540,162],[565,90],[540,55],[380,55],[250,88],[130,165],[20,278]]
  .map(([x, y]) => `${x * 2},${y * 2}`).join(' ');
const mask = Buffer.from(`<svg width="2048" height="1489"><polygon points="${pts}" fill="#fff"/></svg>`);
const masked = await sharp(`${src}/p095`).flatten({ background: '#fff' }).composite([{ input: mask }]).png().toBuffer();
await sharp(masked).extract({ left: 120, top: 70, width: 1880, height: 1160 }).resize(720).png().toFile(`${out}/lyg-crest.png`);
console.log('done');
