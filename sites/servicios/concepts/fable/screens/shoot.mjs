// Screenshots for the "Five doors" concept.
// Run from the repo root: timeout 180 node sites/servicios/concepts/fable/screens/shoot.mjs [--review]
import { chromium } from 'playwright';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { serve } from './serve.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const review = process.argv.includes('--review');
const out = (name) => path.join(review ? '/tmp/fable-s/review' : here, name);

const site = await serve();
const browser = await chromium.launch({ channel: 'chrome' });

async function open({ width, height, scale = 1, reduce = false }) {
  const context = await browser.newContext({
    viewport: { width, height }, deviceScaleFactor: scale, reducedMotion: reduce ? 'reduce' : 'no-preference',
  });
  const page = await context.newPage();
  await page.goto(site.url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  return { context, page };
}

// Lazy photos only load near the viewport, so walk the page once before a full-page capture.
async function loadAll(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
    await Promise.all([...document.images].map((img) => img.decode().catch(() => {})));
  });
  await page.waitForTimeout(200);
}

async function first(name, opts) {
  const { context, page } = await open(opts);
  await page.screenshot({ path: out(name) });
  await context.close();
}

async function full(name, opts) {
  const { context, page } = await open({ ...opts, reduce: true });
  await loadAll(page);
  await page.screenshot({ path: out(name), fullPage: true });
  await context.close();
}

await first('desktop-first.png', { width: 1440, height: 900 });
await first('tablet-first.png', { width: 750, height: 900 });
await first('mobile-first.png', { width: 390, height: 844, scale: 2 });
await full('desktop-full.png', { width: 1440, height: 900 });
await full('mobile-full.png', { width: 390, height: 844 });

// Three frames through the signature motion: the first door closed, half open, and open.
{
  const { context, page } = await open({ width: 1440, height: 900 });
  await loadAll(page);
  const top = await page.evaluate(() => {
    const door = document.querySelector('#main-office .door');
    return door.getBoundingClientRect().top + window.scrollY;
  });
  const frames = [top - 900 * 0.74, top - 900 * 0.42, top - 900 * 0.14];
  for (let i = 0; i < frames.length; i++) {
    await page.evaluate((y) => window.scrollTo(0, y), frames[i]);
    await page.waitForTimeout(250);
    await page.screenshot({ path: out(`motion-${i + 1}.png`) });
  }
  await context.close();
}

if (review) {
  await first('r-1280x720.png', { width: 1280, height: 720 });
  await first('r-1024x768.png', { width: 1024, height: 768 });
  await first('r-320x640.png', { width: 320, height: 640 });
  await full('r-750-full.png', { width: 750, height: 900 });
  await full('r-1024-full.png', { width: 1024, height: 768 });
}

await browser.close();
await site.close();
console.log('screenshots written to', review ? '/tmp/fable-s/review' : here);
