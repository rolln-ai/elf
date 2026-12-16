// The photo library: every image in src/assets/photos, by the address the
// editor writes (/photos/name.webp). Decap uploads land in the same folder.
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import path from 'node:path';
import sharp from 'sharp';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.{webp,jpg,jpeg,png,avif}', { eager: true });
const library = new Map(Object.entries(files).map(([f, m]) => [`/photos/${f.split('/').pop()}`, m.default]));
export const photo = (src: string, where = 'content'): ImageMetadata => {
  const found = library.get(src);
  if (!found) throw new Error(`${where}: no photo ${JSON.stringify(src)}. Photos live in src/assets/photos and are written /photos/name.webp.`);
  return found;
};
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export interface Shot { src: string; alt: string; sizes?: string; priority?: boolean; class?: string; pos?: string; max?: number; where?: string }
/** One photo as WebP at responsive sizes. The first photo on a page also gets AVIF. */
export async function picture({ src, alt, sizes = '(min-width: 1001px) 38vw, 90vw', priority = false, class: cls, pos, max = 2000, where }: Shot): Promise<string> {
  const img = photo(src, where);
  const top = Math.min(img.width, max);
  const widths = [...new Set([480, 800, 1200, 1600].filter((w) => w < top * 0.9).concat(top))];
  const set = async (format: 'avif' | 'webp', quality: number) => (await Promise.all(widths.map(async (w) => `${(await getImage({ src: img, width: w, format, quality })).src} ${w}w`))).join(', ');
  const webp = await set('webp', 72);
  const base = (await getImage({ src: img, width: Math.min(800, top), format: 'webp', quality: 72 })).src;
  const avif = priority ? `<source type="image/avif" srcset="${await set('avif', 52)}" sizes="${sizes}">` : '';
  return `<picture>${avif}<img src="${base}" srcset="${webp}" sizes="${sizes}" alt="${esc(alt)}" width="${img.width}" height="${img.height}"${cls ? ` class="${cls}"` : ''}${pos ? ` style="object-position:${esc(pos)}"` : ''} ${priority ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture>`;
}

/** Was this bird cut out on white? Then it can stand on the page itself. */
export async function cutFromWhite(src: string): Promise<boolean> {
  const file = path.join(process.cwd(), 'src/assets', src);
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const white = (x: number) => [0, 1, 2].every((c) => data[(2 * info.width + x) * info.channels + c] > 240);
  return white(2) && white(info.width >> 1) && white(info.width - 3);
}
