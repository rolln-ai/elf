// The settings every page reads, checked when the site is built: a link that
// breaks its rule (src/lib/links.ts) or a contact line that differs from the
// footer's legal text (src/lib/legal.ts) stops the build instead of publishing.
import site from '../content/settings/site.json' with { type: 'json' };
import home from '../content/settings/home.json' with { type: 'json' };
import { pageLink, approvedUrl } from './links.ts';
import { NAME, STREET, CITY, PHONE } from './legal.ts';
import { checkPrices } from './prices.ts';
export { site, home };

// The demo host is noindexed. Set INDEXABLE=1 at cutover (HANDOFF.md).
export const indexable = process.env.INDEXABLE === '1';

for (const [k, v] of Object.entries(site.links)) if (!pageLink(v)) throw new Error(`site.json: links.${k} (${v}) is not an address the site may link to (src/lib/links.ts).`);
if (!approvedUrl(site.address.map, ['map'])) throw new Error(`site.json: address.map (${site.address.map}) must be a Google Maps address (src/lib/link-hosts.json, map).`);
const city = `${site.address.city}, ${site.address.region} ${site.address.zip}`;
if (site.name !== NAME || site.address.street !== STREET || city !== CITY || site.phone !== PHONE) throw new Error(`site.json: the name, address, and phone must read "${NAME}", "${STREET}", "${CITY}", and "${PHONE}", as WMMI's footer gives them (src/lib/legal.ts).`);

// Every admission and membership price is a dollar amount or "Free" (S9).
checkPrices();

export const phoneHref = `tel:+1${site.phone.replace(/\D/g, '')}`;
export const cityLine = city;
export const hoursLine = site.hours.line.replace('{hours}', site.hours.regular).replace('{street}', site.address.street);
export const DONATE = '/get-involved/donations.html';
export const VISIT = '/plan-your-visit/';
export const HOURS_PAGE = '/plan-your-visit/admission-hours-tours-location.html';

// The header's text links on wide screens, in WMMI's own words.
export const nav = [
  { label: 'Plan Your Visit', href: '/plan-your-visit/', section: '/plan-your-visit/' },
  { label: 'WMMI Campus', href: '/plan-your-visit/outdoor-exhibits-and-historic-campus.html', section: '/plan-your-visit/outdoor' },
  { label: 'Education', href: '/education/', section: '/education/' },
  { label: 'Get Involved', href: '/get-involved/', section: '/get-involved/' },
];
// WMMI's own menus, in its words, for the phone menu, the footer, and the 404 page.
export const menu = [
  { label: 'Plan Your Visit', href: '/plan-your-visit/', links: [
    { label: 'Hours, Tours & Location', href: '/plan-your-visit/admission-hours-tours-location.html' },
    { label: 'Tickets', href: '/plan-your-visit/tickets.html' },
    { label: 'Exhibits and Historic Campus', href: '/plan-your-visit/outdoor-exhibits-and-historic-campus.html' },
    { label: 'Featured Exhibit', href: '/plan-your-visit/exhibits.html' },
    { label: 'Calendar of Events', href: '/plan-your-visit/calendar-of-events.html' },
    { label: "Rock N' Gift Shop", href: '/plan-your-visit/rock-n-gift-shop.html' },
  ] },
  { label: 'Education', href: '/education/', links: [
    { label: 'Field Trips & School Tours', href: '/education/school-trips.html' },
    { label: 'In-Reach Programs', href: '/education/in-reach-details.html' },
    { label: 'Out-Reach Programs', href: '/education/outreaches.html' },
    { label: 'STEAM Camps', href: '/education/steam-camps.html' },
    { label: 'Homeschool Days', href: '/education/homeschool-days.html' },
    { label: 'Pumpkin Patch Field Trips', href: '/education/patchfieldtrips.html' },
  ] },
  { label: 'Events & Venue Rentals', href: '/news-events/', links: [
    { label: 'Monthly Lecture', href: '/news-events/monthly-lecture.html' },
    { label: 'Event & Venue Rentals in Colorado Springs', href: '/news-events/rental-facilities.html' },
    { label: 'Weddings at the Reynolds Ranch Complex', href: '/news-events/weddings-at-the-reynolds-ranch-complex.html' },
    { label: 'Farm Stand at WMMI', href: '/news-events/farmers-market-at-wmmi.html' },
    { label: 'Miners Pumpkin Patch', href: '/news-events/miners-pumpkin-patch.html' },
  ] },
  { label: 'Get Involved', href: '/get-involved/', links: [
    { label: 'Membership', href: '/get-involved/membership.html' },
    { label: 'Donations', href: '/get-involved/donations.html' },
    { label: 'Volunteer', href: '/get-involved/volunteer.html' },
    { label: 'Legacy Gifts', href: '/get-involved/legacy-gifts.html' },
    { label: 'Join Our Mailing List', href: '/get-involved/mailing-list.html' },
  ] },
  { label: 'Research', href: '/research/', links: [
    { label: 'Library', href: '/research/library.html' },
    { label: 'PPLD Regional History & Genealogy', href: '/research/ppld-regional-history-genealogy.html' },
    { label: 'Archives, Guides, Collections Listings', href: '/research/archives-guides-collections-listings.html' },
    { label: 'Notes for Researchers', href: '/research/notes-for-researchers.html' },
    { label: 'Resources', href: '/research/resources.html' },
    { label: 'Machine Videos', href: '/research/machine-videos.html' },
  ] },
  { label: 'Who We Are', href: '/who-we-are/', links: [
    { label: 'Board Members', href: '/who-we-are/board-members.html' },
    { label: 'Mission and History', href: '/who-we-are/mission-history.html' },
    { label: 'Team', href: '/who-we-are/team.html' },
    { label: 'Sponsors & Friends of WMMI', href: '/who-we-are/wmmisponsors.html' },
    { label: 'Media and Press', href: '/who-we-are/wmmi-news-and-notes.html' },
    { label: 'Financials', href: '/who-we-are/financials.html' },
  ] },
];
