// Post-build: Ensight's migrated posts and pages carry plain <img> tags from
// WordPress. Add width and height (from the file) and lazy loading to every
// local <img> that lacks them, so pages do not jump as images arrive. Patches
// both dist/client and the Vercel output copy.
import fs from 'node:fs';
import path from 'node:path';
import { imageSize } from '../src/lib/image-size.mjs';

const roots = ['dist/client', '.vercel/output/static'].filter((r) => fs.existsSync(r));
let files = 0, imgs = 0;
for (const root of roots) {
  const walk = (d) => fs.readdirSync(d).flatMap((f) => { const p = path.join(d, f); return fs.statSync(p).isDirectory() ? (/^(_astro|admin|fonts|wp-content|media)$/.test(f) ? [] : walk(p)) : p.endsWith('.html') ? [p] : []; });
  for (const f of walk(root)) {
    const html = fs.readFileSync(f, 'utf8');
    const tags = [...new Set(html.match(/<img\b[^>]*>/g) || [])].filter((t) => !/\swidth=/.test(t) && /\ssrc="\//.test(t));
    if (!tags.length) continue;
    let out = html;
    for (const t of tags) {
      const src = t.match(/\ssrc="([^"]+)"/)[1];
      const s = await imageSize(src, 'public');
      let n = t.replace(/^<img/, `<img${s ? ` width="${s.width}" height="${s.height}"` : ''}`);
      if (!/\sloading=/.test(n)) n = n.replace(/^<img/, '<img loading="lazy"');
      if (!/\sdecoding=/.test(n)) n = n.replace(/^<img/, '<img decoding="async"');
      out = out.split(t).join(n);
      imgs++;
    }
    fs.writeFileSync(f, out); files++;
  }
}
console.log(`img-size: ${imgs} images in ${files} pages`);
