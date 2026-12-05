import { getCollection, type CollectionEntry } from 'astro:content';
export const PAGE_SIZE = 10; // WordPress's default, so /page/N/ URLs match.
export async function allPosts() {
  return (await getCollection('posts', (p) => !p.data.draft)).sort((a, b) => +b.data.date - +a.data.date);
}
// Build static paths for one archive: [base]/ and [base]/page/N/.
export function pagePaths<P extends Record<string, string>>(posts: CollectionEntry<'posts'>[], params: P, extra: Record<string, unknown> = {}, key = 'page') {
  const pages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
  return Array.from({ length: pages }, (_, i) => ({
    params: { ...params, [key]: i === 0 ? undefined : `page/${i + 1}` },
    props: { ...extra, posts: posts.slice(i * PAGE_SIZE, (i + 1) * PAGE_SIZE), page: i + 1, pages, total: posts.length },
  }));
}
