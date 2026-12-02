// Answers old westsidecares.org URLs that are gone for good with 410 Gone.
// Each 410 path in docs/url-map.csv gets an endpoint that re-exports this.
import type { APIRoute } from 'astro';

export const prerender = false;

const page = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>This page is gone | Westside CARES</title></head>
<body style="font-family:system-ui,sans-serif;max-width:40rem;margin:4rem auto;padding:0 1rem;color:#2a1a1c;line-height:1.6">
<h1>This page is gone</h1>
<p>This page from the old Westside CARES website has been removed.</p>
<p><a href="/get-help/">Get Help</a> · <a href="/give-help/">Give Help</a> · <a href="/">Westside CARES home</a></p>
</body></html>`;

export const GET: APIRoute = () =>
  new Response(page, {
    status: 410,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=3600', 'X-Robots-Tag': 'noindex, nofollow' },
  });
