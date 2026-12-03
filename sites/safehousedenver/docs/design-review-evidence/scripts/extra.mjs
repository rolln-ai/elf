import { chromium } from 'playwright';
import fs from 'fs';
const B = 'https://safehousedenver.elf.rolln.ai'; const out = {};
const br = await chromium.launch();
// phone at 200% page zoom = 195 css px
{ const c = await br.newContext({ viewport: { width: 195, height: 422 }, deviceScaleFactor: 4 }); const p = await c.newPage();
  for (const u of ['/', '/im-experiencing-abuse/']) { await p.goto(B + u); await p.screenshot({ path: `shots/phone-zoom200-195px${u.replace(/\//g, '_')}.png` });
    out['phone200' + u] = await p.evaluate(() => { const q = (s) => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return [b.left, b.top, b.width, b.height].map(Math.round); }; return { overflow: document.documentElement.scrollWidth - innerWidth, demo: q('.demo-note'), strip: q('.safety-strip'), stripP: q('.safety-strip p'), header: q('.site-header'), h1: q('h1'), exit: q('#quick-exit'), callbar: q('.callbar') }; }); }
  await c.close(); }
// 320 geometry
{ const c = await br.newContext({ viewport: { width: 320, height: 640 } }); const p = await c.newPage(); await p.goto(B + '/');
  out.geo320 = await p.evaluate(() => { const q = (s) => { const e = document.querySelector(s); const b = e.getBoundingClientRect(); return [b.left, b.top, b.width, b.height].map(Math.round); }; return { demo: q('.demo-note'), strip: q('.safety-strip'), header: q('.site-header'), h1: q('h1'), num: q('.call-panel__num') }; });
  await c.close(); }
{ const c = await br.newContext({ viewport: { width: 390, height: 844 } }); const p = await c.newPage(); await p.goto(B + '/');
  out.geo390 = await p.evaluate(() => { const q = (s) => { const e = document.querySelector(s); const b = e.getBoundingClientRect(); return [b.left, b.top, b.width, b.height].map(Math.round); }; return { demo: q('.demo-note'), strip: q('.safety-strip'), header: q('.site-header'), h1: q('h1'), num: q('.call-panel__num'), doors: q('.doors') }; });
  // focus fully obscured by callbar?
  const hidden = [];
  for (let i = 0; i < 60; i++) { await p.keyboard.press('Tab'); const s = await p.evaluate(() => { const e = document.activeElement; const b = e.getBoundingClientRect(); const cb = document.querySelector('.callbar').getBoundingClientRect(); const ft = document.querySelector('.fixed-tools').getBoundingClientRect(); if (e.closest('.callbar,.fixed-tools')) return null; const under = b.top >= cb.top - 1; const part = b.bottom > cb.top && !under; const top = b.bottom > ft.top && b.top < ft.bottom && b.right > ft.left; return (under || part || top) ? `${under ? 'FULLY' : part ? 'partly' : 'under-exit'}: ${e.textContent.trim().slice(0, 30)}` : null; }); if (s) hidden.push(s); }
  out.focusObscured390 = hidden;
  await c.close(); }
// keyboard 1440 full order (home, donate)
for (const u of ['/', '/donate/', '/im-experiencing-abuse/']) { const c = await br.newContext({ viewport: { width: 1440, height: 900 } }); const p = await c.newPage(); await p.goto(B + u); const st = [];
  for (let i = 0; i < 40; i++) { await p.keyboard.press('Tab'); st.push(await p.evaluate(() => { const e = document.activeElement; const cs = getComputedStyle(e); const lab = e.closest('label'); return (e.tagName + ':' + (e.textContent || e.value || e.name || '').trim().replace(/\s+/g, ' ').slice(0, 28)) + (cs.outlineStyle === 'none' && !(lab && getComputedStyle(lab).outlineStyle !== 'none') ? ' NO-OUTLINE' : ''); })); if (u === '/donate/' && i === 16) await p.screenshot({ path: 'shots/focus-donate-1440.png' }); }
  out['kb1440' + u] = st.join(' > '); await c.close(); }
// donate radio keyboard + screenshots 1440 dark
{ const c = await br.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: 'dark' }); const p = await c.newPage(); await p.goto(B + '/donate/');
  out.donate1440 = await p.evaluate(() => { const q = (s) => { const e = document.querySelector(s); const b = e.getBoundingClientRect(); return [b.left, b.top, b.width, b.height].map(Math.round); }; return { panel: q('.panel'), go: q('[data-go]'), h1: q('h1'), sticky: getComputedStyle(document.querySelector('.panel')).position }; });
  await c.close(); }
// CSS/JS scan
{ const c = await br.newContext(); const p = await c.newPage(); const res = [];
  p.on('response', async (r) => { const u = r.url(); if (/\.(css|js)(\?|$)/.test(u)) { try { res.push([u, await r.text()]); } catch {} } });
  for (const u of ['/', '/donate/', '/im-experiencing-abuse/', '/search/', '/contact-us/']) await p.goto(B + u, { waitUntil: 'networkidle' });
  const inline = await p.evaluate(() => [...document.querySelectorAll('style')].map((s) => s.textContent).join('\n'));
  res.push(['inline-style', inline]);
  const pats = ['@keyframes', 'animation', 'scroll-timeline', 'view-timeline', 'view-transition', 'backdrop-filter', 'gradient', 'box-shadow', 'filter:', 'IntersectionObserver', "addEventListener('scroll'", 'addEventListener("scroll"', 'requestAnimationFrame', 'position:sticky', 'parallax', 'localStorage', 'sessionStorage', 'document.cookie', 'fetch('];
  out.scan = res.map(([u, t]) => ({ u: u.split('/').pop().slice(0, 40), bytes: t.length, hits: pats.filter((x) => t.includes(x)).map((x) => x + '×' + t.split(x).length - 1 + '') }));
  out.scanDetail = res.flatMap(([u, t]) => ['box-shadow', 'animation', 'gradient', 'filter:'].flatMap((x) => [...t.matchAll(new RegExp('.{50}' + x.replace(':', '\\:') + '.{60}', 'g'))].map((m) => m[0])));
  out.storage = await p.evaluate(() => ({ ls: localStorage.length, ss: sessionStorage.length }));
  await c.close(); }
await br.close(); fs.writeFileSync('out/extra.json', JSON.stringify(out, null, 1)); console.log(JSON.stringify(out, null, 1));
