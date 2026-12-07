// LYG's "News From The Garden" stories (/s/stories/...). Dates are the ones LYG's
// stories page shows; the six early farm-build posts have no date on LYG's site.
import { getCollection, type CollectionEntry } from 'astro:content';

export const storyDates: Record<string, { label: string; iso: string }> = {
  'saying-goodbye': { label: 'November 2, 2022', iso: '2022-11-02' },
  'winter-sowing': { label: 'March 31, 2022', iso: '2022-03-31' },
  'horticultural-therapy': { label: 'March 25, 2022', iso: '2022-03-25' },
  'phytonutrients': { label: 'January 30, 2022', iso: '2022-01-30' },
  'what-is-an-oxymel': { label: 'January 20, 2022', iso: '2022-01-20' },
  'volunteer-spotlight-january-2021': { label: 'February 8, 2021', iso: '2021-02-08' },
  'the-history': { label: 'January 22, 2021', iso: '2021-01-22' },
  'a-little-bit-of-compost': { label: 'January 21, 2021', iso: '2021-01-21' },
  'the-new-lyg-landscape-design': { label: 'January 15, 2021', iso: '2021-01-15' },
};

export const firstImageMatch = (body = '') => body.match(/!\[([^\]]*)\]\(\.\.\/\.\.\/assets\/lyg\/([^)]+)\)/);
const firstImage = (body = '') => firstImageMatch(body)?.[2];
const plain = (body = '') => body.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/^\s*[-•]\s+/gm, '').replace(/[#*_>`]/g, '').replace(/\s+/g, ' ').trim();

export type Story = { slug: string; href: string; title: string; date?: string; iso?: string; excerpt: string; photo?: string; alt: string; entry: CollectionEntry<'pages'> };

export async function stories(): Promise<Story[]> {
  const all = await getCollection('pages', (e) => e.id.startsWith('s__stories__'));
  const list = all.map((e) => {
    const slug = e.id.replace('s__stories__', '');
    const d = storyDates[slug];
    const text = plain(e.body);
    return {
      slug, href: `/s/stories/${slug}`, title: e.data.title, date: d?.label, iso: d?.iso,
      excerpt: text.length > 150 ? text.slice(0, 150).replace(/\s+\S*$/, '') + '…' : text,
      photo: firstImage(e.body), alt: firstImageMatch(e.body)?.[1] || '', entry: e,
    };
  });
  return list.sort((a, b) => (b.iso || '0').localeCompare(a.iso || '0') || a.title.localeCompare(b.title));
}
