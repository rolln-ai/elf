// Re-encodes the heaviest files in public/media so the repo stays a sane size.
import fs from 'node:fs'; import sharp from 'sharp';
let saved = 0;
for (const f of fs.readdirSync('public/media')) {
  const p = `public/media/${f}`; const s = fs.statSync(p).size;
  const thumb = f.endsWith('-440.webp');
  if (s < (thumb ? 45000 : 110000)) continue;
  const buf = await sharp(fs.readFileSync(p)).webp({ quality: thumb ? 62 : 64, effort: 6 }).toBuffer();
  if (buf.length < s * 0.9) { fs.writeFileSync(p, buf); saved += s - buf.length; }
}
console.log('saved MB', (saved / 1e6).toFixed(1));
