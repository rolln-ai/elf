// CMS uploads (public/media/uploads) may only be images or PDFs. Anything else,
// a .js or .html file especially, would be served from this site's own origin,
// which the CSP trusts for scripts. The build stops if one is there.
import { readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const dir = 'public/media/uploads';
const ok = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif', '.pdf']);
const bad = [];
const walk = (d) => {
  let entries = [];
  try { entries = readdirSync(d); } catch { return; }
  for (const f of entries) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (!ok.has(extname(f).toLowerCase())) bad.push(p);
  }
};
walk(dir);
if (bad.length) {
  console.error(`check-uploads: only images and PDFs belong in ${dir}. Remove:\n  ${bad.join('\n  ')}`);
  process.exit(1);
}
console.log('check-uploads: ok');
