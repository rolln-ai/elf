// robots.txt, built with the site so the Sitemap line follows SITE_URL.
// Crawling is allowed on purpose in both modes: search engines must fetch a
// page to see its "noindex" tag and X-Robots-Tag header. Blocking crawling
// would let the bare URLs show up in results without those signals.
import type { APIRoute } from 'astro';
import { indexable } from '../lib/indexing';

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL('/sitemap-index.xml', site).href;
  const body = [
    indexable ? '# Westside CARES' : '# Preview build: every page is noindex (PUBLIC_INDEXABLE is not set).',
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin/',
    'Disallow: /api/',
    '',
    `Sitemap: ${sitemap}`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
