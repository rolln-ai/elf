import site from '../content/settings/site.json';
import hours from '../content/settings/hours.json';
import home from '../content/settings/home.json';
import needs from '../content/settings/needs.json';
import { mustBe } from './links';
export { site, hours, home, needs };

import linkHosts from './link-hosts.json';
// True only for a build made for St. Francis Center's own domain (SITE_URL).
// A preview build never carries a form that posts to the real mailing list.
export const onOwnDomain = linkHosts.site.includes(new URL(import.meta.env.SITE ?? 'https://preview.invalid').hostname);
// The demo host is noindexed. Set INDEXABLE=1 at cutover (HANDOFF.md).
export const indexable = process.env.INDEXABLE === '1';

// Where money, sign-ups, and documents go is pinned. If an edit in the CMS
// points one of these links at another host, the build stops instead of
// publishing it. To move a service, change the host in link-hosts.json.
mustBe('giving', site.links.donate, 'site.json: links.donate');
mustBe('volunteer', site.links.volunteerApplication, 'site.json: links.volunteerApplication');
mustBe('partner', site.links.taxCredit, 'site.json: links.taxCredit');
mustBe('partner', site.links.vehicles, 'site.json: links.vehicles');
mustBe('site', site.links.documents, 'site.json: links.documents');
mustBe('map', site.map, 'site.json: map');
for (const [name, href] of Object.entries(site.social)) mustBe('social', href, `site.json: social.${name}`);

const phone = /^[0-9]{3}-[0-9]{3}-[0-9]{4}$/;
for (const key of ['phone', 'tty', 'fax', 'donationsPhone'] as const) {
  if (!phone.test(site[key])) throw new Error(`site.json: ${key} must be a phone number in the form 303-297-1577. It is "${site[key]}".`);
}
if (!/^[A-Za-z0-9._%+-]+@sfcdenver\.org$/.test(site.email)) throw new Error(`site.json: email must be an address at sfcdenver.org. It is "${site.email}".`);

// Hours: one file drives the sign, the visit panel, the phone dock, and the
// script that marks today (public/js/site.js).
const clock = /^([01][0-9]|2[0-3]):[0-5][0-9]$/;
// The CMS may save weekday numbers as text; read them as numbers either way.
for (const row of hours.dayCenter) row.days = row.days.map(Number);
for (const [i, row] of hours.dayCenter.entries()) {
  if (!clock.test(row.open) || !clock.test(row.close) || row.open >= row.close) {
    throw new Error(`hours.json: dayCenter[${i}] needs open and close times in the form 07:00 and 15:00, with open before close.`);
  }
  if (!row.days.length || row.days.some((d) => !Number.isInteger(d) || d < 0 || d > 6)) {
    throw new Error(`hours.json: dayCenter[${i}].days must list weekdays as numbers, 0 for Sunday to 6 for Saturday.`);
  }
}
const covered = hours.dayCenter.flatMap((r) => r.days);
if (new Set(covered).size !== covered.length) throw new Error('hours.json: a weekday appears in two Day Center rows.');
if (hours.thirdWednesdayClose && !clock.test(hours.thirdWednesdayClose)) throw new Error('hours.json: thirdWednesdayClose must be a time in the form 12:00, or empty.');
// Days the Day Center is closed all day. The list is empty unless St. Francis
// Center adds a date, with its own reason. Nothing here is ever guessed.
export type Closure = { date: string; note?: string };
export const closures = (hours.closures as Closure[]).map((c) => ({ date: c.date, note: (c.note ?? '').trim() }));
for (const [i, c] of closures.entries()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(c.date) || Number.isNaN(Date.parse(`${c.date}T00:00:00Z`))) throw new Error(`hours.json: closures[${i}].date must be a date in the form 2027-03-17.`);
}
if (new Set(closures.map((c) => c.date)).size !== closures.length) throw new Error('hours.json: a date appears twice in closures.');

/** "07:00" becomes "7 am", "14:30" becomes "2:30 pm", and "12:00" becomes "noon". */
export function clockText(t: string): string {
  const [h, m] = t.split(':').map(Number);
  if (h === 12 && m === 0) return 'noon';
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}${m ? `:${String(m).padStart(2, '0')}` : ''} ${h < 12 ? 'am' : 'pm'}`;
}
export const span = (row: { open: string; close: string }) => `${clockText(row.open)} to ${clockText(row.close)}`;
/** What the hours script needs, as one small JSON string for a data attribute. */
export const hoursData = JSON.stringify({
  rows: hours.dayCenter.map((r) => ({ days: r.days, open: r.open, close: r.close })),
  third: hours.thirdWednesdayClose || null,
  closed: closures,
});
export const earliest = clockText(hours.dayCenter.map((r) => r.open).sort()[0]);

export const tel = (number: string) => `tel:+1${number.replace(/\D/g, '')}`;
export const mail = (address: string, subject?: string) => `mailto:${address}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
/** A document the organization hosts (a PDF in its uploads folder). */
export const doc = (path: string) => `${site.links.documents}/wp-content/uploads/${path}`;
export const address = `${site.street}, ${site.city}, ${site.region} ${site.zip}`;

// The pages, grouped as the menu shows them.
export const nav = [
  { label: 'Get help', href: '/need-help/', pages: [
    { label: 'Day Center Services', href: '/programs-services/day-services/' },
    { label: 'Off-Site Storage', href: '/programs-services/supplemental-storage/' },
    { label: 'Contact', href: '/who-we-are/contact/' },
  ] },
  { label: 'Programs and services', href: '/programs-services/', pages: [
    { label: 'Outreach', href: '/programs-services/outreach/' },
    { label: 'Employment Services', href: '/programs-services/employment-services/' },
    { label: 'Housing', href: '/programs-services/housing/' },
  ] },
  { label: 'Who we are', href: '/who-we-are/', pages: [
    { label: 'History', href: '/who-we-are/history/' },
    { label: 'Staff', href: '/who-we-are/staff/' },
    { label: 'Job openings', href: '/who-we-are/staff/job-openings/' },
    { label: 'Core values', href: '/st-francis-center-core-values/' },
    { label: 'News and publications', href: '/who-we-are/news-publications/' },
    { label: '2025 Impact Report', href: '/2025-impact-report/' },
  ] },
  { label: 'Donate', href: '/donate/', pages: [
    { label: 'Financial donations', href: '/donate/financial/' },
    { label: 'In-kind donations', href: '/donate/in-kind/' },
    { label: 'Special events', href: '/donate/special-events/' },
    { label: 'Volunteer', href: '/volunteer/' },
    { label: 'Tours and events', href: '/events/' },
  ] },
];
