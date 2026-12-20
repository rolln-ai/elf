// Posts, newest first, and the blog's categories, as CFTT labels them.
import { getCollection } from 'astro:content';
import { readFileSync } from 'node:fs';
import categories from '../content/settings/categories.json';
export const cats = categories.categories;
export const catLabel = (id: string) => cats.find((c) => c.id === id)?.label ?? '';
export async function allPosts() {
  return (await getCollection('posts')).sort((a, b) => b.data.date.localeCompare(a.data.date) || a.id.localeCompare(b.id));
}
export const tags = categories.tags;
export const tagLabel = (id: string) => tags.find((t) => t.id === id)?.label ?? '';
// Tags with the same posts as one category are 301s to it (docs/url-map.csv);
// they get no list page and no link of their own.
export const movedTags = new Set(readFileSync('docs/url-map.csv', 'utf8').split('\n').filter((l) => /^\/blog\/tags\/[^,]+,301,/.test(l)).map((l) => l.split(',')[0].split('/').pop()));
