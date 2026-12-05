// Answers 410 Gone for old WordPress files and internals that have no page on
// the new site (docs/url-map.csv, status 410). vercel.json rewrites those paths
// here; the visitor sees a short page with links, never the home page.
import type { APIRoute } from 'astro';

export const prerender = false;

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Gone | Ensight Skills Center</title>
<style>body{font:1.25rem/1.6 system-ui,sans-serif;max-width:40rem;margin:3rem auto;padding:0 1rem;color:#0B0B0B;background:#fff}a{color:#0B0B0B}</style></head>
<body><h1>This file is no longer on the Ensight Skills Center site.</h1>
<p><a href="/">Ensight Skills Center home</a>, <a href="/get-services/">Get services</a>, or call <a href="tel:+19704079999">970-407-9999</a>.</p></body></html>`;

export const ALL: APIRoute = () =>
  new Response(html, { status: 410, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=3600', 'X-Robots-Tag': 'noindex' } });
