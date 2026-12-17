import site from '../content/settings/site.json';
import { mustBe, mailOk } from './links';
export { site };

// The demo host is noindexed. Set INDEXABLE=1 at cutover (HANDOFF.md).
export const indexable = process.env.INDEXABLE === '1';

// Where money goes is pinned: an edit in the CMS that points it at another
// address stops the build instead of publishing it.
mustBe('donate', site.links.donate, 'site.json: links.donate');
mustBe('map', site.links.map, 'site.json: links.map');
for (const [name, href] of Object.entries(site.forms)) mustBe('form', href, `site.json: forms.${name}`);
for (const [name, href] of Object.entries(site.social)) mustBe('social', href, `site.json: social.${name}`);
for (const k of ['programs', 'development'] as const) if (!/^[0-9]{3}-[0-9]{3}-[0-9]{4}$/.test(site[k])) throw new Error(`site.json: ${k} must be a phone number in the form 303-284-3639. It is ${JSON.stringify(site[k])}.`);
if (!mailOk(`mailto:${site.email}`)) throw new Error(`site.json: email must be an address at elsistemacolorado.org. It is ${JSON.stringify(site.email)}.`);

export const tel = (number: string) => `tel:+1${number.replace(/\D/g, '').slice(0, 10)}`;
export const mail = (address: string) => `mailto:${address}`;

// The header: the concept's four links, then Enroll and Donate. Enroll goes to
// the interest forms, in English and Spanish, on After School Music.
export const enroll = '/after-school-music#enroll';
export const nav = [
  { label: 'After School', href: '/after-school-music' },
  { label: 'Early Childhood', href: '/early-childhood-music' },
  { label: 'Calendar', href: '/concerts-events' },
  { label: 'Volunteer', href: '/volunteer' },
];
export const menu = [
  { label: 'After School Music', href: '/after-school-music' },
  { label: 'Early Childhood Music', href: '/early-childhood-music' },
  { label: 'Summer Programs', href: '/summer-programs' },
  { label: 'Calendar', href: '/concerts-events' },
  { label: 'Volunteer', href: '/volunteer' },
  { label: 'Giving Circles', href: '/giving-circles' },
  { label: 'Instrument Donation', href: '/donate' },
  { label: 'Work With Us', href: '/work-with-us' },
  { label: 'Contact Us', href: '/contact-esc' },
];
export const footer = [
  { label: 'What We Do', href: '/what-we-do' },
  { label: 'After School Music', href: '/after-school-music' },
  { label: 'Early Childhood Music', href: '/early-childhood-music' },
  { label: 'Summer Programs', href: '/summer-programs' },
  { label: 'Calendar', href: '/concerts-events' },
  { label: 'Staff', href: '/staff' },
  { label: 'Board', href: '/board' },
  { label: 'Faculty', href: '/faculty' },
  { label: 'Our Partners', href: '/partners' },
  { label: 'Stories', href: '/testimonials' },
  { label: 'Volunteer', href: '/volunteer' },
  { label: 'Work With Us', href: '/work-with-us' },
  { label: 'Join Our Board', href: '/board-application' },
  { label: 'Giving Circles', href: '/giving-circles' },
  { label: 'Instrument Donation', href: '/donate' },
  { label: 'Newsletters', href: '/newsletters' },
  { label: 'Annual Reports', href: '/annual-reports' },
  { label: 'Social Media', href: '/social-media' },
  { label: 'Contact Us', href: '/contact-esc' },
];
