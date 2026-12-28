#!/usr/bin/env node
// Decides every row of docs/url-map.csv (no blanket redirects to /) and writes routing.json for finalize-output.mjs.
import fs from 'node:fs';

const CSV = 'docs/url-map.csv';
const INDEXABLE = process.env.INDEXABLE === '1';
const HOME = 'https://www.picketwireplayers.org';
if (INDEXABLE && (process.env.SITE_URL || '').replace(/\/+$/, '') !== HOME) {
  console.error(`redirects: refusing INDEXABLE=1 unless SITE_URL is ${HOME} (got "${process.env.SITE_URL || ''}").`);
  process.exit(1);
}

const slugs = (dir, ext) => fs.readdirSync(dir).filter((f) => f.endsWith(ext)).map((f) => f.slice(0, -ext.length));
const kept = new Set(['/', ...[...slugs('src/pages', '.astro').filter((s) => !/^(index|404|gone|\[)/.test(s)), ...slugs('src/content/news', '.md'), ...slugs('src/content/pages', '.md')].map((s) => `/${s}/`)]);
const held = JSON.parse(fs.readFileSync('src/content/held-posts.json', 'utf8'));
const showIds = new Set(JSON.parse(fs.readFileSync('src/content/shows.json', 'utf8')).filter((s) => s.page).map((s) => s.id));

// [new address, why]
const MOVED = {
  '/tickets/': ['/shows/', 'Tickets are on See a show'],
  '/current-season/': ['/shows/', 'The season is on See a show'],
  '/spring-production/': ['/shows/', 'Each show has its own page'],
  '/summer-production/': ['/shows/', 'Each show has its own page'],
  '/fall-production/': ['/shows/', 'Each show has its own page'],
  '/winter-production/': ['/shows/', 'Each show has its own page'],
  '/annual-patron-drive/': ['/patron/', 'Merged into Become a Patron'],
  '/donate/': ['/patron/', 'Merged into Become a Patron'],
  '/honorary-giving/': ['/patron/', 'Merged into Become a Patron'],
  '/box-office-hours/': ['/visit/', 'Box office hours are on Visit'],
  '/seating-chart/': ['/visit/', 'Seats and access are on Visit'],
  '/contact-us/': ['/visit/', 'Contact details are on Visit'],
  '/facebook/': ['/visit/', 'The Facebook link is on Visit'],
  '/box-office-policies/': ['/faq/', 'Merged with the FAQ'],
  '/participants/': ['/history/', 'The participation list is linked from History'],
  '/players_participation/': ['/history/', 'The participation list is linked from History'],
  '/disc-golf-info/': ['/history/', 'A page about Picketwire for people who scan a sign'],
  '/vote/': ['/awards/', 'Voting is for the Mickie Awards'],
  '/registration/': ['/education/', 'Class registration'],
  '/latest-news-2/': ['/news/', 'The news list'],
  '/hunt-for-the-missing-diamond/': ['/the-hunt-is-on/', 'The hunt is over. This is the news post about it'],
  '/terms-and-conditions/': ['/privacy-policy/', 'Merged with the privacy policy'],
  // Five posts, one for each lead. Their names are left out here.
  '/meet-the-cast-of-next-to-normal-:who/': ['/shows/next-to-normal/', 'Five posts about the cast, one pattern'],
  '/feed/': ['/news/', 'The news list'],
  '/101-in-the-shade/': ['/shows/', 'Every show is listed there'],
  '/flagallery/les-miserables/': ['/shows/les-miserables/', 'The photos are on the show’s page'],
  '/wp-content/uploads/2014/07/Picketwire-Les-Miz-Mixdown.mp3': ['/shows/les-miserables/', 'The show’s page'],
  '/wp-content/uploads/2014/11/YesVirginia_ProgramCover_8.5x11.pdf': ['/shows/yes-virginia-there-is-a-santa-claus/', 'The show’s page'],
  '/wp-content/uploads/2015/05/Catalog.pdf': ['/shows/', 'Every show is listed there'],
  '/wp-content/uploads/2019/10/A-Christmas-Story-1.pdf': ['/shows/a-christmas-story/', 'The show’s page'],
  '/wp-content/uploads/2024/01/Participation-List-1968-2023.pdf': ['/history/', 'Linked from History until Picketwire moves the file here'],
  '/wp-content/uploads/2024/05/Video.mov': ['/education/', 'A classes video'],
};
const GONE = { '/documents/': 'Only forwarded to a mailing-list page that is now empty' };
const archive = (p) => (/^\/category\/(auditions|productions|upcoming-productions)\b/.test(p) ? ['/shows/', 'Archive of show posts'] : /^\/category\/education/.test(p) ? ['/education/', 'Archive of class posts'] : /^\/category\/powering-picketwire|^\/tag\/powering-picketwire/.test(p) ? ['/powering-picketwire/', 'Archive for that project'] : /^\/tag\/(awards|mickies|nominations)\//.test(p) ? ['/awards/', 'Archive of award posts'] : /^\/tag\/(donate|patrons)\//.test(p) ? ['/patron/', 'Archive of giving posts'] : /^\/tag\/(les-mis|les-mis-tickets)\//.test(p) ? ['/shows/les-miserables/', 'The show’s page'] : /^\/tag\/(education|vocal-workshop)\//.test(p) ? ['/education/', 'Archive of class posts'] : /^\/tag\/(board|committees)\//.test(p) ? ['/committees/', 'Archive of board posts'] : /^\/(category|tag|author)\//.test(p) ? ['/news/', 'Archive of news posts'] : null);

const parse = (line) => {
  const out = []; let cur = '', q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"' && q && line[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') q = !q; else if (c === ',' && !q) { out.push(cur); cur = ''; } else cur += c;
  }
  return [...out, cur];
};
const [head, ...lines] = fs.readFileSync(CSV, 'utf8').trim().split(/\r?\n/);
const rows = lines.map((line) => {
  const [old, , , type, title] = parse(line);
  const slug = old.replace(/^\/|\/$/g, '');
  if (MOVED[old] && kept.has(old)) { console.error(`redirects: a post or page can't take the moved address ${old}`); process.exit(1); }
  if (kept.has(old)) return [old, 'kept', old, type, title, 'Same address'];
  if (GONE[old]) return [old, '410', '', type, title, GONE[old]];
  const to = MOVED[old] || (held[slug] && [held[slug], held[slug].startsWith('/shows/') && held[slug] !== '/shows/' ? 'Mostly a cast list. The show has a page' : 'Mostly a list of names']) || archive(old);
  if (!to) { console.error(`redirects: no decision for ${old}`); process.exit(1); }
  const show = to[0].match(/^\/shows\/([^/]+)\/$/);
  if (!(show ? showIds.has(show[1]) : kept.has(to[0]) || to[0] === '/shows/')) { console.error(`redirects: ${old} goes to ${to[0]}, which isn't a page`); process.exit(1); }
  return [old, '301', to[0], type, title, to[1]];
});
const esc = (s) => (/[",]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
fs.writeFileSync(CSV, [head, ...rows.map((r) => r.map(esc).join(','))].join('\n') + '\n');

// HSTS starts at 30 days for this host only (HANDOFF.md).
const always = [['Strict-Transport-Security', 'max-age=2592000'], ['X-Content-Type-Options', 'nosniff'], ['X-Frame-Options', 'DENY'], ['Referrer-Policy', 'strict-origin-when-cross-origin'], ['Permissions-Policy', 'camera=(), microphone=(), geolocation=()'], ['Cross-Origin-Opener-Policy', 'same-origin'],
  ['Content-Security-Policy', "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"]];
if (!INDEXABLE) always.unshift(['X-Robots-Tag', 'noindex, nofollow']);
const kv = (a) => a.map(([key, value]) => ({ key, value }));
fs.writeFileSync('routing.json', JSON.stringify({
  headers: [
    { source: '/(.*)', headers: kv(always) },
    { source: '/(fonts|cast|photos|images)/(.*)', headers: kv([['Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400']]) },
    // Preview hosts stay out of search even after cutover.
    { source: '/(.*)', has: [{ type: 'host', value: '(.*\\.)?(elf\\.rolln\\.ai|vercel\\.app)' }], headers: kv([['X-Robots-Tag', 'noindex, nofollow']]) },
  ],
  redirects: [
    // Links shared on Day 28 to the homepage concepts, which moved to their own archive.
    ...(INDEXABLE ? [] : [{ source: '/concepts/:key{/}?', destination: 'https://elf-picketwire-concepts.vercel.app/concepts/:key/', statusCode: 301 }]),
    ...rows.filter((r) => r[1] === '301').map((r) => ({ source: `${r[0].replace(/\/$/, '')}{/}?`, destination: r[2], statusCode: 301 })),
  ],
  gone: rows.filter((r) => r[1] === '410').map((r) => r[0].replace(/\/$/, '')),
}, null, 1) + '\n');
const n = (s) => rows.filter((r) => r[1] === s).length;
console.log(`redirects: ${rows.length} old addresses: ${n('kept')} kept, ${n('301')} moved, ${n('410')} gone.`);
