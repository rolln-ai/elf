// RSS feed of News at /feed/, the same address as the old WordPress feed.
// Rendered on request (cached at the edge for an hour) so it answers at
// /feed/ with an RSS content type.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const prerender = false;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async ({ site }) => {
  const posts = (await getCollection('news')).sort((a, b) => +b.data.date - +a.data.date);
  const base = site!.origin;
  const items = posts
    .map((p) => {
      const url = `${base}/news/${p.id.replace(/^\d{4}-\d{2}-\d{2}-/, '')}/`;
      return `<item><title>${esc(p.data.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${p.data.date.toUTCString()}</pubDate>${p.data.summary ? `<description>${esc(p.data.summary)}</description>` : ''}</item>`;
    })
    .join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Westside CARES News</title><link>${base}/news/</link><description>News from Westside CARES</description><language>en-us</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'public, max-age=600, s-maxage=3600', 'X-Robots-Tag': 'noindex, nofollow' } });
};
