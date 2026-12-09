// Fills docs/url-map.csv: every old address is `kept` (same path, answers 200),
// `301` to one specific page, or `410` with a reason. Nothing goes to the home
// page unless it was a copy of the home page.
//   node scripts/url-map.mjs      then      node scripts/redirects.mjs
import fs from 'node:fs';
import { ALIASES } from './lib/aliases.mjs';

const file = 'docs/url-map.csv';
const parse = (l) => { const out = []; let f = '', q = false; for (let i = 0; i < l.length; i++) { const c = l[i]; if (q) { if (c === '"' && l[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; } else if (c === '"') q = true; else if (c === ',') { out.push(f); f = ''; } else f += c; } out.push(f); return out; };
const cell = (s) => (/[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
const [header, ...lines] = fs.readFileSync(file, 'utf8').trim().split('\n');
const rows = lines.map(parse);

// What the new site serves.
const walk = (dir, base = '') => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${dir}/${e.name}`, `${base}${e.name}/`) : e.name.endsWith('.md') ? [`${base}${e.name.replace(/\.md$/, '')}`] : []));
const pageIds = walk('src/content/pages');
const postIds = walk('src/content/posts');
const built = new Set(['/', '/about/staff/', '/about/board/', '/calendar/', '/resources/blog/', ...pageIds.map((p) => `/${p}/`), ...postIds.map((p) => `/${p}/`)]);

// Posts, for matching old tags to the post they were about.
const posts = postIds.map((id) => {
  const raw = fs.readFileSync(`src/content/posts/${id}.md`, 'utf8');
  const title = (raw.match(/^title: "(.*)"$/m)?.[1] ?? '').toLowerCase();
  const date = raw.match(/^date: "(.*)"$/m)?.[1] ?? '';
  return { id, title, date, text: ` ${raw.toLowerCase().replace(/[^a-z0-9áéíóúñ]+/g, ' ')} ` };
});
const count = (hay, needle) => hay.split(needle).length - 1;
const STOP = new Set(['a', 'an', 'the', 'of', 'with', 'your', 'in', 'at', 'and', 'for', 'to', 'is', 'on']);
const stem = (w) => (w.length > 4 ? w.replace(/(ies|es|s|ing)$/, '') : w);
function postFor(tag) {
  const phrase = ` ${tag.replace(/-/g, ' ')} `;
  const words = tag.split('-').filter((w) => !STOP.has(w)).map(stem);
  if (!words.length) return null;
  const hits = posts.map((p) => {
    const title = ` ${p.title.replace(/[^a-z0-9]+/g, ' ')} ${p.id.replace(/-/g, ' ')} `;
    // the exact phrase in the post's text counts only for tags of two words or more
    const inText = words.length > 1 ? count(p.text, phrase) : 0;
    // every word of the tag is in the post's title (as the start of a word)
    const inTitle = Math.min(...words.map((w) => count(title, ` ${w}`)));
    return { p, n: inText + 8 * inTitle };
  }).filter((h) => h.n > 0);
  if (!hits.length && words.length === 1) {
    // A rare single word (wolves, xylitol) still points at the one or two posts that use it.
    const rare = posts.map((p) => ({ p, n: count(p.text, phrase) })).filter((h) => h.n > 0);
    if (rare.length && rare.length <= 2) hits.push(...rare);
  }
  if (!hits.length) return null;
  hits.sort((a, b) => b.n - a.n || b.p.date.localeCompare(a.p.date));
  return `/${hits[0].p.id}/`;
}

const R = (re, to, why) => ({ re, to, why });
// Events: a series goes to the page that carries the series now.
const EVENTS = [
  R(/^pop-up-pack-walk/, '/packwalk/', 'Pop-Up Pack Walk: the schedule page'),
  R(/^(pet-talks|lecture)/, '/pettalks/', 'Pet Talks Lecture Series page'),
  R(/^shelter-pet-yoga/, '/yoga/', 'Shelter Pet Yoga page'),
  R(/^sabados/, '/spanishsaturdays/', 'Sábados en Español page'),
  R(/^pet-loss-grief-group/, '/griefgroup/', 'Pet Loss Grief Group page'),
  R(/^(kidscamp|furry-friends-kids-camp)/, '/furryfriends/', 'Animal Welfare Kids Camp page'),
  R(/(vaccin|^vax-|chip-or-treat|donuts-and-dogs)/, '/programs/low-cost-vaccination-clinic/', 'vaccine or microchip clinic date: the clinic page'),
  R(/^free-spay-neuter/, '/programs/spayneuter/', 'spay/neuter event: Spay/Neuter Assistance'),
  R(/^(wine-whiskers|oldww)/, '/benefit/', 'Wine & Whiskers page'),
  R(/^kittenlady/, '/press-release-roice-hurst-humane-society-to-host-saving-kittens-workshop-series-with-kitten-lady-well-known-rescuer-and-educator-on-may-14/', 'the press release about this workshop'),
  R(/^(kittenshower|kitten-shower)/, '/kittenseason/', 'Kitten Shower: the kitten season page'),
  R(/(straygrass|2023stray|stray-grass)/, '/grande-river-vineyards-to-host-stray-grass-for-stray-pets-concert-benefiting-roice-hurst-humane-society-on-friday-october-11/', 'Stray Grass for Stray Pets: the post about the concert'),
  R(/^(howl-o-ween|5k|hw20)/, '/calendar/', 'Howl-o-ween 5K is an annual event: Events'),
  R(/^foster-fair/, '/foster/', 'foster event: Foster'),
  R(/^60years/, '/about/', '60th anniversary: About (history)'),
  R(/^colorado-gives-day/, '/donate/', 'Colorado Gives Day: Donate'),
  R(/(adoption|adoptions|meet-?your-?match|st-?pawtricks|name-your-price|black-friday|clear-the-shelters)/, '/adopt/', 'past adoption event or special: Adopt (current pets and fees)'),
];
const EVENT_CATS = {
  'roice-hurst-events': '/calendar/', 'community-event': '/calendar/', 'free-event': '/calendar/',
  'adoption-event': '/adopt/', clinic: '/programs/low-cost-vaccination-clinic/', 'community-resources': '/programs/',
  'kid-friendly': '/furryfriends/', 'cat-classes': '/programs/behavior/', 'dog-classes': '/programs/behavior/',
  volunteer: '/volunteer/', 'donation-drive': '/support/wishlist/', delta: '/delta/', 'pet-loss-grief-group': '/griefgroup/',
};
const CATS = {
  uncategorized: '/resources/blog/', blog: '/resources/blog/', news: '/resources/blog/', 'press-release': '/resources/blog/',
  'pet-ucation': '/resources/blog/', 'words-from-the-ed': '/resources/blog/', 'special-needs-pets': '/resources/blog/',
  'cats-of-roice-hurst': '/resources/blog/', 'featured-pets': '/adopt/', 'happy-tails': '/happytails/', 'rhhs-staff': '/about/staff/',
  'active-lifestyles': '/take-a-hike-how-hiking-benefits-you-your-pet-and-roice-hurst/', 'dog-friendly-hikes': '/take-a-hike-how-hiking-benefits-you-your-pet-and-roice-hurst/',
};
// Tags that name a program or page go to it.
const TAG_FIRST = [
  R(/^pet-pantry$/, '/programs/petpantry/'),
  R(/^(homeward-hounds|homewardbound.*|homelessness)$/, '/programs/homewardhounds/'),
  R(/^(spay-neuter|spay|neuter)$/, '/programs/spayneuter/'),
  R(/^(foster|foster-.*|mesa-county-foster-pet-challenge)$/, '/foster/'),
  R(/^(volunteer|volunteers|orientation|dog-handling)$/, '/volunteer/'),
  R(/^(donate|donations|giving-?tuesday.*|colorado-gives.*|non-profit)$/, '/donate/'),
  R(/^(wish-list|supplies)$/, '/support/wishlist/'),
  R(/^(kitten-season|bottle-bab.*|found-kittens|kits|kitten-shower)$/, '/kittenseason/'),
  R(/^(wine-and-whiskers.*|gala|silent-auction|annual-fundraiser)$/, '/benefit/'),
  R(/^(kids-camp|furry-friends|summer-camp)$/, '/furryfriends/'),
  R(/^(yoga|kitten-yoga)$/, '/yoga/'),
  R(/^espanol$/, '/spanishsaturdays/'),
  R(/^(grief-group|pet-grief-group|pet-loss)$/, '/griefgroup/'),
  R(/^(docupet|mesa-county-license)$/, '/docupet/'),
  R(/^board-of-directors$/, '/about/board/'),
  R(/^(delta|roice-hurst-humane-society-delta)$/, '/delta/'),
  R(/^wooftrax$/, '/support/smartgiving/'),
  R(/^(clinic|low-cost|low-cost-vaccines|vaccines|vaccination|pet-vaccination|dog-shots|cat-shots)$/, '/programs/low-cost-vaccination-clinic/'),
  R(/^(press-release|petucation|pet-education|education)$/, '/resources/blog/'),
  R(/^(roice-hurst.*|humane-society|grand-valley|grand-junction|mesa-county|western-slope|western-colorado|colorado|shelter-pets?|animal-welfare)$/, '/about/'),
];
// After no single post matched: the page for the subject.
const TAG_LAST = [
  R(/(micro-?chip)/, '/programs/low-cost-vaccination-clinic/'),
  R(/((^|-)heat|(^|-)hot-|sunscreen|dehydration|^summer|shade-for|water-for|pool-time|water-fun)/, '/7-summertime-safety-tips-for-dogs/'),
  R(/(treats|peanut-butter)/, '/diy-halloween-treats-for-your-pets/'),
  R(/(scratch)/, '/cat-scratching-preferences/'),
  R(/(prey|cat-play)/, '/does-your-cat-have-a-prey-preference/'),
  R(/(^esa|therapy|service-dog|emotional-support)/, '/what-is-the-difference-between-service-dogs-and-emotional-support-dogs/'),
  R(/(dental|teeth|tooth)/, '/february-is-national-pet-dental-health-month-2/'),
  R(/(poison|toxic|xylitol|cleaning-supplies|medications)/, '/march-is-pet-poison-prevention-month/'),
  R(/(heartworm)/, '/april-is-heartworm-awareness-month/'),
  R(/(^hik|trail|adventure|outdoors|leave-no-trace|off-leash|wildlife|wild-animal)/, '/national-wildlife-day-hiking-with-your-pet/'),
  R(/(fireworks|4th-of-july|independence-day|thunder|scared-pets|anxiety)/, '/4th-of-july-prepare-for-your-pets-safety/'),
  R(/(dogsitter|dog-walker|daycare|^work$|^job$)/, '/caring-for-your-dog-as-a-full-time-worker/'),
  R(/(pit-?bull|breed-specific)/, '/october-29-is-national-pit-bull-day/'),
  R(/(rabies|parvo|core-vaccines|veterinar|^vet$|^exam$|pet-check-up|pet-health-prevention)/, '/programs/low-cost-vaccination-clinic/'),
  R(/(tnr|trap|feral|community-cats|gvcp|grand-valley-cat-project|^release$)/, '/programs/spayneuter/'),
  R(/(behavior|training|classes|kitten-kindergarten|obedience|socialization|^tricks$|^sit$|^stay$|^come$|leave-it|clicker)/, '/programs/behavior/'),
  R(/^(adopt.*|adoption.*|adoptions|adoptable-.*|pet-adoption|shelter-pets?|shelter-dogs|shelter-cats|virtual-adoption|zoom-adoption|meet-your-match|black-friday|home-for-the-holidays|petsmart-adoptions|ranch-adoptions|senior-pets)$/, '/adopt/'),
  R(/^(lost-pets?|missing-pets|lost-dog|.*lost-pet-prevention-month|dog-tags|tags|collar)$/, '/resources/lost/'),
  R(/^(volunteer-.*)$/, '/volunteer/'),
  R(/^(fundraisers?|benefit-tournament)$/, '/donate/'),
  R(/^(planning|write-a-will-month|final-wishes)$/, '/support/legacy/'),
  R(/^(event|family-event|family-friendly|family-fun|kid-friendly|kids|howl-o-ween|howloween|5k|2k|fun-run|run|race|costume-contest|open-house|concert|music-festival|workshop|conference)$/, '/calendar/'),
  R(/^(animal-resources.*|western-colorado-animal-resources|community-health|pet-ownership|responsible-pet-ownership|dog-ownership)$/, '/programs/'),
  R(/^(roice-hurst.*|humane-society|animal-shelter|shelter|animal-welfare|responsible-shelter|history|collaboration|community|wecare|grand-valley|grand-junction|mesa-county|western-slope|western-colorado|colorado)$/, '/about/'),
  R(/^(cats?|dogs?|pets|kittens?|pupp(y|ies)|feline|canine|safety|pet-safety|health|health-tips|enrichment|toys|exercise|activities|summer|holidays|nutrition|food|feeding|treats)$/, '/resources/blog/'),
];
const first = (rules, slug) => rules.find((r) => r.re.test(slug));

const UTILITY = {
  '/home1/': ['301', '/', 'an earlier copy of the home page'],
  '/petpoint-2/': ['301', '/adopt/', 'the old adoptable pets listing'],
  '/events/': ['301', '/calendar/', 'the Events intro is now the top of the Events page'],
  '/givetokittens/': ['301', '/donate/', 'past appeal landing page with one Give button'],
  '/hito/': ['301', '/donate/', 'past appeal landing page (video and gift form)'],
  '/lea/': ['301', '/donate/', 'past appeal landing page with one Give button'],
  '/luncheon/': ['301', '/support/legacy/', 'invite-only Legacy Luncheon RSVP: Legacy Circle page'],
  '/breakfast/': ['410', '', 'RSVP page for a past Appreciation Breakfast (August 18)'],
  '/checkout/': ['410', '', 'empty WordPress checkout page'],
  '/mega-menu/': ['410', '', 'a piece of the old theme (the menu), not a page'],
  '/rh-header/': ['410', '', 'a piece of the old theme (the header), not a page'],
  '/dashboard/': ['410', '', 'password-protected staff page; not public content'],
  '/portal/': ['410', '', 'broken page: it shows only an unprocessed shortcode'],
};

const stats = { kept: 0, 301: 0, 410: 0 };
const out = rows.map(([old, , , source, notes0]) => {
  let p = old.endsWith('/') ? old : `${old}/`;
  let status, target = '', note = '';
  const seg = p.split('/').filter(Boolean);
  if (UTILITY[p]) [status, target, note] = UTILITY[p];
  else if (source === 'nav-short-link') {
    status = '301'; target = ALIASES[p]; note = 'short link from the old menus';
    if (!target) throw new Error(`no alias for ${p}`);
  } else if (seg[0] === 'event') {
    const r = first(EVENTS, seg[1]);
    if (r) { status = '301'; target = r.to; note = r.why; } else { status = '410'; note = 'one-time past event; nothing on the new site continues it'; }
  } else if (seg[0] === 'calendar' && seg[1] === 'category') {
    status = '301'; target = EVENT_CATS[seg[2]]; note = 'event category listing';
    if (!target) throw new Error(`no event category target for ${p}`);
  } else if (seg[0] === 'category') {
    status = '301'; target = CATS[seg[1]]; note = 'blog category listing';
    if (!target) throw new Error(`no category target for ${p}`);
  } else if (seg[0] === 'tag') {
    const a = first(TAG_FIRST, seg[1]);
    const post = a ? null : postFor(seg[1]);
    const b = a || post ? null : first(TAG_LAST, seg[1]);
    if (a) { status = '301'; target = a.to; note = 'tag listing: the page for this subject'; }
    else if (post) { status = '301'; target = post; note = 'tag listing: the post this tag was about'; }
    else if (b) { status = '301'; target = b.to; note = 'tag listing: the page for this subject'; }
    else { status = '410'; note = 'tag for a past event, place, or sponsor; no post or page on the new site is about it'; }
  } else if (built.has(p)) { status = 'kept'; target = p; note = source.includes('post-sitemap') ? 'blog post, same address' : 'same address'; }
  else throw new Error(`unmapped: ${p}`);
  if (status === '301' && !built.has(target.split('#')[0])) throw new Error(`${p} -> ${target} is not a page on the new site`);
  if (status === '301' && target === p) { status = 'kept'; }
  stats[status]++;
  return [old, status, target, source, note].map(cell).join(',');
});
fs.writeFileSync(file, [header, ...out].join('\n') + '\n');
console.log(`url-map: ${rows.length} rows: ${stats.kept} kept, ${stats[301]} 301, ${stats[410]} 410`);
