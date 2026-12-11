// Screenshots for docs/evidence. Run the site first (node scripts/serve.mjs).
//   node scripts/shoot.mjs [base] [outDir] [path] [widths] [--forced] [--more] [--cvd deuteranopia|protanopia|tritanopia] [--motion]
// For each width: the first screen and the full page with reduced motion.
// --motion adds mid-scroll frames of the home page with motion on.
// --forced uses forced colors, --more uses prefers-contrast: more, and --cvd
// lays a color-vision filter over the page (see scripts/cvd.mjs).
import { createRequire } from 'node:module';
import fs from 'node:fs';
import { cvdFilter } from './cvd.mjs';
const require = createRequire(new URL('../../../package.json', import.meta.url));
const { chromium } = require('playwright');
const args = process.argv.slice(2);
const flag = (n) => { const i = args.indexOf(n); if (i < 0) return false; args.splice(i, 1); return true; };
const opt = (n) => { const i = args.indexOf(n); if (i < 0) return null; return args.splice(i, 2)[1]; };
const forced = flag('--forced'), more = flag('--more'), motion = flag('--motion'), cvd = opt('--cvd');
const base = (args[0] || 'http://localhost:41110').replace(/\/$/, '');
const out = args[1] || 'docs/evidence';
const page0 = args[2] || '/';
const widths = (args[3] || '1440,390').split(',').map(Number);
const name = (page0 === '/' ? 'home' : page0.replace(/^\/|\/$/g, '').replace(/\//g, '-')) + (forced ? '-forced-colors' : '') + (more ? '-more-contrast' : '') + (cvd ? `-${cvd}` : '');
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const settle = async (page) => {
  // scroll through once so lazy photos load, then go back to the top
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 600) { await page.evaluate((v) => scrollTo(0, v), y); await page.waitForTimeout(80); }
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => document.fonts.ready);
  if (cvd) await page.evaluate(cvdFilter, cvd);
  await page.waitForTimeout(250);
};
for (const w of widths) {
  const height = w < 700 ? 844 : w < 1100 ? 1024 : 900;
  const still = await browser.newContext({ viewport: { width: w, height }, reducedMotion: 'reduce', deviceScaleFactor: w < 700 && !forced ? 2 : 1, timezoneId: 'America/Denver', ...(forced ? { forcedColors: 'active' } : {}), ...(more ? { contrast: 'more' } : {}) });
  let page = await still.newPage();
  await page.goto(base + page0);
  await settle(page);
  await page.screenshot({ path: `${out}/${name}-${w}-first.jpg`, quality: 82 });
  // The phone dock is fixed to the bottom of the screen, so a full-page capture
  // would paint it across the middle of the page. It is in the first-screen shot.
  await page.addStyleTag({ content: '.dock { display: none !important; }' });
  if (forced) {
    // Chrome drops forced-colors painting in a beyond-the-viewport capture, so
    // make the window as tall as the page and capture the window instead.
    const tall = await page.evaluate(() => document.documentElement.scrollHeight);
    await page.setViewportSize({ width: w, height: Math.min(tall, 16000) });
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${out}/${name}-${w}-full.jpg`, quality: 76 });
  } else await page.screenshot({ path: `${out}/${name}-${w}-full.jpg`, quality: 76, fullPage: true });
  await still.close();
  if (!motion) continue;
  const moving = await browser.newContext({ viewport: { width: w, height }, reducedMotion: 'no-preference', deviceScaleFactor: 1, timezoneId: 'America/Denver' });
  page = await moving.newPage();
  await page.goto(base + page0);
  await settle(page);
  // where each scroll-tied motion is partway through
  const stops = { light: ['.daybreak', 0.86], goal: ['.goal-line', 0.8], 'day-doors': ['.day-door', 0.62], 'work-doors': ['.work-door', 0.62] };
  for (const [label, [sel, f]] of Object.entries(stops)) {
    const el = await page.$(sel);
    if (!el) continue;
    // put the element's top at fraction f of the viewport height
    const y = await page.evaluate(([s, k, vh]) => scrollY + document.querySelector(s).getBoundingClientRect().top - vh * k, [sel, f, height]);
    await page.evaluate((v) => scrollTo(0, v), Math.max(0, y));
    await page.waitForTimeout(350);
    await page.screenshot({ path: `${out}/${name}-${w}-motion-${label}.jpg`, quality: 80 });
  }
  await moving.close();
}
await browser.close();
console.log(`screenshots in ${out}: ${name}`);
