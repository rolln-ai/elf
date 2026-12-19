// What an editor can upload. Photos go to src/assets/photos, where the build
// resizes them, and must be images. PDFs stay in public/_files/ugd,
// the folder Wix serves them from. Anything
// else, a .js or .html file above all, would be served from this site's own
// address, which its security policy trusts. The build stops if one is there.
import fs from 'node:fs';
import path from 'node:path';
const rules = [['src/assets/photos', /\.(jpe?g|png|webp|avif)$/i, 'photos'], ['public/_files/ugd', /\.pdf$/i, 'PDFs']];
const bad = [];
let n = 0;
for (const [dir, ok, what] of rules) {
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir, { recursive: true })) {
    if (!fs.statSync(path.join(dir, f)).isFile() || f === '.gitkeep') continue;
    n++;
    if (!ok.test(f)) bad.push(`${dir}/${f}: only ${what} belong here`);
    else if (!/^[A-Za-z0-9._-]+$/.test(f)) bad.push(`${dir}/${f}: name it with letters, digits, dots, and hyphens only`);
  }
}
if (bad.length) { console.error('check-uploads:\n  ' + bad.join('\n  ')); process.exit(1); }
console.log(`check-uploads: ${n} files, all photos and PDFs in their own folders`);
