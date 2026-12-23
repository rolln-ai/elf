// Screenshots for the muse concept. Run from the repo root:
//   timeout 180 node sites/wmmi/concepts/muse/screens/shoot.mjs
// Uses Playwright from the root node_modules.
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const types = {
  '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript',
  '.webp': 'image/webp', '.png': 'image/png', '.json': 'application/json',
};

const server = createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  try {
    const data = await readFile(join(root, p));
    res.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end('not found');
  }
});
await new Promise((r) => server.listen(4793, r));
const url = 'http://127.0.0.1:4793/';

const browser = await chromium.launch();

async function shoot({ name, width, height, dsf, full }) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: dsf,
    reducedMotion: full ? 'reduce' : 'no-preference',
  });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  if (full) {
    await page.evaluate(async () => {
      const step = Math.max(300, Math.floor(innerHeight * 0.8));
      for (let y = 0; y <= document.body.scrollHeight; y += step) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 300));
    });
    await page.waitForLoadState('networkidle').catch(() => {});
  }
  await page.screenshot({ path: join(here, name), fullPage: full });
  console.log('wrote', name);
  await context.close();
}

await shoot({ name: 'desktop-first.png', width: 1440, height: 900, dsf: 1, full: false });
await shoot({ name: 'desktop-full.png', width: 1440, height: 900, dsf: 1, full: true });
await shoot({ name: 'mobile-first.png', width: 390, height: 844, dsf: 2, full: false });
await shoot({ name: 'mobile-full.png', width: 390, height: 844, dsf: 1, full: true });

await browser.close();
server.close();
