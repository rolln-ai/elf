// The photo library: every image in src/assets/photos, by the address the
// editor writes (/photos/name.webp). Decap uploads land in the same folder.
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.{webp,jpg,jpeg,png,avif}', { eager: true });
const library = new Map(Object.entries(files).map(([f, m]) => [`/photos/${f.split('/').pop()}`, m.default]));
export const photo = (src: string, where = 'content'): ImageMetadata => {
  const found = library.get(src);
  if (!found) throw new Error(`${where}: no photo ${JSON.stringify(src)}. Photos live in src/assets/photos and are written /photos/name.webp.`);
  return found;
};
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export interface Shot { src: string; alt: string; sizes?: string; priority?: boolean; class?: string; pos?: string; max?: number; where?: string; cap?: boolean }
/** One photo as WebP at responsive sizes. The first photo on a page also gets AVIF.
 *  With cap, it is never drawn wider than its own pixels (design review D19). */
export async function picture({ src, alt, sizes = '(min-width: 900px) 42vw, 90vw', priority = false, class: cls, pos, max = 2000, where, cap = false }: Shot): Promise<string> {
  const img = photo(src, where);
  const top = Math.min(img.width, max);
  const widths = [...new Set([480, 800, 1200, 1600].filter((w) => w < top * 0.9).concat(top))];
  const set = async (format: 'avif' | 'webp', quality: number) => (await Promise.all(widths.map(async (w) => `${(await getImage({ src: img, width: w, format, quality })).src} ${w}w`))).join(', ');
  const webp = await set('webp', 72);
  const base = (await getImage({ src: img, width: Math.min(800, top), format: 'webp', quality: 72 })).src;
  const avif = priority ? `<source type="image/avif" srcset="${await set('avif', 52)}" sizes="${sizes}">` : '';
  return `<picture>${avif}<img src="${base}" srcset="${webp}" sizes="${sizes}" alt="${esc(alt)}" width="${img.width}" height="${img.height}"${cls ? ` class="${cls}"` : ''}${pos || cap ? ` style="${[pos ? `object-position:${esc(pos)}` : '', cap ? `max-width:min(100%, ${img.width}px)` : ''].filter(Boolean).join(';')}"` : ''} ${priority ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture>`;
}
/** The second printing pass's plate (.press): the same photo, one smaller WebP,
 *  set as --photo so the pass prints over the identical crop. */
export async function plate(src: string, where?: string, width = 1200): Promise<string> {
  const img = photo(src, where);
  return `--photo:url("${(await getImage({ src: img, width: Math.min(width, img.width), format: 'webp', quality: 60 })).src}")`;
}
