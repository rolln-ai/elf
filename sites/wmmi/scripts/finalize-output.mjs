// The last step of `pnpm build`. Astro's Vercel adapter has just written
// .vercel/output/, and this finishes it. Four jobs:
//
// 1. The headers and redirects in routing.json go into the build output, every
//    header rule first, so all answers carry X-Robots-Tag and the security
//    headers: the pages, the redirects, and the one that drops a trailing slash.
//    In vercel.json they would not: Vercel adds those after the build has
//    finished, redirects ahead of headers, where nothing here could reorder them.
//
// 2. Each 301 row in docs/url-map.csv goes ahead of every other redirect, the
//    trailing-slash one included, so an old address written with a slash at the end
//    still gets to its new page in one hop.
//
// 3. Each 410 row gets a route of its own that answers 410 with the 404 page's
//    links on it.
//
// 4. Astro's Vercel adapter writes every page as name/index.html. WMMI's pages
//    answer at name.html, so each one not listed in src/lib/folders.json moves there.
//
// 5. Astro copies every source photo into the output next to the resized
//    ones. Only files a page refers to are kept.
//
// So `pnpm build` gives the whole site anywhere: on this machine, in
// `vercel build`, and in a build Vercel runs from a repository. Running this
// again changes nothing.
//   node scripts/finalize-output.mjs            finish the output
//   node scripts/finalize-output.mjs --check    after `vercel build`: only prove the order still holds
import fs from 'node:fs';
import { getTransformedRoutes } from '@vercel/routing-utils';
import { urlMap, goneRoutes } from './lib/csv.mjs';
import { selfRedirects } from './lib/self-redirect.mjs';
import routes from '../src/lib/folders.json' with { type: 'json' };
const file = '.vercel/output/config.json';
const stop = (m) => { console.error(`finalize-output: ${m}`); process.exit(1); };
const { headers, redirects } = JSON.parse(fs.readFileSync('routing.json', 'utf8'));
const SITE = process.env.SITE_URL || 'https://wmmi.elf.rolln.ai';
const loops = selfRedirects(redirects, SITE);
if (loops.length) stop(`${loops.length} redirect(s) in routing.json would send a visitor to the same address on ${new URL(SITE).host}: ${loops.map((r) => r.source.replace(/\{\/\}\?$/, '')).join(', ')}. Decide where each document goes before cutover (HANDOFF.md, "Cutover"), then update docs/url-map.csv and run node scripts/redirects.mjs.`);
if (!fs.existsSync(file)) stop(`${file} is not there. Run "pnpm build".`);
const cfg = JSON.parse(fs.readFileSync(file, 'utf8'));
const rows = urlMap();
const count = (s) => rows.filter((r) => r.status === s).length;
const { routes: own, error } = getTransformedRoutes({ headers, redirects });
if (error) stop(`routing.json: ${error.message}`);
const head = own.filter((r) => r.continue && r.headers && !r.status);
const mapped = own.filter((r) => r.status === 301);
const gone = goneRoutes(rows);
if (mapped.length !== count('301') || head.length + mapped.length !== own.length) stop(`routing.json gives ${mapped.length} redirects for ${count('301')} redirect rows. Run node scripts/redirects.mjs.`);
const ours = [...head, ...mapped, ...gone].map((r) => JSON.stringify(r));

if (process.argv.includes('--check')) {
  // Vercel may add header rules of its own among these. Nothing else may come
  // between or before them: no other route may answer first.
  const answers = cfg.routes.filter((r) => !(r.continue && r.headers && !r.status && !r.dest)).map((r) => JSON.stringify(r));
  const all = cfg.routes.map((r) => JSON.stringify(r)), first = all.indexOf(answers[0]);
  if (head.some((r) => { const i = all.indexOf(JSON.stringify(r)); return i < 0 || i > first; })) stop('a header rule comes after a route that answers, or is missing.');
  const want = [...mapped, ...gone].map((r) => JSON.stringify(r));
  if (want.some((r, i) => answers[i] !== r)) stop('a redirect or a gone address is missing, out of order, or behind another route.');
  console.log(`finalize-output: the order holds. ${head.length} header rules, ${mapped.length} redirects, and ${gone.length} routes for ${count('410')} gone addresses come first`);
  process.exit(0);
}
if (!fs.existsSync('.vercel/output/static/gone/index.html')) stop('the /gone page was not built');
const mine = new Set(ours);
const rest = cfg.routes.filter((r) => !mine.has(JSON.stringify(r)));
cfg.routes = [...head, ...mapped, ...gone, ...rest];
fs.writeFileSync(file, JSON.stringify(cfg, null, '\t'));
const stat = '.vercel/output/static';
const folders = new Set(routes.folders);
let moved = 0;
for (const f of fs.readdirSync(stat, { recursive: true }).map(String).filter((f) => /(^|\/)index\.html$/.test(f)).sort((a, b) => b.length - a.length)) {
  const dir = f.replace(/\/?index\.html$/, '');
  if (folders.has(dir) || dir.startsWith('_') ) continue;
  if (fs.existsSync(`${stat}/${dir}.html`)) stop(`both ${dir}/index.html and ${dir}.html were built`);
  fs.renameSync(`${stat}/${f}`, `${stat}/${dir}.html`);
  if (!fs.readdirSync(`${stat}/${dir}`).length) fs.rmdirSync(`${stat}/${dir}`);
  moved++;
}
for (const d of folders) if (!fs.existsSync(`${stat}/${d ? `${d}/` : ''}index.html`) && !['admin', 'pumpkin-patch-survey'].includes(d)) console.warn(`finalize-output: no page at /${d}${d ? '/' : ''} yet`);
console.log(`finalize-output: ${moved} pages moved to name.html`);
const used = new Set();
for (const f of fs.readdirSync(stat, { recursive: true })) {
  if (!/\.(html|css|js|xml|txt)$/.test(f)) continue;
  for (const m of fs.readFileSync(`${stat}/${f}`, 'utf8').matchAll(/\/_astro\/([^"'\s),&]+)/g)) used.add(decodeURIComponent(m[1]));
}
let removed = 0;
for (const f of fs.readdirSync(`${stat}/_astro`)) {
  if (/\.(jpe?g|png|webp|avif)$/.test(f) && !used.has(f)) { fs.rmSync(`${stat}/_astro/${f}`); removed++; }
}
console.log(`finalize-output: ${removed} unused image files removed`);
console.log(`finalize-output: ${head.length} header rules first, then ${mapped.length} redirects, then ${gone.length} routes for ${count('410')} gone addresses, then ${rest.length} other routes`);
