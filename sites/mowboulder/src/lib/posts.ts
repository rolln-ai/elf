import { getCollection, type CollectionEntry } from 'astro:content';
import { monthName } from './dates';
// A post's file is named 2026-11-subaru-share-the-love-event.md; its address is /2026/11/subaru-share-the-love-event/.
export const slugOf = (p: CollectionEntry<'posts'>) => p.id.replace(/^\d{4}-\d{2}-/, '');
export const hrefOf = (p: CollectionEntry<'posts'>) => `/${p.data.month.slice(0, 4)}/${p.data.month.slice(5, 7)}/${slugOf(p)}/`;
export async function allPosts() {
  return (await getCollection('posts')).sort((a, b) => b.data.month.localeCompare(a.data.month) || a.data.title.localeCompare(b.data.title));
}
/**
 * The post's own description, or its opening words for one. Only Markdown
 * marks are taken out (headings, list markers, quote marks, emphasis, link
 * addresses, and raw tags); the organization's words, hyphens included, are
 * kept as written. The cut falls after the last full sentence that fits, or,
 * when not even one fits, after a whole word with an ellipsis.
 */
export function summary(p: CollectionEntry<'posts'>, max = 155): string {
  if (p.data.description) return p.data.description;
  const text = (p.body ?? '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/^#{1,6}\s.*$/gm, '')
    .replace(/^\s{0,3}(?:[-*+]|\d+[.)])\s+/gm, '')
    .replace(/^\s{0,3}>\s?/gm, '')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/(\*\*|__)(.+?)\1/g, '$2')
    .replace(/(^|[\s(])[*_]([^*_\n]+)[*_](?=[\s).,;:!?]|$)/g, '$1$2')
    .replace(/\s+/g, ' ').trim();
  if (text.length <= max) return text;
  const room = text.slice(0, max + 1);
  // A period after a.m., p.m., Dr., St., and the like does not end a sentence.
  const notEnd = /(?:\b[a-z]\.[a-z]|\b(?:Mr|Mrs|Ms|Dr|St|Ave|Blvd|Jr|Sr|vs|etc|No|Inc|Co))\.$/i;
  const ends = [...room.matchAll(/[.!?][)"”’]?(?=\s)/g)].map((m) => m.index! + m[0].length).filter((e) => !notEnd.test(text.slice(Math.max(0, e - 6), e)));
  const last = ends.filter((e) => e <= max).pop();
  if (last && last >= 40) return text.slice(0, last);
  const cut = text.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:–-]+$/, '') + '…';
}
export const when = (p: CollectionEntry<'posts'>) => monthName(p.data.month);
