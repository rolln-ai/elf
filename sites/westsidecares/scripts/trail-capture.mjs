// Evidence for the range and its trail (docs/climb/, v4). Run against a local build:
//
//   pnpm build && node scripts/serve-local.mjs &
//   node scripts/trail-capture.mjs [base-url] [out-dir] [what] [prefix]   (prefix defaults to v4-)
//
// what: "look" (frames only), "video" (only the scroll-throughs) or "all" (the committed evidence set, the default).
// BEFORE=<url> also captures Neighbors from that site as ${prefix}before-<width>-neighbors.png.
// Playwright comes from the repository root.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const base = process.argv[2] || 'http://localhost:4330';
const out = path.resolve(process.argv[3] || 'docs/climb/evidence-v4');
const what = process.argv[4] || 'all';
const pre = process.argv[5] || 'v4-';
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch(process.env.PW_EXE ? { executablePath: process.env.PW_EXE } : {});
const NOW = new Date('2026-12-02T17:30:00Z'); // Wednesday 10:30 am in Denver: open
const SIZES = { 1440: [1440, 900], 1024: [1024, 800], 390: [390, 844], 320: [320, 568] };

async function open(w, ctxOpts = {}) {
  const [width, height] = SIZES[w];
  const phone = w < 700;
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: phone ? 2 : 1, hasTouch: phone, isMobile: phone, ...ctxOpts });
  const page = await ctx.newPage();
  if (ctxOpts.javaScriptEnabled !== false) await page.clock.install({ time: NOW });
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  // Load the lazy photographs once, then go back to the top.
  // (Driven from here: page timers do not run when the page's script is off.)
  const total = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < total; y += 500) { await page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), y); await page.waitForTimeout(50); }
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(400);
  return { ctx, page, height };
}
const to = async (page, y) => { await page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), y); await page.waitForTimeout(350); };
const maxOf = (page) => page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
// Scroll so an element's top sits at a fraction of the screen height.
const yFor = (page, sel, at) => page.evaluate(([sel, at]) => document.querySelector(sel).getBoundingClientRect().top + scrollY - innerHeight * at, [sel, at]);

if (what !== 'video') {
  // Frames across the whole page, and the band while its trail draws.
  for (const w of [1440, 390]) {
    const { ctx, page } = await open(w);
    const max = await maxOf(page);
    for (const f of [0, 20, 40, 60, 80, 100]) {
      await to(page, (max * f) / 100);
      await page.screenshot({ path: `${out}/${pre}${w}-p${String(f).padStart(3, '0')}.png` });
    }
    // The band as it rises: entering, part-drawn, arrived (the band's top at 85%, 62% and 38% down the screen).
    for (const [name, at] of [['band-a', 0.85], ['band-b', 0.62], ['band-c', 0.38]]) {
      await to(page, Math.max(0, await yFor(page, '.band', at)));
      await page.screenshot({ path: `${out}/${pre}${w}-${name}.png` });
    }
    // Close-ups of the band's ridge and of the ending.
    await to(page, Math.max(0, await yFor(page, '.band', 0.38)));
    const band = await page.evaluate(() => { const r = document.querySelector('.range').getBoundingClientRect(); const a = document.querySelector('.band__inner').getBoundingClientRect(); return { x: 0, y: Math.max(0, r.top - 24), width: innerWidth, height: Math.min(innerHeight, a.top + 40) - Math.max(0, r.top - 24) }; });
    await page.screenshot({ path: `${out}/${pre}${w}-closeup-band.png`, clip: band });
    await to(page, max);
    const end = await page.evaluate(() => { const r = document.querySelector('.range-end').getBoundingClientRect(); return { top: r.top, bottom: r.bottom }; });
    if (end.top < 120) {
      // Phones: the footer is longer than the screen, so frame the ridge where it finishes drawing.
      await to(page, Math.max(0, await yFor(page, '.range-end', 0.5)));
    }
    const endClip = await page.evaluate(() => { const r = document.querySelector('.range-end').getBoundingClientRect(); const top = Math.max(0, r.top - 200); return { x: 0, y: top, width: innerWidth, height: Math.min(innerHeight - top, r.bottom - top + 120) }; });
    await page.screenshot({ path: `${out}/${pre}${w}-closeup-end.png`, clip: endClip });
    console.log(w, 'page height', await page.evaluate(() => document.documentElement.scrollHeight), 'sideways', await page.evaluate(() => document.documentElement.scrollWidth - innerWidth));
    await ctx.close();
  }
  if (what === 'look') { await browser.close(); process.exit(0); }

  // Whole page at four widths, as the still picture (reduced motion), and Neighbors.
  for (const w of [1440, 1024, 390, 320]) {
    const { ctx, page } = await open(w, { reducedMotion: 'reduce' });
    await page.screenshot({ path: `${out}/${pre}${w}-full.png`, fullPage: true });
    if (w === 1440 || w === 390) await page.locator('.home-neighbors').screenshot({ path: `${out}/${pre}${w}-neighbors.png` });
    console.log(w, 'still: page height', await page.evaluate(() => document.documentElement.scrollHeight), 'sideways', await page.evaluate(() => document.documentElement.scrollWidth - innerWidth));
    await ctx.close();
  }

  if (process.env.BEFORE) {
    for (const w of [1440, 390]) {
      const [width, height] = SIZES[w];
      const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: w < 700 ? 2 : 1, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      await page.goto(process.env.BEFORE + '/', { waitUntil: 'networkidle' });
      await page.locator('.home-neighbors').scrollIntoViewIfNeeded();
      await page.waitForTimeout(600);
      await page.locator('.home-neighbors').screenshot({ path: `${out}/${pre}before-${w}-neighbors.png` });
      await ctx.close();
    }
  }

  // Reduced motion, no script, and both: the band and the end.
  for (const w of [1440, 390]) {
    for (const [name, c] of [['reduced', { reducedMotion: 'reduce' }], ['nojs', { javaScriptEnabled: false }], ['nojs-reduced', { javaScriptEnabled: false, reducedMotion: 'reduce' }]]) {
      const { ctx, page } = await open(w, c);
      await to(page, Math.max(0, await yFor(page, '.band', 0.5)));
      await page.screenshot({ path: `${out}/${pre}${w}-${name}-band.png` });
      await to(page, Math.max(0, await yFor(page, '.range-end', 0.5)));
      await page.screenshot({ path: `${out}/${pre}${w}-${name}-end.png` });
      await ctx.close();
    }
  }
}

// Scroll-through video (WebM), top to bottom at an even pace.
for (const w of [1440, 390]) {
  const [width, height] = SIZES[w];
  const dir = path.join(out, `.video-${w}`);
  // The desktop video is recorded at two-thirds size to keep the file small.
  const ctx = await browser.newContext({ viewport: { width, height }, recordVideo: { dir, size: w > 700 ? { width: 960, height: 600 } : { width, height } } });
  const page = await ctx.newPage();
  await page.clock.install({ time: NOW });
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  await page.evaluate(
    () =>
      new Promise((done) => {
        const end = document.documentElement.scrollHeight - innerHeight;
        const D = 26000;
        let t0;
        const step = (t) => {
          t0 ??= t;
          const k = Math.min(1, (t - t0) / D);
          scrollTo({ top: end * k, behavior: 'instant' });
          k < 1 ? requestAnimationFrame(step) : done();
        };
        requestAnimationFrame(step);
      }),
  );
  await page.waitForTimeout(1200);
  await ctx.close();
  const f = fs.readdirSync(dir).find((n) => n.endsWith('.webm'));
  fs.renameSync(path.join(dir, f), `${out}/${pre}${w}-scroll.webm`);
  fs.rmSync(dir, { recursive: true });
}
await browser.close();
