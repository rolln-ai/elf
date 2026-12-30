// Screenshots for the muse concept. Run from the repo root:
//   timeout 240 node sites/servicios/concepts/muse/screens/shoot.mjs
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'screens');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png' };

const server = createServer(async (req, res) => {
  try {
    const path = req.url === '/' ? '/index.html' : req.url.split('?')[0];
    const body = await readFile(join(root, path));
    res.writeHead(200, { 'Content-Type': types[extname(path)] || 'application/octet-stream' });
    res.end(body);
  } catch { res.writeHead(404); res.end('not found'); }
});
await new Promise((r) => server.listen(0, r));
const base = `http://127.0.0.1:${server.address().port}/`;

async function launch() {
  try { return await chromium.launch({ channel: 'chrome' }); }
  catch { return await chromium.launch(); }
}
const browser = await launch();

async function shot(name, opts, fullPage = false) {
  const context = await browser.newContext(opts);
  const page = await context.newPage();
  await page.goto(base, { waitUntil: 'networkidle' });
  if (fullPage) {
    await page.evaluate(async () => {
      for (let y = 0; y <= document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60));
      }
      window.scrollTo(0, 0); await new Promise((r) => setTimeout(r, 250));
    });
  }
  await page.screenshot({ path: join(out, name), fullPage });
  await context.close();
  console.log(name);
}

await shot('desktop-first.png', { viewport: { width: 1440, height: 900 } });
await shot('tablet-first.png', { viewport: { width: 750, height: 900 } });
await shot('mobile-first.png', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await shot('desktop-full.png', { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }, true);
await shot('mobile-full.png', { viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', isMobile: true, hasTouch: true }, true);

// Three frames through the signature motion: the food chapter portrait
// coming into focus as it rises to mid-screen.
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.goto(base, { waitUntil: 'networkidle' });
  const target = page.locator('.chapter.flip .face').first();
  const box = await target.evaluate((el) => {
    const r = el.getBoundingClientRect();
    return r.top + window.scrollY;
  });
  const steps = [box - 700, box - 560, box - 380];
  for (let i = 0; i < steps.length; i++) {
    await page.evaluate((y) => window.scrollTo(0, y), Math.max(0, steps[i]));
    await page.waitForTimeout(350);
    await page.screenshot({ path: join(out, `motion-${i + 1}.png`) });
    console.log(`motion-${i + 1}.png`);
  }
  await context.close();
}

await browser.close();
server.close();
console.log('done');
