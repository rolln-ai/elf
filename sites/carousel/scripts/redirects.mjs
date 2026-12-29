#!/usr/bin/env node
// Decides every row of docs/url-map.csv (no blanket redirects to /) and writes routing.json for finalize-output.mjs.
import fs from 'node:fs';

const CSV = 'docs/url-map.csv';
const INDEXABLE = process.env.INDEXABLE === '1';
const HOME = 'https://carouselofhappiness.org';
const site = (process.env.SITE_URL || 'https://carousel.elf.rolln.ai').replace(/\/+$/, '');
const STORE = (process.env.STORE_ORIGIN || HOME).replace(/\/+$/, '');
const bare = (u) => { const x = new URL(u); return x.hostname.replace(/^www\./, ''); };
const stop = (m) => { console.error(`redirects: ${m}`); process.exit(1); };
if (INDEXABLE && site !== HOME) stop(`refusing INDEXABLE=1 unless SITE_URL is ${HOME} (got "${process.env.SITE_URL || ''}").`);
if (bare(site) === bare(STORE)) stop(`STORE_ORIGIN (${STORE}) is this site, so every ticket and donation link would loop. Move WordPress to its own address first (HANDOFF.md).`);
if (!/^https:\/\/([a-z0-9-]+\.)*carouselofhappiness\.org$/.test(STORE)) stop(`STORE_ORIGIN must be https and on carouselofhappiness.org (got "${STORE}").`);

const animals = JSON.parse(fs.readFileSync('src/content/animals.json', 'utf8')).map((a) => `/about/animals/${a.slug}/`);
const news = fs.readdirSync('src/content/news').map((f) => `/${f.slice(0, -3)}/`);
const pages = fs.readdirSync('src/pages', { recursive: true }).map(String).filter((f) => f.endsWith('.astro') && !/\[|404|gone/.test(f)).map((f) => `/${f.replace(/(^|\/)index\.astro$/, '$1').replace(/\.astro$/, '/')}`);
const kept = new Set([...pages, ...news, ...animals]);

const STORE_PATHS = /^\/(shop|product|product-category|register|plans|login|account|payments|auction-payments|once-donate|monthly-donate|recurring-donations|adoption-donation-form|adoptions-availability|animal-adoption-form|inner-rounding-board-adoption-form|outer-rounding-board-adoption-form|schedule-a-rental|schedule-a-group-visit|donation-history|donor-dashboard(-\d)?|carousel-newsletter|feedback|memorial-bench-donations|shopping-cart|digital-downloads)(\/|$)/;
const VISIT = '/visit-the-carousel/', NEAR = `${VISIT}#nearby`, SHED = '/about/somewhere-else-wall/', GIVE = '/getinvolved/', ADOPT = '/getinvolved/adopt-an-animal/', NEWS = '/carousel-blog/', STORY = '/about/the-story-of-the-carousel/', MAYOR = '/mayor-of-the-carousel/', YEAR = '/events/';
// [new address, why, old addresses]
const GROUPS = [
  [SHED, 'Part of Scott’s carving diary', 'april-15-2013 april-9-2013 blog-entry-february-11-2013 dec-31-2012-post february-11-2014-post february-19-2013-post february-23-2014 february-25-2013-post finished-with-oberon giraffe-project-2 january-18-2013-post january-2-2014 january-3-2013-post june-26-2013-post march-11-2013 march-15-2013 march-24-2013 may-4-2013 november-13-2013-post november-30-2013-post oberon-the-wonder-dog-by-his-friend-and-guardian-bruce september-10-2013-post the-giraffe-project-1 somewhere-else-blog somewhere-else-wall-debut somewhere-else category/somewhere-else-blog'],
  [`${YEAR}#memorial-day`, 'One lasting note about the yearly ceremony', '10th-annual-memorial-day-event 7th-annual-memorial-day-ceremony annual-memorial-day-celebration memorial-day-2026 memorial-day-at-the-carousel-celebrating-15-years-of-smiles memorial-day-ceremony-may-29th memorial-day-ceremony'],
  [`${YEAR}#mary-wingate`, 'One lasting note about the free ride weekend', 'free-carousel-rides-in-honor-of-mary-wingate-2026 free-carousel-rides-in-honor-of-mary-wingate free-rides-in-memory-of-mary-wingate free-rides-aug-12th-13th'],
  [`${YEAR}#spookiness`, 'One lasting note about Halloween', 'carousel-of-spookiness-2 carousel-of-spookiness halloween-the-carousel-of-spookiness the-carousel-of-spookiness-rides-again'],
  [`${YEAR}#animals-after-dark`, 'One lasting note about the gala', '2019gala annualgala animals-after-dark-neon-night live-auction night-at-the-carousel november-11-veterans-day-join-us-for-animals-after-dark save-the-date-animals-after-dark-fundraisin-gala-june-11th online-auction-support-carousel circus-fundraiser sponsors'],
  [YEAR, 'A past event. The yearly ones are here', '5-year-anniversary-celebration a-celebration-in-the-mountains boulder-county-kids-25th-anniversary-party celebrate-earth-day-all-weekend celebrate-valentines-day-with-a-sweetheart-ride community-band-organ-concert community-memorial-bench-dedication-ceremony earth-day-celebration easter-egg-hunt fourth-friday-art-walk free-ride-day-dads-ride-free free-rides-for-moms-on-mothers-day free-rides-march-23-2 free-rides-march-23 grandparents-day harvest-fest its-a-tea-party carousel-tea-party carousel-paint-and-spin kids-safari-offered-by-beanstalk moms-ride-free-on-mothers-day national-carousel-day-july-25 pretend-to-be-a-time-traveler-day private-filming-event-saturday-sept-22-9-10-am reception-for-eli-zparkler santa-at-the-carousel-dec-22 sweetheart-ride-feb-14 veterans-come-take-a-spin-on-veterans-day wild-earth-weekend-422-423 event/open-extra-days-winter-break events/category/parties-rentals events/category/special-events category/upcoming-events category/happenings schedule'],
  [VISIT, 'Hours, prices, and what’s inside are on Visit', 'about carousel-closure carousel-launches-storytelling-booth carousel-plans-ride-price-increase closed-for-maintenance-5-2-2024 special-hours-set-for-thanksgiving-holiday story-catcher-booth take-a-virtual-tour-of-the-carousel-on-google-maps take-a-virtual-ride-elem happy-new-year happy-new-year-2'],
  [NEAR, 'Nearby places, kept to the ones still open', 'activities bf-mountain-market chipeta-park community-map fall-colors-in-nederland fall-colors-in-the-mountains indian-peaks-ace-hardware mining-museum-and-gillespie-house mountain-man-outdoor-store mountain-peoples-co-op mud-lake natures-own nederland-ice-and-raquet-park nederland-visitor-center springtime-in-the-rockies wild-bear-mountain-ecology-center category/ned-links'],
  [MAYOR, 'All about the mayors', 'choose-the-next-mayor-of-the-carousel mayor mayor-ballot the-moose-wins-carousel-mayoral-campaign vote-for-the-next-mayor-2025 will-lion-be-the-next-mayor-pig-is-trying-to-steal-the-race'],
  [ADOPT, 'Everything about adopting', 'adopt-a-carousel-animal-to-support-the-carousel adopt-a-carousel-animal getinvolved/adopt-a-fairy getinvolved/adopt-a-rounding-board holiday-adoptions-are-a-very-special-gift holiday-animal-adoption-special'],
  [`${GIVE}#legacy`, 'Merged into Donate', 'planned-giving pledge'],
  [GIVE, 'Merged into Donate', '2025-end-of-year-giving-we-need-you annual-report-2019 carousel-joins-king-soopers-rewards-program colorado-gives-2021 exclusive-for-the-holiday-season fdgd2022 support-the-carousel-on-colorado-gives-day-2 support-the-carousel-on-colorado-gives-day support-the-carousel-with-your-colorado-tax-refund the-carousel-needs-your-help vehicle-donation'],
  ['/join/', 'Merged into Become a member', 'membership-faqs join-our-family'],
  ['/volunteer/', 'Volunteer', 'volunteer/volunteer-schedule events/category/volunteer-shifts'],
  ['/board/', 'Board and staff', 'board/private'],
  [STORY, 'The story, with this milestone in it', 'one-million-rides-and-counting a-new-book-the-story-of-the-carousel'],
  ['/carousel-history-exhibition/', 'The history exhibit', 'historic-goat-rocker-on-display'],
  ['/about/on-the-web/', 'Press and films', 'carousel-named-as-top-3-spot-to-take-kids carousel-named-top-3-family-favorite carousel-voted-3rd-best-place-to-take-kids-in-denver-area vote-for-the-carousel vote-for-your-denver-area-favorites watch-carving-joy video-samples media/18293 media/18347 media/18365 facebook-feed'],
  [NEWS, 'The news list', 'category/archives category/latest-news category/uncategorized author/carol author/jeff author/melody author/normandie author/scott author/webmaster scott-ellen-attend-national-carousel-associations-annual-conference'],
  ['/privacy-policy/', 'Merged into Privacy', 'cookie-policy'],
];
const TO_STORE = { 'pre-order-your-t-shirt-15-years-of-smiles': '/shop/', 'shop-in-our-expanded-online-store': '/shop/', store: '/shop/', 'shopping-cart': '/shop/' };
const GONE = {
  'carousel-guestbook': 'Visitors’ comments, with children’s names', 'covid-19-impact': 'Closure notice from 2020', 'covid-19-plan-latest-update': 'Rules from the pandemic',
  'donation-complete': 'Only shown after a gift', 'donation-confirmation': 'Only shown after a gift', 'donation-failed': 'Only shown after a failed gift', 'order-cancelled': 'Only shown after a cancelled order',
  'thank-you-for-your-support': 'Only shown after a gift', 'thank-you': 'Only shown after a form', thanks: 'Only shown after a form',
  'front-admin': 'Staff page', 'operator-resources': 'Staff page', 'staff-calendar': 'Staff page', 'proofed-images': 'Staff page', test: 'Test page',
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
const [, ...lines] = fs.readFileSync(CSV, 'utf8').trim().split(/\r?\n/);
const undecided = [];
const rows = lines.map((line) => {
  const [old, , , source, type] = parse(line), k = key(old), path = old.split('#')[0];
  if (kept.has(path)) return [old, 'kept', path, source, type, 'Same address'];
  if (GONE[k]) return [old, '410', '', source, type, GONE[k]];
  if (TO_STORE[k]) return [old, '301', `store:${TO_STORE[k]}`, source, type, 'The shop stays on the current site'];
  if (STORE_PATHS.test(path)) return [old, '301', `store:/${k}/`, source, type, 'Payments, accounts, bookings, and forms stay on the current site'];
  const to = MOVED.get(k) || (/^post-\d+$/.test(k) ? [SHED, 'Part of Scott’s carving diary'] : null);
  if (!to) { undecided.push(old); return [old, '', '', source, type, '']; }
  if (!kept.has(to[0].split('#')[0])) stop(`${old} goes to ${to[0]}, which isn't a page`);
  return [old, '301', to[0], source, type, to[1]];
});
if (undecided.length) stop(`no decision for:\n${undecided.join('\n')}`);
const known = new Set(rows.map((r) => key(r[0])));
for (const k of [...MOVED.keys(), ...Object.keys(GONE)]) if (!known.has(k)) stop(`"${k}" isn't in ${CSV}`);
const esc = (s) => (/[",]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
fs.writeFileSync(CSV, ['old_path,status,new_path,source,type,why', ...rows.map((r) => r.map(esc).join(','))].join('\n') + '\n');

const always = [['Strict-Transport-Security', 'max-age=2592000'], ['X-Content-Type-Options', 'nosniff'], ['X-Frame-Options', 'DENY'], ['Referrer-Policy', 'strict-origin-when-cross-origin'], ['Permissions-Policy', 'camera=(), microphone=(), geolocation=()'], ['Cross-Origin-Opener-Policy', 'same-origin'],
  ['Content-Security-Policy', "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"]];
if (!INDEXABLE) always.unshift(['X-Robots-Tag', 'noindex, nofollow']);
const kv = (a) => a.map(([k, value]) => ({ key: k, value }));
const seen = new Set();
fs.writeFileSync('routing.json', JSON.stringify({
  headers: [
    { source: '/(.*)', headers: kv(always) },
    { source: '/(fonts|animals|photos|paint|images)/(.*)', headers: kv([['Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400']]) },
    // Preview hosts stay out of search even after cutover.
    { source: '/(.*)', has: [{ type: 'host', value: '(.*\\.)?(elf\\.rolln\\.ai|vercel\\.app)' }], headers: kv([['X-Robots-Tag', 'noindex, nofollow']]) },
  ],
  redirects: [
    // Links to the homepage concepts from Day 29, which moved to their own archive.
    ...(INDEXABLE ? [] : [{ source: '/concepts/:key{/}?', destination: 'https://elf-carousel-concepts.vercel.app/concepts/:key/', statusCode: 301 }]),
    ...rows.filter((r) => r[1] === '301' && !seen.has(key(r[0])) && seen.add(key(r[0]))).map((r) => ({ source: `/${key(r[0])}{/}?`, destination: r[2].replace(/^store:/, STORE), statusCode: 301 })),
    // Pages added to the store after this map was made.
    ...['product', 'product-category', 'register'].map((p) => ({ source: `/${p}/:rest(.*)`, destination: `${STORE}/${p}/:rest`, statusCode: 301 })),
    // PDFs and photos people have linked to still live with the old site.
    { source: '/wp-content/uploads/:rest(.*)', destination: `${STORE}/wp-content/uploads/:rest`, statusCode: 301 },
  ],
  gone: rows.filter((r) => r[1] === '410').map((r) => `/${key(r[0])}`),
}, null, 1) + '\n');
const n = (s) => rows.filter((r) => r[1] === s).length;
console.log(`redirects: ${rows.length} old addresses: ${n('kept')} kept, ${n('301')} moved (${rows.filter((r) => r[2].startsWith('store:')).length} to the store), ${n('410')} gone.`);
