import type { ImageMetadata } from 'astro';

// Westside CARES's own photos and logos, in src/assets/<folder>/ (the CMS
// uploads to src/assets/photos/). Astro resizes them and serves AVIF/WebP.
type Mods = Record<string, { default: ImageMetadata }>;
const all = import.meta.glob<{ default: ImageMetadata }>('../assets/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true }) as Mods;

const key = (p: string) => p.split('/').pop()!.replace(/\.[a-z]+$/i, '').toLowerCase();
const folders: Record<string, Record<string, ImageMetadata>> = {};
for (const [p, m] of Object.entries(all)) {
  const folder = p.replace('../assets/', '').split('/').slice(0, -1).join('/');
  (folders[folder] ??= {})[key(p)] = m.default;
}

/** An image by folder and name ("photos/portraits", "portrait-14"). Accepts CMS paths too. */
export function img(folder: string, name: string): ImageMetadata {
  const f = folders[folder];
  const i = f?.[key(name)];
  if (!i) throw new Error(`Unknown image "${name}" in src/assets/${folder}/`);
  return i;
}
export function maybeImg(folder: string, name: string | undefined): ImageMetadata | undefined {
  return name ? folders[folder]?.[key(name)] : undefined;
}
export const folder = (f: string) => Object.entries(folders[f] ?? {}).sort(([a], [b]) => a.localeCompare(b)).map(([name, image]) => ({ name, image }));
