// Run after `vercel build`, before `vercel deploy --prebuilt`. Four jobs:
//
// 1. `vercel build` puts the vercel.json redirects ahead of the vercel.json
//    headers, so a 301 would go out without X-Robots-Tag or the security
//    headers. Every header-only route (continue: true, no status) moves to the
//    top, so all responses, redirects included, carry them.
//
// 2. The 410 rows of docs/url-map.csv become routes that answer 410 Gone with
//    the /gone/ page. vercel.json cannot express a 410, so they are added here,
//    right after the headers.
//
// 3. The redirects from docs/url-map.csv go ahead of every other redirect,
//    the trailing-slash one included, so an old address written without its
//    slash still gets to its new page in one hop.
//
// 4. Astro copies every source photo in docs/photos into the output next to
//    the resized ones. Only files a page refers to are kept.
import fs from 'node:fs';
import { urlMap } from './lib/csv.mjs';
const file = '.vercel/output/config.json';
const cfg = JSON.parse(fs.readFileSync(file, 'utf8'));
const map = urlMap();
const isHeader = (r) => r.continue === true && r.headers && !r.status && !r.dest && !r.handle;
const paths = map.filter((r) => r.old.startsWith('/'));
const targets = new Set(paths.filter((r) => r.status === '301').map((r) => r.target));
const isMapped = (r) => r.status === 301 && targets.has(r.headers?.Location) && !/\$\d/.test(r.headers.Location);
const head = cfg.routes.filter(isHeader);
const mapped = cfg.routes.filter(isMapped);
const isGone = (r) => r.status === 410 && r.dest === '/gone/index.html';
const rest = cfg.routes.filter((r) => !isHeader(r) && !isMapped(r) && !isGone(r));

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const gonePaths = paths.filter((r) => r.status === '410').map((r) => r.old.replace(/^\/|\/$/g, ''));
const gone = gonePaths.length ? [{ src: `^/(?:${gonePaths.map(esc).join('|')})/?$`, dest: '/gone/index.html', status: 410, headers: { 'Cache-Control': 'public, max-age=3600' } }] : [];
if (!fs.existsSync('.vercel/output/static/gone/index.html')) throw new Error('finalize-output: the /gone/ page was not built');
if (mapped.length !== paths.filter((r) => r.status === '301').length) {
  throw new Error(`finalize-output: found ${mapped.length} redirect routes for ${paths.filter((r) => r.status === '301').length} redirect rows. Run this after "vercel build", never after "pnpm build" alone: only "vercel build" adds the vercel.json redirects. If vercel.json is out of date, run node scripts/redirects.mjs first.`);
}
cfg.routes = [...head, ...gone, ...mapped, ...rest];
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
console.log(`finalize-output: ${head.length} header routes first, ${gonePaths.length} gone path(s), then ${mapped.length} mapped redirects, then ${rest.length} other routes`);
