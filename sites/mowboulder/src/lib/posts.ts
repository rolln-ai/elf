import { getCollection, type CollectionEntry } from 'astro:content';
import { monthName } from './dates';
// A post's file is named 2026-11-subaru-share-the-love-event.md; its address is /2026/11/subaru-share-the-love-event/.
export const slugOf = (p: CollectionEntry<'posts'>) => p.id.replace(/^\d{4}-\d{2}-/, '');
export const hrefOf = (p: CollectionEntry<'posts'>) => `/${p.data.month.slice(0, 4)}/${p.data.month.slice(5, 7)}/${slugOf(p)}/`;
export async function allPosts() {
  return (await getCollection('posts')).sort((a, b) => b.data.month.localeCompare(a.data.month) || a.data.title.localeCompare(b.data.title));
}
/** The first sentence or so of the body, for a description when the post has none. */
export function summary(p: CollectionEntry<'posts'>, max = 155): string {
  if (p.data.description) return p.data.description;
  const text = (p.body ?? '').replace(/^#+.*$/gm, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_>#-]/g, ' ').replace(/\s+/g, ' ').trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, Math.max(cut.lastIndexOf('. ') + 1, cut.lastIndexOf(' ')))}`.trim().replace(/[,;:]$/, '') + (cut.lastIndexOf('. ') > 60 ? '' : '…');
}
export const when = (p: CollectionEntry<'posts'>) => monthName(p.data.month);
