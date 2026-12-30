import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { once } from 'node:events';

const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.woff2': 'font/woff2', '.png': 'image/png' };
export async function local(run) {
  const server = createServer(async (req, res) => {
    const name = req.url === '/' ? '/index.html' : req.url;
    if (!/^\/(assets\/)?[\w-]+\.\w+$/.test(name) || !types[extname(name)]) return res.writeHead(404).end();
    try {
      const data = await readFile(new URL('..' + name, import.meta.url));
      res.writeHead(200, { 'Content-Type': types[extname(name)], 'Content-Security-Policy': "default-src 'self'" }).end(data);
    } catch { res.writeHead(404).end(); }
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  try { await run('http://127.0.0.1:' + server.address().port + '/'); }
  finally { server.close(); server.closeAllConnections(); }
}

export const settle = page => page.evaluate(async () => {
  await document.fonts.ready;
  await Promise.all([...document.images].map(image => image.decode()));
  await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
});
