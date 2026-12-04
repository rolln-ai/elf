// Builds docs/url-map.csv from docs/old-urls.txt: one row per old
// cooperativecare.org path, with exactly one status (kept, 301 or 410) and a
// specific target. Story targets come from each story's `oldPath`.
// Run: node scripts/build-url-map.mjs   (then `pnpm redirects`)
import fs from 'node:fs';
import path from 'node:path';

const paths = fs.readFileSync('docs/old-urls.txt', 'utf8').split('\n').filter(Boolean);
// Demo-only preview routes that were retired (v6 hero options, Dec 4, 2026).
const retired = fs.existsSync('docs/retired-preview-urls.txt') ? fs.readFileSync('docs/retired-preview-urls.txt', 'utf8').split('\n').filter(Boolean) : [];
const live = new Map();
if (fs.existsSync('docs/live-status.csv')) {
  for (const line of fs.readFileSync('docs/live-status.csv', 'utf8').split('\n').slice(1).filter(Boolean)) {
    const m = line.match(/^"(.*)",([^,]*),/);
    if (m) live.set(m[1], m[2]);
  }
}
// Story slugs by their old Joomla path (front matter `oldPath`).
const stories = new Map();
for (const f of fs.readdirSync('src/content/stories')) {
  const m = fs.readFileSync(path.join('src/content/stories', f), 'utf8').match(/^oldPath: (.+)$/m);
  if (m) stories.set(m[1].trim(), `/stories/${f.replace(/\.md$/, '')}/`);
}
const roles = {
  '114-food-sorter': 'food-sorter', '115-interviewer': 'client-interviewer', '116-intake': 'client-intake',
  '197-clothing-room-sorter': 'clothing-sorter', '198-food-pantry-server': 'food-pantry-server', '199-food-pantry-sacker': 'food-pantry-sacker',
  '200-driver-and-warehouse-support': 'driver-and-warehouse-support', '201-warehouse-support': 'warehouse-support',
  '219-olive-s-closet-clothing-room': 'olives-closet', '220-data-entry-and-reporting': 'data-entry-and-reporting',
  '221-community-service': 'community-service', '222-senior-employment': 'senior-employment',
  '223-churches-and-youth-ministries': 'churches-and-youth-ministries', '224-school-projects': 'churches-and-youth-ministries',
};
const exact = {
  '/': ['kept', '/', 'Home page'],
  '/robots.txt': ['kept', '/robots.txt', ''],
  '/258-guardian-angel-rescue-mission': ['301', '/stories/guardian-angel-rescue-mission/', 'Story kept with its text'],
  '/get-help/258-guardian-angel-rescue-mission': ['301', '/stories/guardian-angel-rescue-mission/', ''],
  '/get-help//get-help/258-guardian-angel-rescue-mission': ['301', '/stories/guardian-angel-rescue-mission/', 'Malformed link the old site produced'],
  '/about-us/guardian-angel': ['301', '/stories/guardian-angel-rescue-mission/', ''],
  '/284-federal-shutdown-page-content': ['301', '/get-help/', '2019 shutdown notice; the help page has current hours and services'],
  '/get-help/284-federal-shutdown-page-content': ['301', '/get-help/', '2019 shutdown notice'],
  '/286-blueprint-to-end-hunger': ['301', '/stories/blueprint-to-end-hunger/', ''],
  '/donations/blueprint-to-end-hunger': ['301', '/stories/blueprint-to-end-hunger/', ''],
  '/310-now-homebound': ['301', '/get-help/#now', ''],
  '/get-help/now-homebound': ['301', '/get-help/#now', ''],
  '/about-us/nutrition-on-wheels': ['301', '/get-help/#now', ''],
  '/311-mobile-showers': ['301', '/get-help/#showers', ''],
  '/get-help/mobile-showers': ['301', '/get-help/#showers', ''],
  '/donations/mobile-showers': ['301', '/get-help/#showers', ''],
  '/about-us': ['301', '/about/', ''],
  '/about-us/177-how-it-all-started': ['301', '/about/#history', ''],
  '/about-us/178-are-you-ready-to-transform-your-life': ['301', '/about/', 'Joomla template filler text, not PCCC content'],
  '/about-us/182-improve-your-life-today': ['301', '/about/', 'Its one line is the About page headline'],
  '/about-us/185-today': ['301', '/about/#history', ''],
  '/about-us/225-madison-s-mission': ['301', '/stories/madisons-mission/', ''],
  '/about-us/madisons-mission': ['301', '/stories/madisons-mission/', ''],
  '/about-us/238-2019-to-2025-strategic-plan': ['301', '/about/#records', ''],
  '/about-us/strategic-plan': ['301', '/about/#records', ''],
  '/about-us/career-opportunities': ['301', '/about/#careers', ''],
  '/about-us/career-opportunities/301-career-opportunities': ['301', '/about/#careers', ''],
  '/about-us/community-impact': ['301', '/what-we-do/#impact', ''],
  '/about-us/flash-alert': ['301', '/get-help/', 'Closure alerts; hours and any notice are on the help page'],
  '/about-us/news-events': ['301', '/stories/', ''],
  '/about-us/upcoming-events': ['301', '/stories/', ''],
  '/about-us/our-partners': ['301', '/about/#partners', ''],
  '/about-us/our-partners/epic-pueblo': ['301', '/about/#partners', ''],
  '/about-us/our-partners/united-way': ['301', '/about/#partners', ''],
  '/oursupporters.htm': ['301', '/about/#partners', ''],
  '/about-us/our-team': ['301', '/about/', ''],
  '/about-us/power-up-kidz-sacks': ['301', '/stories/power-up-kidz-sacks/', ''],
  '/about-us/power-up-kidz-sacks/226-power-up-kidz-sacks': ['301', '/stories/power-up-kidz-sacks/', ''],
  '/about-us/tp-challenge': ['301', '/stories/toilet-paper-challenge/', ''],
  '/tp-challenge-business-division': ['301', '/stories/toilet-paper-challenge/', ''],
  '/tp-challenge-church-division': ['301', '/stories/toilet-paper-challenge/', ''],
  '/about-us/volunteers': ['301', '/volunteer/', ''],
  '/volunteering.htm': ['301', '/volunteer/', ''],
  '/donations/volunteers': ['301', '/volunteer/', ''],
  '/donations/volunteers/110-pueblo-cooperative-care-center-is-committed-to-bridge-hunger-and-poverty-by-serving-individuals-and-families-in-pueblo-county-with-compassionate-supportive-services': ['301', '/volunteer/', ''],
  '/donations/volunteers/47-careers-additional-info': ['301', '/volunteer/#roles', ''],
  '/donations/host-an-event': ['301', '/volunteer/#groups', ''],
  '/aboutus.htm': ['301', '/about/', ''],
  '/mission.htm': ['301', '/about/', ''],
  '/board-welcome': ['301', '/about/', ''],
  '/boardmembers.htm': ['301', '/about/', ''],
  '/programs.htm': ['301', '/what-we-do/', ''],
  '/slideshow.htm': ['301', '/stories/', ''],
  '/Prayer_Requests_new.html': ['301', '/contact/', 'Prayer requests: call or email'],
  '/assistance-request-form': ['301', '/get-help/', ''],
  '/get-help': ['301', '/get-help/', ''],
  '/get-help/agency-resources': ['301', '/get-help/#other-help', ''],
  '/get-help/debt-assistance': ['301', '/get-help/#other-help', ''],
  '/get-help/debt-assistance/300-do-you-need-help-paying-your-bills': ['301', '/get-help/#other-help', ''],
  '/get-help/supportive-services': ['301', '/get-help/#other-help', ''],
  '/get-help/food-resources': ['301', '/get-help/#food', ''],
  '/contact-us': ['301', '/contact/', ''],
  '/donations': ['301', '/give/', ''],
  '/donations.htm': ['301', '/give/', ''],
  '/donations/2020-us-census': ['301', '/stories/', '2020 Census drive, ended'],
  '/donations/2020-us-census/306-2020-us-census': ['301', '/stories/', '2020 Census drive, ended'],
  '/WISHLIST-2015.pdf': ['301', '/give/goods/', 'Old wish list'],
  '/WISHLIST-2016.pdf': ['301', '/give/goods/', 'Old wish list'],
  '/WishList2012.pdf': ['301', '/give/goods/', 'Old wish list'],
  '/socks.pdf': ['301', '/give/goods/', 'Sock drive flyer'],
  '/2010_990.pdf': ['301', '/about/#records', 'Linked there in the Internet Archive'],
  '/2015-990.pdf': ['301', '/about/#records', 'Linked there in the Internet Archive'],
  '/2011ANNUALREPORT.pdf': ['301', '/about/#records', 'Linked there in the Internet Archive'],
  '/2012ANNUALREPORT.pdf': ['301', '/about/#records', 'Linked there in the Internet Archive'],
  '/2016-annual-report.pdf': ['301', '/about/#records', 'Linked there in the Internet Archive'],
  '/AUDIT-2012.pdf': ['301', '/about/#records', 'Linked there in the Internet Archive'],
  '/AUDIT-2015.pdf': ['301', '/about/#records', 'Linked there in the Internet Archive'],
  '/AUDIT_2010.pdf': ['301', '/about/#records', 'Linked there in the Internet Archive'],
  '/JULY2012NEWSLETTER.pdf': ['301', '/about/#records', 'Linked there in the Internet Archive'],
  '/pdf/2007annualreport.pdf': ['301', '/about/#records', 'Not archived; the records list is the nearest page'],
  '/Marcie-Reynolds-Bain-champion.pdf': ['301', '/stories/', 'Volunteer recognition flyer'],
  '/hello-world/': ['301', '/stories/', 'WordPress sample post'],
  '/category/uncategorized/': ['301', '/stories/', 'WordPress post archive'],
  '/feed/': ['301', '/stories/', 'Feed; the stories list replaces it'],
  '/comments/feed/': ['301', '/stories/', 'Feed'],
  '/feed.xml': ['301', '/stories/', 'Feed'],
  '/atom.xml': ['301', '/stories/', 'Feed'],
  '/feeds/all.atom.xml': ['301', '/stories/', 'Feed'],
  '/index.xml': ['301', '/stories/', 'Feed'],
  '/sitemap.rss': ['301', '/stories/', 'Feed'],
  '/sitemap.xml': ['301', '/sitemap-index.xml', 'Astro writes sitemap-index.xml'],
  '/index.htm': ['301', '/', 'Old home page file name; same page'],
  '/index.html': ['301', '/', 'Old home page file name; same page'],
  '/index.php': ['301', '/', 'Old home page file name; same page'],
  '/privacy-policy': ['301', '/privacy/', ''],
  '/login-form': ['301', '/admin/', 'Staff sign-in is the content editor'],
  '/wp-login.php': ['301', '/admin/', 'Staff sign-in is the content editor'],
  '/password-reset': ['301', '/contact/', 'Joomla account page; the site has no public accounts, so account questions go to Contact'],
  '/username-reminder-request': ['301', '/contact/', 'Joomla account page; the site has no public accounts, so account questions go to Contact'],
  '/cct.google': ['301', '/about/', 'Not a real page (a Google Tag Manager fragment crawlers picked up); About is the nearest general page'],
  '/stylesheet1': ['301', '/about/', 'Not a real page (an old stylesheet reference); About is the nearest general page'],
};
const rows = [['old_path', 'status_now', 'status', 'new_path', 'notes']];
for (const p of retired) rows.push([p, 'demo preview', '301', '/', 'Retired hero-option preview; option B became the home hero (v7)']);
for (const p of paths) {
  let r = exact[p];
  if (!r && stories.has(p)) r = ['301', stories.get(p), 'Story kept with its text'];
  if (!r && p.startsWith('/about-us/news-events/')) r = ['301', '/stories/', 'Text not recovered; the stories list'];
  if (!r && /^\/about-us\/(26-key-staff|76-board-members)/.test(p)) r = ['301', '/about/', 'Staff and board list from 2020; PCCC to confirm current names'];
  const role = p.match(/47-careers-additional-info\/(.+)$/);
  if (!r && role && roles[role[1]]) r = ['301', `/volunteer/#${roles[role[1]]}`, ''];
  if (!r) throw new Error('No mapping for ' + p);
  rows.push([p, live.get(p) ?? '', ...r]);
}
const csv = rows.map((r) => r.map((c) => (/[",]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c)).join(',')).join('\n') + '\n';
fs.writeFileSync('docs/url-map.csv', csv);
const n = (s) => rows.filter((r) => r[2] === s).length;
console.log(`url-map.csv: ${rows.length - 1} paths, kept ${n('kept')}, 301 ${n('301')}, 410 ${n('410')}`);
