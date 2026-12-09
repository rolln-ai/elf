// Checks every internal link and image in the built site: each must be a page
// or file in the build, or an old address that vercel.json redirects.
//   node scripts/check-links.mjs           (exit 1 on any broken link)
import fs from 'node:fs';
import path from 'node:path';
const root = fs.existsSync('.vercel/output/static') ? '.vercel/output/static' : 'dist/client';
const redirects = new Set(JSON.parse(fs.readFileSync('vercel.json', 'utf8')).redirects.map((r) => r.source.replace('{/}?', '/')));
const files = fs.readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.html') && !f.startsWith('admin'));
const exists = (p) => {
  const clean = decodeURIComponent(p.split('#')[0].split('?')[0]);
  if (clean === '') return true;
  const f = path.join(root, clean);
  return clean.endsWith('/') ? fs.existsSync(path.join(f, 'index.html')) : fs.existsSync(f) && fs.statSync(f).isFile();
};
const bad = [];
let n = 0;
for (const f of files) {
  const html = fs.readFileSync(path.join(root, f), 'utf8');
  for (const m of html.matchAll(/\s(?:href|src)="(\/[^"]*)"/g)) {
    const href = m[1];
    if (href.startsWith('//') || href.startsWith('/api/')) continue;
    n++;
    if (exists(href)) continue;
    const p = href.split('#')[0].split('?')[0];
    bad.push(`${redirects.has(p) ? 'links to a redirect' : !p.endsWith('/') && exists(p + '/') ? 'missing trailing slash' : 'broken'}: ${href}  (in /${f.replace(/index\.html$/, '')})`);
  }
}
for (const b of [...new Set(bad)]) console.log('check-links: ' + b);
console.log(`check-links: ${files.length} pages, ${n} internal links, ${new Set(bad).size} problem(s)`);
process.exit(bad.length ? 1 : 0);
