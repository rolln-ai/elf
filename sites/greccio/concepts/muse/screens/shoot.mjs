// Screenshots for the muse concept. Run from the repo root:
//   eval "$(fnm env)" && fnm use && node sites/greccio/concepts/muse/screens/shoot.mjs
// Serves the concept folder on a local port, checks for horizontal scroll
// and missing alt text, and writes four PNGs beside this file.
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.json': 'application/json' };
const server = createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p === '/') p = '/index.html';
    const file = join(root, normalize(p).replace(/^(\.\.[/\\])+/, ''));
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch { res.writeHead(404); res.end('not found'); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/`;
console.log('serving', base);

const browser = await chromium.launch();
async function shoot({ name, width, height, dsf, full }) {
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: dsf,
    reducedMotion: full ? 'reduce' : 'no-preference',
    isMobile: width < 700,
    hasTouch: width < 700,
  });
  const page = await ctx.newPage();
  await page.goto(base, { waitUntil: 'load' });
  await page.waitForTimeout(600);
  const check = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    overflow: document.documentElement.scrollWidth > window.innerWidth,
    imgsMissingAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).length,
    h1s: document.querySelectorAll('h1').length,
  }));
  console.log(name, JSON.stringify(check));
  if (full) {
    await page.evaluate(async () => {
      const step = Math.max(300, Math.floor(window.innerHeight * 0.8));
      for (let y = 0; y <= document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 300));
    });
  }
  await page.screenshot({ path: join(root, 'screens', name), fullPage: full });
  await ctx.close();
  return check;
}

const results = [];
results.push(await shoot({ name: 'desktop-first.png', width: 1440, height: 900, dsf: 1, full: false }));
results.push(await shoot({ name: 'desktop-full.png', width: 1440, height: 900, dsf: 1, full: true }));
results.push(await shoot({ name: 'mobile-first.png', width: 390, height: 844, dsf: 2, full: false }));
results.push(await shoot({ name: 'mobile-full.png', width: 390, height: 844, dsf: 1, full: true }));
// extra width checks, no screenshots kept
for (const w of [1024, 768]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(base, { waitUntil: 'load' });
  const c = await page.evaluate(() => ({ w: window.innerWidth, sw: document.documentElement.scrollWidth }));
  console.log('width check', JSON.stringify(c));
  results.push({ overflow: c.sw > c.w, imgsMissingAlt: 0, h1s: 1 });
  await ctx.close();
}
await browser.close();
server.close();
const bad = results.filter((r) => r.overflow || r.imgsMissingAlt > 0 || r.h1s !== 1);
console.log(bad.length ? 'CHECKS FAILED' : 'ALL CHECKS PASS');
process.exit(bad.length ? 1 : 0);
