// RSS feed of the blog at /feed/, the same address as the WordPress feed.
// Rendered on request (cached at the edge for an hour) so it answers at
// /feed/ with an RSS content type.
import type { APIRoute } from 'astro';
import { allPosts } from '../../lib/blog';
import { indexable } from '../../lib/indexing';

export const prerender = false;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async ({ site }) => {
  const base = site!.origin;
  const items = (await allPosts())
    .slice(0, 30)
    .map((p) => {
      const url = `${base}/blog/${p.id}/`;
      return `<item><title>${esc(p.data.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${p.data.date.toUTCString()}</pubDate>${p.data.description ? `<description>${esc(p.data.description)}</description>` : ''}</item>`;
    })
    .join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>EFAA Blog</title><link>${base}/blog/</link><description>News and stories from the Emergency Family Assistance Association</description><language>en-us</language>${items}</channel></rss>`;
  const headers: Record<string, string> = { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'public, max-age=600, s-maxage=3600' };
  if (!indexable) headers['X-Robots-Tag'] = 'noindex, nofollow';
  return new Response(xml, { headers });
};
