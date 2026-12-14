// docs/url-map.csv as rows of { old, status, target, source, notes }.
import fs from 'node:fs';
const parse = (l) => { const out = []; let f = '', q = false; for (let i = 0; i < l.length; i++) { const c = l[i]; if (q) { if (c === '"' && l[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; } else if (c === '"') q = true; else if (c === ',') { out.push(f); f = ''; } else f += c; } out.push(f); return out; };
export const urlMap = (file = 'docs/url-map.csv') =>
  fs.readFileSync(file, 'utf8').trim().split('\n').slice(1).map(parse).map(([old, status, target, source, notes]) => ({ old, status, target, source, notes }));
/** A document the old site served (a PDF or Word file), not a page. */
export const isFile = (p) => /\.[a-z0-9]{2,5}$/i.test(p);
/** An old address written without its trailing slash whose only move is to the same address with one. The platform's trailing-slash rule answers it. */
export const isBare = (r) => r.status === '301' && r.target === `${r.old}/`;
/** The redirect source for an old path: a document matches exactly, a page with or without its slash. */
const esc = (p) => decodeURIComponent(p).replace(/[()[\]{}?+*:\\]/g, (m) => '\\' + m).replace(/ /g, '%20');
export const sourceOf = (old) => (isFile(old) ? esc(old) : `${esc(old.replace(/\/$/, ''))}{/}?`);
