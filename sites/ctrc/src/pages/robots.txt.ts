import type { APIRoute } from 'astro';

export const prerender = true;

export const GET: APIRoute = () => {
  const indexable = process.env.INDEXABLE === '1';
  const site = (process.env.SITE_URL || 'https://ctrc.elf.rolln.ai').replace(/\/$/, '');
  const body = indexable
    ? `User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /api/\nSitemap: ${site}/sitemap-index.xml\n`
    : `User-agent: *\nDisallow: /\n`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
