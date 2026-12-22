// The settings every page reads, checked when the site is built: a Donate,
// social, or document address that breaks its rule (src/lib/links.ts) stops the
// build instead of publishing.
import site from '../content/settings/site.json';
import home from '../content/settings/home.json';
import services from '../content/settings/services.json';
import programs from '../content/settings/programs.json';
import volunteer from '../content/settings/volunteer.json';
import campaign from '../content/settings/campaign.json';
import pages from '../content/settings/pages.json';
import { mustBe, mailOk } from './links';
import { STREET, CITY, PHONE, EMAIL } from './legal';
export { site, home, services, programs, volunteer, campaign, pages };

// The demo host is noindexed. Set INDEXABLE=1 at cutover (HANDOFF.md).
export const indexable = process.env.INDEXABLE === '1';

mustBe('donate', site.links.donate, 'site.json: links.donate');
mustBe('social', site.links.instagram, 'site.json: links.instagram');
mustBe('social', site.links.facebook, 'site.json: links.facebook');
mustBe('partners', site.links.bikeStreets, 'site.json: links.bikeStreets');
for (const [k, v] of Object.entries(site.documents)) mustBe('document', v, `site.json: documents.${k}`);
const STAMP = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;
// The reopening date is checked, and the move line's expiry made from it, in src/lib/facts.ts.
import { calendarDate } from './facts';
export { moveUntil, moveLine, reopensLong, reopensShort } from './facts';
if (!STAMP.test(campaign.club.until) || +campaign.club.until.slice(11, 13) > 23 || +campaign.club.until.slice(14) > 59) throw new Error(`campaign.json: club.until must be a Denver date and time like 2026-12-31T23:59. It is ${JSON.stringify(campaign.club.until)}.`);
calendarDate(campaign.club.until.slice(0, 10), 'campaign.json: club.until');
for (const [who, e] of [['site.json: email', site.email], ['campaign.json: majorGifts.email', campaign.majorGifts.email], ['services.json: service.email', services.service.email]]) {
  if (!mailOk(`mailto:${e}`)) throw new Error(`${who} must be one address at bikestogether.org. It is ${JSON.stringify(e)}.`);
}
// The contact lines are legal text: the settings must match /contact word for word (src/lib/legal.ts).
const street = site.address.street, city = `${site.address.city}, ${site.address.region} ${site.address.zip}`;
if (street !== STREET || city !== CITY || site.phone !== PHONE || site.email !== EMAIL) throw new Error(`site.json: the address, phone, and email must read "${STREET}", "${CITY}", "${PHONE}", and "${EMAIL}", as /contact gives them (src/lib/legal.ts). Change both in one reviewed commit if Bikes Together's own page changes.`);

/** (720) 403-8757 as a tel: link. */
export const tel = (phone: string) => `tel:+1${phone.replace(/\D/g, '')}`;
export const phoneHref = tel(site.phone);
export const mail = (address: string) => `mailto:${address}`;
export const cityLine = city;

// Get or fix a bike: the home page's Learn + Repair block, with the phone link in view.
export const GET_OR_FIX = '/#get-or-fix';

// The header's text links on wide screens, as in the concept.
export const nav = [
  { label: 'Classes + Events', href: '/learn', also: ['/mechanics-classes', '/community-events', '/copy-of-gem-community-events', '/product-page/4-part-bicycle-mechanics-gift'] },
  { label: 'Our Story', href: '/about', also: ['/staff-board'] },
  { label: 'Donate a bike', href: '/donate-a-bike', also: [] },
  { label: 'Volunteer', href: '/engage-with-us', also: [] },
];
// The old site's three menus, in its words, for the phone menu, the footer, and the 404 page.
export const menu = [
  { label: 'Bike Shop', href: '/shop-service', links: [
    { label: 'Get a bike', href: '/shop' },
    { label: 'Service your bike', href: '/services' },
    { label: 'Bike parts', href: '/bike-parts' },
    { label: 'Donate a bike', href: '/donate-a-bike' },
  ] },
  { label: 'Classes + Events', href: '/learn', links: [
    { label: 'Mechanics Classes', href: '/mechanics-classes' },
    { label: 'GEM (Gender Equity Mechanics)', href: '/community-events' },
    { label: 'Community Events', href: '/copy-of-gem-community-events' },
  ] },
  { label: 'Get Involved!', href: '/join-us', links: [
    { label: 'Our Story + DNA', href: '/about' },
    { label: 'Staff + Board', href: '/staff-board' },
    { label: 'Volunteer', href: '/engage-with-us' },
    { label: 'Donate Funds', href: '/donate' },
    { label: 'Move + Campaign', href: '/move' },
    { label: 'Work with us', href: '/work-with-us' },
    { label: 'Contact', href: '/contact' },
  ] },
];
