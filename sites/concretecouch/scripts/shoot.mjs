// Screenshots for docs/evidence. Run the site first (node scripts/serve.mjs).
//   node scripts/shoot.mjs [base] [outDir] [path] [widths]
// For each width: the first screen and the full page with reduced motion, and
// (home page only) a few screens mid-scroll with motion on.
import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire(new URL('../../../package.json', import.meta.url));
const { chromium } = require('playwright');
const base = (process.argv[2] || 'http://localhost:41100').replace(/\/$/, '');
const out = process.argv[3] || 'docs/evidence';
const page0 = process.argv[4] || '/';
const widths = (process.argv[5] || '1440,390').split(',').map(Number);
const name = page0 === '/' ? 'home' : page0.replace(/^\//, '').replace(/\//g, '-');
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const settle = async (page) => {
  // scroll through once so lazy photos load, then go back to the top
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 600) { await page.evaluate((v) => scrollTo(0, v), y); await page.waitForTimeout(80); }
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(250);
};
for (const w of widths) {
  const height = w < 700 ? 844 : w < 1100 ? 1024 : 900;
  const still = await browser.newContext({ viewport: { width: w, height }, reducedMotion: 'reduce', deviceScaleFactor: w < 700 ? 2 : 1 });
  let page = await still.newPage();
  await page.goto(base + page0);
  await settle(page);
  await page.screenshot({ path: `${out}/${name}-${w}-first.jpg`, quality: 82 });
  // The phone dock is fixed to the bottom of the screen, so a full-page capture
  // would paint it once across the middle of the page. It is in the first-screen shot.
  await page.addStyleTag({ content: '.dock { display: none !important; }' });
  await page.screenshot({ path: `${out}/${name}-${w}-full.jpg`, quality: 78, fullPage: true });
  await still.close();
  if (page0 !== '/' || process.env.NO_MOTION) continue;
  const moving = await browser.newContext({ viewport: { width: w, height }, reducedMotion: 'no-preference', deviceScaleFactor: 1 });
  page = await moving.newPage();
  await page.goto(base + page0);
  await settle(page);
  const stops = { pile: ['.junk__track', 0.1], couch: ['.junk__track', 0.75], ways: ['.ways__body', 0.3], 'ways-later': ['.ways__body', 0.75], park: ['.park', 0.1], 'whats-on': ['.whatson', -0.5], close: ['.close', -0.4] };
  for (const [label, [sel, f]] of Object.entries(stops)) {
    const y = await page.evaluate(([s, k, vh]) => { const r = document.querySelector(s).getBoundingClientRect(); return scrollY + r.top + (k >= 0 ? (r.height - vh) * k : vh * k); }, [sel, f, height]);
    await page.evaluate((v) => scrollTo(0, v), Math.max(0, y));
    await page.waitForTimeout(350);
    await page.screenshot({ path: `${out}/${name}-${w}-motion-${label}.jpg`, quality: 80 });
  }
  await moving.close();
}
await browser.close();
console.log('screenshots in ' + out);
