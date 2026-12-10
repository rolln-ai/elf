// Run after `vercel build`, before `vercel deploy --prebuilt`. Three jobs:
//
// 1. `vercel build` puts the vercel.json redirects ahead of the vercel.json
//    headers, so a 301 would go out without X-Robots-Tag or the security
//    headers. Every header-only route (continue: true, no status) moves to the
//    top, so all responses, redirects included, carry them.
//
// 2. The 410 rows of docs/url-map.csv become routes that answer 410 Gone with
//    the /gone/ page. vercel.json cannot express a 410, so they are added here,
//    grouped into a few routes, right after the headers.
//
// 3. Astro copies every source photo in docs/photos into the output next to
//    the resized ones. Only files a page refers to are kept.
import fs from 'node:fs';
import { urlMap } from './lib/csv.mjs';
const file = '.vercel/output/config.json';
const cfg = JSON.parse(fs.readFileSync(file, 'utf8'));
const isHeader = (r) => r.continue === true && r.headers && !r.status && !r.dest && !r.handle;
const head = cfg.routes.filter(isHeader);
const rest = cfg.routes.filter((r) => !isHeader(r) && !r.goneRoute);

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const gonePaths = urlMap().filter((r) => r.status === '410').map((r) => r.old.replace(/^\/|\/$/g, ''));
const gone = [];
for (let i = 0; i < gonePaths.length; i += 40) {
  gone.push({ src: `^/(?:${gonePaths.slice(i, i + 40).map(esc).join('|')})/?$`, dest: '/gone/index.html', status: 410, headers: { 'Cache-Control': 'public, max-age=3600' } });
}
if (!fs.existsSync('.vercel/output/static/gone/index.html')) throw new Error('finalize-output: the /gone/ page was not built');
cfg.routes = [...head, ...gone, ...rest];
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
console.log(`finalize-output: ${head.length} header routes first, ${gonePaths.length} gone paths in ${gone.length} routes, then ${rest.filter((r) => r.status === 301).length} redirects`);
