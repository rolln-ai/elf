import site from '../content/settings/site.json';
import { mustBe, mailOk } from './links';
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
for (const [k, v] of [['office.phone', site.office.phone], ['shelter.phone', site.shelter.phone], ['shelter.text', site.shelter.text]]) {
  if (!PHONE.test(v)) throw new Error(`site.json: ${k} must be written like 970-699-3886 or 970.699.3886. It is ${JSON.stringify(v)}.`);
}
if (!mailOk(`mailto:${site.email}`)) throw new Error(`site.json: ${JSON.stringify(site.email)} must be an address at thematthewshouse.org.`);
// The four numbers are word for word (docs/build-task.md), each a call link.
if (site.emergency.lines.length !== 4 || !site.emergency.lines.every((l) => /(\d{3}-\d{3}-\d{4}|911)/.test(l))) throw new Error('site.json: emergency.lines must hold the four lines, each with its number.');

/** 970-699-3886 or 970.699.3886 to tel:+19706993886, and 911 to tel:911. */
export const tel = (number: string) => (number === '911' ? 'tel:911' : `tel:+1${number.replace(/\D/g, '').slice(0, 10)}`);
export const sms = (number: string) => `sms:+1${number.replace(/\D/g, '').slice(0, 10)}`;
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
  { label: 'I Need Help', links: [
    { label: 'Youth & Young Adult Programs', href: '/youth-young-adult-programs/' },
    { label: 'Parent & Caregiver Programs', href: '/parent-caregiver-programs/' },
    { label: 'Housing', href: '/housing/' },
    { label: 'Shelter', href: '/shelter/' },
    { label: 'Graduation Support', href: '/graduation-support/' },
    { label: 'Program Referral', href: '/program-referral/' },
  ] },
  { label: 'I Want To Help', links: [
    { label: 'My Friend', href: '/my-friend/' },
    { label: 'My Teen/Young Adult', href: '/my-teen-young-adult/' },
    { label: 'My Student', href: '/my-student/' },
    { label: 'Ways to Give', href: '/ways-to-give/' },
    { label: 'Become a Business Member', href: '/business-membership/' },
    { label: 'Volunteer', href: '/volunteer/' },
    { label: 'Events', href: '/events/' },
  ] },
  { label: 'The Matthews House', links: [
    { label: 'About Us', href: '/about-us/' },
    { label: 'Our Work', href: '/our-work/' },
    { label: 'Annual Report', href: '/annual-report-2025/' },
    { label: 'News/Blog', href: '/blog/' },
    { label: 'Contact', href: '/contact/' },
    { label: 'Privacy Policy', href: '/privacy-policy/' },
  ] },
];
