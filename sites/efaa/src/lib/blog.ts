import { getCollection, type CollectionEntry } from 'astro:content';

// WordPress showed 9 posts per archive page (11 pages for 93 posts), so /blog/page/N/ keeps its posts.
export const PER_PAGE = 9;

export async function allPosts() {
  return (await getCollection('posts')).sort((a, b) => +b.data.date - +a.data.date);
}
export const pageCount = (n: number) => Math.max(1, Math.ceil(n / PER_PAGE));
export const pageHref = (n: number) => (n <= 1 ? '/blog/' : `/blog/page/${n}/`);
export type Post = CollectionEntry<'posts'>;
