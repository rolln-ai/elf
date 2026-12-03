#!/usr/bin/env node
// v3 layout checks: no horizontal scroll at 195px (a 390px phone at 200% zoom)
// and 320px; on the home page every choice sits inside the first screen (above
// the call bar on phones); on /donate/ the "Continue to give" button does too;
// help pages use the night ground and tap targets in the house are >= 44px.
//   node scripts/check-v3-layout.mjs <base-url>
import { chromium } from 'playwright';
const base = (process.argv[2] || 'http://localhost:4347').replace(/\/$/, '');
const pages = ['/', '/help/in-danger/', '/help/safe-place/', '/help/talk/', '/im-experiencing-abuse/', '/someone-i-know-is-experiencing-abuse/', '/services/', '/what-is-dv/', '/donate/', '/in-kind-donations/', '/community-events-and-initiatives/', '/about/', '/contact-us/', '/careers/', '/resources/', '/news/', '/news/word-of-thanks/', '/es/', '/es/peligro/', '/es/lugar-seguro/', '/es/hablar/', '/es/ayudar/', '/browse-safely/', '/eoy-appeal/', '/search/'];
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
  const limit = async () => (w < 860 ? (await page.locator('.callbar').boundingBox()).y : h);
  await page.goto(base + '/donate/', { waitUntil: 'load' });
  const go = await page.locator('[data-go]').boundingBox();
  say(go && go.y + go.height <= (await limit()), `${w}x${h} donate: "Continue to give" bottom ${Math.round(go.y + go.height)} <= ${Math.round(await limit())}`);
  for (const p of ['/', '/es/']) {
    await page.goto(base + p, { waitUntil: 'load' });
    const last = await page.locator('.choices li:last-child a').boundingBox();
    say(last && last.y + last.height <= (await limit()), `${w}x${h} ${p}: last choice bottom ${Math.round(last.y + last.height)} <= ${Math.round(await limit())}`);
    const small = await page.locator('.choices a').evaluateAll((els) => els.filter((e) => e.getBoundingClientRect().height < 44).length);
    say(small === 0, `${w}x${h} ${p}: every choice is at least 44px tall`);
  }
  for (const p of ['/', '/help/in-danger/', '/help/safe-place/', '/help/talk/', '/someone-i-know-is-experiencing-abuse/', '/es/']) {
    await page.goto(base + p, { waitUntil: 'load' });
    const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    say(bg === 'rgb(27, 15, 33)', `${w}x${h} ${p}: night ground (${bg})`);
  }
  await page.close();
}
await browser.close();
process.exit(fail ? 1 : 0);
