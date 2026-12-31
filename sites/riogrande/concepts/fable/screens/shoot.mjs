// Screenshots for "The repair record".
// Run from the repo root: timeout 180 node sites/riogrande/concepts/fable/screens/shoot.mjs [--review]
import { chromium } from 'playwright';
import path from 'node:path';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { serve } from './serve.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const review = process.argv.includes('--review');
const reviewDir = '/tmp/rg-fable/review';
if (review) mkdirSync(reviewDir, { recursive: true });
const out = (name) => path.join(review ? reviewDir : here, name);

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
    for (let y = 0; y < document.documentElement.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
    await Promise.all([...document.images].map((img) => img.decode().catch(() => {})));
  });
  await page.waitForTimeout(250);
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

// Three frames through the signature motion: the pair as the wipe starts, halfway, and nearly done.
async function motion(prefix, opts) {
  const { context, page } = await open(opts);
  await loadAll(page);
  const { top, height } = await page.evaluate(() => {
    const r = document.querySelector('.heal').getBoundingClientRect();
    return { top: r.top + window.scrollY, height: r.height };
  });
  // The wipe runs from 20% to 52% of the pair's trip across the screen.
  const trip = opts.height + height;
  const at = (p) => top - opts.height + trip * p;
  const frames = [at(0.25), at(0.36), at(0.47)];
  for (let i = 0; i < frames.length; i++) {
    await page.evaluate((y) => window.scrollTo(0, y), frames[i]);
    await page.waitForTimeout(300);
    await page.screenshot({ path: out(`${prefix}-${i + 1}.png`) });
  }
  await context.close();
}

await first('desktop-first.png', { width: 1440, height: 900 });
await first('tablet-first.png', { width: 750, height: 900 });
await first('mobile-first.png', { width: 390, height: 844, scale: 2 });
await full('desktop-full.png', { width: 1440, height: 900 });
await full('mobile-full.png', { width: 390, height: 844 });
await motion('motion', { width: 1440, height: 900 });

if (review) {
  await first('r-1280x720.png', { width: 1280, height: 720 });
  await first('r-1024x768.png', { width: 1024, height: 768 });
  await first('r-768x1024.png', { width: 768, height: 1024 });
  await first('r-320x640.png', { width: 320, height: 640 });
  await full('r-750-full.png', { width: 750, height: 900 });
  await full('r-1024-full.png', { width: 1024, height: 768 });
  await motion('r-motion-750', { width: 750, height: 900 });
  await motion('r-motion-390', { width: 390, height: 844 });
}

await browser.close();
await site.close();
console.log('screenshots written to', review ? reviewDir : here);
