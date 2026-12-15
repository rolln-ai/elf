import site from '../content/settings/site.json';
import home from '../content/settings/home.json';
import { mustBe } from './links';
import linkHosts from './link-hosts.json';
export { site, home };

// True only for a build made for La Puente's own domain (SITE_URL).
// A preview build never carries a form that posts anywhere.
export const onOwnDomain = linkHosts.site.includes(new URL(import.meta.env.SITE ?? 'https://preview.invalid').hostname);
// The demo host is noindexed. Set INDEXABLE=1 at cutover (HANDOFF.md).
export const indexable = process.env.INDEXABLE === '1';

// Where money goes is pinned. If an edit in the CMS points one of these
// links at another address, the build stops instead of publishing it.
mustBe('giving', site.links.donate, 'site.json: links.donate');
mustBe('coloradoGives', site.links.coloradoGives, 'site.json: links.coloradoGives');
mustBe('form', site.links.volunteerForm, 'site.json: links.volunteerForm');
mustBe('site', site.links.official, 'site.json: links.official');
for (const [name, href] of Object.entries(site.social)) mustBe('social', href, `site.json: social.${name}`);

const phone = /^[0-9]{3}-[0-9]{3}-[0-9]{4}$/;
export const mustBePhone = (n: unknown, where: string) => {
  if (typeof n !== 'string' || !phone.test(n)) throw new Error(`${where} must be a phone number in the form 719-589-5909. It is ${JSON.stringify(n)}.`);
};
const ourMail = new RegExp(`^[A-Za-z0-9._%+-]+@(${linkHosts.mail.map((h) => h.replace(/\./g, '\\.')).join('|')})$`);
export const mustBeMail = (m: unknown, where: string) => {
  if (typeof m !== 'string' || !ourMail.test(m)) throw new Error(`${where} must be an address at ${linkHosts.mail.join(' or ')}. It is ${JSON.stringify(m)}.`);
};
mustBePhone(site.phone, 'site.json: phone');
mustBePhone(site.shelter.phone, 'site.json: shelter.phone');
mustBePhone(site.giving.phone, 'site.json: giving.phone');
mustBePhone(site.volunteers.phone, 'site.json: volunteers.phone');
mustBeMail(site.email, 'site.json: email');
mustBeMail(site.giving.email, 'site.json: giving.email');
mustBeMail(site.volunteers.email, 'site.json: volunteers.email');

export const tel = (number: string) => `tel:+1${number.replace(/\D/g, '').slice(0, 10)}`;
export const mail = (address: string, subject?: string) => `mailto:${address}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;

// The header: the concept's four links. The phone menu and the footer carry the rest.
export const nav = [
  { label: 'Get help', href: '/get-help' },
  { label: 'Programs', href: '/programs' },
  { label: 'Volunteer', href: '/volunteer-and-careers' },
  { label: 'Our story', href: '/about-us/who-we-are' },
];
export const menuMore = [
  { label: 'Events', href: '/about-us/events' },
  { label: 'Support us', href: '/support-us' },
  { label: 'About us', href: '/about-us' },
  { label: 'Contact', href: '/contact-us' },
];
export const footerCols = [
  { heading: 'Get help', links: [
    { label: 'Get help by need', href: '/get-help' },
    { label: 'Community Shelter', href: '/programs/community-shelter' },
    { label: 'Food Bank Network', href: '/programs/food-bank-network-of-the-slv' },
    { label: 'Crisis Prevention', href: '/programs/crisis-prevention' },
    { label: 'Street Outreach', href: '/programs/street-outreach' },
    { label: 'ReThreads', href: '/programs/rethreads' },
  ] },
  { heading: 'Programs', links: [
    { label: 'All programs', href: '/programs' },
    { label: 'Adelante', href: '/programs/adelante-family-resource-center' },
    { label: 'PALS Children’s Program', href: '/programs/pals-childrens-program' },
    { label: 'VEGI', href: '/programs/vegi' },
    { label: 'Social Enterprises', href: '/programs/social-enterprises' },
  ] },
  { heading: 'Support', links: [
    { label: 'Donate', href: '/donate' },
    { label: 'Tax credits', href: '/support-us/tax-credits' },
    { label: 'Needs list', href: '/support-us/in-kind-donations' },
    { label: 'Legacy Fund', href: '/support-us/legacy-fund' },
    { label: 'Volunteer', href: '/volunteer-careers/community-volunteers' },
    { label: 'AmeriCorps', href: '/americorps' },
    { label: 'Careers', href: '/volunteer-careers/la-puente-careers' },
  ] },
  { heading: 'About', links: [
    { label: 'Who we are', href: '/about-us/who-we-are' },
    { label: 'Events', href: '/about-us/events' },
    { label: 'Voice of La Puente', href: '/about-us/voice-of-la-puente' },
    { label: 'Book a tour', href: '/about-us/book-a-tour' },
    { label: 'Presentations', href: '/about-us/presentations' },
    { label: 'Contact and leadership', href: '/contact-us' },
  ] },
];
