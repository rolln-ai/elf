// Newsletter pages: the image slices in src/assets/newsletters, by the address a
// post writes (/newsletters/name.webp), served as WebP at a few widths.
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/newsletters/*.webp', { eager: true });
const library = new Map(Object.entries(files).map(([f, m]) => [`/newsletters/${f.split('/').pop()}`, m.default]));
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export async function slice(src: string, alt: string, first: boolean, where: string): Promise<string> {
  const img = library.get(src);
  if (!img) throw new Error(`${where}: no newsletter page ${JSON.stringify(src)} in src/assets/newsletters.`);
  const widths = [...new Set([480, 800, 1200].filter((w) => w < img.width * 0.9).concat(Math.min(img.width, 1600)))];
  const srcset = (await Promise.all(widths.map(async (w) => `${(await getImage({ src: img, width: w, format: 'webp', quality: 74 })).src} ${w}w`))).join(', ');
  const base = (await getImage({ src: img, width: Math.min(800, img.width), format: 'webp', quality: 74 })).src;
  // Each slice links to its largest file, so a phone reader can open it and zoom (design review D10).
  const full = (await getImage({ src: img, width: img.width, format: 'webp', quality: 82 })).src;
  return `<a class="slice" href="${full}"><img src="${base}" srcset="${srcset}" sizes="(min-width: 860px) 800px, 100vw" alt="${esc(alt)}" width="${img.width}" height="${img.height}" ${first ? '' : 'loading="lazy" '}decoding="async"></a>`;
}
