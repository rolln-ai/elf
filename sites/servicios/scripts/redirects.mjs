#!/usr/bin/env node
// Decides every row of docs/url-map.csv (no blanket redirects to /) and writes routing.json for finalize-output.mjs.
import fs from 'node:fs';
// Settings come from the shell, then .env. A value set in the shell wins.
if (fs.existsSync('.env')) process.loadEnvFile('.env');

const CSV = 'docs/url-map.csv';
const INDEXABLE = process.env.INDEXABLE === '1';
const HOME = 'https://serviciosdelaraza.org';
const site = (process.env.SITE_URL || 'https://servicios.elf.rolln.ai').replace(/\/+$/, '');
const WP = (process.env.WP_ORIGIN || HOME).replace(/\/+$/, '');
const bare = (u) => new URL(u).hostname.replace(/^www\./, '');
const stop = (m) => { console.error(`redirects: ${m}`); process.exit(1); };
if (INDEXABLE && site !== HOME) stop(`refusing INDEXABLE=1 unless SITE_URL is ${HOME} (got "${process.env.SITE_URL || ''}").`);
if (bare(site) === bare(WP)) stop(`WP_ORIGIN (${WP}) is this site, so the Spanish pages and old uploads would loop. Move WordPress to its own address first (HANDOFF.md).`);
if (!/^https:\/\/([a-z0-9-]+\.)*serviciosdelaraza\.org$/.test(WP)) stop(`WP_ORIGIN must be https and on serviciosdelaraza.org (got "${WP}").`);

const gala = JSON.parse(fs.readFileSync('src/content/gala.json', 'utf8')).awards.map((a) => `/${a.slug}/`);
const pages = fs.readdirSync('src/pages', { recursive: true }).map(String).filter((f) => f.endsWith('.astro') && !/\[|404|gone/.test(f)).map((f) => `/${f.replace(/(^|\/)index\.astro$/, '$1').replace(/\.astro$/, '/')}`);
const kept = new Set([...pages, ...gala]);
const series = JSON.parse(fs.readFileSync('src/content/calendar.json', 'utf8')).series.map((s) => s.id);
const board = ['dr-luis-torres', 'richard-k-sans-soucy-esq'];

// [new address, why, old addresses]
const GROUPS = [
  ['/events/', 'The Community Calendar', 'calendar community-calendar events/category/food-distribution events/category/support-groups events/category/workshops'],
  ['/takeaction/', 'A 2023 campaign. Partnerships and giving are here', 'caringcorazon'],
  ['/get-involved/', 'Careers, volunteering, and internships', 'careers'],
  ['/about/', 'The page was never published there; About is', 'about-us'],
  ['/about/#partners', 'Partners are listed on About', 'our_partners/bank-of-america our_partners/caring-for-colorado our_partners/caring-for-denver-foundation our_partners/city-and-county-of-denver our_partners/colorado-department-of-human-services-office-of-behavioral-health our_partners/colorado-department-of-public-health-and-environment our_partners/colorado-department-of-public-safety-vawa-voca our_partners/colorado-health-foundation our_partners/connect-for-health-colorado our_partners/denver-foundation our_partners/gary-investments our_partners/latino-coalition-for-community-leadership'],
  ['/board-of-directors/', 'Board members are on the board page', `team_category/board-of-directors ${board.map((b) => `team/${b}`).join(' ')}`],
  ['/ourstaff/#administration', 'Staff are listed on Our Team', 'team_category/administration'],
  ['/ourstaff/#programs', 'Program directors are listed on Our Team', 'team_category/behavioral-health team_category/employment-growth-financial-empowerment team_category/essential-services team_category/healthcare-access team_category/hiv-sti-services team_category/re-entry-services team_category/star team_category/victim-services'],
  ['/reportsnews/', 'Reprints of outside news stories. The news list is here', 'category/uncategorized 100-organizations-support-ban-on-sale-of-flavored-tobacco-products-in-denver denvers-spanish-speaking-doctors-are-fighting-covid-19-with-their-language-skills-their-care-goes-beyond-words'],
];
const GONE = {
  'user-videos': 'An empty video gallery', 'video-tag': 'An empty video gallery',
  'aiovg_videos/video-1': 'A placeholder video', 'aiovg_videos/video-2': 'A placeholder video', 'aiovg_videos/video-3': 'A placeholder video',
};
const MOVED = new Map(GROUPS.flatMap(([to, why, olds]) => olds.split(' ').map((o) => [o, [to, why]])));

const parse = (line) => {
  const out = []; let cur = '', q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"' && q && line[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') q = !q; else if (c === ',' && !q) { out.push(cur); cur = ''; } else cur += c;
  }
  return [...out, cur];
};
const key = (p) => p.split('#')[0].replace(/^\/|\/$/g, '');
const [head, ...lines] = fs.readFileSync(CSV, 'utf8').trim().split(/\r?\n/);
const cols = parse(head);
const at = (r, name) => r[cols.indexOf(name)] ?? '';
const undecided = [];
const rows = lines.map((line) => {
  const r = parse(line), old = at(r, 'old_path'), type = at(r, 'type'), crawl = at(r, 'status_on_crawl') || at(r, 'source'), k = key(old), path = old.split('#')[0];
  const row = (status, to, why) => [old, status, to, type, crawl, why];
  if (k === 'es') return row('301', 'wp:/es/', 'The Spanish site stays on WordPress for now');
  if (kept.has(path)) return row('kept', path, 'Same address');
  if (GONE[k]) return row('410', '', GONE[k]);
  const m = k.match(/^event\/(.+?)-\d+$/);
  if (m && series.includes(m[1])) return row('301', `/events/#${m[1]}`, 'One weekly series on the Community Calendar');
  if (/^team\//.test(k) && !MOVED.has(k)) return row('301', '/ourstaff/', 'Staff profiles had no text. Our Team lists everyone');
  const to = MOVED.get(k);
  if (!to) { undecided.push(old); return row('', '', ''); }
  if (!kept.has(to[0].split('#')[0])) stop(`${old} goes to ${to[0]}, which isn't a page`);
  return row('301', to[0], to[1]);
});
if (undecided.length) stop(`no decision for:\n${undecided.join('\n')}`);
const known = new Set(rows.map((r) => key(r[0])));
for (const k of [...MOVED.keys(), ...Object.keys(GONE)]) if (!known.has(k)) stop(`"${k}" isn't in ${CSV}`);
const esc = (s) => (/[",]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
fs.writeFileSync(CSV, ['old_path,status,new_path,type,status_on_crawl,why', ...rows.map((r) => r.map(esc).join(','))].join('\n') + '\n');

const always = [['Strict-Transport-Security', 'max-age=2592000'], ['X-Content-Type-Options', 'nosniff'], ['X-Frame-Options', 'DENY'], ['Referrer-Policy', 'no-referrer'], ['Permissions-Policy', 'camera=(), microphone=(), geolocation=()'], ['Cross-Origin-Opener-Policy', 'same-origin'],
  ['Content-Security-Policy', "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"]];
if (!INDEXABLE) always.unshift(['X-Robots-Tag', 'noindex, nofollow']);
const kv = (a) => a.map(([k, value]) => ({ key: k, value }));
const dest = (to) => to.replace(/^wp:/, WP);
const seen = new Set();
fs.writeFileSync('routing.json', JSON.stringify({
  headers: [
    { source: '/(.*)', headers: kv(always) },
    { source: '/(fonts|photos|people|images|og)/(.*)', headers: kv([['Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400']]) },
    // Preview hosts stay out of search even after cutover.
    { source: '/(.*)', has: [{ type: 'host', value: '(.*\\.)?(elf\\.rolln\\.ai|vercel\\.app)' }], headers: kv([['X-Robots-Tag', 'noindex, nofollow']]) },
  ],
  redirects: [
    // Links to the homepage concepts from the first night, which moved to their own archive.
    ...(INDEXABLE ? [] : [{ source: '/concepts{/}?', destination: 'https://elf-servicios-concepts.vercel.app/', statusCode: 301 }, { source: '/concepts/:key{/}?', destination: 'https://elf-servicios-concepts.vercel.app/concepts/:key/', statusCode: 301 }]),
    ...rows.filter((r) => r[1] === '301' && !seen.has(key(r[0])) && seen.add(key(r[0]))).map((r) => ({ source: `/${key(r[0])}{/}?`, destination: dest(r[2]), statusCode: 301 })),
    // The Spanish pages stay on WordPress until they are rebuilt here.
    { source: '/es/:rest(.*)', destination: `${WP}/es/:rest`, statusCode: 301 },
    // Calendar entries added after this map was made.
    { source: '/event/:rest(.*)', destination: '/events/', statusCode: 301 },
    { source: '/events/category/:rest(.*)', destination: '/events/', statusCode: 301 },
    { source: '/team/:rest(.*)', destination: '/ourstaff/', statusCode: 301 },
    // PDFs and photos people have linked to still live with the old site.
    { source: '/wp-content/uploads/:rest(.*)', destination: `${WP}/wp-content/uploads/:rest`, statusCode: 301 },
  ],
  gone: rows.filter((r) => r[1] === '410').map((r) => `/${key(r[0])}`),
}, null, 1) + '\n');
const n = (s) => rows.filter((r) => r[1] === s).length;
console.log(`redirects: ${rows.length} old addresses: ${n('kept')} kept, ${n('301')} moved, ${n('410')} gone.`);
