// Run after `vercel build`, before `vercel deploy --prebuilt`. Four jobs:
//
// 1. `vercel build` puts redirects ahead of the vercel.json headers, so a
//    redirect (the one that adds a trailing slash, above all) would go out
//    without X-Robots-Tag or the security headers. Every header-only route
//    (continue: true, no status) moves to the top, so all responses,
//    redirects included, carry them.
//
// 2. Each 301 row in docs/url-map.csv goes ahead of every other redirect, the
//    trailing-slash one included, so an old address written without its slash
//    still gets to its new page in one hop.
//
// 3. Each 410 row gets a route of its own that answers 410 with the 404 page's
//    links on it. vercel.json has no way to say 410.
//
// 4. Astro copies every source photo into the output next to the resized
//    ones. Only files a page refers to are kept.
import fs from 'node:fs';
import { urlMap, goneRoutes } from './lib/csv.mjs';
const file = '.vercel/output/config.json';
const cfg = JSON.parse(fs.readFileSync(file, 'utf8'));
const isHeader = (r) => r.continue === true && r.headers && !r.status && !r.dest && !r.handle;
const rows = urlMap();
const moved = rows.filter((r) => r.status === '301');
const targets = new Set(moved.map((r) => r.target));
const isMapped = (r) => r.status === 301 && targets.has(r.headers?.Location) && !/\$\d/.test(r.headers.Location);
const head = cfg.routes.filter(isHeader);
const mapped = cfg.routes.filter(isMapped);
const rest = cfg.routes.filter((r) => !isHeader(r) && !isMapped(r) && r.status !== 410);
if (mapped.length !== moved.length) {
  throw new Error(`finalize-output: found ${mapped.length} redirect routes for ${moved.length} redirect rows. Run node scripts/redirects.mjs before the build.`);
}
if (!fs.existsSync('.vercel/output/static/gone/index.html')) throw new Error('finalize-output: the /gone/ page was not built');
const gone = goneRoutes(rows);
cfg.routes = [...head, ...mapped, ...gone, ...rest];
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
console.log(`finalize-output: ${head.length} header routes first, then ${mapped.length} mapped redirects, then ${gone.length} routes for ${rows.filter((r) => r.status === '410').length} addresses that are gone, then ${rest.length} other routes`);
