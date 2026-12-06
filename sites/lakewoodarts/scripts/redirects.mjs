// Writes the 301 rows of docs/url-map.csv into vercel.json as one-hop
// redirects that match with or without a trailing slash.
// Run after editing the map: node scripts/redirects.mjs
import fs from 'node:fs';
const lines = fs.readFileSync('docs/url-map.csv', 'utf8').trim().split('\n').slice(1);
const parse = (l) => { const out = []; let f = '', q = false; for (let i = 0; i < l.length; i++) { const c = l[i]; if (q) { if (c === '"' && l[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; } else if (c === '"') q = true; else if (c === ',') { out.push(f); f = ''; } else f += c; } out.push(f); return out; };
// Vercel matches the decoded path, so escape path-to-regexp syntax.
const esc = (p) => decodeURIComponent(p).replace(/[()[\]{}?+*:\\]/g, (m) => '\\' + m).replace(/ /g, '%20');
const redirects = [];
for (const l of lines) {
  const [old, , status, target] = parse(l);
  if (status !== '301') continue;
  redirects.push({ source: esc(old) + (/\.[a-z0-9]+$/i.test(old) ? '' : '{/}?'), destination: target, statusCode: 301 });
}
const cfg = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
cfg.redirects = redirects;
fs.writeFileSync('vercel.json', JSON.stringify(cfg, null, 2) + '\n');
console.log(`vercel.json: ${redirects.length} redirects`);
