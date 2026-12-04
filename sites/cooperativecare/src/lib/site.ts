import site from '../content/settings/site.json';
import give from '../content/settings/give.json';
import impact from '../content/settings/impact.json';
import servicesFile from '../content/settings/services.json';
import volunteer from '../content/settings/volunteer.json';
import demoNote from './demo-note.json';
import type { ImageMetadata } from 'astro';

export { site, give, impact, volunteer, demoNote };
export const services = servicesFile.services;

// Every photo in src/assets/photos (top level), by file name.
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.{jpg,jpeg,png}', { eager: true });
export const photos: Record<string, ImageMetadata> = Object.fromEntries(
  Object.entries(files).map(([k, v]) => [k.split('/').pop()!, v.default]),
);
export const photo = (name: string) => {
  const p = photos[name];
  if (!p) throw new Error(`Missing photo src/assets/photos/${name}`);
  return p;
};

// Time-limited lines (the Colorado Gives match and Gives Day) hide themselves
// after their "until" date at build time, and site.js hides them in the
// browser too, so a stale build never shows an expired line.
export const stillOn = (x: { show: boolean; until: string }) => x.show && Date.now() < Date.parse(x.until + 'T00:00:00-07:00');

// Desktop nav. Get help and Give a gift are the two header buttons, so they
// are not repeated as links. The phone menu adds them back at the top.
export const nav = [
  { href: '/what-we-do/', label: 'What we do' },
  { href: '/volunteer/', label: 'Volunteer' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];
// Stories (2018-2019 archive) are linked from About, the footer, and home, not
// the top nav, so the site does not lead with seven-year-old news (v4).

// The section a path belongs to, for aria-current: /stories/* sits under About.
export const sectionOf = (path: string) => {
  if (path.startsWith('/stories/')) return '/about/';
  const first = '/' + (path.split('/')[1] ?? '') + '/';
  return first === '//' ? '/' : first;
};

// Indexing: the demo is noindexed on every host. PCCC sets PUBLIC_INDEXABLE=true
// only when this build is served from cooperativecare.org.
export const indexable = (import.meta.env.PUBLIC_INDEXABLE ?? process.env.PUBLIC_INDEXABLE) === 'true';

// A one-line excerpt: whole words only, with an ellipsis when cut.
export const excerpt = (s: string, max = 150) => {
  const t = s.trim();
  const whole = /[.!?”"]$/.test(t);
  if (t.length <= max && whole) return t;
  const cut = t.slice(0, Math.min(max, t.length)).replace(/\s+\S*$/, '').replace(/[\s,;:–—-]+$/, '');
  return cut + '…';
};
export const monthYear = (d: Date) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', timeZone: 'UTC' });
