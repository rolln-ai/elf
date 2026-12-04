// Records a scroll-through of the home page as a .webm, to show the motion:
// the hero arriving, button and door hovers, sections revealing, the impact
// figures counting, the give chooser, story cards.
//   node scripts/motion-video.mjs <base> <out.webm> [reduced]
// Pass "reduced" as the third argument to record with prefers-reduced-motion.
// Playwright writes .webm; convert with: ffmpeg -i in.webm -c:v libx264 -pix_fmt yuv420p -crf 20 out.mp4
import { createRequire } from 'node:module';
import { resolve, dirname } from 'node:path';
import { mkdirSync, renameSync, rmSync } from 'node:fs';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const [base, outArg, mode] = process.argv.slice(2);
const out = resolve(outArg); const tmp = resolve(dirname(out), '.video-tmp');
mkdirSync(tmp, { recursive: true });
const W = 1280, H = 800;
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: W, height: H }, recordVideo: { dir: tmp, size: { width: W, height: H } }, reducedMotion: mode === 'reduced' ? 'reduce' : 'no-preference' });
const p = await ctx.newPage();
// Playwright's video has no pointer, so draw one that follows the mouse.
await p.addInitScript(() => {
  addEventListener('DOMContentLoaded', () => {
    const c = document.createElement('div');
    c.style.cssText = 'position:fixed;z-index:99999;left:0;top:0;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:rgba(2,211,201,.55);border:2px solid #fff;box-shadow:0 0 0 1px rgba(12,51,73,.5);pointer-events:none;transform:translate(-50px,-50px)';
    document.body.appendChild(c);
    addEventListener('mousemove', (e) => { c.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; }, true);
  });
});
const wait = (ms) => p.waitForTimeout(ms);
const glide = async (x, y) => { await p.mouse.move(x, y, { steps: 18 }); };
const over = async (sel, hold = 700) => {
  const box = await p.locator(sel).first().boundingBox();
  if (!box) return;
  await glide(box.x + box.width / 2, box.y + box.height / 2); await wait(hold);
};
const scrollTo = async (sel, offset = 110) => {
  const y = await p.evaluate(([s, o]) => document.querySelector(s).getBoundingClientRect().top + scrollY - o, [sel, offset]);
  const from = await p.evaluate(() => scrollY);
  const steps = Math.max(20, Math.round(Math.abs(y - from) / 26));
  for (let i = 1; i <= steps; i++) { const k = i / steps; const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; await p.evaluate((v) => scrollTo(0, v), from + (y - from) * e); await wait(16); }
};
await p.goto(base + '/', { waitUntil: 'load' });
await glide(640, 420);
await wait(2600);                                   // the hero arrives
await over('.hero .btn--help', 800); await over('.hero .btn--give', 800); await over('.hero .cta-link', 700);
await over('.hd__nav a:nth-child(2)', 600); await over('.hd__cta .btn--give', 700);
await scrollTo('.doors', 150); await wait(900);     // the three doors
for (const n of [1, 2, 3]) await over(`.door:nth-child(${n}) .door__media`, 900);
await scrollTo('#impact', 84); await wait(3000);    // figures count, the mark draws
await scrollTo('.impact__ledger', 140); await wait(1800);
await scrollTo('#now-title', 150); await wait(900); await over('.video__play', 900);
await scrollTo('#services-title', 150); await wait(900); await over('.service:nth-child(1) .service__img', 700); await over('.service:nth-child(2) .service__btn', 700);
await scrollTo('.give', 96); await wait(1100);      // the chooser thumb slides
await p.locator('.seg--2 label').nth(1).click(); await wait(900);
await p.locator('.seg--4 label').nth(2).click(); await wait(900);
await p.locator('.seg--4 label').nth(0).click(); await wait(800);
await p.locator('.seg--2 label').nth(0).click(); await wait(800);
await over('[data-give-btn]', 900);
await scrollTo('.story', 110); await wait(1300);
await scrollTo('#stories-title', 150); await wait(900);
for (const n of [1, 2]) await over(`.cards3 .scard:nth-child(${n})`, 800);
await scrollTo('.visit', 110); await wait(1200);
await scrollTo('.ft', 300); await wait(1500);
const video = p.video();
await ctx.close();
renameSync(await video.path(), out);
rmSync(tmp, { recursive: true, force: true });
await b.close();
console.log('wrote', out);
