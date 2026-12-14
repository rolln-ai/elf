import { getCollection, type CollectionEntry } from 'astro:content';
import { fullDate } from './dates';
// A story's file is named free-tutoring-for-ged-and-beyond.md; its address is
// /free-tutoring-for-ged-and-beyond/, the same as on the old site.
export const hrefOf = (p: CollectionEntry<'posts'>) => `/${p.id}/`;
export async function allPosts() {
  return (await getCollection('posts')).sort((a, b) => b.data.date.localeCompare(a.data.date) || a.data.title.localeCompare(b.data.title));
}
/**
 * The story's own description, or its opening words for one. Only Markdown
 * marks are taken out; the center's words are kept as written. The cut falls
 * after the last full sentence that fits, or after a whole word with an ellipsis.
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
  const notEnd = /(?:\b[a-z]\.[a-z]|\b(?:Mr|Mrs|Ms|Dr|St|Ave|Blvd|Jr|Sr|vs|etc|No|Inc|Co|U\.S))\.$/i;
  const ends = [...room.matchAll(/[.!?][)"”’]?(?=\s)/g)].map((m) => m.index! + m[0].length).filter((e) => !notEnd.test(text.slice(Math.max(0, e - 6), e)));
  const last = ends.filter((e) => e <= max).pop();
  if (last && last >= 40) return text.slice(0, last);
  const cut = text.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:–-]+$/, '') + '…';
}
export const when = (p: CollectionEntry<'posts'>) => fullDate(p.data.date);
