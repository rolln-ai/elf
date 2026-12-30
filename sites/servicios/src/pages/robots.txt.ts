import { origin } from '../lib/site';
// Crawlers may read every page: the preview's noindex tags and headers are what keep it out of search.
export const GET = () => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap-index.xml\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
