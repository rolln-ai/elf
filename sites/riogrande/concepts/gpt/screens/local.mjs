import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { once } from 'node:events';
import { extname } from 'node:path';

const root = new URL('../', import.meta.url);
const types = { '.html':'text/html', '.css':'text/css', '.js':'text/javascript', '.webp':'image/webp', '.png':'image/png', '.woff2':'font/woff2' };

export async function local(test) {
  const server = createServer(async ({url}, response) => {
    if (url === '/favicon.ico') return response.writeHead(204).end();
    const file = new URL(url === '/' ? 'index.html' : '.' + url, root);
    try {
      if (!file.href.startsWith(root.href)) throw Error('Unknown path');
      const data = await readFile(file);
      response.writeHead(200, {'Content-Type':types[extname(file.pathname)]}).end(data);
    } catch {
      response.writeHead(404).end();
    }
  });
  server.listen(Number(process.env.REVIEW_PORT || 0), '127.0.0.1');
  await once(server, 'listening');
  try {
    await test('http://127.0.0.1:' + server.address().port + '/');
  } finally {
    server.close();
  }
}
export const widths = [[1440,900], [1280,720], [1024,800], [768,900], [750,900], [390,844], [320,740]];
export async function settle(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
}
