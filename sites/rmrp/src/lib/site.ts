import site from '../content/settings/site.json';
import { mustBe, mailOk } from './links';
export { site };

// The demo host is noindexed. Set INDEXABLE=1 at cutover (HANDOFF.md).
export const indexable = process.env.INDEXABLE === '1';

// Where money goes is pinned: an edit in the CMS that points one of these links
// at another address stops the build instead of publishing it.
mustBe('donate', site.links.donate, 'site.json: links.donate');
mustBe('portal', site.links.portal, 'site.json: links.portal');
mustBe('store', site.links.store, 'site.json: links.store');
mustBe('map', site.links.map, 'site.json: links.map');
for (const [name, href] of Object.entries(site.social)) mustBe('social', href, `site.json: social.${name}`);
for (const k of ['hotline', 'office'] as const) if (!/^[0-9]{3}-[0-9]{3}-[0-9]{4}$/.test(site[k])) throw new Error(`site.json: ${k} must be a phone number in the form 970-222-0322. It is ${JSON.stringify(site[k])}.`);
if (!mailOk(`mailto:${site.email}`)) throw new Error(`site.json: email must be an address at rmrp.org. It is ${JSON.stringify(site.email)}.`);

export const tel = (number: string) => `tel:+1${number.replace(/\D/g, '').slice(0, 10)}`;
export const mail = (address: string) => `mailto:${address}`;
export const advice = { label: 'When to take action', href: '/rehabilitation/when-to-take-action/' };

// The header: the concept's four links. The phone menu adds the rest.
export const nav = [
  { label: 'Rehabilitation', href: '/rehabilitation/' },
  { label: 'Education', href: '/education/' },
  { label: 'Events', href: '/events/' },
  { label: 'About', href: '/about/' },
];
export const menuMore = [
  { label: 'Help Raptors', href: '/help-raptors/' },
  { label: 'News', href: '/category/news/' },
  { label: 'Contact Us', href: '/contact-us/' },
];
export const footerCols = [
  { heading: 'Rehabilitation', links: [
    { label: 'Raptor in distress?', href: '/raptoremergency/' },
    { label: 'When to take action', href: '/rehabilitation/when-to-take-action/' },
    { label: 'Case Inquiry', href: '/rehabilitation/case-inquiry/' },
    { label: 'Research', href: '/rehabilitation/research/' },
  ] },
  { heading: 'Education', links: [
    { label: 'Educational Ambassadors', href: '/education/educational-ambassadors/' },
    { label: 'Request Appearance', href: '/contact-us/educational-program-information-request/' },
    { label: 'Program Fees', href: '/education/program-fees/' },
    { label: 'Tours', href: '/education/tours/' },
  ] },
  { heading: 'Help Raptors', links: [
    { label: 'Giving Clubs', href: '/giving-clubs/' },
    { label: 'SOAR', href: '/soar-program/' },
    { label: 'Watson’s Wish List', href: '/donate/wish-list/' },
    { label: 'Volunteer', href: '/volunteer/' },
    { label: 'Other Ways to Help', href: '/donate/other-ways-to-help/' },
  ] },
  { heading: 'About', links: [
    { label: 'Our Staff', href: '/about/our-staff/' },
    { label: 'Our History', href: '/about/our-history/' },
    { label: 'Annual Reports', href: '/about/annual-report/' },
    { label: 'News', href: '/category/news/' },
    { label: 'Events Calendar', href: '/events/' },
    { label: 'Contact Us', href: '/contact-us/' },
  ] },
];
