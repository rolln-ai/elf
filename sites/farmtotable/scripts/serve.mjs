// A tiny static server for the built site. As on Vercel, a page answers at its
// address with no slash at the end; the address with one, or with index.html,
// is sent to the one without it. Old addresses that are gone answer
// 410, as they do on Vercel (scripts/finalize-output.mjs).
// Run after a build: node scripts/serve.mjs [port]
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
const root = new URL('../.vercel/output/static/', import.meta.url).pathname;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.avif': 'image/avif', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.pdf': 'application/pdf', '.yml': 'text/yaml' };
const port = Number(process.argv[2] || 41162);
const isFile = async (f) => { try { return (await stat(f)).isFile(); } catch { return false; } };
createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const path = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, '');
  const send = async (file, status = 200) => {
    res.writeHead(status, { 'content-type': types[extname(file)] || 'application/octet-stream' });
    res.end(await readFile(file));
  };
  const to = (location) => { res.writeHead(308, { location: location + url.search }); res.end(); };
  if (path.endsWith('/index.html')) return to(path.slice(0, -11) || '/');
  if (path !== '/' && path.endsWith('/')) return to(path.slice(0, -1));
  if (await isFile(join(root, path))) return send(join(root, path));
  if (await isFile(join(root, path, 'index.html'))) return send(join(root, path, 'index.html'));
  res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
  res.end(await readFile(join(root, '404.html')).catch(() => 'Not found'));
}).listen(port, () => console.log(`http://localhost:${port}`));
