// Scroll trace for the climb (docs/climb/perf.md): long tasks, layout shift
// and frame pacing during a scripted scroll from the top of the home page to
// past the mountain band, phone profile, CPU slowed 4x.
//
//   node scripts/climb-perf.mjs http://localhost:4331 http://localhost:4332
import { chromium } from 'playwright';

const browser = await chromium.launch(process.env.PW_EXE ? { executablePath: process.env.PW_EXE } : {});
for (const base of process.argv.slice(2)) {
  const runs = [];
  for (let i = 0; i < 3; i++) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const page = await ctx.newPage();
    const cdp = await ctx.newCDPSession(page);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await page.addInitScript(() => {
      window.__long = [];
      window.__cls = 0;
      new PerformanceObserver((l) => l.getEntries().forEach((e) => window.__long.push(Math.round(e.duration)))).observe({ type: 'longtask', buffered: true });
      new PerformanceObserver((l) => l.getEntries().forEach((e) => !e.hadRecentInput && (window.__cls += e.value))).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto(base + '/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);
    const load = await page.evaluate(() => ({ long: window.__long.slice(), cls: window.__cls }));
    const r = await page.evaluate(
      () =>
        new Promise((done) => {
          const band = document.querySelector('.band');
          const end = band.getBoundingClientRect().bottom + scrollY;
          const before = window.__long.length;
          const gaps = [];
          let last = performance.now();
          const t0 = last;
          const D = 5000;
          const step = (t) => {
            gaps.push(t - last);
            last = t;
            const k = Math.min(1, (t - t0) / D);
            scrollTo({ top: end * k, behavior: 'instant' });
            if (k < 1) requestAnimationFrame(step);
            else
              setTimeout(() => {
                gaps.sort((a, b) => a - b);
                done({ long: window.__long.slice(before), cls: window.__cls, frames: gaps.length, p95: Math.round(gaps[Math.floor(gaps.length * 0.95)] * 10) / 10, max: Math.round(gaps[gaps.length - 1] * 10) / 10 });
              }, 600);
          };
          requestAnimationFrame(step);
        }),
    );
    runs.push({ loadLongTasks: load.long.length, scrollLongTasks: r.long.length, longest: Math.max(0, ...r.long), clsTotal: Number(r.cls.toFixed(4)), frames: r.frames, p95FrameMs: r.p95, maxFrameMs: r.max });
    await ctx.close();
  }
  console.log(base, JSON.stringify(runs));
}
await browser.close();
