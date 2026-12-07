// Builds docs/url-map.csv from docs/old-urls.txt and the built site.
// Every old URL either still answers 200 at the same path, or takes exactly
// one 301 to the most relevant page. Run after a build: node scripts/build-url-map.mjs
import fs from 'node:fs';
const out = '.vercel/output/static';
const exists = (p) => p === '/' || fs.existsSync(`${out}${p}.html`) || fs.existsSync(`${out}${p}/index.html`) || (/\.pdf$/i.test(p) && fs.existsSync(`${out}${decodeURIComponent(p)}`));
const R = (to, why) => [to, why];
// old path -> [new path, why]
const map = {
  '/index.html': R('/', 'home page of an earlier site'),
  // Square Online product pages: payments stay on Square until cutover.
  '/product/donation/ULX42RPQYQYHFD3YQTPJKDJC': R('/donate', 'Square donation item'),
  '/product/green-adventures-day-camps/31': R('/day-camps', 'day camp registration item'),
  '/product/green-adventures-my-little-me/32': R('/my-little-and-me', 'My Little & Me registration item'),
  '/product/harvest-festival-vendor-fee/J5CJE63YDYA746UM27JL4FZQ': R('/harvest-fall-fest', 'festival vendor fee item'),
  '/product/l-e-a-d-registration-cost/28': R('/lead', 'L.E.A.D. registration item'),
  '/product/loveland-garden-tour-and-art-show/C55BZV7GWRKVZJNZBK3V6IEH': R('/garden-and-art-tour', 'Garden Tour ticket item'),
  '/product/program-fees/NZFSV4AFU5FRSR3ZHZ4FXVN6': R('/s/shop', 'program fees item; the shop page links to it'),
  '/product/loveland-garden-tour-art-show/2': R('/garden-and-art-tour', 'earlier Garden Tour ticket'),
  '/product/loveland-garden-tour-art-show/3': R('/garden-and-art-tour', 'earlier Garden Tour ticket'),
  '/product/noco-urban-homestead-tour/4': R('/garden-and-art-tour', 'ticket for the earlier homestead tour'),
  '/product/2-person-produce-box/24': R('/csa-shares', 'earlier produce box share'),
  '/product/4-person-produce-box/25': R('/csa-shares', 'earlier produce box share'),
  '/shop/produce-boxes/3': R('/csa-shares', 'earlier produce box category'),
  '/product/where-will-your-donation-go-/11': R('/donate', 'earlier donation item'),
  '/product/your-donation-makes-a-difference-/1': R('/donate', 'earlier donation item'),
  '/product/chicken-naming-auction/12': R('/events', 'past chick naming auction'),
  '/chick-naming-auction-2022': R('/events', 'past chick naming auction'),
  '/product/handcrafted-bench-designed-by-artist-charlotte-zink/27': R('/events', 'past auction item'),
  '/product/handcrafted-bench-designed-by-artist-sierra-lammers/26': R('/events', 'past auction item'),
  '/product/loveland-laser-tag-family-4-pass/23': R('/events', 'past auction item'),
  '/2022-silent-auction': R('/events', 'past silent auction'),
  '/s/cart': R('/s/shop', 'Square cart'), '/s/order': R('/s/shop', 'Square order page'),
  '/store/checkout': R('/s/shop', 'earlier checkout'), '/store/status': R('/s/shop', 'earlier order status'),
  '/shop': R('/s/shop', 'earlier shop'), '/s/search': R('/programs-1', 'site search'),
  // Stories that LYG renamed or removed.
  '/s/stories/just-a-little-bit-of-compost': R('/s/stories/a-little-bit-of-compost', 'renamed story'),
  '/s/stories/our-initial-landscape-design': R('/s/stories/the-new-lyg-landscape-design', 'renamed story'),
  '/s/stories/the-history-of-loveland-youth-gardeners': R('/s/stories/the-history', 'renamed story'),
  '/s/stories/help-us-name-our-farm': R('/s/stories/our-new-farm', 'the farm naming post, now Our New Farm'),
  '/s/stories/happy-thanksgiving': R('/s/stories', 'removed story'),
  '/s/stories/who-wants-to-play-in-the-soil-2': R('/s/stories', 'removed story'),
  '/s/stories/story-title': R('/s/stories', 'placeholder story'), '/s/stories/story-titl': R('/s/stories', 'placeholder story'),
  '/spotlight': R('/s/stories/volunteer-spotlight-january-2021', 'volunteer spotlight'),
  '/lyg_06_newsletter.html': R('/s/stories', 'newsletter page of a 2006 site'),
  // Reports.
  '/2012-annual-report': R('/previous-impact-report', 'past annual report'), '/annual-report': R('/previous-impact-report', 'past annual report'),
  '/2019-impact-report': R('/previous-impact-report', 'past impact report'), '/2021-impact-report': R('/previous-impact-report', 'past impact report'),
  '/2022-impact-report': R('/previous-impact-report', 'past impact report'),
  // About.
  '/joanna-rago-innovation-award': R('/history', 'page is empty on LYG\'s site; history names the founder, Joanna Rago'),
  '/our-history': R('/history', 'earlier history page'), '/lyg_06_history.html': R('/history', 'history page of a 2006 site'),
  '/25th-anniversary-and-ribbon-cutting': R('/history', 'past anniversary event'),
  '/awards': R('/history', 'LYG recognition'), '/recognition': R('/history', 'LYG recognition'), '/lyg_06_recognition.html': R('/history', 'recognition page of a 2006 site'),
  '/our-mission': R('/mission', 'earlier mission page'), '/simply-said': R('/mission', 'mission in short'), '/lyg_06_simply_said.html': R('/mission', 'mission page of a 2006 site'),
  '/meet-our-board-of-directors': R('/our-team', 'board page'), '/board-of-directors-application-2': R('/our-team', 'board application'), '/hannah-blane': R('/our-team', 'staff bio'),
  '/program-frequently-asked-questions': R('/faqs', 'earlier FAQ page'),
  // Programs.
  '/programs': R('/programs-1', 'earlier programs page'), '/2021-programming': R('/programs-1', 'past program year'),
  '/2021-important-program-dates': R('/programs-1', 'past program dates'), '/2022-important-dates': R('/programs-1', 'past program dates'),
  '/youth-programs': R('/programs-1', 'earlier programs page'), '/youth-programs.html': R('/programs-1', 'programs page of an earlier site'),
  '/lyg_06_programs.html': R('/programs-1', 'programs page of a 2006 site'), '/lyg_07_program-guide.html': R('/programs-1', 'program guide of a 2007 site'),
  '/youth-gardening-program': R('/lead', 'the youth gardening program is now L.E.A.D.'), '/leaf-out-program': R('/lead', 'earlier teen program'),
  '/social-enterprise-program-2': R('/lead', 'earlier teen job skills program'),
  '/summer-camps': R('/day-camps', 'earlier camps page'), '/be-leaf-in-yourself-yoga-and-kids-camp': R('/day-camps', 'past camp'),
  '/restorative-justice': R('/boys-diversion-program', 'restorative justice program'),
  '/internships': R('/internship', 'earlier internship page'), '/internship-job-description': R('/internship', 'internship description'),
  '/2021-unpaid-internship-job-description': R('/internship', 'past internship description'), '/2022-unpaid-internship-job-description': R('/internship', 'past internship description'),
  // Community programs, tours, and workshops.
  '/field-trips': R('/community-programs', 'field trips are on Community Programs'),
  '/carlisle-school': R('/community-programs', 'school partnership'), '/community-connections': R('/community-programs', 'community partners'),
  '/community-outreach.html': R('/community-programs', 'outreach page of an earlier site'), '/youth-educational-outreach': R('/community-programs', 'outreach'),
  '/beekeeping-series': R('/community-programs', 'past workshop series'), '/nourishing-stewardship-lecture-series': R('/community-programs', 'past lecture series'),
  '/bloomn-hearts-project': R('/community-programs', 'past community project'),
  '/loveland-plant-a-row-for-the-hungry': R('/community-programs', 'Grow & Give is on Community Programs'),
  // Events.
  '/calendar-of-events': R('/events-calendar', 'earlier calendar'), '/special-events': R('/events', 'earlier events page'),
  '/lyg_06_special_events.html': R('/events', 'events page of a 2006 site'), '/lyg_06_valentine.html': R('/events', 'past event'),
  '/life-is-gourd-fall-fest': R('/harvest-fall-fest', 'earlier name of the fall festival'),
  '/loveland-garden-tour': R('/garden-and-art-tour', 'earlier tour page'), '/lgtas-booklet': R('/garden-and-art-tour', 'tour booklet'),
  '/loveland-garden-and-art-tour-volunteers': R('/garden-and-art-tour', 'tour volunteer page'),
  '/noco-homesteading': R('/garden-and-art-tour', 'earlier homestead tour'), '/noco-urban-homestead-tour': R('/garden-and-art-tour', 'earlier homestead tour'),
  '/uht': R('/garden-and-art-tour', 'earlier homestead tour'), '/urban-homestead-tour-volunteer-needs': R('/garden-and-art-tour', 'earlier tour volunteer page'),
  // Farm stand.
  '/farm-stand-fridays': R('/buy-lyg-produce', 'earlier farm stand days'), '/spring-plant-sale': R('/buy-lyg-produce', 'past plant sale'),
  // Get involved.
  '/donate-your-vehicle': R('/donate', 'earlier giving page'), '/give-the-gift-of-support': R('/donate', 'earlier giving page'),
  '/growing-dreams-giving-circle': R('/donate', 'earlier giving circle'), '/loveland-youth-gardeners-endowment-fund': R('/donate', 'endowment fund'),
  '/lyg_06_contribute.html': R('/donate', 'giving page of a 2006 site'), '/friends': R('/donate', 'earlier donor page'),
  '/lyg_06_supporters.html': R('/sponsorship-opportunities', 'supporters page of a 2006 site'),
  '/job-opportunities': R('/employment-opportunities', 'earlier jobs page'), '/shop/job-opertunities/2': R('/employment-opportunities', 'earlier jobs page'),
  '/ed-job-description': R('/employment-opportunities', 'past job posting'), '/volunteer-coordinator-job-description': R('/employment-opportunities', 'past job posting'),
  '/2022-volunteer-training-packet': R('/volunteer-position-descriptions', 'past volunteer packet'), '/2022-volunteer-waiver': R('/volunteer-position-descriptions', 'past volunteer waiver'),
  '/summer-program-volunteer-needs': R('/volunteer-opportunities', 'past volunteer needs'), '/ygp-volunteer-schedule': R('/volunteer-opportunities', 'past volunteer schedule'),
  '/youth-community-service-days': R('/volunteer-opportunities', 'service days'), '/lyg_06_service.html': R('/volunteer-opportunities', 'service page of a 2006 site'),
  // Likely typed paths.
  '/volunteer': R('/volunteer-opportunities', 'typed path'), '/farm': R('/the-farm', 'typed path'), '/the-farm-stand': R('/buy-lyg-produce', 'typed path'),
  '/farm-stand': R('/buy-lyg-produce', 'typed path'), '/stories': R('/s/stories', 'typed path'), '/about': R('/about-us', 'typed path'),
  '/contact': R('/contact-us', 'typed path'), '/team': R('/our-team', 'typed path'), '/newsletter': R('/get-involved', 'typed path; the sign-up is on every page'),
};
const rows = [['old', 'source', 'status', 'new', 'note']];
const seen = new Set();
for (const line of fs.readFileSync('docs/old-urls.txt', 'utf8').split('\n')) {
  if (!line || line.startsWith('#')) continue;
  const [source, raw] = line.split('\t');
  const p = raw.replace(/\/+$/, '') || '/';
  if (seen.has(p)) continue;
  seen.add(p);
  if (map[p]) { if (!exists(map[p][0].replace(/#.*/, ''))) throw new Error(`Target missing: ${map[p][0]}`); rows.push([p, source, '301', ...map[p]]); }
  else if (/^\/product\/.*(chick|maran)/.test(p)) rows.push([p, source, '301', '/buy-lyg-produce', 'past chick sale item'])
  else if (exists(p)) rows.push([p, source, '200', p, 'same path']);
  else throw new Error(`No mapping for ${p}`);
}
const csv = (v) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
fs.writeFileSync('docs/url-map.csv', rows.map((r) => r.map(csv).join(',')).join('\n') + '\n');
const n = (s) => rows.filter((r) => r[2] === s).length;
console.log(`url-map.csv: ${rows.length - 1} URLs, ${n('200')} stay (200), ${n('301')} redirect (301)`);
