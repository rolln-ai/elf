import site from '../content/site.json';
import photos from '../content/photos.json';

export { site };
export const origin = (import.meta.env.SITE_URL || process.env.SITE_URL || 'https://servicios.elf.rolln.ai').replace(/\/+$/, '');
export const indexable = process.env.INDEXABLE === '1';
/** Where the Spanish site and old uploads live until the org moves WordPress (HANDOFF.md). */
export const wp = (process.env.WP_ORIGIN || 'https://serviciosdelaraza.org').replace(/\/+$/, '');
export const official = 'https://serviciosdelaraza.org';
export const demo = {
  repo: 'https://github.com/rolln-ai/elf/tree/t3/day-30-servicios/sites/servicios',
  email: 'haydn@rolln.ai',
  hub: 'https://elf.rolln.ai/',
};
export const tel = (n: string) => `tel:${n.replace(/\D/g, '')}`;
export const map = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

type Photo = { w: number; h: number; sizes: number[] };
const P = photos as Record<string, Photo>;
/** src, srcset, width, and height for one of the vetted photos. */
export function pic(name: string) {
  const p = P[name];
  if (!p) throw new Error(`No photo named ${name} (see docs/photos.md)`);
  const top = p.sizes[p.sizes.length - 1];
  return {
    src: `/photos/${name}-${Math.min(top, 1200)}.webp`,
    srcset: p.sizes.map((w) => `/photos/${name}-${w}.webp ${w}w`).join(', '),
    width: top,
    height: Math.round((top * p.h) / p.w),
  };
}
export const person = (name: string) => ({ src: `/people/${name}-320.webp`, srcset: `/people/${name}-320.webp 320w, /people/${name}-640.webp 640w` });
