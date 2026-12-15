// Writes the 301 rows of docs/url-map.csv into vercel.json as one-hop
// redirects. A page's redirect matches with or without a trailing slash; a
// document's (a PDF) matches its exact address. A row that only adds the
// trailing slash is left to the platform's own rule.
// (The 410 rows are added to the build output by scripts/finalize-output.mjs,
// because vercel.json has no way to answer 410.)
// Run after editing the map: node scripts/redirects.mjs
import fs from 'node:fs';
import { urlMap, isBare, sourceOf } from './lib/csv.mjs';
const redirects = urlMap().filter((r) => r.status === '301' && r.old.startsWith('/') && !isBare(r)).map((r) => ({ source: sourceOf(r.old), destination: r.target, statusCode: 301 }));
const cfg = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
cfg.redirects = redirects;
fs.writeFileSync('vercel.json', JSON.stringify(cfg, null, 2) + '\n');
console.log(`vercel.json: ${redirects.length} redirects`);
