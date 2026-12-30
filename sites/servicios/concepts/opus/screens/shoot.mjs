// timeout 120 node screens/shoot.mjs [folder]
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import { serve } from './server.mjs';

const out = process.argv[2] ?? fileURLToPath(new URL('.', import.meta.url));
const extra = process.argv.includes('--extra');
const site = await serve();
const browser = await chromium.launch({ channel: 'chrome' });

async function open(width, height, { scale = 1, still = false } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: scale, reducedMotion: still ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage();
  await page.goto(site.url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  return page;
}
async function first(name, w, h, scale) {
  const page = await open(w, h, { scale });
  await page.screenshot({ path: `${out}/${name}.png` });
  await page.context().close();
}
async function full(name, w, h) {
  const page = await open(w, h, { still: true });
  await page.evaluate(async () => {
    for (const i of document.images) i.loading = 'eager';
    await Promise.all([...document.images].map((i) => i.decode()));
  });
  await page.screenshot({ path: `${out}/${name}.png`, fullPage: true });
  await page.context().close();
}

await first('desktop-first', 1440, 900);
await first('mobile-first', 390, 844, 2);
await first('tablet-first', 750, 900);
await full('desktop-full', 1440, 900);
await full('mobile-full', 390, 844);
if (extra) {
  await first('x-1280', 1280, 720);
  await first('x-1024', 1024, 768);
  await first('x-320', 320, 640, 2);
  await full('x-750-full', 750, 900);
  await full('x-1024-full', 1024, 768);
}

// Three frames through the signature motion: Clothes hands over to Counseling.
const page = await open(1440, 900);
const at = await page.evaluate(() => {
  const top = document.querySelector('#counseling').getBoundingClientRect().top + scrollY;
  return [top - 540, top - 205, top - 100];
});
for (let i = 0; i < at.length; i++) {
  await page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), at[i]);
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${out}/motion-${i + 1}.png` });
}
await browser.close();
site.close();
