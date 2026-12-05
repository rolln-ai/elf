// Reads an image's size from public/ (for width and height attributes).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const cache = new Map();
export async function imageSize(src, root = 'public') {
  if (!src || !src.startsWith('/')) return null;
  const key = root + src;
  if (cache.has(key)) return cache.get(key);
  const file = path.join(root, decodeURIComponent(src.split('?')[0]));
  let size = null;
  if (fs.existsSync(file)) {
    try { const m = await sharp(file).metadata(); if (m.width && m.height) size = { width: m.width, height: m.height }; } catch {}
  }
  cache.set(key, size);
  return size;
}
