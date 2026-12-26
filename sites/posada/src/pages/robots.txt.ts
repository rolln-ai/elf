import type { APIRoute } from 'astro';

export const prerender = true;

export const GET: APIRoute = () => {
  const indexable = process.env.INDEXABLE === '1';
  const site = (process.env.SITE_URL || 'https://posada.elf.rolln.ai').replace(/\/$/, '');
  // On demo hosts, allow crawlers to read public pages so they discover and honor the
  // X-Robots-Tag and meta noindex directives, while disallowing /admin/ and /api/.
  const body = indexable
    ? `User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /api/\nSitemap: ${site}/sitemap-index.xml\n`
    : `User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /api/\n`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
