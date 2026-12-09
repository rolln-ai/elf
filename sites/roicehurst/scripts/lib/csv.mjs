// docs/url-map.csv as rows of { old, status, target, source, notes }.
import fs from 'node:fs';
const parse = (l) => { const out = []; let f = '', q = false; for (let i = 0; i < l.length; i++) { const c = l[i]; if (q) { if (c === '"' && l[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; } else if (c === '"') q = true; else if (c === ',') { out.push(f); f = ''; } else f += c; } out.push(f); return out; };
export const urlMap = (file = 'docs/url-map.csv') =>
  fs.readFileSync(file, 'utf8').trim().split('\n').slice(1).map(parse).map(([old, status, target, source, notes]) => ({ old, status, target, source, notes }));
