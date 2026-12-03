import type { ImageMetadata } from 'astro';

// EFAA's own people photos (src/assets/photos/, chosen in docs/inventory.md, "Photos").
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.jpg', { eager: true });
export const photos: Record<string, ImageMetadata> = Object.fromEntries(
  Object.entries(files).map(([p, m]) => [p.split('/').pop()!.replace(/\.jpg$/, ''), m.default]),
);
export const photo = (name: string) => {
  const p = photos[name];
  if (!p) throw new Error(`Unknown photo "${name}" (src/assets/photos/${name}.jpg)`);
  return p;
};
