// A tiny static server for the built site that answers like Vercel does here:
// a page answers at its address with no trailing slash (/activities), and the
// address with the slash is sent to the one without it.
// Run after a build: node scripts/serve.mjs [port]
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
const root = new URL('../.vercel/output/static/', import.meta.url).pathname;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.avif': 'image/avif', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.pdf': 'application/pdf', '.yml': 'text/yaml' };
const port = Number(process.argv[2] || 41130);
const isFile = async (f) => { try { return (await stat(f)).isFile(); } catch { return false; } };
createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const path = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, '');
  if (path.length > 1 && path.endsWith('/')) {
    res.writeHead(308, { location: path.replace(/\/+$/, '') + url.search });
    return res.end();
  }
  const file = join(root, path);
  for (const f of [file, file + '.html', join(file, 'index.html')]) {
    if (await isFile(f)) {
      res.writeHead(200, { 'content-type': types[extname(f)] || 'application/octet-stream' });
      return res.end(await readFile(f));
    }
  }
  res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
  res.end(await readFile(join(root, '404.html')).catch(() => 'Not found'));
}).listen(port, () => console.log(`http://localhost:${port}`));
