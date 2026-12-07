// Writes the favicon, the touch icon, and the 512px icon from LYG's fists crest
// on the cream name-tag color. Run once: node scripts/icons.mjs
import sharp from 'sharp';
const crest = 'src/assets/brand/lyg-crest.png';
const make = async (size, file, pad = 0.1) => {
  const inner = Math.round(size * (1 - pad * 2));
  const c = await sharp(crest).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: '#FFFBF4' } }).composite([{ input: c, gravity: 'center' }]).png({ compressionLevel: 9 }).toFile(file);
};
await make(32, 'public/favicon-32.png', 0.04);
await make(180, 'public/apple-touch-icon.png', 0.12);
await make(512, 'public/icon-512.png', 0.12);
console.log('icons written');
