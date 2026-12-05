// Writes the 301 and 410 rows of docs/url-map.csv into vercel.json.
// 301s become "redirects" (one hop, with or without the trailing slash).
// 410s become "rewrites" to /api/gone/, which answers 410 Gone. Old URLs that
// differ from a served path only by a query string ("/?sccss=1", "/index.php?
// wpsc_user_dynamic_js=...") match on the query key with `has`.
// Run after editing the map: node scripts/redirects.mjs
import fs from 'node:fs';
const lines = fs.readFileSync('docs/url-map.csv', 'utf8').trim().split('\n').slice(1);
const parse = (l) => { const out = []; let f = '', q = false; for (let i = 0; i < l.length; i++) { const c = l[i]; if (q) { if (c === '"' && l[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; } else if (c === '"') q = true; else if (c === ',') { out.push(f); f = ''; } else f += c; } out.push(f); return out; };
// Vercel matches the decoded path, so decode %20 and escape path-to-regexp syntax.
const esc = (p) => decodeURIComponent(p).replace(/[()[\]{}?+*:\\]/g, (m) => '\\' + m).replace(/ /g, '%20');
const redirects = [];
const rewrites = [];
const queryKeys = {}; // path -> query keys that mark a retired WordPress URL
for (const l of lines) {
  const [old, , status, target] = parse(l);
  const [path, query] = old.split('?');
  const key = query ? query.split('&')[0].split('=')[0] : null;
  if (key) (queryKeys[path] ??= new Set()).add(key);
  if (status === '301') {
    if (key) { redirects.push({ source: path, has: [{ type: 'query', key }], destination: target, statusCode: 301 }); continue; }
    const base = path.replace(/\/+$/, '') || '/';
    if (base === '/') continue;
    // "/blog-2" -> "/blog-2/" style: match only the slash-less form, or the rule loops.
    const targetPath = target.replace(/#.*$/, '');
    const src = targetPath === base + '/' ? esc(base) : esc(base) + '{/}?';
    redirects.push({ source: src, destination: target, statusCode: 301 });
  } else if (status === '410') {
    if (key) {
      // "/" is a file, and rewrites run after files, so the query form of "/"
      // takes one 301 to the gone endpoint. Any other path rewrites in place.
      if (path === '/') redirects.push({ source: '/', has: [{ type: 'query', key }], destination: '/api/gone/', statusCode: 301 });
      else rewrites.push({ source: esc(path), has: [{ type: 'query', key }], destination: '/api/gone/' });
      continue;
    }
    const base = path.replace(/\/+$/, '');
    rewrites.push({ source: /\.[a-z0-9]+$/i.test(base) ? esc(base) : esc(base) + '{/}?', destination: '/api/gone/' });
  }
}
// A plain-path redirect must not swallow the query forms that are 410.
for (const r of redirects) {
  const p = r.source.replace(/\{\/\}\?$/, '');
  if (!r.has && queryKeys[p]) r.missing = [...queryKeys[p]].map((key) => ({ type: 'query', key }));
}
const cfg = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
cfg.redirects = redirects;
cfg.rewrites = rewrites;
fs.writeFileSync('vercel.json', JSON.stringify(cfg, null, 2) + '\n');
console.log(`vercel.json: ${redirects.length} redirects, ${rewrites.length} rewrites to /api/gone/ (410)`);
