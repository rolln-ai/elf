import site from '../content/settings/site.json';
import give from '../content/settings/give.json';
import impact from '../content/settings/impact.json';
import testimonials from '../content/settings/testimonials.json';
import programsFile from '../content/settings/programs.json';
import volunteer from '../content/settings/volunteer.json';
import taxonomy from '../content/settings/taxonomy.json';
import demoNote from './demo-note.json';
import type { ImageMetadata } from 'astro';

export { site, give, impact, testimonials, volunteer, taxonomy, demoNote };
export const programs = programsFile.programs;

// Every photo in src/assets/photos, by file name.
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.{jpg,jpeg,png}', { eager: true });
export const photos: Record<string, ImageMetadata> = Object.fromEntries(
  Object.entries(files).map(([k, v]) => [k.split('/').pop()!, v.default]),
);
export const photo = (name: string) => {
  const p = photos[name];
  if (!p) throw new Error(`Missing photo src/assets/photos/${name}`);
  return p;
};

export const fortCollins = site.locations.find((l) => l.id === 'fort-collins')!;
export const greeley = site.locations.find((l) => l.id === 'greeley')!;
export const denver = site.locations.find((l) => l.id === 'denver')!;
export const tel = (n: string) => 'tel:+1' + n.replace(/\D/g, '');

// Paths with a designed template in src/pages/. The migrated Markdown for
// these lives in src/content/pages/ for reference but is not rendered by the
// catch-all route.
export const designedPaths = new Set([
  '/',
  '/about/',
  '/about/our-staff/',
  '/contact-us/',
  '/donate/',
  '/volunteer-opportunities-with-ensight/',
  '/comprehensive-vision-rehabilitation-program-and-services/',
  '/assistive-technology/',
]);

// Main navigation. Get services, Volunteer, and Donate are header buttons.
export const nav = [
  { href: '/comprehensive-vision-rehabilitation-program-and-services/', label: 'Programs' },
  { href: '/low-vision-education-for-family/', label: 'Patients and families' },
  { href: '/low-vision-rehabilitation/', label: 'Eye care teams' },
  { href: '/about/', label: 'About' },
  { href: '/blog/', label: 'Blog' },
  { href: '/contact-us/', label: 'Contact' },
];

// Which nav item a path belongs to, for aria-current.
const sections: [RegExp, string][] = [
  [/^\/(comprehensive-|assistive-technology|support-and-education|comprehensive-program|curtis-strong-center)/, '/comprehensive-vision-rehabilitation-program-and-services/'],
  [/^\/(low-vision-education-for-family|what-is-low-vision|low-vision-resources)/, '/low-vision-education-for-family/'],
  [/^\/(low-vision-rehabilitation|doctors-refer)/, '/low-vision-rehabilitation/'],
  [/^\/(about|denny-moyer|cori-layton|corey-bernhardt|ensight-101|accessibility-statement|privacy-policy)/, '/about/'],
  [/^\/(blog|category|tag|author)\//, '/blog/'],
  [/^\/contact-us\//, '/contact-us/'],
];
export const sectionOf = (path: string) => sections.find(([re]) => re.test(path))?.[1] ?? path;

// Indexing: the demo is noindexed on every host. Ensight sets
// PUBLIC_INDEXABLE=true only when this build is served from ensightskills.org.
export const indexable = (import.meta.env.PUBLIC_INDEXABLE ?? process.env.PUBLIC_INDEXABLE) === 'true';

// Time-limited lines hide after their "until" date at build time, and site.js
// hides them in the browser too, so a stale build never shows an expired line.
export const stillOn = (x: { show: boolean; until?: string }) =>
  x.show && (!x.until || Date.now() < Date.parse(x.until + 'T00:00:00-07:00'));

export const excerpt = (s: string, max = 160) => {
  const t = s.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  return t.slice(0, max).replace(/\s+\S*$/, '').replace(/[\s,;:–—-]+$/, '') + '…';
};
export const longDate = (d: Date) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'America/Denver' });

export const authorName = (slug: string) => (taxonomy.authors as Record<string, string>)[slug] ?? slug;
export const categoryName = (slug: string) => {
  const leaf = slug.split('/').at(-1)!;
  const t = (taxonomy.categoryTree as Record<string, { name: string | null }>)[leaf];
  return t?.name ?? (taxonomy.categories as Record<string, string>)[slug] ?? leaf;
};
export const categoryPath = (slug: string) => {
  const leaf = slug.split('/').at(-1)!;
  const t = (taxonomy.categoryTree as Record<string, { path: string }>)[leaf];
  return `/category/${t?.path ?? slug}/`;
};
export const tagName = (slug: string) => (taxonomy.tags as Record<string, string>)[slug] ?? slug.replace(/-/g, ' ');
