// Contact sheets of docs/crawl/photos/ for choosing photos (not committed).
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const dir = 'docs/crawl/photos';
const out = 'docs/crawl/contact';
fs.mkdirSync(out, { recursive: true });
const files = fs.readdirSync(dir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort((a, b) => parseInt(a) - parseInt(b));
const W = 300, H = 220, COLS = 4, PER = 16;
for (let s = 0; s * PER < files.length; s++) {
  const batch = files.slice(s * PER, s * PER + PER);
  const tiles = await Promise.all(
    batch.map(async (f, i) => {
      const img = await sharp(path.join(dir, f), { failOn: 'none' }).rotate().resize(W, H - 24, { fit: 'contain', background: '#fff' }).toBuffer();
      const label = Buffer.from(`<svg width="${W}" height="24"><rect width="100%" height="100%" fill="#fff"/><text x="4" y="16" font-size="12" font-family="Helvetica">${f.slice(0, 44).replace(/&/g, '&amp;')}</text></svg>`);
      return [
        { input: img, left: (i % COLS) * W, top: Math.floor(i / COLS) * H },
        { input: label, left: (i % COLS) * W, top: Math.floor(i / COLS) * H + H - 24 },
      ];
    }),
  );
  await sharp({ create: { width: W * COLS, height: H * Math.ceil(batch.length / COLS), channels: 3, background: '#ddd' } })
    .composite(tiles.flat())
    .jpeg({ quality: 70 })
    .toFile(path.join(out, `sheet-${s + 1}.jpg`));
}
console.log(files.length, 'photos,', Math.ceil(files.length / PER), 'sheets');
