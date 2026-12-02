// Evidence for the trail (docs/climb/, v3). Run against a local build:
//
//   pnpm build && node scripts/serve-local.mjs &
//   node scripts/trail-capture.mjs [base-url] [out-dir] [what] [prefix]   (prefix defaults to v3b-)
//
// what: "look" (a quick set), "video" (only the scroll-throughs) or "all" (the committed evidence set, the default).
// Playwright comes from the repository root.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const base = process.argv[2] || 'http://localhost:4330';
const out = path.resolve(process.argv[3] || 'docs/climb/evidence-v3');
const what = process.argv[4] || 'all';
const pre = process.argv[5] || 'v3b-';
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch(process.env.PW_EXE ? { executablePath: process.env.PW_EXE } : {});
const NOW = new Date('2026-12-02T17:30:00Z'); // Wednesday 10:30 am in Denver: open
const SIZES = { 1440: [1440, 900], 1024: [1024, 800], 390: [390, 844], 320: [320, 568] };

async function open(w, ctxOpts = {}) {
  const [width, height] = SIZES[w];
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: w < 700 ? 2 : 1, hasTouch: w < 700, isMobile: w < 700, ...ctxOpts });
  const page = await ctx.newPage();
  await page.clock.install({ time: NOW });
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  // Load the lazy photographs once, then go back to the top.
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 50)); } scrollTo({ top: 0, behavior: 'instant' }); });
  await page.waitForTimeout(400);
  return { ctx, page, height };
}
const to = async (page, y) => { await page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), y); await page.waitForTimeout(350); };

// Frames across the whole page.
for (const w of what === 'video' ? [] : [1440, 390]) {
  const { ctx, page, height } = await open(w);
  const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  for (const f of [0, 20, 40, 60, 80, 100]) {
    await to(page, (max * f) / 100);
    await page.screenshot({ path: `${out}/${pre}${w}-p${String(f).padStart(3, '0')}.png` });
  }
  // Each climb, with the marker part-way up it.
  const seams = await page.evaluate(() => [...document.querySelectorAll('.trail__probe')].map((p) => {
    const cs = getComputedStyle(p);
    const probe = document.createElement('div');
    probe.style.cssText = 'position:fixed;top:0;height:calc(var(--Lp) - var(--trail-cross) / 2)';
    p.appendChild(probe);
    const line = probe.getBoundingClientRect().height;
    probe.remove();
    return p.getBoundingClientRect().bottom + scrollY - line;
  }));
  for (const [i, y] of seams.entries()) {
    await to(page, Math.max(0, y));
    await page.screenshot({ path: `${out}/${pre}${w}-seam${i + 1}.png` });
  }
  console.log(w, 'page height', await page.evaluate(() => document.documentElement.scrollHeight), 'sideways', await page.evaluate(() => document.documentElement.scrollWidth - innerWidth));
  await ctx.close();
}
if (what === 'look') { await browser.close(); process.exit(0); }
if (what !== 'video') {

// Every section at four widths, as a still (reduced motion draws the whole trail).
for (const w of [1440, 1024, 390, 320]) {
  const { ctx, page } = await open(w, { reducedMotion: 'reduce' });
  await page.screenshot({ path: `${out}/${pre}${w}-full.png`, fullPage: true });
  if (w === 1440 || w === 390) {
    await page.locator('.home-neighbors').screenshot({ path: `${out}/${pre}after-${w}-neighbors.png` });
  }
  console.log(w, 'reduced: page height', await page.evaluate(() => document.documentElement.scrollHeight), 'sideways', await page.evaluate(() => document.documentElement.scrollWidth - innerWidth));
  await ctx.close();
}

// Reduced motion and no script, mid-page and at the end.
for (const w of [1440, 390]) {
  for (const [name, c] of [['reduced', { reducedMotion: 'reduce' }], ['nojs-reduced', { javaScriptEnabled: false, reducedMotion: 'reduce' }], ['nojs', { javaScriptEnabled: false }]]) {
    const [width, height] = SIZES[w];
    const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: w < 700 ? 2 : 1, ...c });
    const page = await ctx.newPage();
    await page.goto(base + '/', { waitUntil: 'networkidle' });
    const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    await page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), max * 0.45);
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${out}/${pre}${w}-${name}-mid.png` });
    await page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), max);
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${out}/${pre}${w}-${name}-end.png` });
    await ctx.close();
  }
}

}

// Scroll-through video (WebM).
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
