import type { ImageMetadata } from 'astro';

// Photos live in src/assets/photos (the CMS uploads there too) so Astro can
// resize and convert them to AVIF/WebP at build time.
const photos = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', { eager: true });
const teamPhotos = import.meta.glob<{ default: ImageMetadata }>('../assets/team/*.{jpg,jpeg,png,webp}', { eager: true });

const key = (p: string) => p.split('/').pop()!.replace(/\.[a-z]+$/i, '').toLowerCase();
const byName = (mods: Record<string, { default: ImageMetadata }>) =>
  Object.fromEntries(Object.entries(mods).map(([k, v]) => [key(k), v.default]));

export const photo = byName(photos);
export const teamPhoto = byName(teamPhotos);

/** Accepts "name", "name.jpg" or a CMS path like "/src/assets/photos/name.jpg". */
export function getPhoto(name: string): ImageMetadata {
  const p = photo[key(name)];
  if (!p) throw new Error(`Unknown photo "${name}". Add it to src/assets/photos/.`);
  return p;
}
export function getTeamPhoto(name: string): ImageMetadata | undefined {
  return name ? teamPhoto[key(name)] : undefined;
}
