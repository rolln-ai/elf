import site from '../content/site.json';
import photos from '../content/photos.json';

export { site };
export const origin = (process.env.SITE_URL || 'https://riogrande.elf.rolln.ai').replace(/\/+$/, '');
export const indexable = process.env.INDEXABLE === '1';
export const official = 'https://riograndeheadwaters.org';
export const demo = {
  repo: 'https://github.com/rolln-ai/elf/tree/t3/day-31-riogrande/sites/riogrande',
  email: 'haydn@rolln.ai',
  hub: 'https://elf.rolln.ai/',
};
export const tel = (n: string) => `tel:${n.replace(/\D/g, '')}`;
export const mail = (e: string) => `mailto:${e}`;
/** The day this build runs. Blocks with "until" before today are left out. */
export const today = new Date(process.env.BUILD_DATE || Date.now());
export const shown = <T extends { until?: Date }>(b: T) => !b.until || b.until.getTime() > today.getTime();

type Photo = { w: number; h: number; sizes: number[] };
const P = photos as Record<string, Photo>;
/** src, srcset, width, and height for one of the vetted photos (docs/photos.md). */
export function pic(name: string) {
  const p = P[name];
  if (!p) throw new Error(`No photo named ${name} (see docs/photos.md)`);
  const top = p.sizes[p.sizes.length - 1];
  return {
    src: `/photos/${name}-${p.sizes.find((w) => w >= 800) ?? top}.webp`,
    srcset: p.sizes.map((w) => `/photos/${name}-${w}.webp ${w}w`).join(', '),
    width: p.w,
    height: p.h,
  };
}
