// What an editor can upload. Photos go to src/assets/photos, where the build
// resizes them, and must be images. Anything else, a .js or .html file above
// all, would be served from this site's own address, which its security policy
// trusts. No PDF lives anywhere under public/: The Matthews House's documents
// stay on its own site, linked (scripts/check-pdfs.mjs). The build stops on either.
import fs from 'node:fs';
import path from 'node:path';
const bad = [];
let n = 0;
const dir = 'src/assets/photos';
for (const f of fs.readdirSync(dir, { recursive: true })) {
  if (!fs.statSync(path.join(dir, f)).isFile() || f === '.gitkeep') continue;
  n++;
  if (!/\.(jpe?g|png|webp|avif)$/i.test(f)) bad.push(`${dir}/${f}: only photos belong here`);
  else if (!/^[A-Za-z0-9._-]+$/.test(f)) bad.push(`${dir}/${f}: name it with letters, digits, dots, and hyphens only`);
}
for (const f of fs.readdirSync('public', { recursive: true })) if (/\.pdf$/i.test(f)) bad.push(`public/${f}: no PDF is re-hosted here; link it on thematthewshouse.org instead`);
if (bad.length) { console.error('check-uploads:\n  ' + bad.join('\n  ')); process.exit(1); }
console.log(`check-uploads: ${n} photos, all images in their own folder, and no PDF under public/`);
