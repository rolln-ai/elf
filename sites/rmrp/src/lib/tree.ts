// Where each page sits, for the link above a title and the list of pages beside it.
import { getCollection, type CollectionEntry } from 'astro:content';
export type Page = CollectionEntry<'pages'>;
const label = (p: Page) => p.data.label ?? p.data.heading ?? p.data.title;
export async function around(page: Page) {
  const all = (await getCollection('pages')).sort((a, b) => a.data.order - b.data.order || label(a).localeCompare(label(b)));
  const up = all.find((p) => p.data.path === page.data.parent);
  const kids = all.filter((p) => p.data.parent === page.data.path);
  const beside = all.filter((p) => p.data.parent && p.data.parent === page.data.parent && p.id !== page.id);
  const links = (list: Page[]) => list.map((p) => ({ label: label(p), href: p.data.path }));
  return {
    crumb: up && { label: label(up), href: up.data.path },
    near: kids.length ? { heading: label(page), links: links(kids) } : up && beside.length ? { heading: label(up), href: up.data.path, links: links(beside) } : undefined,
  };
}
