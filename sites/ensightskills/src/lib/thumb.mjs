// Post-list thumbnails: a 360×240 WebP for each post's first body image,
// written to public/thumbs/ by scripts/thumbs.mjs before the build.
import { createHash } from 'node:crypto';
export const thumbPath = (src) => `/thumbs/${createHash('sha1').update(src).digest('hex').slice(0, 12)}.webp`;
export const firstImageRe = /<img\b[^>]*?\bsrc="([^"]+)"|!\[[^\]]*\]\((\/[^)\s]+)/g;
