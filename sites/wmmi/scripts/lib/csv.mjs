// docs/url-map.csv as rows of { old, status, target, source, notes }.
import fs from 'node:fs';
const parse = (l) => { const out = []; let f = '', q = false; for (let i = 0; i < l.length; i++) { const c = l[i]; if (q) { if (c === '"' && l[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; } else if (c === '"') q = true; else if (c === ',') { out.push(f); f = ''; } else f += c; } out.push(f); return out; };
export const urlMap = (file = 'docs/url-map.csv') =>
  fs.readFileSync(file, 'utf8').trim().split('\n').slice(1).map(parse).map(([old, status, target, source, notes]) => ({ old, status, target, source, notes }));
/** The redirect source for an old page, with or without a slash at the end. */
const esc = (p) => decodeURIComponent(p).replace(/[()[\]{}?+*:\\]/g, (m) => '\\' + m).replace(/ /g, '%20');
export const sourceOf = (old) => `${esc(old.replace(/\/$/, ''))}{/}?`;
/** The redirect source for exactly this address, slash and all. */
export const exactOf = (old) => esc(old);
/** Build-output routes that answer 410 for every 410 row, with or without the slash, a few dozen addresses to a route. */
export const goneRoutes = (rows) => {
  const paths = rows.filter((r) => r.status === '410').map((r) => r.old.replace(/^\/|\/$/g, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  // Vercel refuses a route src over 4096 characters, so each route takes as many paths as fit in 3900.
  const groups = [[]];
  let size = 0;
  for (const p of paths) {
    if (size + p.length + 1 > 3900 && groups.at(-1).length) { groups.push([]); size = 0; }
    groups.at(-1).push(p);
    size += p.length + 1;
  }
  return groups.filter((g) => g.length).map((g) => ({ src: `^/(?:${g.join('|')})/?$`, status: 410, dest: '/gone/index.html', headers: { 'Cache-Control': 'public, max-age=3600' } }));
};
