// Evidence for the climb (docs/climb/): frames at five points of the scroll,
// reduced motion, no script, keyboard focus, hover, 200% zoom, and a
// scroll-through video. Run against a local build:
//
//   pnpm build && node scripts/serve-local.mjs &
//   node scripts/climb-capture.mjs [base-url] [out-dir] [prefix]   (prefix defaults to climb-)
//
// Playwright comes from the repository root. PW_EXE may name a Chromium binary.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const base = process.argv[2] || 'http://localhost:4330';
const out = path.resolve(process.argv[3] || 'docs/climb/evidence');
fs.mkdirSync(out, { recursive: true });
const pre = process.argv[4] || 'climb-';
const browser = await chromium.launch(process.env.PW_EXE ? { executablePath: process.env.PW_EXE } : {});
const NOW = new Date('2026-12-02T17:30:00Z'); // Wednesday 10:30 am in Denver: open
const SIZES = { 1440: [1440, 900], 390: [390, 844], 320: [320, 568] };

async function open(w, opts = {}) {
  const [width, height] = SIZES[w];
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: opts.dsf ?? 1, hasTouch: w < 700, isMobile: w < 700, ...opts.ctx });
  const page = await ctx.newPage();
  await page.clock.install({ time: NOW });
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  return { ctx, page, height };
}
// Scroll so the climb is at progress f (0 to 1), the same mapping as src/scripts/climb.ts.
async function at(page, height, f) {
  await page.evaluate(
    ([f, vh]) => {
      const top = document.querySelector('.climb__front').getBoundingClientRect().top + scrollY;
      const from = Math.min(vh * 0.97, top);
      const span = Math.max(120, Math.min(vh * (innerWidth < 700 ? 0.8 : 0.56), from - vh * 0.12));
      scrollTo({ top: Math.max(0, top - (from - span * f)), behavior: 'instant' });
    },
    [f, height],
  );
  await page.waitForTimeout(1100);
}

for (const w of [1440, 390]) {
  const { ctx, page, height } = await open(w, { dsf: w === 390 ? 2 : 1 });
  for (const f of [0, 25, 50, 75, 100]) {
    await at(page, height, f / 100);
    await page.screenshot({ path: `${out}/${pre}${w}-f${String(f).padStart(2, '0')}.png` });
  }
  await ctx.close();
}

// Reduced motion and no script: the still picture, wherever the page is scrolled.
for (const w of [1440, 390]) {
  for (const [name, c] of [['reduced', { reducedMotion: 'reduce' }], ['nojs', { javaScriptEnabled: false }]]) {
    const { ctx, page, height } = await open(w, { dsf: w === 390 ? 2 : 1, ctx: c });
    await at(page, height, 0.3);
    await page.screenshot({ path: `${out}/${pre}${w}-${name}.png` });
    await ctx.close();
  }
}

// The arrival, close up: walking at 90%, then arrived.
for (const w of [1440, 390]) {
  const { ctx, page, height } = await open(w, { dsf: 2 });
  for (const [f, name] of [[0.9, 'walking'], [1, 'arrived']]) {
    await at(page, height, f);
    const clip = await page.evaluate(() => { const r = document.querySelector('.climb__walkers').getBoundingClientRect(); const W = Math.min(innerWidth, 420); const x = Math.max(0, Math.min(innerWidth - W, r.left - W / 2)); return { x, y: r.top - 130, width: W, height: 190 }; });
    await page.screenshot({ path: `${out}/${pre}${w}-${name}.png`, clip });
  }
  await ctx.close();
}

// A tall, wide monitor that shows the ridge without scrolling: the walk still starts at the trailhead.
{
  const ctx = await browser.newContext({ viewport: { width: 1920, height: 1400 } });
  const page = await ctx.newPage();
  await page.clock.install({ time: NOW });
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${out}/${pre}1920x1400-top.png` });
  await ctx.close();
}

// 320 wide.
{
  const { ctx, page, height } = await open(320, { dsf: 2 });
  await at(page, height, 1);
  await page.screenshot({ path: `${out}/${pre}320-f100.png` });
  const wide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  console.log('320 sideways scroll px:', wide);
  const b = await page.evaluate(() => [...document.querySelectorAll('.climb__board')].map((e) => e.getBoundingClientRect()).map((r) => [Math.round(r.left), Math.round(r.right)]));
  console.log('320 board edges:', JSON.stringify(b));
  await ctx.close();
}

// Keyboard focus on a signpost, then hover on another.
{
  const { ctx, page, height } = await open(1440, { dsf: 2 });
  await at(page, height, 1);
  await page.locator('.climb__sign').first().focus();
  // :focus-visible needs a key press, so step back and forward with the keyboard.
  await page.keyboard.press('Tab');
  await page.keyboard.press('Shift+Tab');
  const box = async () => page.evaluate(() => { const r = document.querySelector('.climb').getBoundingClientRect(); return { x: 320, y: Math.max(0, r.top - 16), width: 1120, height: r.height + 40 }; });
  await page.waitForTimeout(300);
  console.log('focused:', await page.evaluate(() => document.activeElement?.textContent?.trim()));
  await page.screenshot({ path: `${out}/${pre}1440-focus.png`, clip: await box() });
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  console.log('two tabs on:', await page.evaluate(() => document.activeElement?.textContent?.trim()));
  await page.evaluate(() => document.activeElement?.blur());
  await page.locator('.climb__sign').nth(1).hover();
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${out}/${pre}1440-hover.png`, clip: await box() });
  await ctx.close();
}
{
  const { ctx, page, height } = await open(390, { dsf: 2 });
  await at(page, height, 1);
  await page.locator('.climb__sign').first().focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Shift+Tab');
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${out}/${pre}390-focus.png` });
  const sizes = await page.evaluate(() => [...document.querySelectorAll('.climb__sign')].map((a) => { const r = a.getBoundingClientRect(); return `${a.textContent.trim()} ${Math.round(r.width)}x${Math.round(r.height)}`; }));
  console.log('tap targets at 390:', sizes.join(', '));
  await ctx.close();
}

// Scroll-through video (WebM from Playwright; convert with ffmpeg afterwards).
for (const w of [1440, 390]) {
  const [width, height] = SIZES[w];
  const dir = path.join(out, `.video-${w}`);
  const ctx = await browser.newContext({ viewport: { width, height }, recordVideo: { dir, size: { width, height } } });
  const page = await ctx.newPage();
  await page.clock.install({ time: NOW });
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  const end = await page.evaluate((vh) => document.querySelector('.climb__front').getBoundingClientRect().top + scrollY - vh * 0.2, height);
  await page.evaluate(
    (end) =>
      new Promise((done) => {
        const t0 = performance.now();
        const D = 6500;
        const step = (t) => {
          const k = Math.min(1, (t - t0) / D);
          const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
          scrollTo({ top: end * e, behavior: 'instant' });
          k < 1 ? requestAnimationFrame(step) : done();
        };
        requestAnimationFrame(step);
      }),
    end,
  );
  await page.waitForTimeout(1200);
  await ctx.close();
  const f = fs.readdirSync(dir).find((n) => n.endsWith('.webm'));
  fs.renameSync(path.join(dir, f), `${out}/${pre}${w}-scroll.webm`);
  fs.rmSync(dir, { recursive: true });
}
await browser.close();
