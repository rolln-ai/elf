// The photo library: every image in src/assets/photos, by
// the address the editor writes (/photos/name.webp). Decap
// uploads land in the same folders. Each photo's face boxes are in
// src/lib/faces.json; a picture carries them for scripts/check-faces.mjs.
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import faces from './faces.json' with { type: 'json' };

const files = {
  ...import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.{webp,jpg,jpeg,png,avif}', { eager: true }),
};
const library = new Map(Object.entries(files).map(([f, m]) => [`/${f.split('/').at(-2)}/${f.split('/').pop()}`, m.default]));
export const photo = (src: string, where = 'content'): ImageMetadata => {
  const found = library.get(src);
  if (!found) throw new Error(`${where}: no photo ${JSON.stringify(src)}. Photos live in src/assets/photos (/photos/name.webp).`);
  return found;
};
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const boxes = faces.photos as Record<string, number[][]>;

export interface Shot { src: string; alt: string; sizes?: string; priority?: boolean; class?: string; pos?: string; max?: number; where?: string; cap?: boolean | number; ratio?: number }
/** One photo as WebP at responsive sizes; the first photo on a page also gets AVIF.
 *  With cap, it is never drawn wider than its own pixels; a number caps it lower still. */
export async function picture({ src, alt, sizes: given = '(min-width: 1024px) 45vw, 100vw', priority = false, class: cls, pos, max = 1800, where, cap = false, ratio }: Shot): Promise<string> {
  const img = photo(src, where);
  // A photo wider in shape than its box is cropped at the sides and drawn wider than
  // the box: each width in sizes grows by the same factor, so the browser picks a file
  // wide enough for what is really drawn.
  const grow = ratio && img.width / img.height > ratio ? img.width / img.height / ratio : 1;
  const sizes = grow > 1.01 ? given.replace(/(\d+(?:\.\d+)?)(px|vw)(?=\s*(?:,|$))/g, (_, n, u) => `${Math.round(+n * grow)}${u}`) : given;
  const top = Math.min(img.width, max);
  const widths = [...new Set([400, 640, 720, 800, 1200, 1600].filter((w) => w < top * 0.9).concat(top))];
  const set = async (format: 'avif' | 'webp', quality: number) => (await Promise.all(widths.map(async (w) => `${(await getImage({ src: img, width: w, format, quality })).src} ${w}w`))).join(', ');
  const webp = await set('webp', 74);
  const base = (await getImage({ src: img, width: Math.min(800, top), format: 'webp', quality: 74 })).src;
  const avif = priority ? `<source type="image/avif" srcset="${await set('avif', 55)}" sizes="${sizes}">` : '';
  const name = src.split('/').pop()!.replace(/\.\w+$/, '');
  const f = boxes[name];
  if (!f && src.startsWith('/photos/')) throw new Error(`${where ?? 'content'}: ${src} has no face boxes in src/lib/faces.json. Add its boxes (or [] for a photo with no faces).`);
  const style = [pos ? `object-position:${esc(pos)}` : '', cap ? `max-width:min(100%, ${typeof cap === 'number' ? Math.min(cap, img.width) : img.width}px)` : ''].filter(Boolean).join(';');
  return `<picture>${avif}<img src="${base}" srcset="${webp}" sizes="${sizes}" alt="${esc(alt)}" width="${img.width}" height="${img.height}"${cls ? ` class="${cls}"` : ''}${style ? ` style="${style}"` : ''}${f ? ` data-faces="${esc(JSON.stringify(f))}"` : ''} ${priority ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture>`;
}
