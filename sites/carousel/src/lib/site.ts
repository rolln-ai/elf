import site from '../content/site.json';
import pictures from '../content/pictures.json';

export { site };
export const origin = (process.env.SITE_URL || 'https://carousel.elf.rolln.ai').replace(/\/+$/, '');
export const indexable = process.env.INDEXABLE === '1';
/** The shop, donation forms, member accounts, and booking forms stay on WordPress. */
export const storeOrigin = (process.env.STORE_ORIGIN || site.official).replace(/\/+$/, '');
export const store = (path: string) => storeOrigin + path;
/** Files already on the Carousel's site: PDFs and reports. */
export const file = (name: string) => `${storeOrigin}/wp-content/uploads/${name}`;

type Picture = { w: number; h: number; sizes: number[] };
export const picture = (name: string): Picture & { src: string; srcset: string } => {
  const p = (pictures as Record<string, Picture>)[name];
  if (!p) throw new Error(`No picture called ${name}. Add it to scripts/photos.mjs and run pnpm photos.`);
  return { ...p, src: `/${name}-${p.sizes.at(-1)}.webp`, srcset: p.sizes.map((s) => `/${name}-${s}.webp ${s}w`).join(', ') };
};
export const date = (d: string | Date, opts: Intl.DateTimeFormatOptions = { month: 'long', day: 'numeric', year: 'numeric' }) => new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ...opts }).format(new Date(d));
