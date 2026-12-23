// A tiny static server for the built site, answering the way the deployment does:
// /folder/ serves folder/index.html, /folder/page.html serves that file, and a
// 404 gets the 404 page. Redirects and 410s are Vercel's job
// (scripts/finalize-output.mjs); scripts/check-redirects.mjs tests them live.
// Run after a build: node scripts/serve.mjs [port]
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
const root = new URL('../.vercel/output/static/', import.meta.url).pathname;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.avif': 'image/avif', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.yml': 'text/yaml' };
const port = Number(process.argv[2] || 41623);
const isFile = async (f) => { try { return (await stat(f)).isFile(); } catch { return false; } };
createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const path = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, '');
  const send = async (file, status = 200) => {
    res.writeHead(status, { 'content-type': types[extname(file)] || 'application/octet-stream' });
    res.end(await readFile(file));
  };
  if (path.endsWith('/') && await isFile(join(root, path, 'index.html'))) return send(join(root, path, 'index.html'));
  if (await isFile(join(root, path))) return send(join(root, path));
  res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
  res.end(await readFile(join(root, '404.html')).catch(() => 'Not found'));
}).listen(port, () => console.log(`http://localhost:${port}`));
