import site from '../content/settings/site.json';
import { mustBe, mailOk } from './links';
export { site };

// The demo host is noindexed. Set INDEXABLE=1 at cutover (HANDOFF.md).
export const indexable = process.env.INDEXABLE === '1';

// Where money goes is pinned: an edit in the CMS that points it at another
// address stops the build instead of publishing it. The Legacy Brick store is
// not in the CMS at all: every link to it is pinned:bricks (src/lib/link-hosts.json).
mustBe('donate', site.links.donate, 'site.json: links.donate');
mustBe('map', site.links.map, 'site.json: links.map');
mustBe('map', site.links.gardensMap, 'site.json: links.gardensMap');
mustBe('social', site.links.facebook, 'site.json: links.facebook');
mustBe('health', site.links.salud, 'site.json: links.salud');
mustBe('family', site.links.veterans, 'site.json: links.veterans');
const PHONE = /^[0-9]{3}-[0-9]{3}-[0-9]{4}$/;
for (const [k, v] of [['register', site.register], ...site.contacts.map((c) => [`contacts.${c.id}.phone`, c.phone]), ['salud.clinic', site.salud.clinic.phone], ['salud.dental', site.salud.dental.phone]]) {
  if (!PHONE.test(v)) throw new Error(`site.json: ${k} must be a phone number in the form 719-845-4838. It is ${JSON.stringify(v)}.`);
}
for (const c of site.contacts) if (!mailOk(`mailto:${c.email}`)) throw new Error(`site.json: contacts.${c.id}.email must be an address at mc-wcc.org. It is ${JSON.stringify(c.email)}.`);

/** 719-845-4838 to tel:+17198454838. */
export const tel = (number: string) => `tel:+1${number.replace(/\D/g, '').slice(0, 10)}`;
/** 719-845-4838 to (719) 845-4838, as Mt. Carmel writes it. */
export const shown = (number: string) => number.replace(/^(\d{3})-/, '($1) ');
export const mail = (address: string) => `mailto:${address}`;
export const contact = (id: string) => {
  const c = site.contacts.find((x) => x.id === id);
  if (!c) throw new Error(`site.json has no contact "${id}"`);
  return c;
};
export const address = `${site.street}, ${site.city}, ${site.region} ${site.zip}`;

// The header: three pages by their own titles, then Donate and the Event Calendar.
export const nav = [
  { label: 'Wellness Programs', href: '/wellness-programs' },
  { label: 'Event Spaces', href: '/event-spaces' },
  { label: 'Contact', href: '/contact' },
];
// The menu: Mt. Carmel's own menu, in its order and its words.
export const menu = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Our Team', href: '/our-team' },
  { label: 'Newsletter', href: '/newsletter' },
  { label: 'Event Calendar', href: '/event-calendar' },
  { label: 'Wellness Programs', href: '/wellness-programs' },
  { label: 'Physical Health', href: '/physical-health' },
  { label: 'Dental Health', href: '/dental-health' },
  { label: 'Sister Blandina Wellness Gardens', href: '/sister-blandina-gardens' },
  { label: 'Event Spaces', href: '/event-spaces' },
  { label: 'Weddings', href: '/weddings' },
  { label: 'Memorial Services', href: '/memorial-services' },
  { label: 'Catering', href: '/catering' },
  { label: 'Ways to support', href: '/waystosupport' },
  { label: 'Sponsorship opportunities', href: '/sponsorship-opportunities' },
  { label: 'Convent School Cleanup Grant', href: '/convent-school-cleanup-grant' },
  { label: 'Contact', href: '/contact' },
];
