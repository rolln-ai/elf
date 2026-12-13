// Writes the 301 rows of docs/url-map.csv into vercel.json as one-hop
// redirects that match with or without a trailing slash.
// (The 410 rows are added to the build output by scripts/finalize-output.mjs,
// because vercel.json has no way to answer 410.)
// Run after editing the map: node scripts/redirects.mjs
import fs from 'node:fs';
import { urlMap } from './lib/csv.mjs';
// Vercel matches the decoded path, so escape path-to-regexp syntax.
const esc = (p) => decodeURIComponent(p).replace(/[()[\]{}?+*:\\]/g, (m) => '\\' + m).replace(/ /g, '%20');
// Rows for a whole address (the www host) are handled by the domain settings at cutover, not here.
const redirects = urlMap().filter((r) => r.status === '301' && r.old.startsWith('/')).map((r) => ({ source: esc(r.old.replace(/\/$/, '')) + '{/}?', destination: r.target, statusCode: 301 }));
const cfg = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
cfg.redirects = redirects;
fs.writeFileSync('vercel.json', JSON.stringify(cfg, null, 2) + '\n');
console.log(`vercel.json: ${redirects.length} redirects`);
