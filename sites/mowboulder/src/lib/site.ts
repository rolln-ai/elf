import site from '../content/settings/site.json';
import places from '../content/settings/places.json';
import home from '../content/settings/home.json';
import { mustBe } from './links';
import linkHosts from './link-hosts.json';
export { site, places, home };

// True only for a build made for the organization's own domain (SITE_URL).
// A preview build never carries a form that posts anywhere.
export const onOwnDomain = linkHosts.site.includes(new URL(import.meta.env.SITE ?? 'https://preview.invalid').hostname);
// The demo host is noindexed. Set INDEXABLE=1 at cutover (HANDOFF.md).
export const indexable = process.env.INDEXABLE === '1';

// Where money, sign-ups, and documents go is pinned. If an edit in the CMS
// points one of these links at another host, the build stops instead of
// publishing it. To move a service, change the host in link-hosts.json.
mustBe('giving', site.links.donate, 'site.json: links.donate');
mustBe('volunteer', site.links.volunteerSignUp, 'site.json: links.volunteerSignUp');
mustBe('recurring', site.links.recurring, 'site.json: links.recurring');
mustBe('sponsor', site.links.sponsor, 'site.json: links.sponsor');
mustBe('volunteerLogin', site.links.volunteerLogin, 'site.json: links.volunteerLogin');
mustBe('courtOrdered', site.links.courtOrdered, 'site.json: links.courtOrdered');
mustBe('site', site.links.enrollForm, 'site.json: links.enrollForm');
mustBe('site', site.links.homecomingForm, 'site.json: links.homecomingForm');
mustBe('site', site.links.newsletter, 'site.json: links.newsletter');
mustBe('site', site.links.documents, 'site.json: links.documents');
mustBe('map', site.map, 'site.json: map');
mustBe('map', places.cafe.map, 'places.json: cafe.map');
mustBe('site', places.cafe.monthMenu, 'places.json: cafe.monthMenu');
mustBe('site', places.cafe.dailyMenu, 'places.json: cafe.dailyMenu');
for (const [name, href] of Object.entries(site.social)) mustBe('social', href, `site.json: social.${name}`);

const phone = /^[0-9]{3}-[0-9]{3}-[0-9]{4}$/;
const phones: [string, string][] = [
  ['site.json: phone', site.phone], ['site.json: fax', site.fax], ['site.json: donationsPhone', site.donationsPhone],
  ['site.json: volunteerPhone', site.volunteerPhone], ['places.json: cafe.phone', places.cafe.phone], ['places.json: market.phone', places.market.phone],
];
for (const [where, n] of phones) if (!phone.test(n)) throw new Error(`${where} must be a phone number in the form 720-780-3380. It is "${n}".`);
const ourMail = /^[A-Za-z0-9._%+-]+@mowboulder\.org$/;
const mails: [string, string][] = [
  ['site.json: email', site.email], ['site.json: volunteerEmail', site.volunteerEmail],
  ['places.json: cafe.managerEmail', places.cafe.managerEmail], ['places.json: market.email', places.market.email],
];
for (const [where, m] of mails) if (!ourMail.test(m)) throw new Error(`${where} must be an address at mowboulder.org. It is "${m}".`);
const clock = /^([01][0-9]|2[0-3]):[0-5][0-9]$/;
for (const [k, p] of Object.entries(places)) {
  if (!clock.test(p.open) || !clock.test(p.close) || p.open >= p.close) throw new Error(`places.json: ${k} needs open and close times in the form 09:00 and 18:00, with open before close.`);
}

/** "07:00" becomes "7 a.m.", "14:30" becomes "2:30 p.m.", and "12:00" becomes "noon". */
export function clockText(t: string): string {
  const [h, m] = t.split(':').map(Number);
  if (h === 12 && m === 0) return 'noon';
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}${m ? `:${String(m).padStart(2, '0')}` : ''} ${h < 12 ? 'a.m.' : 'p.m.'}`;
}
export const span = (p: { open: string; close: string }) => `${clockText(p.open)} to ${clockText(p.close)}`;

/** 720-780-3380 becomes (720) 780-3380, the way the organization writes it. */
export const say = (number: string) => number.replace(/^(\d{3})-/, '($1) ');
export const tel = (number: string) => `tel:+1${number.replace(/\D/g, '')}`;
export const mail = (address: string, subject?: string) => `mailto:${address}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
/** A document the organization hosts (a PDF in its uploads folder). */
export const doc = (path: string) => `${site.links.documents}/wp-content/uploads/${path}`;
export const address = `${site.street}, ${site.city}, ${site.region} ${site.zip}`;

// The pages, grouped as the menu panel shows them. The header itself keeps
// the concept's four links.
export const top = [
  { label: 'Meal delivery', href: '/meals-menus/meal-delivery/' },
  { label: 'Menus', href: '/meals-menus/menus/' },
  { label: 'Volunteer', href: '/volunteer/' },
  { label: 'About', href: '/about-us/' },
];
export const nav = [
  { label: 'Meals', pages: [
    { label: 'Meals and menus', href: '/meals-menus/' },
    { label: 'Meal delivery', href: '/meals-menus/meal-delivery/' },
    { label: 'Menus', href: '/meals-menus/menus/' },
    { label: 'Get meals', href: '/meals-menus/enroll/enroll-general/' },
    { label: 'Project Homecoming', href: '/meals-menus/project-homecoming/' },
  ] },
  { label: 'Give and get involved', pages: [
    { label: 'Ways to give', href: '/give/' },
    { label: 'Volunteer', href: '/volunteer/' },
    { label: 'Events', href: '/events/' },
    { label: 'Legacy Society', href: '/legacy/' },
    { label: 'Gift guide', href: '/give/gift-guide/' },
    { label: 'Build Meals on Wheels', href: '/give/build-meals-on-wheels/' },
  ] },
  { label: 'Eat and shop', pages: [
    { label: 'Eat Well Café', href: '/eat-well-cafe-boulder-lunch/' },
    { label: 'The Niche Market', href: '/boulder-corner-niche-market/' },
    { label: 'Quiche', href: '/boulder-corner-niche-market/quiche/' },
    { label: 'Soup', href: '/boulder-corner-niche-market/soup/' },
    { label: 'Pies', href: '/boulder-corner-niche-market/fruit-pies/' },
  ] },
  { label: 'About', pages: [
    { label: 'About us', href: '/about-us/' },
    { label: 'Team', href: '/team-members/' },
    { label: 'Finances and reports', href: '/about-us/finances-reports/' },
    { label: 'Partners and resources', href: '/about-us/partners-and-resources-links/' },
    { label: 'Stories', href: '/stories-showcase/' },
    { label: 'Blog', href: '/blog/' },
    { label: 'Press', href: '/press/' },
    { label: 'Join our team', href: '/join-our-team/' },
    { label: 'Contact', href: '/contact/' },
  ] },
];
