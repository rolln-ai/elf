// Writes public/thumbs/*.webp (360×240, cropped to fill) for the first local
// image of every post with no frontmatter image, so post lists show each
// post's own picture without loading the full-size file. Runs before the build.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { thumbPath, firstImageRe } from '../src/lib/thumb.mjs';

const dir = 'src/content/posts';
fs.mkdirSync('public/thumbs', { recursive: true });
let made = 0, kept = 0;
for (const f of fs.readdirSync(dir)) {
  const text = fs.readFileSync(path.join(dir, f), 'utf8');
  if (/^image:\s*\S/m.test(text)) continue;
  for (const m of text.matchAll(firstImageRe)) {
    const src = m[1] ?? m[2];
    if (!src?.startsWith('/')) continue;
    const file = path.join('public', decodeURIComponent(src));
    if (!fs.existsSync(file)) continue;
    let meta;
    try { meta = await sharp(file).metadata(); } catch { continue; }
    if (!meta.width || meta.width < 160) continue;
    const out = path.join('public', thumbPath(src));
    if (fs.existsSync(out)) { kept++; break; }
    await sharp(file).resize(360, 240, { fit: 'cover', position: 'attention' }).webp({ quality: 72 }).toFile(out);
    made++;
    break;
  }
}
console.log(`thumbs: ${made} made, ${kept} kept`);
