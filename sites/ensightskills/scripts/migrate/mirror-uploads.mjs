// Mirror every live /wp-content/uploads/ file into public/ at the same path, so
// old image and document URLs keep working with no redirect. Images are resized
// to at most 1600px wide and recompressed in their original format (the file
// name and extension do not change). Documents are copied byte for byte.
// Also recompresses public/media/legacy/ (images pasted from Google Docs).
// usage: node scripts/migrate/mirror-uploads.mjs
import { readFileSync, mkdirSync, copyFileSync, statSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import sharp from 'sharp';

const ROOT = new URL('../../', import.meta.url).pathname;
const SRC = ROOT + '.crawl/uploads';
const lines = readFileSync(ROOT + '.crawl/dl.log', 'utf8').split('\n').filter((l) => l.startsWith('200'));
let before = 0, after = 0;

async function squeeze(src, out) {
  const ext = out.split('.').pop().toLowerCase();
  const img = sharp(src, { failOn: 'none' }).rotate();
  const meta = await img.metadata();
  let p = img.resize({ width: Math.min(meta.width || 1600, 1600), withoutEnlargement: true });
  if (ext === 'png') p = p.png({ compressionLevel: 9, palette: true, quality: 80 });
  else if (ext === 'gif') return copyFileSync(src, out);
  else p = p.jpeg({ quality: 78, mozjpeg: true });
  const buf = await p.toBuffer();
  // Keep the original if recompression did not help.
  if (buf.length < statSync(src).size) writeFileSync(out, buf);
  else copyFileSync(src, out);
}

for (const l of lines) {
  const path = l.split(' ')[2];
  const src = SRC + path, out = ROOT + 'public' + path;
  mkdirSync(dirname(out), { recursive: true });
  before += statSync(src).size;
  if (/\.(jpe?g|png|gif)$/i.test(path)) await squeeze(src, out).catch((e) => { console.warn('copy', path, e.message); copyFileSync(src, out); });
  else copyFileSync(src, out);
  after += statSync(out).size;
}
const legacy = ROOT + 'public/media/legacy/';
for (const f of readdirSync(legacy)) {
  const p = legacy + f;
  const b = statSync(p).size;
  const buf = await sharp(p, { failOn: 'none' }).rotate().resize({ width: 1400, withoutEnlargement: true }).jpeg({ quality: 76, mozjpeg: true }).toBuffer();
  if (buf.length < b) writeFileSync(p, buf);
}
console.log(lines.length, 'files', (before / 1e6).toFixed(1), 'MB ->', (after / 1e6).toFixed(1), 'MB');
