// The news feed. The old Squarespace feed (/news?format=rss) redirects here.
import type { APIRoute } from 'astro';
import { allNews } from '../../lib/news';
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const GET: APIRoute = async ({ site }) => {
  const base = site!.origin;
  const items = (await allNews())
    .map((n) => `<item><title>${esc(n.data.title)}</title><link>${base}/news/${n.id}/</link><guid>${base}/news/${n.id}/</guid><pubDate>${n.data.date.toUTCString()}</pubDate><description>${esc(n.data.summary)}</description></item>`)
    .join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>SafeHouse Denver News</title><link>${base}/news/</link><description>News from SafeHouse Denver</description>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
