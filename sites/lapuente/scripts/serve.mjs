// A tiny static server for the built site. Like Vercel with cleanUrls on and
// trailingSlash off, a page answers at its address without a slash; the
// address with a slash, or with .html, is sent to the one without.
// Run after a build: node scripts/serve.mjs [port]
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
const root = new URL('../.vercel/output/static/', import.meta.url).pathname;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.avif': 'image/avif', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.pdf': 'application/pdf', '.yml': 'text/yaml' };
const port = Number(process.argv[2] || 41151);
const isFile = async (f) => { try { return (await stat(f)).isFile(); } catch { return false; } };
createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const path = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, '');
  const send = async (file, status = 200) => {
    res.writeHead(status, { 'content-type': types[extname(file)] || 'application/octet-stream' });
    res.end(await readFile(file));
  };
  const to = (location) => { res.writeHead(308, { location: location + url.search }); res.end(); };
  if (path === '/') return send(join(root, 'index.html'));
  if (path.endsWith('/')) return (await isFile(join(root, `${path.slice(0, -1)}.html`)) || await isFile(join(root, path, 'index.html'))) ? to(path.slice(0, -1)) : send(join(root, '404.html'), 404).catch(() => res.end('Not found'));
  if (path.endsWith('.html') && await isFile(join(root, path))) return to(path === '/index.html' ? '/' : path.slice(0, -5));
  if (await isFile(join(root, `${path}.html`))) return send(join(root, `${path}.html`));
  if (await isFile(join(root, path, 'index.html'))) return send(join(root, path, 'index.html'));
  if (await isFile(join(root, path))) return send(join(root, path));
  res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
  res.end(await readFile(join(root, '404.html')).catch(() => 'Not found'));
}).listen(port, () => console.log(`http://localhost:${port}`));
