#!/usr/bin/env node
// Evidence shots for the v2 design-review fixes (docs/v2/design-review-v2.md).
//   node scripts/shoot-v2-fixes.mjs <base-url> <out-dir>
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const base = (process.argv[2] || 'http://localhost:4343').replace(/\/$/, '');
const out = resolve(process.argv[3] || 'docs/v2/fix-evidence');
mkdirSync(out, { recursive: true });
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM ? {} : { channel: 'chrome' });
const shots = [
  // name, path, width, height, scheme, fullPage
  ['fix01-home-1440-first', '/', 1440, 900, 'light', false],
  ['fix02-help-1440-first', '/im-experiencing-abuse/', 1440, 900, 'light', false],
  ['fix02-donate-1440-first', '/donate/', 1440, 900, 'light', false],
  ['fix03-home-390-dark-first', '/', 390, 844, 'dark', false],
  ['fix03-home-390-light-first', '/', 390, 844, 'light', false],
  ['fix05-home-1440-full', '/', 1440, 900, 'light', true],
  ['fix05-home-390-full', '/', 390, 844, 'light', true],
  ['fix06-home-320-first', '/', 320, 640, 'light', false],
  ['fix07-home-1440-dark-first', '/', 1440, 900, 'dark', false],
  ['fix09-es-1440-first', '/es/', 1440, 900, 'light', false],
  ['fix10-contact-1440-full', '/contact-us/', 1440, 900, 'light', true],
  ['fix10-appeal-1440-full', '/eoy-appeal/', 1440, 900, 'light', true],
  ['fix11-home-zoom200-first', '/', 720, 450, 'light', false],
  ['fix13-home-360-first', '/', 360, 740, 'light', false],
  ['fix14-careers-1440-first', '/careers/', 1440, 900, 'light', false],
  ['news-index-1440-full', '/news/', 1440, 900, 'light', true],
  ['news-post-no-cover-1440-first', '/news/steady-survivor-support-at-safehouse-denver/', 1440, 900, 'light', false],
];
for (const [name, path, w, h, scheme, full] of shots) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, colorScheme: scheme, isMobile: w < 500, hasTouch: w < 500 });
  const page = await ctx.newPage();
  await page.goto(base + path, { waitUntil: 'networkidle' });
  if (full) {
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
      window.scrollTo(0, 0);
    });
  }
  await page.screenshot({ path: join(out, `${name}.${full ? 'jpg' : 'png'}`), fullPage: full, ...(full ? { type: 'jpeg', quality: 70 } : {}) });
  await ctx.close();
}
// 4: quick exit focused, on the dark strip and scrolled over white
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(base + '/services/', { waitUntil: 'networkidle' });
  await page.locator('#quick-exit').focus();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Tab');
  await page.screenshot({ path: join(out, 'fix04-quick-exit-focus-top.png'), clip: { x: 840, y: 0, width: 600, height: 120 } });
  await page.evaluate(() => window.scrollTo(0, 900));
  await page.screenshot({ path: join(out, 'fix04-quick-exit-focus-scrolled.png'), clip: { x: 840, y: 0, width: 600, height: 120 } });
  await ctx.close();
}
// header gutters at phone widths, both schemes
for (const scheme of ['light', 'dark']) {
  for (const w of [320, 360, 375, 390, 412]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 800 }, colorScheme: scheme });
    const page = await ctx.newPage();
    await page.goto(base + '/', { waitUntil: 'load' });
    const g = await page.evaluate(() => {
      const logo = document.querySelector('.site-header__logo').getBoundingClientRect();
      const menu = document.querySelector('.site-menu summary').getBoundingClientRect();
      return { left: Math.round(logo.left), right: Math.round(document.documentElement.clientWidth - menu.right) };
    });
    console.log(`${g.left >= 19 && g.right >= 19 ? 'ok  ' : 'FAIL'} header gutters ${scheme} ${w}px: left ${g.left}px, right ${g.right}px`);
    await ctx.close();
  }
}
await browser.close();
console.log('shots in', out);
