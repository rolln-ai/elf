import site from '../content/settings/site.json';
import { mustBe, mailOk } from './links';
import { crisis, emergency, locations, shelterLine as shelterOf, programLine as programOf, tel, sms } from './lines';
export { site };

// The demo host is noindexed. Set INDEXABLE=1 at cutover (HANDOFF.md).
export const indexable = process.env.INDEXABLE === '1';

// Where money and sign-ups go is pinned: an edit in the CMS that points Donate
// at another address stops the build instead of publishing it.
mustBe('donate', site.links.donate, 'site.json: links.donate');
mustBe('volunteer', site.links.volunteer, 'site.json: links.volunteer');
mustBe('social', site.links.facebook, 'site.json: links.facebook');
mustBe('social', site.links.instagram, 'site.json: links.instagram');
mustBe('social', site.links.youtube, 'site.json: links.youtube');
mustBe('work', site.links.store, 'site.json: links.store');
mustBe('work', site.links.jobs, 'site.json: links.jobs');
mustBe('maps', site.links.landingMap, 'site.json: links.landingMap');
const PHONE = /^[0-9]{3}[-.][0-9]{3}[-.][0-9]{4}$/;
if (!PHONE.test(site.office.phone)) throw new Error(`site.json: office.phone must be written like 970.472.4293. It is ${JSON.stringify(site.office.phone)}.`);
if (!mailOk(`mailto:${site.email}`)) throw new Error(`site.json: ${JSON.stringify(site.email)} must be an address at thematthewshouse.org.`);
// The crisis numbers: one field per role, checked, and every place built from
// them (src/lib/lines.ts, security review S1). The emergency lines must be the
// four roles in the live order, or the build stops here.
export const lines = crisis(site);
export const emergencyLines = emergency(site);
export const places = locations(site);
export const shelterLine = shelterOf(site);
export const programLine = (role: string, where: string) => programOf(role, site, where);
export { tel, sms };
export const mail = (address: string, subject?: string) => `mailto:${address}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
export const officeLine = `${site.office.street}, ${site.office.city}, ${site.office.region} ${site.office.zip}`;

// Get help is the help section of the shelter page. The header link and the
// dock both go here (docs/build-task.md).
export const HELP = '/shelter/#get-help';

// The header: four links, as in the concept, then Volunteer, Get help, and Donate.
export const nav = [
  { label: 'Programs', href: '/#programs', also: ['/youth-young-adult-programs/', '/parent-caregiver-programs/', '/housing/', '/graduation-support/', '/program-referral/'] },
  { label: 'Youth shelter', href: '/shelter/', also: [] },
  { label: 'About us', href: '/about-us/', also: ['/our-work/', '/annual-report-2025/'] },
  { label: 'Contact', href: '/contact/', also: [] },
];
// The old site's menus, in its words, grouped for the footer and the 404 page.
export const menu = [
  { label: 'The Matthews House', links: [
    { label: 'About Us', href: '/about-us/' },
    { label: 'Our Work', href: '/our-work/' },
    { label: 'Annual Report', href: '/annual-report-2025/' },
    { label: 'News/Blog', href: '/blog/' },
    { label: 'Events', href: '/events/' },
    { label: 'Contact', href: '/contact/' },
    { label: 'Privacy Policy', href: '/privacy-policy/' },
  ] },
  { label: 'I Want To Help', links: [
    { label: 'Ways to Give', href: '/ways-to-give/' },
    { label: 'Volunteer', href: '/volunteer/' },
    { label: 'Become a Business Member', href: '/business-membership/' },
  ] },
];
