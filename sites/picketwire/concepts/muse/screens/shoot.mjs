// Screenshots for the muse concept. Run from the repo root:
//   node sites/picketwire/concepts/muse/screens/shoot.mjs
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const dir = path.dirname(fileURLToPath(import.meta.url));
const pageUrl = 'file://' + path.join(dir, '..', 'index.html');

async function settle(page) {
  await page.evaluate(async () => {
    const step = Math.max(300, window.innerHeight * 0.8);
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 300));
  });
}

const browser = await chromium.launch({ channel: 'chrome' });

async function shoot(name, opts, full) {
  const context = await browser.newContext({
    viewport: opts.viewport,
    deviceScaleFactor: opts.dsf || 1,
    reducedMotion: full ? 'reduce' : 'no-preference',
    isMobile: !!opts.mobile,
    hasTouch: !!opts.mobile,
  });
  const page = await context.newPage();
  await page.goto(pageUrl, { waitUntil: 'load' });
  await page.waitForTimeout(600);
  if (full) await settle(page);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth
  );
  console.log(name, 'overflow:', overflow);
  await page.screenshot({ path: path.join(dir, name), fullPage: full });
  await context.close();
}

await shoot('desktop-first.png', { viewport: { width: 1440, height: 900 } }, false);
await shoot('desktop-full.png', { viewport: { width: 1440, height: 900 } }, true);
await shoot('mobile-first.png', { viewport: { width: 390, height: 844 }, dsf: 2, mobile: true }, false);
await shoot('mobile-full.png', { viewport: { width: 390, height: 844 }, mobile: true }, true);

// Extra checks (not committed as deliverables, printed only)
for (const w of [1440, 1280, 1024, 768, 750, 390]) {
  const context = await browser.newContext({ viewport: { width: w, height: 900 } });
  const page = await context.newPage();
  await page.goto(pageUrl, { waitUntil: 'load' });
  const ok = await page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth
  );
  console.log('width', w, 'no horizontal scroll:', ok);
  await context.close();
}

await browser.close();
console.log('done');
