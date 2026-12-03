import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import fs from 'fs';
const BASE = process.env.BASE || 'https://elf-safehousedenver.vercel.app';
const HOST = new URL(BASE).host;
const pages = ['/', '/im-experiencing-abuse/', '/someone-i-know-is-experiencing-abuse/', '/browse-safely/', '/services/', '/resources/', '/what-is-dv/', '/donate/', '/in-kind-donations/', '/community-events-and-initiatives/', '/eoy-appeal/', '/about/', '/careers/', '/contact-us/', '/news/', '/news/word-of-thanks/', '/search/', '/es/', '/nope-404/'];
const widths = [[320, 640], [390, 844], [768, 1024], [1440, 900]];
const shotPages = new Set(['/', '/im-experiencing-abuse/', '/donate/', '/es/']);
const slug = (p) => (p === '/' ? 'home' : p.replace(/^\/|\/$/g, '').replace(/\//g, '_'));
const res = [];
const browser = await chromium.launch();
for (const scheme of ['light', 'dark']) for (const [w, h] of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, colorScheme: scheme, deviceScaleFactor: 1, hasTouch: w < 800, isMobile: w < 800 });
  for (const p of pages) {
    const page = await ctx.newPage();
    const reqs = [];
    page.on('request', (r) => { try { const u = new URL(r.url()); if (u.protocol.startsWith('http') && u.host !== HOST) reqs.push(r.url()); } catch {} });
    const r = { p, w, scheme };
    try {
      const resp = await page.goto(BASE + p, { waitUntil: 'networkidle' });
      r.status = resp.status();
      const probe = () => page.evaluate(() => {
        const vw = innerWidth, vh = innerHeight;
        const inView = (el) => { const b = el.getBoundingClientRect(); const cs = getComputedStyle(el); return b.width > 0 && b.height > 0 && b.bottom > 0 && b.top < vh && b.right > 0 && b.left < vw && cs.visibility !== 'hidden' && cs.display !== 'none'; };
        const qe = document.querySelector('#quick-exit'); const b = qe?.getBoundingClientRect();
        let covered = null;
        if (b) { const pts = [[b.left + 3, b.top + 3], [b.right - 3, b.top + 3], [b.left + b.width / 2, b.top + b.height / 2], [b.left + 3, b.bottom - 3], [b.right - 3, b.bottom - 3]]; covered = pts.map(([x, y]) => { const e = document.elementFromPoint(x, y); return e && (e === qe || qe.contains(e)) ? null : (e ? e.tagName + '.' + e.className : 'none'); }).filter(Boolean); }
        const calls = [...document.querySelectorAll('a[href="tel:+13033189989"]')].filter(inView).map((a) => { const c = a.getBoundingClientRect(); return { cls: a.className, pos: getComputedStyle(a.closest('.callbar,.fixed-tools') || a).position, h: Math.round(c.height), w: Math.round(c.width) }; });
        const fills = [...document.querySelectorAll('a,button,input[type=submit]')].filter(inView).filter((e) => { const bg = getComputedStyle(e).backgroundColor; const plum = getComputedStyle(document.documentElement).getPropertyValue('--plum').trim(); const d = document.createElement('i'); d.style.color = plum; document.body.appendChild(d); const pc = getComputedStyle(d).color; d.remove(); return bg === pc; }).map((e) => e.textContent.trim().replace(/\s+/g, ' ').slice(0, 40));
        return { qe: b ? { x: Math.round(b.left), y: Math.round(b.top), w: Math.round(b.width), h: Math.round(b.height), right: Math.round(vw - b.right), inView: inView(qe) } : null, covered, calls, fills, overflow: document.documentElement.scrollWidth - vw, anims: document.getAnimations().map((a) => (a.animationName || a.transitionProperty || 'anim') + ':' + (a.effect?.target?.className || '')) };
      });
      r.top = await probe();
      // overlap between quick exit and text content of safety strip / demo note
      r.overlap = await page.evaluate(() => { const qe = document.querySelector('.fixed-tools').getBoundingClientRect(); const out = []; const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n; while ((n = walker.nextNode())) { if (!n.textContent.trim()) continue; const par = n.parentElement; if (par.closest('.fixed-tools,.skip,.skip-exit,script,style,.sr-only,.site-menu__panel')) continue; const rg = document.createRange(); rg.selectNodeContents(n); for (const c of rg.getClientRects()) { if (c.width && c.right > qe.left && c.left < qe.right && c.bottom > qe.top && c.top < qe.bottom) { out.push(par.className + ':' + n.textContent.trim().slice(0, 30)); break; } } } return out; });
      if (shotPages.has(p)) await page.screenshot({ path: `shots/${slug(p)}-${w}-${scheme}.png` });
      if (shotPages.has(p) && (w === 390 || w === 1440)) await page.screenshot({ path: `shots/${slug(p)}-${w}-${scheme}-full.png`, fullPage: true });
      // targets
      r.small = await page.evaluate(() => { const out = []; for (const e of document.querySelectorAll('a,button,summary,input,select,textarea,label')) { const b = e.getBoundingClientRect(); const cs = getComputedStyle(e); if (!b.width || !b.height || cs.visibility === 'hidden') continue; if (e.closest('.sr-only,.skip,.skip-exit,.site-menu__panel')) continue; if (e.tagName === 'LABEL' && !e.querySelector('input')) continue; if (e.tagName==='INPUT' && cs.opacity==='0') continue; if (cs.display === 'inline' && e.closest('p,li,dd,td,blockquote,footer,span')) continue; if (b.width < 44 || b.height < 44) out.push(`${e.tagName}${e.className ? '.' + String(e.className).split(' ')[0] : ''} "${e.textContent.trim().slice(0, 24)}" ${Math.round(b.width)}x${Math.round(b.height)}`); } return [...new Set(out)]; });
      r.struct = await page.evaluate(() => ({ lang: document.documentElement.lang, h: [...document.querySelectorAll('h1,h2,h3,h4')].filter(e=>!e.closest('.site-menu__panel')).map((e) => e.tagName[1]).join(''), h1: document.querySelectorAll('h1').length, land: ['header', 'nav', 'main', 'footer', 'aside'].map((t) => t + ':' + document.querySelectorAll(t).length).join(' '), title: document.title, imgs: [...document.querySelectorAll('img')].map((i) => (i.currentSrc || i.src).split('/').pop().slice(0, 50) + '|alt=' + (i.alt || '∅').slice(0, 40)), iframes: document.querySelectorAll('iframe').length }));
      if ((w === 390 || w === 1440)) { const ax = await new AxeBuilder({ page }).analyze(); r.axe = ax.violations.map((v) => `${v.impact}:${v.id}(${v.nodes.length}) ${v.nodes[0].target.join(' ')}`); }
      // scroll through
      const H = await page.evaluate(() => document.documentElement.scrollHeight);
      r.scroll = [];
      for (const f of [0.33, 0.66, 1]) { await page.evaluate((y) => scrollTo(0, y), Math.round((H - h) * f)); await page.waitForTimeout(120); const s = await probe(); r.scroll.push({ f, qeIn: s.qe?.inView, qeY: s.qe?.y, covered: s.covered, calls: s.calls.length, fills: s.fills, anims: s.anims }); }
      r.cookies = (await ctx.cookies()).length;
      r.third = [...new Set(reqs)];
    } catch (e) { r.err = String(e).slice(0, 200); }
    res.push(r);
    await page.close();
  }
  await ctx.close();
}
await browser.close();
fs.writeFileSync('out/sweep.json', JSON.stringify(res, null, 1));
console.log('done', res.length);
