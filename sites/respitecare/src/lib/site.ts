import site from '../content/settings/site.json';
import home from '../content/settings/home.json';
import programs from '../content/settings/programs.json';
import activities from '../content/settings/activities.json';
import { mustBe, venmoHandle, type Rule } from './links';
import linkHosts from './link-hosts.json';
export { site, home, programs, activities };

// True only for a build made for the organization's own domain (SITE_URL).
// A preview build never carries a form that posts anywhere.
export const onOwnDomain = linkHosts.site.includes(new URL(import.meta.env.SITE ?? 'https://preview.invalid').hostname);
// The demo host is noindexed. Set INDEXABLE=1 at cutover (HANDOFF.md).
export const indexable = process.env.INDEXABLE === '1';

// Where money, applications, sign-ins, and forms go is checked here. If an
// edit in the CMS points one of these links somewhere it may not go, the build
// stops instead of publishing it. To move a service, change link-hosts.json.
const L = site.links;
const checks: [Rule, string, string][] = [
  ['donate', L.donate, 'links.donate'], ['coloradoGives', L.coloradoGives, 'links.coloradoGives'], ['seeds', L.seeds, 'links.seeds'],
  ['venmo', L.venmo, 'links.venmo'], ['jobs', L.jobs, 'links.jobs'], ['volunteerPortal', L.volunteerPortal, 'links.volunteerPortal'],
  ['childPilot', L.childPilot, 'links.childPilot'], ['myProCare', L.myProCare, 'links.myProCare'],
  ['newFamiliesForm', L.newFamiliesForm, 'links.newFamiliesForm'], ['volunteerForm', L.volunteerForm, 'links.volunteerForm'],
  ['tours', L.tours, 'links.tours'],
  ['dayCampSignUp', L.dayCampSignUp, 'links.dayCampSignUp'], ['fieldTripSignUp', L.fieldTripSignUp, 'links.fieldTripSignUp'], ['gardenSignUp', L.gardenSignUp, 'links.gardenSignUp'],
  ['testimonialForm', L.testimonialForm, 'links.testimonialForm'], ['familyTestimonialForm', L.familyTestimonialForm, 'links.familyTestimonialForm'],
  ['feedbackForm', L.feedbackForm, 'links.feedbackForm'], ['hugmanForm', L.hugmanForm, 'links.hugmanForm'],
  ['site', L.contactForm, 'links.contactForm'], ['site', L.newsletter, 'links.newsletter'], ['site', L.documents, 'links.documents'],
  ['map', site.map, 'map'],
];
for (const [rule, href, where] of checks) mustBe(rule, href, `site.json: ${where}`);
for (const [name, href] of Object.entries(site.social)) mustBe('social', href, `site.json: social.${name}`);
/** The Venmo handle, read from the pinned Venmo link: there is no separate field to drift from it. */
export const venmo = venmoHandle(L.venmo);

const phone = /^[0-9]{3}-[0-9]{3}-[0-9]{4}$/;
if (!phone.test(site.phone)) throw new Error(`site.json: phone must be a phone number in the form 970-207-9435. It is "${site.phone}".`);
for (const ext of [site.donationsExt, site.familyExt]) if (!/^[0-9]{1,4}$/.test(ext)) throw new Error(`site.json: an extension must be digits only. It is "${ext}".`);
const ourMail = /^[A-Za-z0-9._%+-]+@respitecareinc\.org$/;
for (const [k, m] of Object.entries(site.emails)) if (!ourMail.test(m)) throw new Error(`site.json: emails.${k} must be an address at respitecareinc.org. It is "${m}".`);
for (const g of programs.groups) if (!/^[a-z-]+$/.test(g.id)) throw new Error(`programs.json: a group's id must be lower-case letters, like pebbles. It is "${g.id}".`);
for (const s of activities.sections) if (!/^[a-z-]+$/.test(s.id)) throw new Error(`activities.json: a section's id must be lower-case letters and dashes, like day-camp. It is "${s.id}".`);

/** 970-207-9435 becomes (970) 207-9435, the way the organization writes it. */
export const say = (number: string) => number.replace(/^(\d{3})-/, '($1) ');
export const tel = (number: string, ext?: string) => `tel:+1${number.replace(/\D/g, '')}${ext ? `,${ext}` : ''}`;
export const mail = (address: string) => `mailto:${address}`;
/** A document the organization hosts (a PDF in its uploads folder). */
export const doc = (path: string) => `${site.links.documents}/wp-content/uploads/${path}`;
export const address = `${site.street}, ${site.city}, ${site.region} ${site.zip}`;

// The header keeps the concept's four links. Every page is in the menu panel.
export const top = [
  { label: 'Our care', href: '/specialized-care' },
  { label: 'Activities', href: '/activities' },
  { label: 'Volunteer', href: '/volunteer' },
  { label: 'Our home', href: '/our-home' },
];
export const nav = [
  { label: 'For families', pages: [
    { label: 'Start as a new family', href: '/new-families' },
    { label: 'FAQ', href: '/f-a-q' },
    { label: 'Take a tour', href: '/tour' },
    { label: 'Family portal', href: '/family-portal' },
    { label: 'Scheduling', href: '/scheduling' },
    { label: 'Family resources', href: '/family-resources' },
    { label: 'Hugman Awards', href: '/hugmanawards' },
  ] },
  { label: 'Our care', pages: [
    { label: 'Specialized care', href: '/specialized-care' },
    { label: 'Age groups', href: '/programs' },
    { label: 'Activities', href: '/activities' },
    { label: 'Our home', href: '/our-home' },
  ] },
  { label: 'About us', pages: [
    { label: 'Our mission', href: '/our-mission' },
    { label: 'Our team', href: '/our-team' },
    { label: 'Our impact', href: '/our-financials' },
    { label: 'Join our team', href: '/apply' },
    { label: 'Contact us', href: '/contact-us' },
  ] },
  { label: 'Give and help', pages: [
    { label: 'Donate', href: '/donate' },
    { label: 'Volunteer', href: '/volunteer' },
    { label: 'Tax credit', href: '/tax-credit' },
    { label: 'Giving Society', href: '/respite-giving-society' },
    { label: 'Legacy Circle', href: '/legacy-circle' },
    { label: 'Seeds of Gratitude', href: '/seedsofgratitude' },
    { label: 'With Care, We Grow', href: '/campaign' },
    { label: 'Host a fundraiser', href: '/fundraise' },
    { label: 'Holiday Ball', href: '/respiteball' },
    { label: 'Luncheon', href: '/luncheon' },
    { label: 'Colorado Gives Day', href: '/colorado-gives-day' },
  ] },
];
