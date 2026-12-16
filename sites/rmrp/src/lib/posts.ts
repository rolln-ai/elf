import { getCollection, type CollectionEntry } from 'astro:content';
export const postPath = (p: CollectionEntry<'news'>) => `/${p.data.section}/${p.id}/`;
/** Every post, newest first. */
export const posts = async () => (await getCollection('news')).sort((a, b) => b.data.date.localeCompare(a.data.date) || a.id.localeCompare(b.id));
