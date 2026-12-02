// Site navigation. Same sections and pages as westsidecares.org's menu (Get
// Help, About Us, Volunteer with Shop WSC Gear, Donate), with Give Help as the
// home for volunteering, donating and the shop, as on their own Give Help page.
import { site } from './data';

export type NavItem = { label: string; href: string; external?: boolean };
export type NavGroup = { label: string; href: string; key: string; items: NavItem[] };

export const nav: NavGroup[] = [
  {
    label: 'Get Help',
    href: '/get-help/',
    key: 'get-help',
    items: [
      { label: 'WSC Services', href: '/get-help/' },
      { label: 'Food', href: '/get-help/food/' },
      { label: 'Clothing, Hygiene, Mail & More', href: '/get-help/clothing-hygiene-mail/' },
      { label: 'Health', href: '/get-help/health/' },
      { label: 'Rent & Utilities', href: '/get-help/rent-utilities/' },
      { label: 'Seasonal Programs', href: '/get-help/seasonal/' },
      { label: 'Referrals', href: '/get-help/referrals/' },
    ],
  },
  {
    label: 'Give Help',
    href: '/give-help/',
    key: 'give-help',
    items: [
      { label: 'Give Help', href: '/give-help/' },
      { label: 'Volunteer', href: '/volunteer/' },
      { label: 'Financial donations', href: '/donate/financial/' },
      { label: 'In-kind support', href: '/donate/in-kind/' },
      { label: 'Shop WSC Gear', href: site.links.shop, external: true },
    ],
  },
  {
    label: 'About Us',
    href: '/about/',
    key: 'about',
    items: [
      { label: 'All About Westside CARES', href: '/about/' },
      { label: 'Service Area and Hours', href: '/about/service-area-hours/' },
      { label: 'Membership & Leadership', href: '/about/membership-leadership/' },
      { label: 'History', href: '/about/history/' },
      { label: 'Annual Reports & 990s', href: '/about/annual-reports-990s/' },
      { label: 'Newsletters & Videos', href: '/about/news-videos/' },
      { label: 'Events', href: '/about/events/' },
      { label: 'News', href: '/news/' },
    ],
  },
];

/** Which top-level section a path belongs to. */
export function sectionOf(path: string): string | undefined {
  if (path.startsWith('/get-help/')) return 'get-help';
  if (path.startsWith('/give-help/') || path.startsWith('/donate/') || path.startsWith('/volunteer/')) return 'give-help';
  if (path.startsWith('/about/') || path.startsWith('/news/')) return 'about';
  return undefined;
}

/** The six Get Help service pages, in their menu order. */
export const services = nav[0].items.slice(1);

/** Google Translate's proxy for this page in Spanish (replaces the old GTranslate widget; no script runs here). */
export function spanishUrl(url: URL) {
  const host = url.hostname.replace(/-/g, '--').replace(/\./g, '-');
  return `https://${host}.translate.goog${url.pathname}?_x_tr_sl=en&_x_tr_tl=es&_x_tr_hl=es`;
}
