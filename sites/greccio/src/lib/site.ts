import site from '../content/settings/site.json';
import { mustBe, mailOk } from './links';
export { site };

// The demo host is noindexed. Set INDEXABLE=1 at cutover (HANDOFF.md).
export const indexable = process.env.INDEXABLE === '1';

// Where money goes is pinned: an edit in the CMS that points Donate at another
// address stops the build instead of publishing it.
mustBe('donate', site.links.donate, 'site.json: links.donate');
mustBe('residents', site.links.residents, 'site.json: links.residents');
mustBe('careers', site.links.careers, 'site.json: links.careers');
for (const k of ['facebook', 'instagram', 'linkedin', 'youtube'] as const) mustBe('social', site.links[k], `site.json: links.${k}`);
const PHONE = /^[0-9]{3}-[0-9]{3}-[0-9]{4}$/;
for (const [k, v] of [['phone', site.phone], ['fax', site.fax], ['coordinator.phone', site.coordinator.phone], ...site.contacts.filter((c) => c.phone).map((c) => [`contacts.${c.id}.phone`, c.phone])]) {
  if (!PHONE.test(v)) throw new Error(`site.json: ${k} must be a phone number in the form 719-475-1422. It is ${JSON.stringify(v)}.`);
}
for (const e of [site.email, site.waitlistEmail, ...site.contacts.map((c) => c.email).filter(Boolean)]) {
  if (!mailOk(`mailto:${e}`)) throw new Error(`site.json: ${JSON.stringify(e)} must be an address at greccio.org.`);
}

/** 719-475-1422 to tel:+17194751422. */
export const tel = (number: string) => `tel:+1${number.replace(/\D/g, '').slice(0, 10)}`;
/** 719-475-1422 to (719) 475-1422, as the header writes it. */
export const shown = (number: string) => number.replace(/^(\d{3})-/, '($1) ');
/** 719-475-1422 to (719) 475.1422, as Greccio's footer writes it. */
export const dotted = (number: string) => number.replace(/^(\d{3})-(\d{3})-/, '($1) $2.');
export const mail = (address: string, subject?: string) => `mailto:${address}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
export const waitlist = mail(site.waitlistEmail, site.waitlistSubject);
export const address = `${site.street}, ${site.city}, ${site.region}, ${site.zip}`;
export const contact = (id: string) => {
  const c = site.contacts.find((x) => x.id === id);
  if (!c) throw new Error(`site.json has no contact "${id}"`);
  return c;
};

// The header: four links, as in the concept. Pay rent, Maintenance, and the
// habitability notice sit in the resident bar above it on every page.
export const nav = [
  { label: 'Properties', href: '/properties' },
  { label: 'Resident resources', href: '/what-we-do' },
  { label: 'Our story', href: '/our-story' },
  { label: 'Volunteer', href: '/volunteer-opportunities' },
];
// Greccio's own menu, in its order and its words (the footer and the phone menu).
export const menu = [
  { label: 'About', href: '/about', children: [
    { label: 'Our Story', href: '/our-story' },
    { label: 'What We Do', href: '/what-we-do' },
  ] },
  { label: 'Properties', href: '/properties', children: [
    { label: 'Teller County', href: '/copy-of-teller-county' },
    { label: 'Greccio Commercial', href: '/greccio-commercial' },
    { label: 'GPR Properties', href: '/gprproperties' },
  ] },
  { label: 'Ways to Give', href: '/ways-to-give', children: [
    { label: 'Financial Donations', href: '/financial-donations' },
    { label: 'Volunteer Opportunities', href: '/volunteer-opportunities' },
    { label: 'Financial Information', href: '/financial-information' },
  ] },
  { label: 'Newsfeed', href: '/blog', children: [
    { label: 'Resident Newsletter', href: '/blog/categories/resident-newsletter' },
    { label: 'Events', href: '/event-list' },
  ] },
];
