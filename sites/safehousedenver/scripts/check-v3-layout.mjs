#!/usr/bin/env node
// v3 layout checks: no horizontal scroll at 195px (a 390px phone at 200% zoom)
// and 320px; on the home page every choice and the amber call sit inside the
// first screen (above the call bar on phones); on /donate/ "Continue to give"
// does too; help pages use the night ground; rows in the house are >= 44px;
// at 195x422 the crisis line and h1 are in the first screen on every page; on
// a phone on its side a choice shows; the roof keeps the logo's pitch.
//   node scripts/check-v3-layout.mjs <base-url>
import { chromium } from 'playwright';
const base = (process.argv[2] || 'http://localhost:4347').replace(/\/$/, '');
const pages = ['/', '/help/in-danger/', '/help/safe-place/', '/im-experiencing-abuse/', '/someone-i-know-is-experiencing-abuse/', '/services/', '/what-is-dv/', '/donate/', '/in-kind-donations/', '/community-events-and-initiatives/', '/about/', '/contact-us/', '/careers/', '/resources/', '/news/', '/news/word-of-thanks/', '/es/', '/es/peligro/', '/es/lugar-seguro/', '/es/hablar/', '/es/ayudar/', '/browse-safely/', '/eoy-appeal/', '/search/'];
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
    const last = await page.locator('.triage .house__call').boundingBox();
    say(last && last.y + last.height <= (await limit()), `${w}x${h} ${p}: all choices and the amber call, bottom ${Math.round(last.y + last.height)} <= ${Math.round(await limit())}`);
    const small = await page.locator('.triage .choices a, .triage .house__call').evaluateAll((els) => els.filter((e) => e.getBoundingClientRect().height < 44).length);
    say(small === 0, `${w}x${h} ${p}: every choice is at least 44px tall`);
  }
  for (const p of ['/', '/help/in-danger/', '/help/safe-place/', '/someone-i-know-is-experiencing-abuse/', '/es/']) {
    await page.goto(base + p, { waitUntil: 'load' });
    const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    say(bg === 'rgb(27, 15, 33)', `${w}x${h} ${p}: night ground (${bg})`);
  }
  await page.close();
}
// 200% zoom on a phone (195x422): the crisis line and the page's h1 are both
// inside the first screen on every page (design review v3, finding 1).
{
  const page = await browser.newPage({ viewport: { width: 195, height: 422 } });
  const bad = [];
  for (const p of pages) {
    await page.goto(base + p, { waitUntil: 'load' });
    const r = await page.evaluate(() => {
      const inView = (el) => { const b = el.getBoundingClientRect(); return b.width > 0 && b.top >= 0 && b.bottom <= innerHeight; };
      const tel = [...document.querySelectorAll('a[href="tel:+13033189989"]')].some(inView);
      const h1 = document.querySelector('h1');
      const bar = document.querySelector('.callbar').getBoundingClientRect();
      return { tel, h1: h1 ? h1.getBoundingClientRect().top < bar.top : false, h1top: h1 ? Math.round(h1.getBoundingClientRect().top) : -1 };
    });
    if (!r.tel || !r.h1) bad.push(`${p} (tel ${r.tel}, h1 top ${r.h1top})`);
  }
  say(bad.length === 0, `195x422 (phone at 200%): crisis line and h1 in the first screen on ${pages.length} pages${bad.length ? ': ' + bad.join(', ') : ''}`);
  await page.close();
}
// A phone on its side (844x390): a choice and the crisis line show on the first screen.
{
  const page = await browser.newPage({ viewport: { width: 844, height: 390 } });
  for (const p of ['/', '/es/']) {
    await page.goto(base + p, { waitUntil: 'load' });
    const r = await page.evaluate(() => {
      const bar = document.querySelector('.callbar').getBoundingClientRect();
      const limit = bar.height ? bar.top : innerHeight;
      const first = document.querySelector('.triage .choices a').getBoundingClientRect();
      const tel = [...document.querySelectorAll('a[href="tel:+13033189989"]')].some((a) => { const b = a.getBoundingClientRect(); return b.width > 0 && b.top >= 0 && b.bottom <= innerHeight; });
      return { ok: first.bottom <= limit, bottom: Math.round(first.bottom), limit: Math.round(limit), tel };
    });
    say(r.ok && r.tel, `844x390 ${p}: first choice bottom ${r.bottom} <= ${r.limit}, crisis line on screen ${r.tel}`);
  }
  await page.close();
}
// The house keeps the logo's pitch and its amber call is inside it.
for (const [w, h] of [[1440, 900], [720, 450], [390, 844]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  for (const p of ['/', '/help/safe-place/', '/services/', '/donate/']) {
    await page.goto(base + p, { waitUntil: 'load' });
    const r = await page.evaluate(() => {
      const roof = document.querySelector('.house__roof').getBoundingClientRect();
      const house = document.querySelector('.house');
      const call = house.querySelector('.house__call, [data-go]');
      return { ratio: +(roof.width / roof.height).toFixed(2), width: Math.round(roof.width), inside: !!call };
    });
    say(r.ratio <= 4.1 && r.width <= 480 && r.inside, `${w}x${h} ${p}: roof ${r.width}px wide, ${r.ratio}:1, call or give button inside the house: ${r.inside}`);
  }
  await page.close();
}
await browser.close();
process.exit(fail ? 1 : 0);
