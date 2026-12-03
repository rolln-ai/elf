import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
const base = 'https://safehousedenver.elf.rolln.ai';
const out = path.resolve('../sites/safehousedenver/docs/v3/design-review-evidence');
const axeSrc = fs.readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
const browser = await chromium.launch();
const L = (...a) => console.log(...a);
const all = ['/', '/help/in-danger/', '/help/safe-place/', '/help/talk/', '/im-experiencing-abuse/', '/someone-i-know-is-experiencing-abuse/', '/services/', '/what-is-dv/', '/donate/', '/in-kind-donations/', '/community-events-and-initiatives/', '/about/', '/contact-us/', '/careers/', '/resources/', '/news/', '/news/word-of-thanks/', '/es/', '/es/peligro/', '/es/lugar-seguro/', '/es/hablar/', '/es/ayudar/', '/browse-safely/', '/eoy-appeal/', '/search/'];
const slug = (p) => (p === '/' ? 'home' : p.replace(/^\/|\/$/g, '').replace(/\//g, '-'));
const focusInfo = () => {
  const el = document.activeElement; if (!el || el === document.body) return null;
  const r = el.getBoundingClientRect(); const s = getComputedStyle(el);
  const t = document.elementFromPoint(Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2)), Math.min(innerHeight - 1, Math.max(0, r.top + r.height / 2)));
  return { name: (el.textContent || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 44), tag: el.tagName.toLowerCase(), cls: (typeof el.className === 'string' ? el.className : '').slice(0, 30), outline: `${s.outlineStyle} ${s.outlineWidth} ${s.outlineColor}`, inView: r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth, covered: !(t && (el.contains(t) || t.contains(el))), by: t && !(el.contains(t) || t.contains(el)) ? t.tagName + '.' + t.className : '', y: Math.round(r.top), h: Math.round(r.height) };
};

// 1. keyboard order
for (const [w, h] of [[1440, 900], [390, 844]]) {
  for (const p of ['/', '/help/safe-place/', '/donate/']) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    await page.goto(base + p, { waitUntil: 'load' });
    L(`\n# TAB ORDER ${w} ${p}`);
    const seen = [];
    for (let i = 0; i < (p === '/' ? 60 : 26); i++) {
      await page.keyboard.press('Tab'); await page.waitForTimeout(30);
      const f = await page.evaluate(focusInfo); if (!f) break;
      seen.push(f);
      if (i === 0) await page.screenshot({ path: `${out}/focus-${w}-${slug(p)}-tab1.png` });
      if (p === '/' && /in danger/.test(f.name)) await page.screenshot({ path: `${out}/focus-${w}-home-choice.png` });
    }
    L(seen.map((f, i) => `${i + 1}. ${f.tag}.${f.cls} "${f.name}" outline=${f.outline}${f.inView ? '' : ' OFFSCREEN'}${f.covered ? ' COVERED-by ' + f.by : ''}`).join('\n'));
    await page.close();
  }
}

// 2. menu at 390
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  await page.goto(base + '/', { waitUntil: 'load' });
  await page.locator('details.site-menu > summary').click(); await page.waitForTimeout(250);
  await page.screenshot({ path: `${out}/menu-390-open.png` });
  const m = await page.evaluate(() => {
    const ex = document.querySelector('.quick-exit'); const b = ex.getBoundingClientRect(); const t = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
    const panel = document.querySelector('.site-menu__panel'); const pr = panel.getBoundingClientRect();
    const items = [...panel.querySelectorAll('a,button')].map((a) => { const r = a.getBoundingClientRect(); return `${a.textContent.trim().replace(/\s+/g, ' ').slice(0, 30)} ${Math.round(r.width)}x${Math.round(r.height)}`; });
    const cb = document.querySelector('.callbar'); const cr = cb.getBoundingClientRect(); const ct = document.elementFromPoint(cr.left + cr.width / 2, cr.top + cr.height / 2);
    return { exitOnTop: ex.contains(t), panel: [pr.left, pr.top, pr.width, pr.height].map(Math.round), panelScroll: panel.scrollHeight, items, callbarOnTop: cb.contains(ct), bodyScrollLocked: getComputedStyle(document.body).overflow + '/' + getComputedStyle(document.documentElement).overflow, firstInPanelY: Math.round(panel.querySelector('a').getBoundingClientRect().top) };
  });
  L('\n# MENU 390', JSON.stringify(m));
  await page.keyboard.press('Escape'); await page.waitForTimeout(150);
  L('after one Esc: menu open =', await page.evaluate(() => document.querySelector('details.site-menu').open), 'url', page.url());
  await page.close();
}

// 3. quick exit
async function exitTest(name, act, opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, ...opts });
  const page = await ctx.newPage();
  await page.route(/weather\.gov/, (r) => r.fulfill({ status: 200, contentType: 'text/html', body: '<title>weather</title>ok' }));
  await page.goto(base + '/', { waitUntil: 'load' });
  await page.goto(base + '/help/safe-place/', { waitUntil: 'load' });
  const t0 = Date.now();
  await act(page);
  await page.waitForURL(/weather\.gov/, { timeout: 4000 }).catch(() => {});
  const at = page.url(); const dt = Date.now() - t0;
  let back = '';
  if (/weather/.test(at)) { await page.goBack().catch(() => {}); back = page.url(); }
  L(`EXIT ${name}: at=${at} (${dt}ms) back=${back}`);
  await ctx.close();
}
L('\n# QUICK EXIT');
await exitTest('click', (p) => p.locator('#quick-exit').click());
await exitTest('Esc x2', async (p) => { await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); });
await exitTest('Esc x1 only (should stay)', async (p) => { await p.keyboard.press('Escape'); });
await exitTest('Shift x3', async (p) => { for (let i = 0; i < 3; i++) await p.keyboard.press('Shift'); });
await exitTest('Esc x2 menu open', async (p) => { await p.locator('details.site-menu > summary').click(); await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); });
await exitTest('Shift x3 menu open', async (p) => { await p.locator('details.site-menu > summary').click(); for (let i = 0; i < 3; i++) await p.keyboard.press('Shift'); });
await exitTest('JS off click', (p) => p.locator('#quick-exit').click(), { javaScriptEnabled: false });
await exitTest('skip-exit Enter', async (p) => { await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); });
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto(base + '/', { waitUntil: 'load' });
  await page.screenshot({ path: `${out}/home-390-js-off.png` });
  const a = await page.evaluate(() => ({ exit: document.querySelector('#quick-exit').href, tel: !!document.querySelector('.callbar a[href^="tel:"]') }));
  await page.locator('details.site-menu > summary').click();
  const open = await page.evaluate(() => document.querySelector('details.site-menu').open);
  await page.goto(base + '/donate/', { waitUntil: 'load' });
  const d = await page.evaluate(() => [...document.querySelectorAll('main a, main button')].filter((e) => /give|donat/i.test(e.textContent)).slice(0, 6).map((e) => e.tagName + ' ' + e.textContent.trim().slice(0, 40) + ' -> ' + (e.href || e.type)));
  await page.screenshot({ path: `${out}/donate-390-js-off.png` });
  L('JS off:', JSON.stringify(a), 'menu opens:', open, 'donate:', JSON.stringify(d));
  await ctx.close();
}

// 4. 320 + 200% zoom spots
for (const [name, w, h, dsf] of [['320', 320, 640, 1], ['zoom200-phone-195', 195, 422, 2], ['zoom200-desktop-720', 720, 450, 2]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dsf });
  const page = await ctx.newPage();
  const bad = [];
  for (const p of all) {
    await page.goto(base + p, { waitUntil: 'load' });
    const r = await page.evaluate(() => {
      const ex = document.querySelector('.quick-exit'); const b = ex.getBoundingClientRect(); const t = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
      const tel = [...document.querySelectorAll('a[href="tel:+13033189989"]')].some((a) => { const r = a.getBoundingClientRect(); return r.width > 0 && r.top >= 0 && r.bottom <= innerHeight; });
      const h1 = document.querySelector('h1').getBoundingClientRect();
      const cb = document.querySelector('.callbar'); const cbr = cb.getBoundingClientRect(); const cbVis = getComputedStyle(cb).display !== 'none';
      const clipped = [...document.querySelectorAll('main *')].filter((e) => e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflowX !== 'visible' && e.clientWidth > 0).map((e) => e.tagName + '.' + e.className).slice(0, 4);
      return { over: document.documentElement.scrollWidth - innerWidth, exit: ex.contains(t) && b.right <= innerWidth && b.top >= 0, exitW: Math.round(b.width), tel, h1y: Math.round(h1.top), h1b: Math.round(h1.bottom), free: Math.round((cbVis ? cbr.top : innerHeight)), clipped };
    });
    if (r.over > 0 || !r.exit || !r.tel) bad.push(p + JSON.stringify(r));
    if (['/', '/help/in-danger/', '/help/safe-place/', '/donate/', '/services/'].includes(p)) { await page.screenshot({ path: `${out}/${name}-${slug(p)}.png` }); L(`${name} ${p}: h1 top ${r.h1y} bottom ${r.h1b} of usable ${r.free}/${h}; exitW ${r.exitW}; clipped ${r.clipped}`); }
  }
  L(`# ${name}: problems on ${bad.length}/${all.length} pages`, bad.join('\n'));
  await ctx.close();
}

// 5. dark scheme + reduced motion
for (const [w, h] of [[390, 844], [1440, 900]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, colorScheme: 'dark', reducedMotion: 'reduce', bypassCSP: true });
  const page = await ctx.newPage();
  const issues = [];
  for (const p of all) {
    await page.goto(base + p, { waitUntil: 'load' });
    if (['/services/', '/donate/', '/', '/news/word-of-thanks/'].includes(p)) await page.screenshot({ path: `${out}/dark-${w}-${slug(p)}.png` });
    await page.addScriptTag({ content: axeSrc });
    const ax = await page.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] })).violations.map((v) => v.id + '[' + v.impact + '×' + v.nodes.length + '] ' + v.nodes.slice(0, 2).map((n) => n.target.join(' ')).join(' ; ')));
    const rm = await page.evaluate(() => { let n = 0; for (const e of document.querySelectorAll('*')) { const s = getComputedStyle(e); if (s.transitionDuration.split(',').some((d) => parseFloat(d) > 0) || s.animationName !== 'none') n++; } return { moving: n, bg: getComputedStyle(document.body).backgroundColor, vt: [...document.styleSheets].flatMap((s) => { try { return [...s.cssRules]; } catch { return []; } }).filter((r) => r.constructor.name === 'CSSViewTransitionRule').map((r) => r.navigation).join(',') }; });
    if (ax.length || rm.moving) issues.push(p + ' axe:' + ax.join(' | ') + ' moving:' + rm.moving);
    if (p === '/services/' || p === '/') L(`dark+reduced ${w} ${p}:`, JSON.stringify(rm));
  }
  L(`# dark+reduced-motion ${w}: ${issues.length} pages with issues`, issues.join('\n'));
  await ctx.close();
}

// 6. scroll: any animation or class change while scrolling?
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(base + '/', { waitUntil: 'load' });
  await page.evaluate(() => { window.__mut = 0; new MutationObserver((m) => { window.__mut += m.length; }).observe(document.body, { attributes: true, subtree: true, childList: true }); });
  let anims = 0;
  for (let i = 0; i < 30; i++) { await page.mouse.wheel(0, 150); await page.waitForTimeout(40); anims += await page.evaluate(() => document.getAnimations().length); }
  L('\n# SCROLL home 390: animations seen', anims, 'DOM mutations', await page.evaluate(() => window.__mut));
  const js = await page.evaluate(async () => { const srcs = [...document.scripts].filter((s) => s.src).map((s) => s.src); let t = [...document.scripts].filter((s) => !s.src && s.type !== 'application/ld+json').map((s) => s.textContent).join('\n'); for (const s of srcs) t += await (await fetch(s)).text(); return { srcs, bytes: t.length, scroll: (t.match(/['"]scroll['"]|IntersectionObserver|requestAnimationFrame|\.animate\(/g) || []), storage: (t.match(/localStorage|sessionStorage|document\.cookie|indexedDB/g) || []) }; });
  L('scripts:', JSON.stringify(js));
  await page.close();
}

// 7. donate
for (const [w, h] of [[1440, 900], [390, 844]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.goto(base + '/donate/', { waitUntil: 'load' });
  const info = async () => page.evaluate(() => { const b = [...document.querySelectorAll('main a, main button')].find((e) => /Continue to give/.test(e.textContent)); const r = b.getBoundingClientRect(); const cb = document.querySelector('.callbar'); const lim = getComputedStyle(cb).display !== 'none' ? cb.getBoundingClientRect().top : innerHeight; return { text: b.textContent.trim(), href: b.href, target: b.target, rel: b.rel, top: Math.round(r.top), bottom: Math.round(r.bottom), limit: Math.round(lim), h: Math.round(r.height), bg: getComputedStyle(b).backgroundColor }; });
  L(`\n# DONATE ${w}x${h}`, JSON.stringify(await info()));
  await page.getByText('$250').first().click(); L(' after $250:', JSON.stringify(await info()));
  await page.getByText('Monthly', { exact: true }).first().click(); await page.waitForTimeout(100); L(' after Monthly:', JSON.stringify(await info()));
  await page.screenshot({ path: `${out}/donate-${w}-monthly-250.png` });
  const more = page.getByText('More amounts'); if (await more.count()) { await more.first().click(); await page.waitForTimeout(100); await page.screenshot({ path: `${out}/donate-${w}-more-amounts.png` }); L(' more amounts:', JSON.stringify(await info())); }
  await page.close();
}

// 8. help paths: one tap to a call?
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  L('\n# HELP PATHS at 390x844');
  for (const p of ['/', '/help/in-danger/', '/help/safe-place/', '/help/talk/', '/someone-i-know-is-experiencing-abuse/', '/im-experiencing-abuse/', '/es/', '/es/peligro/', '/es/lugar-seguro/', '/es/hablar/', '/es/ayudar/']) {
    await page.goto(base + p, { waitUntil: 'load' });
    const r = await page.evaluate(() => { const lim = document.querySelector('.callbar').getBoundingClientRect().top; const tels = [...document.querySelectorAll('a[href^="tel:"]')].filter((a) => { const r = a.getBoundingClientRect(); return r.width > 0 && r.top >= 0 && r.bottom <= innerHeight; }).map((a) => a.getAttribute('href').replace('tel:', '') + '@' + Math.round(a.getBoundingClientRect().top)); const m = document.querySelector('main'); const sizes = {}; for (const e of m.querySelectorAll('p,li,a,span,h2,h3,dd,dt')) { if (!e.textContent.trim()) continue; const s = Math.round(parseFloat(getComputedStyle(e).fontSize)); sizes[s] = (sizes[s] || 0) + 1; } return { h1: document.querySelector('h1').textContent.trim(), h1top: Math.round(document.querySelector('h1').getBoundingClientRect().top), tels, words: m.innerText.split(/\s+/).length, screens: +(m.getBoundingClientRect().height / lim).toFixed(1), sizes, h2: [...m.querySelectorAll('h2')].map((h) => h.textContent.trim()).join(' | '), draft: !!document.querySelector('.draft-flag'), lang: document.documentElement.lang, alt: document.querySelector('link[hreflang]')?.href }; });
    L(p, JSON.stringify(r));
  }
  await page.close();
}
await browser.close();
