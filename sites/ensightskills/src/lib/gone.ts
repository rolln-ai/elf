// Old paths that answer 410 Gone (docs/url-map.csv, status 410), served by the
// server routes in src/pages/ (wpa-stats-type, wp-content uploads by
// extension, and the retired WordPress files) and by /api/gone/.
import csv from '../../docs/url-map.csv?raw';

const gone = new Set(
  csv.trim().split('\n').slice(1)
    .map((l) => l.split(','))
    .filter((c) => c[2] === '410')
    .map((c) => decodeURIComponent(c[0]).replace(/\/$/, '')),
);

const page = (title: string) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>${title} | Ensight Skills Center</title>
<style>body{font:1.25rem/1.6 system-ui,sans-serif;max-width:40rem;margin:3rem auto;padding:0 1rem;color:#0B0B0B;background:#fff}a{color:#0B0B0B}</style></head>
<body><h1>${title}</h1>
<p><a href="/">Ensight Skills Center home</a>, <a href="/get-services/">Get services</a>, or call <a href="tel:+19704079999">970-407-9999</a>.</p></body></html>`;

export function goneResponse(status = 410) {
  const title = status === 410 ? 'This file is no longer on the Ensight Skills Center site.' : 'We could not find that file.';
  return new Response(page(title), { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=3600', 'X-Robots-Tag': 'noindex, nofollow', 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'" } });
}

// Malformed percent-encoding (for example %E0%A4%A) is a plain 404.
const decode = (s: string) => { try { return decodeURIComponent(s); } catch { return null; } };

export function goneOrMissing(pathname: string) {
  const p = decode(pathname);
  return goneResponse(p !== null && gone.has(p.replace(/\/$/, '')) ? 410 : 404);
}
