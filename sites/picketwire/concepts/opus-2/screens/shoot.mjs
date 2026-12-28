// Run from the repo root: node sites/picketwire/concepts/opus-2/screens/shoot.mjs
// Full-page shots use reduced motion: the pinned wall would otherwise leave its scroll distance blank.
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = dirname(fileURLToPath(import.meta.url)), root = join(out, '..');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const server = createServer(async (q, s) => {
  try {
    const p = decodeURIComponent(new URL(q.url, 'http://x').pathname), f = join(root, p === '/' ? 'index.html' : p);
    const d = await readFile(f); s.writeHead(200, { 'content-type': types[extname(f)] ?? 'text/plain' }); s.end(d);
  } catch { s.writeHead(404); s.end(); }
}).listen(0);
const url = `http://127.0.0.1:${server.address().port}/`;
const browser = await chromium.launch({ channel: 'chrome' });
const desk = { viewport: { width: 1440, height: 900 } };
const phone = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
async function shot(name, opts, act, fullPage = false) {
  const ctx = await browser.newContext(opts), page = await ctx.newPage();
  page.setDefaultTimeout(8000);
  await page.goto(url); await page.waitForSelector('html.set'); await page.waitForTimeout(300);
  if (act) { await act(page); await page.waitForTimeout(1000); }
  await page.screenshot({ path: join(out, name), fullPage }); await ctx.close();
}
const to = q => page => page.evaluate(v => scrollTo(0, innerHeight * .62 * v), q);
const calm = o => ({ ...o, reducedMotion: 'reduce' });
await Promise.all([
  shot('desktop-first.png', desk),
  shot('desktop-full.png', calm(desk), null, true),
  shot('mobile-first.png', phone),
  shot('mobile-full.png', { ...calm(phone), deviceScaleFactor: 1 }, null, true),
  shot('state-1-title-opening.png', desk, to(.2)),
  shot('state-2-on-stage.png', desk, p => p.click('.door[data-show="les-miserables"]')),
  shot('state-3-what-2027-needs.png', desk, async p => { await to(5.6)(p); await p.waitForTimeout(700); await p.evaluate(() => document.querySelector('#needs').scrollIntoView()); }),
  shot('state-4-phone-tapped.png', phone, p => p.tap('.door[data-show="christmas-story"]')),
]);
await browser.close(); server.close();
