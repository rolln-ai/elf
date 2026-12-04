// Writes the 301 and 410 rows of docs/url-map.csv into vercel.json:
// 301s as "redirects" (one hop, with or without the trailing slash) and 410s as
// "rewrites" to /api/gone/, which answers 410 Gone.
// Run after editing the map: node scripts/redirects.mjs
import fs from 'node:fs';
const lines = fs.readFileSync('docs/url-map.csv', 'utf8').trim().split('\n').slice(1);
const parse = (l) => { const out = []; let f = '', q = false; for (let i = 0; i < l.length; i++) { const c = l[i]; if (q) { if (c === '"' && l[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; } else if (c === '"') q = true; else if (c === ',') { out.push(f); f = ''; } else f += c; } out.push(f); return out; };
const esc = (p) => p.replace(/[()[\]{}?+*:\\]/g, (m) => '\\' + m);
const redirects = [];
const gone = [];
for (const l of lines) {
  const [old, , status, target] = parse(l);
  if (status === '301') {
    // Match with and without the trailing slash, in one hop.
    const base = old.replace(/\/+$/, '') || '/';
    if (base === '/') continue;
    // "/get-help" -> "/get-help/": match only the slash-less form, or the rule loops.
    const targetPath = target.replace(/#.*$/, '');
    const src = targetPath === base + '/' ? esc(base) : esc(base) + '{/}?';
    redirects.push({ source: src, destination: target, statusCode: 301 });
    // Vercel collapses "//" with a 308 first; map the collapsed path too.
    if (base.includes('//')) redirects.push({ source: esc(base.replace(/\/{2,}/g, '/')) + '{/}?', destination: target, statusCode: 301 });
  } else if (status === '410') gone.push(old.replace(/\/+$/, ''));
}
const cfg = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
cfg.redirects = redirects.map((r) => ({ source: r.source, destination: r.destination, statusCode: 301 }));
// 410s are endpoints in src/pages/ (one file per path). Astro serves them with a
// trailing slash unless the name has a dot, so the slash-less form gets one 301.
for (const g of gone) if (!/\.[a-z0-9]+$/i.test(g)) redirects.push({ source: esc(g), destination: g + '/', statusCode: 301 });
cfg.redirects = redirects.map((r) => ({ source: r.source, destination: r.destination, statusCode: 301 }));
delete cfg.rewrites;
fs.writeFileSync('vercel.json', JSON.stringify(cfg, null, 2) + '\n');
console.log(`vercel.json: ${redirects.length} redirects; ${gone.length} paths answer 410 from src/pages/`);
