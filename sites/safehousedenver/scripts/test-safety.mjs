// Safety checks against a deployed preview (playbook DV section F):
//  - every page: Quick exit visible on first paint at 320, 390 and 1440 and not
//    covered by anything; crisis line tappable; only first-party requests; no cookies
//  - Quick exit: click, Esc×2 and Shift×3 each replace the page (Back does not
//    return), Shift×3 is ignored while typing in a field, skip link is first.
//   node scripts/test-safety.mjs https://safehousedenver.elf.rolln.ai
import { chromium } from 'playwright';
const base = (process.argv[2] || 'https://safehousedenver.elf.rolln.ai').replace(/\/$/, '');
const pages = ['/', '/help/in-danger/', '/help/safe-place/', '/es/peligro/', '/es/lugar-seguro/', '/es/hablar/', '/es/ayudar/', '/im-experiencing-abuse/', '/someone-i-know-is-experiencing-abuse/', '/services/', '/what-is-dv/', '/resources/', '/browse-safely/', '/es/', '/donate/', '/in-kind-donations/', '/community-events-and-initiatives/', '/eoy-appeal/', '/about/', '/careers/', '/contact-us/', '/news/', '/news/word-of-thanks/', '/search/'];
const results = [];
const fail = (m) => { results.push('FAIL ' + m); };
const ok = (m) => results.push('ok   ' + m);
// RESOLVE="host ip" maps a freshly created hostname for Chromium while the
// local DNS cache still has it as missing (requests still go to Vercel's edge).
const browser = await chromium.launch({ args: process.env.RESOLVE ? [`--host-resolver-rules=MAP ${process.env.RESOLVE}`] : [] });
const host = new URL(base).host;

for (const [w, h] of [[195, 422], [320, 640], [390, 844], [844, 390], [1440, 900]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  const third = new Set();
  page.on('request', (r) => { const u = new URL(r.url()); if (u.protocol.startsWith('http') && u.host !== host) third.add(u.host); });
  for (const p of pages) {
    await page.goto(base + p, { waitUntil: 'load' });
    const r = await page.evaluate(() => {
      const ex = document.querySelector('.quick-exit');
      const b = ex.getBoundingClientRect();
      const top = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
      const call = [...document.querySelectorAll('a[href="tel:+13033189989"]')].some((a) => { const r = a.getBoundingClientRect(); const s = getComputedStyle(a); return r.width > 0 && r.top >= 0 && r.bottom <= innerHeight && s.visibility !== 'hidden'; });
      return { visible: b.width > 0 && b.top >= 0 && b.right <= innerWidth, onTop: ex.contains(top), label: ex.textContent.trim().split(/\s+/).slice(0, 2).join(' '), call, overflow: document.documentElement.scrollWidth > innerWidth };
    });
    if (!r.visible || !r.onTop) fail(`${w}px ${p}: quick exit not visible/on top`);
    if (!r.call) fail(`${w}px ${p}: crisis line not on screen`);
    if (r.overflow) fail(`${w}px ${p}: horizontal scroll`);
    // scrolled: still on top
    await page.mouse.wheel(0, 3000); await page.waitForTimeout(50);
    const s = await page.evaluate(() => { const ex = document.querySelector('.quick-exit'); const b = ex.getBoundingClientRect(); const call = [...document.querySelectorAll('a[href="tel:+13033189989"]')].some((a) => { const r = a.getBoundingClientRect(); return r.width > 0 && r.top >= 0 && r.bottom <= innerHeight; }); return { on: ex.contains(document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2)), call }; });
    if (!s.on) fail(`${w}px ${p}: quick exit covered after scroll`);
    if (!s.call) fail(`${w}px ${p}: crisis line off screen after scroll`);
  }
  const cookies = await ctx.cookies();
  cookies.length ? fail(`${w}px: cookies set: ${cookies.map((c) => c.name)}`) : ok(`${w}px: no cookies on ${pages.length} pages`);
  third.size ? fail(`${w}px: third-party hosts: ${[...third]}`) : ok(`${w}px: only first-party requests on ${pages.length} pages`);
  ok(`${w}px: quick exit + crisis line checked on ${pages.length} pages (top and scrolled)`);
  await ctx.close();
}

// Back after Quick exit. location.replace() swaps only the page that was
// exited, so what Back shows depends on how the reader got there:
//  - via a home choice (the usual way in): choices replace the history entry,
//    so the tab holds one entry for the site and Back must leave the site;
//  - via ordinary links between pages (menu, footer, community pages): an
//    earlier page of this site is still in history. That is a known limit of
//    any exit button; /browse-safely/ tells the reader. Reported as "limit".
const note = (m) => results.push('limit ' + m);
const onSite = (u) => { try { return new URL(u).host === host; } catch { return false; } };
async function exitTest(name, act, how = 'choice') {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.route(/weather\.gov/, (r) => r.fulfill({ status: 200, contentType: 'text/html', body: '<title>weather</title>' }));
  await page.goto(base + '/', { waitUntil: 'load' });
  if (how === 'choice') {
    await Promise.all([page.waitForURL(/im-experiencing-abuse/), page.click('.choices a[href="/im-experiencing-abuse/"]')]);
  } else {
    await page.goto(base + '/services/', { waitUntil: 'load' });
    await page.goto(base + '/im-experiencing-abuse/', { waitUntil: 'load' });
  }
  await page.waitForLoadState('load');
  await act(page);
  await page.waitForURL(/weather\.gov/, { timeout: 4000 }).catch(() => {});
  const at = page.url();
  if (!/weather\.gov\/bou\//.test(at)) { fail(`${name}: did not leave (at ${at})`); await ctx.close(); return; }
  await page.goBack({ timeout: 3000 }).catch(() => {});
  const back = page.url();
  if (/im-experiencing-abuse/.test(back)) fail(`${name}: Back returned to the help page that was exited`);
  else if (how === 'choice') onSite(back) ? fail(`${name}: left for weather.gov/bou/, but Back returned to this site (${new URL(back).pathname})`) : ok(`${name}: left for weather.gov/bou/; Back does not return to this site (now at ${back.slice(0, 40)})`);
  else onSite(back) ? note(`${name}: left for weather.gov/bou/; Back shows an earlier page of this site (${new URL(back).pathname}), not the page that was exited. Known limit, disclosed on /browse-safely/`) : ok(`${name}: left; Back does not return to this site`);
  await ctx.close();
}
await exitTest('click', (p) => p.click('.quick-exit'));
await exitTest('Esc×2', async (p) => { await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); });
await exitTest('Shift×3', async (p) => { for (let i = 0; i < 3; i++) await p.keyboard.press('Shift'); });
await exitTest('Esc×2 with menu open', async (p) => { await p.click('.site-menu summary'); await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); });
await exitTest('click after browsing by ordinary links', (p) => p.click('.quick-exit'), 'links');

{
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await page.goto(base + '/contact-us/', { waitUntil: 'load' });
  await page.click('#f-name');
  for (let i = 0; i < 3; i++) await page.keyboard.press('Shift');
  await page.waitForTimeout(500);
  /contact-us/.test(page.url()) ? ok('Shift×3 while typing in a field: stays on the page') : fail('Shift×3 in a field left the page');
  await page.keyboard.press('Tab');
  await page.goto(base + '/', { waitUntil: 'load' });
  await page.keyboard.press('Tab');
  const first = await page.evaluate(() => document.activeElement?.textContent?.trim());
  /quick exit/i.test(first || '') ? ok(`first Tab stop: "${first}"`) : fail(`first Tab stop is "${first}"`);
  await ctx.close();
}
{
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.route(/weather\.gov/, (r) => r.fulfill({ status: 200, contentType: 'text/html', body: 'w' }));
  await page.goto(base + '/', { waitUntil: 'load' });
  await page.click('.quick-exit');
  await page.waitForURL(/weather\.gov/, { timeout: 4000 }).catch(() => {});
  /weather\.gov\/bou\//.test(page.url()) ? ok('JavaScript off: Quick exit link still leaves for weather.gov/bou/') : fail('JavaScript off: link did not work');
  await ctx.close();
}
await browser.close();
console.log(results.join('\n'));
process.exit(results.some((r) => r.startsWith('FAIL')) ? 1 : 0);
