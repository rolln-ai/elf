#!/usr/bin/env node
// v2 layout checks: no horizontal scroll at 195px (a 390px phone at 200% zoom)
// and 320px, and the donate button and home Call button inside the first screen.
//   node scripts/check-v2-layout.mjs <base-url>
import { chromium } from 'playwright';
const base = (process.argv[2] || 'http://localhost:4343').replace(/\/$/, '');
const pages = ['/', '/im-experiencing-abuse/', '/someone-i-know-is-experiencing-abuse/', '/services/', '/what-is-dv/', '/donate/', '/in-kind-donations/', '/community-events-and-initiatives/', '/about/', '/contact-us/', '/careers/', '/resources/', '/news/', '/news/word-of-thanks/', '/es/', '/browse-safely/', '/eoy-appeal/'];
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM ? {} : { channel: 'chrome' });
let fail = 0;
const say = (ok, msg) => {
  if (!ok) fail++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`);
};
for (const w of [195, 320]) {
  const page = await browser.newPage({ viewport: { width: w, height: 700 } });
  const bad = [];
  for (const p of pages) {
    await page.goto(base + p, { waitUntil: 'load' });
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (over > 0) bad.push(`${p} (+${over}px)`);
  }
  say(bad.length === 0, `${w}px: no horizontal scroll on ${pages.length} pages${bad.length ? ': ' + bad.join(', ') : ''}`);
  await page.close();
}
for (const [w, h] of [[1440, 900], [390, 844]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.goto(base + '/donate/', { waitUntil: 'load' });
  const go = await page.locator('[data-go]').boundingBox();
  const bar = w < 860 ? await page.locator('.callbar').boundingBox() : null;
  const limit = bar ? bar.y : h;
  say(go && go.y + go.height <= limit, `${w}x${h} donate: "Continue to give" bottom ${Math.round(go.y + go.height)} <= ${Math.round(limit)}`);
  await page.goto(base + '/', { waitUntil: 'load' });
  const num = await page.locator('.call-panel__num').boundingBox();
  say(num && num.y + num.height <= (w < 860 ? h - 72 : h), `${w}x${h} home: crisis number bottom ${Math.round(num.y + num.height)} inside first screen`);
  const img = await page.locator('.hero img').evaluate((el) => ({ src: el.currentSrc, ok: el.complete && el.naturalWidth > 0 }));
  say(img.ok, `${w}x${h} home: hero loaded ${img.src.split('/').pop().slice(0, 60)}`);
  await page.close();
}
await browser.close();
process.exit(fail ? 1 : 0);
