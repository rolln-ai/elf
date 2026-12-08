// 410 Gone for old paths that were never Full Circle content (Squarespace
// template leftovers and the empty cart). See docs/url-map.csv.
export function gone() {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Gone | Full Circle of Lake County</title><style>body{font:1.0625rem/1.6 system-ui,sans-serif;max-width:36rem;margin:4rem auto;padding:0 1.25rem;color:#221B2B;background:#FBF8F2}a{color:#5C2774;font-weight:700}</style></head><body><h1>This page is gone</h1><p>It was a leftover from the old website template and never held Full Circle content.</p><p><a href="/">Full Circle of Lake County home</a> · <a href="/family-resource-center">Get help</a> · <a href="tel:+17194862400">(719) 486-2400</a></p></body></html>`;
  return new Response(html, { status: 410, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}
