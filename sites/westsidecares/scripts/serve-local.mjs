// A local stand-in for Vercel's routing, so the redirect check can run
// before a preview exists. It serves the static build and applies the
// redirects and headers in vercel.json through Vercel's own
// @vercel/routing-utils (the same transform `vercel build` uses). Server
// routes are stubbed: the 410 endpoints answer 410 and /feed/ answers 200.
//
//   pnpm build && node scripts/serve-local.mjs        (port 4330)
//   node scripts/check-redirects.mjs http://localhost:4330
//
// This is not Vercel. Re-run the check against the real preview after deploy.
import http from 'node:http';
import zlib from 'node:zlib';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { parseCsv } from './redirects.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(fs.realpathSync(path.join(root, 'node_modules/@astrojs/vercel/package.json')));
const { getTransformedRoutes } = require('@vercel/routing-utils');
const vercel = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
const t = getTransformedRoutes({ redirects: vercel.redirects, headers: vercel.headers });
if (t.error) throw new Error(t.error.message);
// vercel.json rules first (as on Vercel), then the Astro adapter's own
// routes up to the filesystem (its trailing-slash 308s).
const adapter = JSON.parse(fs.readFileSync(path.join(root, '.vercel/output/config.json'), 'utf8')).routes;
const routes = [...t.routes, ...adapter.slice(0, adapter.findIndex((r) => r.handle === 'filesystem'))];
const staticDir = fs.existsSync(path.join(root, '.vercel/output/static')) ? path.join(root, '.vercel/output/static') : path.join(root, 'dist/client');
const gone = new Set(parseCsv(fs.readFileSync(path.join(root, 'docs/url-map.csv'), 'utf8')).filter((r) => r.status === '410').map((r) => r.old_path));
const TYPES = { '.html': 'text/html; charset=utf-8', '.pdf': 'application/pdf', '.xml': 'application/xml', '.txt': 'text/plain', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.webp': 'image/webp', '.avif': 'image/avif', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.json': 'application/json', '.yml': 'text/yaml' };
const port = Number(process.argv[2] || 4330);

function fileFor(p) {
  const clean = decodeURIComponent(p);
  const cands = clean.endsWith('/') ? [clean + 'index.html'] : [clean, clean + '.html', clean + '/index.html'];
  for (const c of cands) {
    const f = path.join(staticDir, c);
    if (f.startsWith(staticDir) && fs.existsSync(f) && fs.statSync(f).isFile()) return f;
  }
  return null;
}

http
  .createServer((req, res) => {
    const url = new URL(req.url, `http://localhost:${port}`);
    const headers = {};
    for (const r of routes) {
      if (r.handle) continue;
      const m = new RegExp(r.src).exec(url.pathname);
      if (!m) continue;
      if (r.has && !r.has.every((h) => (h.type === 'query' ? new RegExp(h.value ?? '.*').test(url.searchParams.get(h.key) ?? '\u0000') && url.searchParams.has(h.key) : h.type === 'host' ? new RegExp(h.value).test('westsidecares.elf.rolln.ai') : false))) continue;
      if (r.missing) continue;
      const sub = (s) => s.replace(/\$(\d+)/g, (_, i) => m[+i] ?? '');
      if (r.headers && !r.status) {
        for (const [k, v] of Object.entries(r.headers)) headers[k] = sub(v);
        if (!r.continue) break;
        continue;
      }
      if (r.status && (r.headers?.Location || r.headers?.location)) {
        res.writeHead(r.status, { ...headers, Location: sub(r.headers.Location || r.headers.location) });
        return res.end();
      }
    }
    const p = url.pathname;
    if (gone.has(p)) {
      res.writeHead(410, { ...headers, 'Content-Type': 'text/html' });
      return res.end('gone');
    }
    if (p === '/feed/') {
      res.writeHead(200, { ...headers, 'Content-Type': 'application/rss+xml' });
      return res.end('<rss/>');
    }
    const f = fileFor(p);
    if (!f) {
      res.writeHead(404, headers);
      return res.end('not found');
    }
    const type = TYPES[path.extname(f)] ?? 'application/octet-stream';
    // Compress text the way Vercel's edge does, so local Lighthouse runs are fair.
    if (/text|javascript|json|xml|yaml/.test(type) && /gzip/.test(req.headers['accept-encoding'] || '')) {
      res.writeHead(200, { ...headers, 'Content-Type': type, 'Content-Encoding': 'gzip' });
      return fs.createReadStream(f).pipe(zlib.createGzip()).pipe(res);
    }
    res.writeHead(200, { ...headers, 'Content-Type': type });
    fs.createReadStream(f).pipe(res);
  })
  .listen(port, () => console.log(`serve-local: ${staticDir} with ${routes.length} routes on http://localhost:${port}`));
