// Content that staff edit in the CMS (/admin/). Everything here is SafeHouse
// Denver's own published wording; see docs/inventory.md for where each piece
// came from.
import siteJson from '../content/settings/site.json';
import figuresJson from '../content/settings/figures.json';
import safetyJson from '../content/settings/safety.json';
import donateJson from '../content/settings/donate.json';
import safetyPlanJson from '../content/settings/safety-plan.json';

export const site = siteJson;
export const figures = figuresJson;
export const safety = safetyJson;
export const donate = donateJson;
export const safetyPlan = safetyPlanJson;

const pages = import.meta.glob('../content/pages/*.json', { eager: true, import: 'default' });
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function page<T = any>(name: string): T {
  const p = pages[`../content/pages/${name}.json`];
  if (!p) throw new Error(`Missing page content: src/content/pages/${name}.json`);
  return p as T;
}

export const money = (n: number) => '$' + n.toLocaleString('en-US');

/** Main navigation. Help first (playbook Top-10 #4), then giving, then the rest. */
export const nav = [
  {
    label: 'Get help',
    href: '/',
    // The five choices, in the home page's words and order.
    children: [
      { label: 'I’m in danger', href: '/help/in-danger/' },
      { label: 'I need a safe place to stay', href: '/help/safe-place/' },
      { label: 'I want to talk to someone', href: '/im-experiencing-abuse/' },
      { label: 'I’m helping someone else', href: '/someone-i-know-is-experiencing-abuse/' },
      { label: 'Browse more safely', href: '/browse-safely/' },
    ],
  },
  {
    label: 'Services and learning',
    href: '/services/',
    children: [
      { label: 'Services', href: '/services/' },
      { label: 'What is DV?', href: '/what-is-dv/' },
      { label: 'Resources', href: '/resources/' },
    ],
  },
  {
    label: 'Get involved',
    href: '/donate/',
    children: [
      { label: 'I want to give', href: '/donate/' },
      { label: 'In-Kind Donations', href: '/in-kind-donations/' },
      { label: 'Community Events and Initiatives', href: '/community-events-and-initiatives/' },
      { label: 'Careers', href: '/careers/' },
    ],
  },
  {
    label: 'About',
    href: '/about/',
    children: [
      { label: 'About Us', href: '/about/' },
      { label: 'News', href: '/news/' },
      { label: 'Contact Us', href: '/contact-us/' },
    ],
  },
];

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** Text with "911" and the two SafeHouse numbers turned into tap-to-call links. */
export function telify(text: string): string {
  return esc(text)
    .replace(/\b911\b/g, '<a href="tel:911">911</a>')
    .replace(/\(?303\)?[\s-]?318-9989/g, (m) => `<a class="tnum" href="tel:+13033189989">${m}</a>`)
    .replace(/\(?303\)?[\s-]?318-9959/g, (m) => `<a class="tnum" href="tel:+13033189959">${m}</a>`);
}
