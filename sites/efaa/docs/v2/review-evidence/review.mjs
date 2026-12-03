// EFAA v2 independent review probe. Run: node review.mjs (from this folder).
// Needs global playwright (npm root -g) and an axe-core path in AXE.
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const require = createRequire(path.join(execSync('npm root -g').toString().trim(), 'x.js'));
const { chromium } = require('playwright');
const AXE = fs.readFileSync(process.env.AXE, 'utf8');
const BASE = 'https://efaa.elf.rolln.ai';
const OUT = path.dirname(new URL(import.meta.url).pathname);
const SHOTS = path.join(OUT, 'shots');
fs.mkdirSync(SHOTS, { recursive: true });
const PAGES = { home: '/', es: '/es/', donate: '/donate/', gethelp: '/get-help/', foodbank: '/get-help/food-bank/', inside: '/about/who-we-are/' };
const WIDTHS = [320, 390, 1024, 1440];
const res = { quote: {}, layout: {}, axe: {}, targets: {}, header: {}, console: {}, motion: {}, video: {}, nojs: {}, keyboard: {}, zoom: {}, links: {} };

const browser = await chromium.launch();

async function page(ctxOpts = {}) {
  const { axe, ...o } = ctxOpts; const ctx = await browser.newContext({ deviceScaleFactor: 1, bypassCSP: !!axe, ...o });
  const p = await ctx.newPage();
  const logs = [];
  p.on('console', (m) => { if (['error', 'warning'].includes(m.type())) logs.push(m.type() + ': ' + m.text().slice(0, 200)); });
  p.on('pageerror', (e) => logs.push('pageerror: ' + e.message.slice(0, 200)));
  return { ctx, p, logs };
}

async function settle(p) {
  await p.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
    window.scrollTo(0, 0); await new Promise((r) => setTimeout(r, 800));
  });
}

// 1. Layout, quote, header, axe, targets per page x width
for (const [name, url] of Object.entries(PAGES)) {
  for (const w of WIDTHS) {
    const { ctx, p, logs } = await page({ viewport: { width: w, height: w < 600 ? 800 : 900 }, axe: true });
    await p.goto(BASE + url, { waitUntil: 'networkidle' });
    await p.screenshot({ path: `${SHOTS}/${name}-${w}-fold.png` });
    await settle(p);
    if (name === 'home' || name === 'es' || name === 'donate') await p.screenshot({ path: `${SHOTS}/${name}-${w}-full.png`, fullPage: true });
    const key = `${name}@${w}`;
    res.layout[key] = await p.evaluate(() => ({
      overflowX: document.documentElement.scrollWidth - window.innerWidth,
      hiddenReveal: [...document.querySelectorAll('[data-reveal]')].filter((e) => getComputedStyle(e).opacity < 0.99).length,
    }));
    if (name === 'home' || name === 'es') {
      res.quote[key] = await p.evaluate(() => {
        const q = document.querySelector('.hero__quote'); if (!q) return null;
        const cs = getComputedStyle(q); const mark = q.querySelector('.hero__open');
        const r = document.createRange(); r.selectNodeContents(q);
        const lines = [...r.getClientRects()].map((x) => Math.round(x.top)); const uniq = [...new Set(lines)];
        const who = document.querySelector('.hero__who').getBoundingClientRect();
        const deck = document.querySelector('.hero__deck').getBoundingClientRect();
        const card = document.querySelector('.hero-card')?.getBoundingClientRect();
        const photo = document.querySelector('.hero__photo')?.getBoundingClientRect();
        const qr = q.getBoundingClientRect(); const mr = mark.getBoundingClientRect();
        // first glyph after mark
        const tn = [...q.childNodes].find((n) => n.nodeType === 3); const rr = document.createRange(); rr.setStart(tn, 0); rr.setEnd(tn, 1);
        const firstGlyph = rr.getBoundingClientRect();
        return { text: q.innerText, fontSize: cs.fontSize, lineHeight: cs.lineHeight, lineCount: uniq.length,
          markLeft: Math.round(mr.left), textLeft: Math.round(firstGlyph.left), whoLeft: Math.round(who.left), deckLeft: Math.round(deck.left),
          quoteBox: [qr.left, qr.top, qr.right, qr.bottom].map(Math.round),
          gapQuoteWho: Math.round(who.top - qr.bottom), gapWhoDeck: Math.round(deck.top - who.bottom),
          card: card && [card.left, card.top, card.right, card.bottom].map(Math.round), photo: photo && [photo.left, photo.top, photo.right, photo.bottom].map(Math.round),
          cardOverlapsQuote: card ? !(card.right <= qr.left || card.left >= qr.right || card.bottom <= qr.top || card.top >= qr.bottom) : null,
          deckLines: Math.round(deck.height / parseFloat(getComputedStyle(document.querySelector('.hero__deck')).lineHeight)) };
      });
    }
    res.header[key] = await p.evaluate(async () => {
      const h = document.querySelector('.site-header'); const cs = getComputedStyle(h);
      const ctas = [...h.querySelectorAll('a,button')].filter((a) => /donate|get help|dona|ayuda/i.test(a.innerText) && a.offsetParent).map((a) => { const b = a.getBoundingClientRect(); return { t: a.innerText.trim(), x: Math.round(b.left), y: Math.round(b.top), w: Math.round(b.width), h: Math.round(b.height) }; });
      const h0 = h.getBoundingClientRect().height;
      window.scrollTo(0, 1200); await new Promise((r) => setTimeout(r, 700));
      const h1 = h.getBoundingClientRect(); const top1 = h1.top;
      window.scrollTo(0, 0); await new Promise((r) => setTimeout(r, 500));
      return { position: cs.position, height0: Math.round(h0), heightScrolled: Math.round(h1.height), topScrolled: Math.round(top1), cls: h.className, transition: cs.transition.slice(0, 120), ctas };
    });
    res.targets[key] = await p.evaluate(() => [...document.querySelectorAll('a,button,input,select,summary,label.chip')].filter((e) => e.offsetParent && !e.closest('p,li,td,figcaption,.caption') ).map((e) => { const b = e.getBoundingClientRect(); return { t: (e.innerText || e.value || e.getAttribute('aria-label') || '').trim().slice(0, 30), w: Math.round(b.width), h: Math.round(b.height) }; }).filter((x) => x.w > 0 && (x.h < 44 || x.w < 44)).slice(0, 25));
    if (w === 390 || w === 1440) {
      await p.addScriptTag({ content: AXE });
      const a = await p.evaluate(async () => { const r = await window.axe.run(document, { resultTypes: ['violations'] }); return r.violations.map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, ex: v.nodes.slice(0, 3).map((n) => n.target.join(' ') + ' :: ' + (n.failureSummary || '').slice(0, 160)) })); });
      res.axe[key] = a;
    }
    res.console[key] = logs;
    await ctx.close();
  }
}

// 2. Motion inventory on home at 1440: computed transitions/animations
{
  const { ctx, p } = await page({ viewport: { width: 1440, height: 900 } });
  await p.goto(BASE + '/', { waitUntil: 'networkidle' });
  const initialStats = await p.$$eval('.stat__num', (els) => els.map((e) => e.textContent));
  // CLS observer + count-up sampling
  await p.evaluate(() => { window.__cls = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); });
  const statTop = await p.$eval('.stats', (e) => e.getBoundingClientRect().top + scrollY - 300);
  await p.evaluate((y) => window.scrollTo(0, y), statTop);
  const samples = [];
  for (let i = 0; i < 12; i++) { samples.push(await p.$$eval('.stat__num', (els) => els.map((e) => e.textContent + '|' + Math.round(e.getBoundingClientRect().width)).join(' '))); await p.waitForTimeout(120); }
  await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(300);
  await p.evaluate((y) => window.scrollTo(0, y), statTop); await p.waitForTimeout(300);
  const second = await p.$$eval('.stat__num', (els) => els.map((e) => e.textContent));
  const motion = await p.evaluate(() => {
    const out = new Set();
    for (const e of document.querySelectorAll('*')) { const cs = getComputedStyle(e); const cls = (e.className && e.className.baseVal === undefined ? e.className : e.tagName).toString().split(' ')[0];
      if (cs.transitionDuration.split(',').some((d) => parseFloat(d) > 0) && cs.transitionProperty !== 'all') out.add(`transition ${e.tagName.toLowerCase()}.${cls}: ${cs.transitionProperty} ${cs.transitionDuration}`);
      if (cs.transitionDuration.split(',').some((d) => parseFloat(d) > 0) && cs.transitionProperty === 'all') out.add(`transition-ALL ${e.tagName.toLowerCase()}.${cls}: ${cs.transitionDuration}`);
      if (cs.animationName !== 'none') out.add(`animation ${e.tagName.toLowerCase()}.${cls}: ${cs.animationName} ${cs.animationDuration}`); }
    return [...out];
  });
  // hover on primary buttons and cards
  const hover = {};
  for (const sel of ['.site-header .btn--fill, .site-header a[href="/donate/"]', '.card', '.door a', '.btn--fill[data-give]']) {
    const el = await p.$(sel); if (!el) continue; await el.scrollIntoViewIfNeeded();
    const before = await el.evaluate((e) => { const c = getComputedStyle(e); return [c.transform, c.backgroundColor, c.boxShadow, c.translate].join(' | '); });
    await el.hover(); await p.waitForTimeout(400);
    const after = await el.evaluate((e) => { const c = getComputedStyle(e); return [c.transform, c.backgroundColor, c.boxShadow, c.translate].join(' | '); });
    hover[sel] = { before, after };
  }
  // chip feedback on hero card
  await p.evaluate(() => window.scrollTo(0, 0));
  const chip = {};
  chip.before = await p.evaluate(() => ({ btn: document.querySelector('.hero-card [data-give]').textContent, does: document.querySelector('.hero-card [data-does]').textContent, live: document.querySelector('.hero-card [data-give-live]').textContent }));
  await p.click('.hero-card .chip:has(input[value="100"])'); await p.waitForTimeout(400);
  chip.after100 = await p.evaluate(() => ({ btn: document.querySelector('.hero-card [data-give]').textContent, does: document.querySelector('.hero-card [data-does]').textContent, live: document.querySelector('.hero-card [data-give-live]').textContent }));
  const once = await p.$('.hero-card input[name="frequency"][value="once"], .hero-card input[value="once"]');
  if (once) { await p.click('.hero-card label:has(input[value="once"])'); await p.waitForTimeout(400); chip.afterOnce = await p.evaluate(() => ({ btn: document.querySelector('.hero-card [data-give]').textContent, does: document.querySelector('.hero-card [data-does]').textContent, live: document.querySelector('.hero-card [data-give-live]').textContent, chips: [...document.querySelectorAll('.hero-card .chip')].map((c) => c.innerText) })); }
  // submit target without navigating
  chip.submitUrl = await p.evaluate(() => { const f = document.querySelector('.hero-card'); const fd = new URLSearchParams(new FormData(f)); return f.action + '?' + fd; });
  await p.screenshot({ path: `${SHOTS}/home-1440-chip-once.png`, clip: { x: 0, y: 0, width: 1440, height: 900 } });
  const cls = await p.evaluate(() => window.__cls);
  res.motion = { initialStats, samples, second, cls, motion, hover, chip };
  await ctx.close();
}

// 3. Reduced motion
{
  const { ctx, p } = await page({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await p.goto(BASE + '/', { waitUntil: 'networkidle' });
  const y = await p.$eval('.stats', (e) => e.getBoundingClientRect().top + scrollY - 300);
  await p.evaluate((y) => window.scrollTo(0, y), y); await p.waitForTimeout(80);
  const statsEarly = await p.$$eval('.stat__num', (els) => els.map((e) => e.textContent));
  const r = await p.evaluate(() => { const out = []; for (const e of document.querySelectorAll('*')) { const cs = getComputedStyle(e); const d = Math.max(...cs.transitionDuration.split(',').map(parseFloat), ...cs.animationDuration.split(',').map(parseFloat)); if (d > 0.02 && e.offsetParent) out.push(e.tagName.toLowerCase() + '.' + String(e.className).split(' ')[0] + ' ' + cs.transitionProperty.slice(0, 40) + ' ' + d); } return { moving: [...new Set(out)].slice(0, 20), hiddenReveal: [...document.querySelectorAll('[data-reveal]')].filter((e) => getComputedStyle(e).opacity < 0.99).length, scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior }; });
  res.motion.reduced = { statsEarly, ...r };
  await ctx.close();
}

// 4. No-JS
{
  const { ctx, p } = await page({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
  await p.goto(BASE + '/', { waitUntil: 'load' });
  res.nojs = await p.evaluate(() => ({ hiddenReveal: [...document.querySelectorAll('[data-reveal]')].filter((e) => getComputedStyle(e).opacity < 0.99 || getComputedStyle(e).visibility === 'hidden').length, stats: [...document.querySelectorAll('.stat__num')].map((e) => e.textContent), video: document.querySelector('.video a')?.href, iframes: document.querySelectorAll('iframe').length }));
  await p.screenshot({ path: `${SHOTS}/home-1440-nojs-full.png`, fullPage: true });
  await ctx.close();
}

// 5. Video facade + keyboard
{
  const { ctx, p } = await page({ viewport: { width: 1440, height: 900 } });
  const reqs = [];
  p.on('request', (r) => { if (/youtube|ytimg|google/.test(r.url())) reqs.push(r.url().slice(0, 90)); });
  await p.goto(BASE + '/', { waitUntil: 'networkidle' });
  await settle(p);
  const v = {};
  v.beforeIframes = await p.$$eval('iframe', (f) => f.length);
  v.reqsBeforeClick = [...reqs];
  v.facade = await p.$eval('.video', (e) => ({ html: e.innerHTML.replace(/<svg.*?<\/svg>/gs, '<svg/>').slice(0, 700), poster: e.querySelector('img')?.currentSrc, posterAlt: e.querySelector('img')?.alt }));
  const a = await p.$('.video a'); await a.scrollIntoViewIfNeeded(); await a.focus();
  v.focused = await p.evaluate(() => { const e = document.activeElement; const c = getComputedStyle(e); return { tag: e.tagName, outline: c.outlineStyle + ' ' + c.outlineWidth + ' ' + c.outlineColor, label: e.getAttribute('aria-label') }; });
  await p.screenshot({ path: `${SHOTS}/home-1440-video-focus.png`, clip: await (await p.$('.watch')).boundingBox() });
  await p.keyboard.press('Enter'); await p.waitForTimeout(2500);
  v.afterIframes = await p.$$eval('iframe', (f) => f.map((x) => ({ src: x.src.slice(0, 120), title: x.title, allow: x.allow, focused: document.activeElement === x })));
  v.url = p.url();
  v.reqsAfter = [...new Set(reqs.map((u) => new URL(u).host))];
  await p.screenshot({ path: `${SHOTS}/home-1440-video-playing.png`, clip: await (await p.$('.watch')).boundingBox() });
  res.video = v;
  await ctx.close();
}

// 6. Keyboard: first 14 tab stops on home at 390 and 1440, focus visibility
for (const w of [390, 1440]) {
  const { ctx, p } = await page({ viewport: { width: w, height: 850 } });
  await p.goto(BASE + '/', { waitUntil: 'networkidle' });
  const stops = [];
  for (let i = 0; i < 16; i++) { await p.keyboard.press('Tab'); stops.push(await p.evaluate(() => { const e = document.activeElement; const c = getComputedStyle(e); const b = e.getBoundingClientRect(); return `${e.tagName.toLowerCase()} "${(e.innerText || e.value || e.getAttribute('aria-label') || '').trim().slice(0, 28)}" outline=${c.outlineStyle}/${c.outlineWidth} vis=${b.width > 0 && b.bottom > 0 && b.top < innerHeight}`; })); if (i === 1) await p.screenshot({ path: `${SHOTS}/home-${w}-skiplink-focus.png` }); }
  res.keyboard[w] = stops;
  await ctx.close();
}

// 7. 200% zoom: 1440 at dSF 2 == 720 CSS px; also 1280->640
for (const [name, url] of Object.entries(PAGES)) {
  const { ctx, p } = await page({ viewport: { width: 640, height: 400 }, deviceScaleFactor: 2 });
  await p.goto(BASE + url, { waitUntil: 'networkidle' });
  res.zoom[name] = await p.evaluate(() => ({ overflowX: document.documentElement.scrollWidth - innerWidth, headerH: Math.round(document.querySelector('.site-header').getBoundingClientRect().height), headerPos: getComputedStyle(document.querySelector('.site-header')).position }));
  await p.evaluate(() => window.scrollTo(0, 900)); await p.waitForTimeout(500);
  res.zoom[name].headerHScrolled = await p.evaluate(() => { const b = document.querySelector('.site-header').getBoundingClientRect(); return [Math.round(b.top), Math.round(b.height)]; });
  if (name === 'home' || name === 'donate') await p.screenshot({ path: `${SHOTS}/${name}-zoom200-scrolled.png` });
  await ctx.close();
}

// 8. Link and embed targets on home + donate + get-help + food bank (HEAD/GET status, no submit)
{
  const { ctx, p } = await page({ viewport: { width: 1440, height: 900 } });
  const seen = new Map();
  for (const url of ['/', '/donate/', '/get-help/', '/get-help/food-bank/', '/es/']) {
    await p.goto(BASE + url, { waitUntil: 'networkidle' });
    const hrefs = await p.$$eval('a[href], form[action], iframe[src]', (els) => els.map((e) => e.href || e.action || e.src));
    for (const h of hrefs) if (/^https?:/.test(h) && !seen.has(h.split('#')[0])) seen.set(h.split('#')[0], url);
    if (url === '/donate/') res.links.donateEmbeds = await p.evaluate(() => ({ iframes: [...document.querySelectorAll('iframe')].map((f) => f.src.slice(0, 100)), forms: [...document.querySelectorAll('form')].map((f) => f.action.slice(0, 100) + ' ' + f.method), blackbaud: [...document.querySelectorAll('a[href*="blackbaud"], a[href*="bbms"], a[href*="donorbox"], a[href*="coloradogives"], [id*="dtd"], [class*="dtd"], #bbox-root, [data-bbox]')].map((e) => (e.href || e.id || e.className).toString().slice(0, 100)) }));
  }
  const bad = [];
  for (const [h, from] of seen) {
    try { const r = await ctx.request.get(h, { maxRedirects: 5, timeout: 15000, headers: { 'user-agent': 'Mozilla/5.0 (efaa-review)' } }); if (r.status() >= 400) bad.push(`${r.status()} ${h} (from ${from})`); } catch (e) { bad.push(`ERR ${h} (from ${from}) ${e.message.slice(0, 60)}`); }
  }
  res.links.checked = seen.size; res.links.bad = bad;
  await ctx.close();
}

await browser.close();
fs.writeFileSync(path.join(OUT, 'review-results.json'), JSON.stringify(res, null, 1));
console.log('ok');
