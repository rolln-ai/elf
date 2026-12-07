// Crawling stays allowed in both modes: search engines must fetch a page to
// see its noindex tag and X-Robots-Tag header.
import type { APIRoute } from 'astro';
import { indexable } from '../lib/indexing';
export const GET: APIRoute = ({ site }) =>
  new Response(
    [indexable ? '# SafeHouse Denver' : '# Preview build: every page is noindex (PUBLIC_INDEXABLE is not set).', 'User-agent: *', 'Allow: /', 'Disallow: /admin/', 'Disallow: /api/', '', `Sitemap: ${new URL('/sitemap-index.xml', site).href}`, ''].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
