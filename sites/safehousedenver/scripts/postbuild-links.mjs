// News posts are Markdown rendered by Astro, which adds no rel to links. After
// the build, give every outside link in the built pages rel="noopener
// noreferrer" (like every other outbound link on the site), in both the Astro
// output and the copy the Vercel adapter has already made.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dirs = ['dist/client', '.vercel/output/static', 'dist'].map((d) => path.join(root, d)).filter((d) => fs.existsSync(d));
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []));
let changed = 0;
const seen = new Set();
for (const dir of dirs) {
  for (const f of walk(dir)) {
    if (seen.has(f)) continue;
    seen.add(f);
    const html = fs.readFileSync(f, 'utf8');
    const out = html.replace(/<a\b([^>]*?)\bhref="(https?:\/\/[^"]+)"([^>]*)>/g, (m, a, href, b) => {
      if (/\brel=/.test(a + b)) return m;
      changed++;
      return `<a${a}href="${href}" rel="noopener noreferrer"${b}>`;
    });
    if (out !== html) fs.writeFileSync(f, out);
  }
}
console.log(`postbuild-links: added rel to ${changed} outside links`);
