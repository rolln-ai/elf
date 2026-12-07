// Visual sweep: every built page at eight widths. Flags horizontal overflow and
// any heading wider than its box, H1s under 30px on phones or not larger than every H2, sentence headings, pages over 12,000px at 1440, cards over 700px wide (not .wide) at 768 and up, raw URL or "click here" link text, words broken across two lines, and one-word orphans on headings and ledes, and saves first-screen shots of chosen pages.
//   node scripts/sweep.mjs <base> <outdir> [/shot/path ...]
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import fs from 'node:fs';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const [base, outdir, ...shots] = process.argv.slice(2);
const pages = [];
const walk = (d, pre) => { for (const f of fs.readdirSync(d)) { const p = `${d}/${f}`; if (f === '_astro' || f === 'uploads') continue; if (fs.statSync(p).isDirectory()) walk(p, `${pre}/${f}`); else if (f.endsWith('.html')) pages.push(f === 'index.html' ? (pre || '/') : `${pre}/${f.replace(/\.html$/, '')}`); } };
walk('.vercel/output/static', '');
// SITEMAP=1 adds every old sitemap URL from docs/url-map.csv (redirects are followed).
if (process.env.SITEMAP) for (const row of fs.readFileSync('docs/url-map.csv', 'utf8').trim().split('\n').slice(1)) { const [old, source] = row.split(','); if (source === 'sitemap' && !pages.includes(old)) pages.push(old); }
const b = await chromium.launch();
let bad = 0;
const widths = (process.env.WIDTHS || '320,390,768,821,901,1024,1440,1920').split(',').map(Number);
for (const w of widths) {
  const ctx = await b.newContext({ viewport: { width: w, height: w < 800 ? 844 : 900 } });
  const pg = await ctx.newPage();
  for (const p of pages) {
    await pg.goto(base + p, { waitUntil: 'load' });
    // Load lazy media too, so card and grid sizes are final.
    await pg.evaluate(async () => { for (const i of document.images) i.loading = 'eager'; await Promise.race([Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; })))), new Promise((r) => setTimeout(r, 4000))]); });
    const r = await pg.evaluate(() => {
      const out = [];
      if (document.documentElement.scrollWidth > innerWidth) out.push(`page scrolls sideways (${document.documentElement.scrollWidth}px)`);
      for (const h of document.querySelectorAll('h1,h2,h3,.btn,.chip,.tag')) {
        if (!h.offsetParent || h.closest('[hidden]')) continue;
        if (h.scrollWidth > h.clientWidth + 1 && getComputedStyle(h).overflow !== 'hidden') out.push(`${h.tagName.toLowerCase()}.${h.className.split(' ')[0]} "${h.textContent.trim().slice(0, 40)}" ${h.scrollWidth}>${h.clientWidth}`);
        const rect = h.getBoundingClientRect();
        if (rect.right > innerWidth + 1) out.push(`${h.tagName.toLowerCase()} past the edge "${h.textContent.trim().slice(0, 40)}"`);
      }
      // Mid-word breaks: any word in a heading, button, card, or label whose text
      // range covers two lines. URLs and email addresses may wrap and are skipped.
      for (const el of document.querySelectorAll('main h1, main h2, main h3, main h4, main p, main li, main dt, main dd, main a, main figcaption, header, footer, .strip, .series-bar')) {
        if (!el.offsetParent || el.closest('[hidden]')) continue;
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        for (let n; (n = walker.nextNode());) {
          if (n.parentElement.closest('[hidden], script, style')) continue;
          for (const m of n.data.matchAll(/[^\s\u00a0\u2010-]+/g)) {
            if (/@|https?:|www\.|\.org|\.com|\//.test(m[0]) || m[0].length < 4) continue;
            const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
            const tops = [...r.getClientRects()].filter((x) => x.width > 0).map((x) => Math.round(x.top));
            if (new Set(tops.map((t) => Math.round(t / 4))).size > 1 && Math.max(...tops) - Math.min(...tops) > 6) { out.push(`mid-word break "${m[0]}" in ${el.tagName.toLowerCase()}`); }
          }
        }
      }
      // Orphans: a display heading or lede whose last line holds one short word.
      for (const el of document.querySelectorAll('.display, .lede, .card :is(h2, h3)')) {
        if (!el.offsetParent || el.closest('[hidden]')) continue;
        const words = [];
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        for (let n; (n = walker.nextNode());) for (const m of n.data.matchAll(/\S+/g)) words.push([n, m.index, m[0]]);
        if (words.length < 3) continue;
        const top = ([n, i, t]) => { const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + t.length); return r.getBoundingClientRect().top; };
        // An orphan is one word alone on the last line under a line of 3 or more words.
        const tops = words.map(top);
        const lastTop = tops.at(-1);
        const onLast = tops.filter((t) => Math.abs(t - lastTop) < 4).length;
        const prevTop = tops.filter((t) => t < lastTop - 4).at(-1);
        const onPrev = tops.filter((t) => Math.abs(t - prevTop) < 4).length;
        const last = words.at(-1);
        if (onLast === 1 && onPrev >= 3 && last[2].length <= 20) out.push(`orphan "${last[2]}" in ${el.tagName.toLowerCase()} "${el.textContent.trim().slice(0, 40)}"`);
      }
      // H1 size: never under 30px on a phone, and larger than every visible H2 on the page.
      const h1 = [...document.querySelectorAll('h1')].find((h) => h.offsetParent && !h.closest('[hidden]'));
      if (!h1) out.push('no visible h1');
      else {
        const f = parseFloat(getComputedStyle(h1).fontSize);
        if (innerWidth <= 400 && f < 30) out.push(`h1 ${f.toFixed(1)}px under 30px "${h1.textContent.trim().slice(0, 40)}"`);
        for (const h2 of document.querySelectorAll('h2')) {
          if (!h2.offsetParent || h2.closest('[hidden]')) continue;
          const f2 = parseFloat(getComputedStyle(h2).fontSize);
          if (f2 >= f) out.push(`h2 ${f2.toFixed(1)}px not smaller than h1 ${f.toFixed(1)}px "${h2.textContent.trim().slice(0, 40)}"`);
        }
      }
      // Section headings that are really sentences: over 70 characters or ending in "!".
      for (const h of document.querySelectorAll('main h2, main h3')) {
        const t = h.textContent.trim();
        if (t.length > 70 || /!$/.test(t)) out.push(`sentence heading "${t.slice(0, 50)}"`);
      }
      // Cards: none wider than 700px unless it is a deliberate .wide row card.
      if (innerWidth >= 768) for (const li of document.querySelectorAll('.cards > li:not(.wide)')) {
        if (!li.offsetParent || li.closest('[hidden]')) continue;
        const w = li.getBoundingClientRect().width;
        if (w > 700) out.push(`card ${Math.round(w)}px wide "${li.textContent.trim().slice(0, 30)}"`);
      }
      // Link text that is a raw URL or "click here".
      for (const a of document.querySelectorAll('main a, footer a')) {
        const t = a.textContent.trim();
        if (/^(https?:\/\/|www\.)\S+$/.test(t) || /click here/i.test(t)) out.push(`link text "${t.slice(0, 40)}"`);
      }
      if (innerWidth === 1440 && document.documentElement.scrollHeight > 12000) out.push(`page is ${document.documentElement.scrollHeight}px tall`);
      return out;
    });
    if (r.length) { bad += r.length; console.log(`${p} @${w}: ${[...new Set(r)].slice(0, 6).join(' | ')}`); }
    if (shots.includes(p)) await pg.screenshot({ path: `${outdir}/${(p.replace(/\//g, '_') || '_home')}-${w}.png` });
  }
  await ctx.close();
}
await b.close();
console.log(`sweep: ${pages.length} pages x ${widths.length} widths, ${bad} finding(s)`);
