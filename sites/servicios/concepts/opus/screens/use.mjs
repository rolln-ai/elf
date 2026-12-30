// timeout 120 node screens/use.mjs
// Uses the page as a visitor would, in Chromium and WebKit, at 1440, 750, and 390.
import { chromium, webkit } from 'playwright';
import { serve } from './server.mjs';

const site = await serve();
const fails = [];
let passed = 0;
const DONATE = 'https://www.coloradogives.org/organization/serviciosdelaraza';
const VOLUNTEER = 'https://forms.gle/yDJASqVmic8hmTnm8';
const NEEDS = ['food', 'clothes', 'counseling', 'coverage', 'testing', 'safety', 'reentry', 'work', 'youth'];

// Each engine and width is independent, so all six run at once.
await Promise.all([['chromium', chromium, { channel: 'chrome' }], ['webkit', webkit, {}]].map(async ([engine, type, opts]) => {
  const browser = await type.launch(opts);
  await Promise.all([[1440, 900], [750, 900], [390, 844]].map(async ([w, h]) => {
    const where = `${engine} ${w}`;
    const ok = (cond, what) => (cond ? passed++ : fails.push(`${where}: ${what}`));
    const ctx = await browser.newContext({ viewport: { width: w, height: h } });
    // Nothing leaves this machine: outside links get a stub page.
    await ctx.route((u) => u.hostname !== '127.0.0.1', (r) => r.fulfill({ status: 200, contentType: 'text/html', body: 'outside' }));
    const page = await ctx.newPage();
    page.on('console', (m) => m.type() === 'error' && fails.push(`${where}: console ${m.text()}`));
    page.on('pageerror', (e) => fails.push(`${where}: ${e.message}`));
    await page.goto(site.url, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const settle = async () => {
      let last = -1;
      for (let i = 0; i < 60; i++) {
        const y = await page.evaluate(() => scrollY);
        if (y === last) return y;
        last = y;
        await page.waitForTimeout(100);
      }
    };
    const inView = (sel) => page.locator(sel).first().evaluate((el) => {
      const b = el.getBoundingClientRect();
      const t = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
      return b.height > 0 && b.top >= 0 && b.bottom <= innerHeight + 1 && b.left >= 0 && b.right <= innerWidth + 1 && (el.contains(t) || t?.contains(el));
    });

    // First screen: the headline, the plain line, and the three actions, uncovered.
    for (const sel of ['h1', '.hero-desk p', '.hero .num', '.hero a[href="#help"]', `.hero a[href="${DONATE}"]`, `.hero a[href="${VOLUNTEER}"]`, `.top a[href="${DONATE}"]`, '.top a[lang="es"]'])
      ok(await inView(sel), `first screen shows ${sel}`);
    if (w !== 750) ok(await inView('.top-tel'), 'header shows the phone number');

    // Header to every section and Back again.
    for (const id of ['help', 'volunteer', 'places']) {
      await page.locator(`.top nav a[href="#${id}"]`).click();
      const y = await settle();
      const top = await page.locator(`#${id}`).evaluate((el) => el.getBoundingClientRect().top);
      const head = await page.locator('.top').evaluate((el) => el.getBoundingClientRect().bottom);
      ok(y > 200 && top >= head - 1 && top < h / 2, `#${id} lands below the header (${Math.round(top)})`);
      ok(page.url().endsWith(`#${id}`), `#${id} in the address`);
      await page.goBack();
      ok((await settle()) < 5, `Back from #${id}`);
    }

    // Press every need. Its answer arrives, and its action is really there.
    for (const id of NEEDS) {
      await page.locator('.top nav a[href="#help"]').click();
      await settle();
      const link = page.locator(`.needs a[href="#${id}"]`);
      await link.click();
      await settle();
      const heading = await page.locator(`#${id} h3`).evaluate((el) => el.getBoundingClientRect().top);
      ok(heading > 60 && heading < h * 0.75, `#${id} heading on screen (${Math.round(heading)})`);
      if (w >= 700) {
        ok((await page.locator('.needs a[aria-current]').evaluateAll((a) => a.map((x) => x.hash).join())) === `#${id}`, `#${id} is the marked need`);
        const color = await link.locator('span').evaluate((el) => getComputedStyle(el).color);
        ok(/255, 198, 44/.test(color), `#${id} is gold (${color})`);
        ok(await inView(`.needs a[href="#youth"]`), 'whole list stays on screen');
      }
    }

    // The facts people come for.
    const text = async (sel) => (await page.locator(sel).innerText()).replace(/\s+/g, ' ');
    const clothes = await text('#clothes');
    ok(/Monday 10:00 to 11:30 AM Tuesday 2:00 to 3:30 PM Wednesday 2:00 to 3:30 PM/.test(clothes), 'clothing bank hours');
    const testing = await text('#testing');
    ok(/Denver Wednesdays, 1 to 5 PM 200 S\. Sheridan/.test(testing) && /Pueblo Mondays, 1 to 5 PM 805 W 4th/.test(testing), 'testing hours');
    for (const sel of ['#safety', 'footer']) {
      ok(await page.locator(`${sel} a[href="tel:3039535930"]`).first().isVisible(), `${sel} victim line`);
      ok(await page.locator(`${sel} [data-exit]`).isVisible(), `${sel} quick exit`);
    }
    ok(await page.locator(`#donate a[href="${DONATE}"]`).isVisible(), 'donate section link');
    ok(await page.locator(`#volunteer a[href="${VOLUNTEER}"]`).isVisible(), 'volunteer section link');
    ok((await page.locator('#places dt').count()) === 5, 'five places');

    // Layout: no sideways scroll, nothing cut off, and targets big enough.
    for (const width of [w, ...(w === 1440 ? [1280, 1024] : w === 750 ? [768] : [320])]) {
      await page.setViewportSize({ width, height: h });
      await page.waitForTimeout(150);
      const r = await page.evaluate(() => {
        const wide = [...document.querySelectorAll('main *, header *, footer *')].filter((e) => {
          const b = e.getBoundingClientRect();
          return b.width > 1 && (b.right > document.documentElement.clientWidth + 1 || b.left < -1) && !e.closest('.skip');
        }).map((e) => e.className || e.tagName);
        const small = [...document.querySelectorAll('a')].filter((a) => {
          const b = a.getBoundingClientRect();
          return b.width && !a.matches('.skip') && !a.closest('p:not(.act):not(.foot-safe p)') && (b.height < 44 || b.width < 30);
        }).map((a) => `${a.textContent.trim()} ${Math.round(a.getBoundingClientRect().height)}`);
        const sizes = new Set();
        const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (tw.nextNode()) if (tw.currentNode.data.trim() && tw.currentNode.parentElement.getClientRects().length) sizes.add(getComputedStyle(tw.currentNode.parentElement).fontSize);
        const bar = document.querySelector('.top').getBoundingClientRect();
        const spill = [...document.querySelectorAll('.top a')].filter((e) => { const b = e.getBoundingClientRect(); return b.top < bar.top - 1 || b.bottom > bar.bottom + 1; }).length;
        const boxes = [...document.querySelectorAll('dd')].flatMap((dd) => {
          const lines = [...dd.childNodes].filter((n) => n.textContent.trim()).map((n) => { const g = document.createRange(); g.selectNodeContents(n); return Object.assign(g.getBoundingClientRect(), { link: n.nodeName === 'A' }); });
          return lines.slice(1).filter((b, i) => (b.link || lines[i].link) && b.top < lines[i].bottom - 6 && b.left < lines[i].right && b.right > lines[i].left).map(() => dd.textContent.trim().slice(0, 40));
        });
        return { spill, boxes, over: document.documentElement.scrollWidth - document.documentElement.clientWidth, wide, small, sizes: [...sizes] };
      });
      ok(r.over <= 0 && !r.wide.length, `${width}: overflow ${r.over} ${r.wide}`);
      ok(!r.spill, `${width}: header links outside the header`);
      ok(!r.boxes.length, `${width}: overlapping lines ${r.boxes}`);
      ok(!r.small.length, `${width}: small targets ${r.small}`);
      ok(r.sizes.length <= 6, `${width}: type sizes ${r.sizes}`);
    }
    await page.setViewportSize({ width: w, height: h });

    // Quick exit leaves, and Back does not return here.
    await page.goto(site.url);
    await page.locator('#safety [data-exit]').click();
    await page.waitForURL('https://www.google.com/');
    ok(true, 'quick exit leaves');

    // The same path by keyboard: skip link, a need, then its action.
    const kb = await ctx.newPage();
    await kb.goto(site.url);
    const tab = engine === 'webkit' ? 'Alt+Tab' : 'Tab';
    await kb.keyboard.press(tab);
    ok(await kb.evaluate(() => document.activeElement.matches('.skip')), 'skip link is first');
    await kb.keyboard.press('Enter');
    await kb.waitForTimeout(900);
    let steps = 0;
    while (steps++ < 12 && !(await kb.evaluate(() => document.activeElement.matches('.needs a[href="#safety"]')))) await kb.keyboard.press(tab);
    ok(steps < 12, 'keyboard reaches Safety');
    ok(await kb.evaluate(() => getComputedStyle(document.activeElement).outlineStyle === 'solid'), 'focus is visible');
    await kb.keyboard.press('Enter');
    await kb.waitForTimeout(1200);
    await kb.keyboard.press(tab);
    ok(await kb.evaluate(() => document.activeElement.matches('#safety a[href="tel:3039535930"]')), 'next stop is the victim line');
    await ctx.close();

    // Reduced motion and no JavaScript: everything is there and nothing animates.
    for (const o of [{ reducedMotion: 'reduce' }, { javaScriptEnabled: false }]) {
      const c2 = await browser.newContext({ viewport: { width: w, height: h }, ...o });
      const p2 = await c2.newPage();
      await p2.goto(site.url);
      for (const id of NEEDS) ok(await p2.locator(`#${id} .act`).isVisible(), `${Object.keys(o)} shows ${id}`);
      if (o.reducedMotion) ok((await p2.evaluate(() => document.getAnimations().length)) === 0, 'reduced motion has no animations');
      await c2.close();
    }
  }));
  await browser.close();
}));
site.close();
console.log(`${passed} passed, ${fails.length} failed`);
for (const f of fails) console.log('  ' + f);
process.exit(fails.length ? 1 : 0);
