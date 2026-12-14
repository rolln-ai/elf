import { existsSync } from 'node:fs';
import site from '../content/settings/site.json';
import home from '../content/settings/home.json';
import schedules from '../content/settings/schedules.json';
import donate from '../content/settings/donate.json';
import board from '../content/settings/board.json';
import { mustBe } from './links';
import linkHosts from './link-hosts.json';
export { site, home, schedules, donate, board };

// True only for a build made for the center's own domain (SITE_URL).
// A preview build never carries a form that posts anywhere.
export const onOwnDomain = linkHosts.site.includes(new URL(import.meta.env.SITE ?? 'https://preview.invalid').hostname);
// The demo host is noindexed. Set INDEXABLE=1 at cutover (HANDOFF.md).
export const indexable = process.env.INDEXABLE === '1';

// Where money and forms go is pinned. If an edit in the CMS points one of
// these links at another host, the build stops instead of publishing it.
mustBe('giving', site.links.donate, 'site.json: links.donate');
mustBe('coloradoGives', site.links.coloradoGives, 'site.json: links.coloradoGives');
mustBe('site', site.links.documents, 'site.json: links.documents');
mustBe('site', site.links.newsletter, 'site.json: links.newsletter');
mustBe('site', site.links.spellebrationForm, 'site.json: links.spellebrationForm');
mustBe('site', site.links.communityEducation, 'site.json: links.communityEducation');
mustBe('site', site.links.calendarImage, 'site.json: links.calendarImage');
mustBe('timeSheet', site.links.tutorTimeSheet, 'site.json: links.tutorTimeSheet');
mustBe('map', site.durango.map, 'site.json: durango.map');
for (const [name, href] of Object.entries(site.social)) mustBe('social', href, `site.json: social.${name}`);

const phone = /^[0-9]{3}-[0-9]{3}-[0-9]{4}$/;
const phones: [string, string][] = [
  ['site.json: durango.phone', site.durango.phone], ['site.json: cortez.phone', site.cortez.phone],
  ['site.json: contacts.access.phone', site.contacts.access.phone], ['site.json: contacts.scholarship.phone', site.contacts.scholarship.phone],
  ['site.json: contacts.scholarship.directPhone', site.contacts.scholarship.directPhone],
];
for (const [where, n] of phones) if (!phone.test(n)) throw new Error(`${where} must be a phone number in the form 970-385-4354. It is "${n}".`);
const ourMail = new RegExp(`^[A-Za-z0-9._%+-]+@(${linkHosts.mail.map((h) => h.replace(/\./g, '\\.')).join('|')})$`);
const mails: [string, string][] = [
  ['site.json: email', site.email],
  ...Object.entries(site.contacts).map(([k, c]) => [`site.json: contacts.${k}.email`, c.email] as [string, string]),
];
for (const [where, m] of mails) if (!ourMail.test(m)) throw new Error(`${where} must be an address at ${linkHosts.mail.join(' or ')}. It is "${m}".`);
const day = /^\d{4}-\d{2}-\d{2}$/;
for (const d of schedules.testing.dates) if (!day.test(d)) throw new Error(`schedules.json: testing date "${d}" must look like 2027-01-08.`);
for (const s of schedules.sessions as { name?: string; start?: string; end?: string }[]) {
  if (!s.name || !day.test(s.start ?? '') || !day.test(s.end ?? '') || s.start! > s.end!) throw new Error(`schedules.json: each session needs a name, and a start and end date like 2027-01-11, with the start first.`);
}

export const tel = (number: string) => `tel:+1${number.replace(/\D/g, '')}`;
export const mail = (address: string, subject?: string) => `mailto:${address}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
/** A document the center published (a PDF in its uploads folder). Until the
 *  file is copied into public/wp-content/uploads/ (HANDOFF.md, cutover), the
 *  link goes to the center's own copy. */
export const doc = (path: string) =>
  existsSync(`public/wp-content/uploads/${path}`) ? `/wp-content/uploads/${path}` : `${site.links.documents}/wp-content/uploads/${path}`;
export const durangoAddress = `${site.durango.street}, ${site.durango.city}, ${site.durango.region} ${site.durango.zip}`;

// The header's Classes menu. GED and English are separate choices; citizenship
// tutoring sits under English.
export const classesMenu = [
  { label: 'High school equivalency (GED)', href: '/ged-preparation-durango/' },
  { label: 'English classes (ESL)', href: '/esl-durango/' },
  { label: 'Citizenship tutoring', href: '/esl-durango/#citizenship', sub: true },
  { label: 'BOOST career advising', href: '/boost-career-transitions/' },
  { label: 'Community education', href: '/community-education/' },
  { label: 'Pearson VUE testing', href: '/pearson-vue-testing-center/' },
  { label: 'Why study with us', href: '/study-with-us/' },
  { label: 'Academic calendar', href: '/durango-calendar/' },
];
export const footerLinks = [
  { label: 'About', href: '/our-mission/' },
  { label: 'Staff', href: '/our-staff/' },
  { label: 'Board of directors', href: '/board-of-directors/' },
  { label: 'Stories', href: '/blog/' },
  { label: 'Why study with us', href: '/study-with-us/' },
  { label: 'BOOST', href: '/boost-career-transitions/' },
  { label: 'Community education', href: '/community-education/' },
  { label: 'Pearson VUE testing', href: '/pearson-vue-testing-center/' },
  { label: 'Events', href: '/events/' },
  { label: 'Spellebration', href: '/spellebration-2027-entry-form/' },
  { label: 'Sponsorship', href: '/sponsorship-opportunities/' },
  { label: 'Employment', href: '/employment/' },
  { label: 'Privacy policy', href: '/privacy-policy/' },
  { label: 'Contact', href: '/contact/' },
];
