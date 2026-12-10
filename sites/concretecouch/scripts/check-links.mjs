// Checks every internal link and image in the built site: each must be a page
// or file in the build, not an old address that vercel.json redirects, and
// (because pages here have no trailing slash) not written with one.
//   node scripts/check-links.mjs           (exit 1 on any broken link)
import fs from 'node:fs';
import path from 'node:path';
const root = fs.existsSync('.vercel/output/static') ? '.vercel/output/static' : 'dist/client';
const redirects = new Set(JSON.parse(fs.readFileSync('vercel.json', 'utf8')).redirects.map((r) => r.source.replace('{/}?', '')));
const files = fs.readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.html') && !f.startsWith('admin'));
const isFile = (f) => fs.existsSync(f) && fs.statSync(f).isFile();
const exists = (clean) => clean === '/' || isFile(path.join(root, clean)) || isFile(path.join(root, clean + '.html')) || isFile(path.join(root, clean, 'index.html'));
const ids = new Map();
const idsOf = (clean) => {
  if (!ids.has(clean)) {
    const f = [path.join(root, clean, 'index.html'), path.join(root, clean + '.html')].find(isFile);
    ids.set(clean, f ? new Set([...fs.readFileSync(f, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])) : null);
  }
  return ids.get(clean);
};
const bad = [];
let n = 0;
for (const f of files) {
  const html = fs.readFileSync(path.join(root, f), 'utf8');
  for (const m of html.matchAll(/\s(?:href|src)="(\/[^"]*)"/g)) {
    const href = m[1];
    if (href.startsWith('//') || href.startsWith('/api/')) continue;
    n++;
    const [p0, hash] = href.split('#');
    const clean = decodeURIComponent(p0.split('?')[0]);
    const where = `(in /${f.replace(/\/?index\.html$|\.html$/, '')})`;
    if (clean !== '/' && clean.endsWith('/')) { bad.push(`trailing slash: ${href}  ${where}`); continue; }
    if (redirects.has(clean)) { bad.push(`links to a redirect: ${href}  ${where}`); continue; }
    if (!exists(clean)) { bad.push(`broken: ${href}  ${where}`); continue; }
    if (hash && idsOf(clean) && !idsOf(clean).has(hash)) bad.push(`no such anchor: ${href}  ${where}`);
  }
  // anchors within the page itself
  const own = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const m of html.matchAll(/\shref="#([^"]+)"/g)) if (!own.has(m[1])) bad.push(`no such anchor: #${m[1]}  (in /${f})`);
}
// redirect targets must be real pages and anchors too
for (const r of JSON.parse(fs.readFileSync('vercel.json', 'utf8')).redirects) {
  const [p0, hash] = r.destination.split('#');
  if (!exists(p0)) bad.push(`redirect target missing: ${r.destination}`);
  else if (hash && idsOf(p0) && !idsOf(p0).has(hash)) bad.push(`redirect target has no such anchor: ${r.destination}`);
}
for (const b of [...new Set(bad)]) console.log('check-links: ' + b);
console.log(`check-links: ${files.length} pages, ${n} internal links, ${new Set(bad).size} problem(s)`);
process.exit(bad.length ? 1 : 0);
