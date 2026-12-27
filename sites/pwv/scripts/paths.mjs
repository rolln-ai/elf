// Where each old pwv.org page lives on the rebuild. Used by the content extractor (to rewrite links in
// news posts), by redirects.mjs (to write url-map.csv and routing.json), and by the link checks.
// Old Joomla paths have no trailing slash; every new page ends in one.

// Pages the rebuild serves. An old path whose slashed form is here is the same page (one 301 adds the slash).
import fs from 'node:fs';
const read = (f) => JSON.parse(fs.readFileSync(new URL(`../src/content/${f}`, import.meta.url), 'utf8'));

export const PAGES = [
  '/', '/join/', '/public-workdays/', '/get-involved/', '/donate/',
  '/what-we-do/', '/what-we-do/trail-patrols/', '/what-we-do/mounted-patrols/', '/what-we-do/restoration/', '/what-we-do/kids-in-nature/',
  '/trails/', '/trails/trail-conditions/', '/trails/leave-no-trace/', '/trails/cameron-peak-fire-trail-restoration-project/', '/trails/trailnotes-videos/',
  '/trails/big-thompson-estes-park/', '/trails/lower-poudre-canyon/', '/trails/upper-poudre-canyon/', '/trails/pawnee-buttes/',
  '/trails/pingree-park/', '/trails/rawah-wilderness-trails/', '/trails/redfeather-lakes/',
  '/us-forest-service-clrd/',
  '/about-us/', '/about-us/organization/history/', '/about-us/board-committees/', '/about-us/documents-minutes/',
  '/about-us/member-profiles/', '/about-us/our-sponsors/', '/about-us/videos/',
  '/events/', '/news-and-information/news/', '/news-and-information/newsletters/', '/news-and-information/fact-sheets/',
  '/news-and-information/resources/', '/newsletter-sign-up/', '/contact-us/', '/privacy-policy/',
];

// Old pages whose content moved to a different address: [new path, why].
export const MOVED = {
  '/gi9/join': ['/join/', 'Join PWV, now at a plain address'],
  '/join': ['/join/', 'Answered 403 on the old site; Join now lives here'],
  '/gi9/public-workdays': ['/public-workdays/', 'Public Workdays, now at a plain address'],
  '/gi9/how-to-get-involved': ['/get-involved/', 'How to Get Involved, now at a plain address'],
  '/gi9/donate': ['/donate/', 'Donate, now at a plain address'],
  '/donate': ['/donate/', 'Second address for the same Donate page'],
  '/180-donate/395-endowment-fund-details': ['/donate/', 'Endowment Fund details answered 403 on the old site; the Donate page covers giving'],
  '/what-we-do/kids-in-nature-new-menu': ['/what-we-do/kids-in-nature/', 'Kids in Nature, without the old menu suffix'],
  '/trails/find-a-trail': ['/trails/', 'Same Trail Finder as /trails'],
  '/trails/all-trails': ['/trails/', 'Same Trail Finder as /trails'],
  '/about-us/organization': ['/about-us/', 'Same page as About Us'],
  '/events/calendar': ['/events/', 'Calendar view of the same events'],
  '/events/by-categories': ['/events/', 'Category view of the same events'],
  '/news-and-information/news/527-pwv-fact-sheets': ['/news-and-information/fact-sheets/', 'The same list of fact sheets, now on one page'],
  '/newsletters': ['/news-and-information/newsletters/', 'Second address for the Poudre Trails newsletters'],
};

// The ten contact topics. Each old form page keeps its address, with its topic chosen.
export const CONTACT_TOPICS = [
  ['3-recruitmentvolunteering', 'Request Membership Information'],
  ['4-kids-in-nature', 'Kids in Nature'],
  ['6-donations', 'Donations'],
  ['17-request-a-trail-workday-for-your-company-or-organization', 'Request a Trail Workday for your Company or Organization'],
  ['12-trail-descriptions', 'Trail Information'],
  ['13-trail-restoration', 'Trail Restoration'],
  ['11-supplemental-training', 'Supplemental Training'],
  ['5-board-of-directors', 'Board of Directors'],
  ['14-contact-chair', 'General Information'],
  ['1-pwv-webtean', 'PWV Web Team'],
];
for (const [slug] of CONTACT_TOPICS) PAGES.push(`/contact-us/${slug}/`);

/** New path for an old pwv.org page path (no query), or null when the path is not a page we know. */
export function newPathFor(oldPath, newsSlugs = new Set()) {
  let p = oldPath.replace(/\/+$/, '') || '/';
  if (p === '/') return '/';
  if (MOVED[p]) return MOVED[p][0];
  if (PAGES.includes(`${p}/`)) return `${p}/`;
  const m = p.match(/^\/news-and-information\/news\/([^/]+)$/);
  if (m && newsSlugs.has(m[1])) return `${p}/`;
  const tag = p.match(/^\/component\/tags\/tag\/([a-z-]+)$/);
  if (tag) return '/news-and-information/resources/';
  if (p === '/component/eventbooking/trail-restoration') return '/public-workdays/';
  // Joomla's long form of an article link: /component/content/article/<id>-<alias>?…
  const c = p.match(/^\/component\/content\/article\/(\d+-[^/?]+)/);
  if (c) {
    if (/-(board|executive)-meeting-/.test(c[1])) return '/about-us/documents-minutes/';
    if (/^479-/.test(c[1])) return '/join/';
    if (/^550-/.test(c[1])) return '/news-and-information/newsletters/';
    if (/^6[345]\d-trailnotes/.test(c[1])) return '/trails/trailnotes-videos/';
    for (const s of newsSlugs) if (s === c[1]) return `/news-and-information/news/${s}/`;
  }
  return null;
}

/** The page that lists an old file (PDF or spreadsheet), or null. */
export function pageForFile(p) {
  const trail = p.match(/\/PublicTrailInformation\/Public_(.+)\.pdf$/);
  if (trail) {
    const t = read('trail-index.json').trails.find((x) => x.key === trail[1]);
    return t ? [`/trails/${t.area}/${t.slug}/`, 'Trail description, now a web page'] : null;
  }
  const rules = [
    [/\/newsletters\//, '/news-and-information/newsletters/', 'Newsletter PDF, listed here'],
    [/\/(bod-minutes|annual-meeting-minutes|governing-docs|about-us\/organization)\//, '/about-us/documents-minutes/', 'Board document PDF, listed here'],
    [/fact_?-?sheet/i, '/news-and-information/fact-sheets/', 'Fact sheet PDF, listed here'],
    [/Mailin-Donation-Form/, '/donate/', 'Mail-in donation form, linked here'],
    [/red-feather-lakes-map/, '/trails/redfeather-lakes/', 'Area map; the area page has the trails and a map'],
    [/hiking-with-kids|\/kin\/|Trails_Comparison_Charts/, '/trails/', 'Linked from the Trail Finder page'],
    [/StockFlyer2020/, '/news-and-information/news/477-free-stock-clinic-on-march-14/', 'Flyer for this post'],
    [/PWVWinterPatrols/, '/news-and-information/news/502-winter-patrols/', 'Linked from this post'],
    [/\/backpacking\//, '/news-and-information/news/388-ultralight-gear-list/', 'Linked from this post'],
    [/\/images\/Articles\//, '/news-and-information/news/521-news-of-pwv-s-restoration-work-goes-international/', 'Linked from this post'],
    [/authority-resource-summary/, '/trails/leave-no-trace/', 'Linked from this page'],
  ];
  for (const [re, to, why] of rules) if (re.test(p)) return [to, why];
  return null;
}
