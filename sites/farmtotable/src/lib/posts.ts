// Posts, newest first, and the blog's categories, as CFTT labels them.
import { getCollection } from 'astro:content';
import categories from '../content/settings/categories.json';
export const cats = categories.categories;
export const catLabel = (id: string) => cats.find((c) => c.id === id)?.label ?? '';
export async function allPosts() {
  return (await getCollection('posts')).sort((a, b) => b.data.date.localeCompare(a.data.date) || a.id.localeCompare(b.id));
}
export const tags = categories.tags;
export const tagLabel = (id: string) => tags.find((t) => t.id === id)?.label ?? '';
