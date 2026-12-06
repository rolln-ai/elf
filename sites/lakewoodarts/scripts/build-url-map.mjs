// Builds docs/url-map.csv from docs/old-urls.txt and the built site.
// Every old URL either still answers 200 at the same path, or takes exactly
// one 301 to the most relevant page. Run after a build: node scripts/build-url-map.mjs
import fs from 'node:fs';
const out = '.vercel/output/static';
const exists = (p) => p === '/' || fs.existsSync(`${out}${p}/index.html`) || fs.existsSync(`${out}${p}.html`) || (/\.[a-z0-9]+$/i.test(p) && fs.existsSync(`${out}${p}`));
// old path -> [new path, why]
const map = {
  '/home': ['/', 'Squarespace alias of the home page'],
  '/home-impact': ['/', 'an unused copy of the home page'],
  '/home.html': ['/', 'home page of an earlier site'],
  '/event': ['/shows', 'the calendar is on Shows and events'],
  '/events': ['/shows', 'typed path'],
  '/calendar': ['/shows', 'typed path'],
  '/events.html': ['/shows', 'events page of an earlier site'],
  '/classes-workshops-1': ['/classes', 'renamed'],
  '/classes-workshop-copy': ['/classes', 'an unused copy of the classes page'],
  '/classes-workshops': ['/classes', 'earlier classes page'],
  '/registration-thank-you': ['/classes', 'thank-you page for class registration'],
  '/website-form-2': ['/classes', 'class registration form'],
  '/website-form-3': ['/classes', 'Crafts and Cocoa registration form'],
  '/website-form': ['/calls-for-art', 'Handmade Gift Market registration form'],
  '/show-form': ['/calls-for-art', 'show entry form'],
  '/showform2': ['/calls-for-art', 'earlier show entry form'],
  '/calls-for-art-1': ['/calls-for-art', 'an unused copy of the calls page'],
  '/artist-choice-prospectus': ['/artist-choice', 'empty page; the prospectus is on the show page'],
  '/coop-member-pages': ['/artists', 'each member now has a page under Co-op artists'],
  '/partners': ['/artists', 'this was the Co-Op Artists page'],
  '/artists.html': ['/artists', 'artists page of an earlier site'],
  '/membership-give': ['/membership', 'renamed'],
  '/membership-thank-you-page': ['/membership', 'thank-you page for new members'],
  '/donate-index-impact': ['/donate', 'renamed'],
  '/donation-test': ['/donate', 'empty test page'],
  '/thank-you-page': ['/donate', 'thank-you page for donors'],
  '/volunteer': ['/get-involved', 'linked from the old site but never built'],
  '/about-use': ['/about', 'renamed'],
  '/new-page-77': ['/about', 'empty page'],
  '/new-page-2': ['/about', 'empty page'],
  '/2026-educational-articles': ['/education#y2026', 'the four year pages are one page'],
  '/2025-educational-articles': ['/education#y2025', 'the four year pages are one page'],
  '/2024-education-articles': ['/education#y2024', 'the four year pages are one page'],
  '/2023-educational-articles': ['/education#y2023', 'the four year pages are one page'],
  '/press-1': ['/press', 'earlier press page'],
  '/visionsabstract': ['/shows/past', 'a past show page'],
  '/cart': ['/store', 'checkout stays on Squarespace until cutover'],
  '/search': ['/shows', 'site search'],
  '/shop': ['/store', 'typed path'],
  '/store/test': ['/store', 'test product'],
  '/store/test-1': ['/store', 'test product'],
  '/store/test-2': ['/store', 'test product'],
  '/store/emi-test': ['/store', 'test product'],
};
const rows = [['old', 'source', 'status', 'new', 'note']];
const seen = new Set();
for (const line of fs.readFileSync('docs/old-urls.txt', 'utf8').split('\n')) {
  if (!line || line.startsWith('#')) continue;
  const [source, raw] = line.split('\t');
  const p = raw.replace(/\/+$/, '') || '/';
  if (seen.has(p)) continue;
  seen.add(p);
  if (map[p]) rows.push([p, source, '301', ...map[p]]);
  else if (exists(p)) rows.push([p, source, '200', p, 'same path']);
  else if (/^\/event\/calendar/i.test(p) || /^\/Calendar/.test(p)) rows.push([p, source, '301', '/shows', 'calendar view']);
  else if (p.startsWith('/event/')) rows.push([p, source, '301', '/shows/past', 'an event no longer on the old site']);
  else if (p.startsWith('/store/')) rows.push([p, source, '301', '/store', 'a product no longer on the old site']);
  else throw new Error(`No mapping for ${p}`);
}
const csv = (v) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
fs.writeFileSync('docs/url-map.csv', rows.map((r) => r.map(csv).join(',')).join('\n') + '\n');
const n = (s) => rows.filter((r) => r[2] === s).length;
console.log(`url-map.csv: ${rows.length - 1} URLs, ${n('200')} stay (200), ${n('301')} redirect (301)`);
