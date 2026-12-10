// A tiny static server for the built site, with clean URLs like Vercel's.
// Run after a build: node scripts/serve.mjs [port]
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
const root = new URL('../.vercel/output/static/', import.meta.url).pathname;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.avif': 'image/avif', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.pdf': 'application/pdf', '.yml': 'text/yaml' };
const port = Number(process.argv[2] || 41100);
createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  for (const p of [path, path + '.html', join(path, 'index.html')]) {
    try {
      const f = join(root, p);
      if ((await stat(f)).isFile()) {
        res.writeHead(200, { 'content-type': types[extname(f)] || 'application/octet-stream' });
        return res.end(await readFile(f));
      }
    } catch {}
  }
  res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
  res.end(await readFile(join(root, '404.html')).catch(() => 'Not found'));
}).listen(port, () => console.log(`http://localhost:${port}`));
