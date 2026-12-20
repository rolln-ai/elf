import site from '../content/settings/site.json';
import { mustBe, mailOk } from './links';
export { site };

// The demo host is noindexed. Set INDEXABLE=1 at cutover (HANDOFF.md).
export const indexable = process.env.INDEXABLE === '1';

// Where money and sign-ups go is pinned: an edit in the CMS that points Donate
// at another address stops the build instead of publishing it.
mustBe('donate', site.links.donate, 'site.json: links.donate');
mustBe('campaign', site.links.campaign, 'site.json: links.campaign');
mustBe('organization', site.links.organization, 'site.json: links.organization');
mustBe('volunteer', site.links.volunteer, 'site.json: links.volunteer');
mustBe('social', site.links.facebook, 'site.json: links.facebook');
mustBe('social', site.links.instagram, 'site.json: links.instagram');
mustBe('media', site.links.video, 'site.json: links.video');
mustBe('maps', site.links.map, 'site.json: links.map');
if (!/^[0-9]{3}-[0-9]{3}-[0-9]{4}$/.test(site.phone)) throw new Error(`site.json: phone must be in the form 719-207-2209. It is ${JSON.stringify(site.phone)}.`);
if (!mailOk(`mailto:${site.email}`)) throw new Error(`site.json: ${JSON.stringify(site.email)} must be an address at coloradofarmtotable.org.`);

/** 719-207-2209 to tel:+17192072209. */
export const tel = (number: string) => `tel:+1${number.replace(/\D/g, '').slice(0, 10)}`;
/** 719-207-2209 to (719) 207-2209, as CFTT's footer writes it. */
export const shown = (number: string) => number.replace(/^(\d{3})-/, '($1) ');
export const mail = (address: string, subject?: string) => `mailto:${address}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;

// The header: four links, as in the concept, then Volunteer and Donate.
export const nav = [
  { label: 'About', href: '/about' },
  { label: 'Our impact', href: '/impact' },
  { label: 'Partners', href: '/partners' },
  { label: 'Contact', href: '/contact' },
];
// CFTT's own menu, in its words, grouped for the footer.
export const menu = [
  { label: 'About the farm', links: [
    { label: 'About', href: '/about' },
    { label: 'Our Team', href: '/team' },
    { label: 'Our Impact', href: '/impact' },
    { label: 'CFTT Committees', href: '/committee-members' },
    { label: 'CFTT Board Application', href: '/board-application' },
    { label: 'Equipment For Sale', href: '/equipment-for-sale' },
  ] },
  { label: 'Get involved', links: [
    { label: 'Get Involved', href: '/volunteer' },
    { label: 'Volunteer Openings', href: '/current-openings' },
    { label: 'Colorado Gives Day', href: '/colorado-gives-day' },
    { label: 'Members & Partners', href: '/members-and-partners' },
    { label: 'Our Partners', href: '/partners' },
    { label: 'Contact Us', href: '/contact' },
  ] },
  { label: 'News', links: [
    { label: 'Blog', href: '/blog' },
    { label: 'Newsletter Articles', href: '/newsletter-articles' },
    { label: 'CFTT: Newsletter Signup', href: '/newsletter-signup' },
    { label: 'CFTT Photo Gallery', href: '/gallery' },
    { label: 'Events', href: '/events' },
  ] },
];
