// Writes the 301 and 410 rows of docs/url-map.csv into vercel.json.
// 301s become "redirects" (one hop, with or without the trailing slash).
// Most 410s answer in place from server routes in src/pages/ (see inPlace).
// The rest take one 301 to /api/gone/ (410). A vercel.json rewrite cannot be
// used: it hands the function the original path, which Astro answers 404.
// Old URLs that differ from a served path only by a query string ("/?sccss=1")
// match on the query key with `has`.
// Run after editing the map: node scripts/redirects.mjs
import fs from 'node:fs';
const lines = fs.readFileSync('docs/url-map.csv', 'utf8').trim().split('\n').slice(1);
const parse = (l) => { const out = []; let f = '', q = false; for (let i = 0; i < l.length; i++) { const c = l[i]; if (q) { if (c === '"' && l[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; } else if (c === '"') q = true; else if (c === ',') { out.push(f); f = ''; } else f += c; } out.push(f); return out; };
// Vercel matches the decoded path, so decode %20 and escape path-to-regexp syntax.
const esc = (p) => decodeURIComponent(p).replace(/[()[\]{}?+*:\\]/g, (m) => '\\' + m).replace(/ /g, '%20');
const redirects = [];
// 410 paths that a server route answers in place (src/pages/: wpa-stats-type,
// wp-content uploads by extension, wp-admin, wp-json, index.php, wp-login.php,
// xmlrpc.php, ads.txt, and two stray ids). Every other 410 takes one 301 to
// /api/gone/: "/" with a query is a static file, and Astro skips "_derived".
const inPlace = (p) => /^\/(wpa-stats-type|wp-admin|wp-json)\//.test(p)
  || /^\/wp-content\/.+\.(jpe?g|png|pdf)$/.test(p)
  || /^\/(index\.php|wp-login\.php|xmlrpc\.php|ads\.txt|db85ea67-d748-4b37-b962-d5a48e8bd5a3|e636e30c-f383-4a56-affa-1e159bd92747\/?)$/.test(p);
const queryKeys = {}; // path -> query keys that mark a retired WordPress URL
for (const l of lines) {
  const [old, , status, target] = parse(l);
  const [path, query] = old.split('?');
  const key = query ? query.split('&')[0].split('=')[0] : null;
  if (key) (queryKeys[path] ??= new Set()).add(key);
  if (status === '301') {
    if (key) {
      // ?p=123 shortlinks match the id; other query keys match any value.
      const value = key === 'p' ? query.split('&')[0].split('=')[1] : undefined;
      redirects.push({ source: path, has: [{ type: 'query', key, ...(value ? { value } : {}) }], destination: target, statusCode: 301 });
      continue;
    }
    const base = path.replace(/\/+$/, '') || '/';
    if (base === '/') continue;
    // "/blog-2" -> "/blog-2/" style: match only the slash-less form, or the rule loops.
    const targetPath = target.replace(/#.*$/, '');
    const src = targetPath === base + '/' ? esc(base) : esc(base) + '{/}?';
    redirects.push({ source: src, destination: target, statusCode: 301 });
  } else if (status === '410') {
    // Under /wpa-stats-type/, a server route answers 410 in place. Missing
    // files and the rest take one 301 to /api/gone/, which answers 410.
    if (inPlace(path)) continue;
    const src = key ? path : esc(path.replace(/\/+$/, '')) + (/\.[a-z0-9]+$/i.test(path) ? '' : '{/}?');
    redirects.push({ source: src, ...(key ? { has: [{ type: 'query', key }] } : {}), destination: '/api/gone/', statusCode: 301 });
  }
}
// A plain-path redirect must not swallow the query forms that are 410.
for (const r of redirects) {
  const p = r.source.replace(/\{\/\}\?$/, '');
  if (!r.has && queryKeys[p]) r.missing = [...queryKeys[p]].map((key) => ({ type: 'query', key }));
}
const cfg = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
cfg.redirects = [...new Map(redirects.map((r) => [JSON.stringify(r), r])).values()];
delete cfg.rewrites;
fs.writeFileSync('vercel.json', JSON.stringify(cfg, null, 2) + '\n');
console.log(`vercel.json: ${redirects.length} redirects`);
