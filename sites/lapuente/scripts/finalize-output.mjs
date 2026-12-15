// Run after `vercel build`, before `vercel deploy --prebuilt`. Three jobs:
//
// 1. `vercel build` puts redirects ahead of the vercel.json headers, so a
//    redirect (the one that drops a trailing slash, above all) would go out
//    without X-Robots-Tag or the security headers. Every header-only route
//    (continue: true, no status) moves to the top, so all responses,
//    redirects included, carry them.
//
// 2. Any 301 row in docs/url-map.csv goes ahead of every other redirect, the
//    trailing-slash one included, so an old address written with a slash
//    still gets to its new page in one hop. (Today every row is "kept".)
//
// 3. Astro copies every source photo in docs/photos into the output next to
//    the resized ones. Only files a page refers to are kept.
import fs from 'node:fs';
import { urlMap } from './lib/csv.mjs';
const file = '.vercel/output/config.json';
const cfg = JSON.parse(fs.readFileSync(file, 'utf8'));
const isHeader = (r) => r.continue === true && r.headers && !r.status && !r.dest && !r.handle;
const moved = urlMap().filter((r) => r.status === '301');
const targets = new Set(moved.map((r) => r.target));
const isMapped = (r) => r.status === 301 && targets.has(r.headers?.Location) && !/\$\d/.test(r.headers.Location);
const head = cfg.routes.filter(isHeader);
const mapped = cfg.routes.filter(isMapped);
const rest = cfg.routes.filter((r) => !isHeader(r) && !isMapped(r));
if (mapped.length !== moved.length) {
  throw new Error(`finalize-output: found ${mapped.length} redirect routes for ${moved.length} redirect rows. Run node scripts/redirects.mjs before the build.`);
}
cfg.routes = [...head, ...mapped, ...rest];
fs.writeFileSync(file, JSON.stringify(cfg, null, '\t'));
const stat = '.vercel/output/static';
const used = new Set();
for (const f of fs.readdirSync(stat, { recursive: true })) {
  if (!/\.(html|css|js|xml|txt)$/.test(f)) continue;
  for (const m of fs.readFileSync(`${stat}/${f}`, 'utf8').matchAll(/\/_astro\/([^"'\s),]+)/g)) used.add(decodeURIComponent(m[1]));
}
let removed = 0;
for (const f of fs.readdirSync(`${stat}/_astro`)) {
  if (/\.(jpe?g|png|webp|avif)$/.test(f) && !used.has(f)) { fs.rmSync(`${stat}/_astro/${f}`); removed++; }
}
console.log(`finalize-output: ${removed} unused image files removed`);
console.log(`finalize-output: ${head.length} header routes first, then ${mapped.length} mapped redirects, then ${rest.length} other routes`);
