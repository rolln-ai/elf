// Checks for the Day 26 "fable" concept. Run from the repo root:
//   timeout 240 node sites/posada/concepts/fable/tools/check.mjs [outDir]
// It tests horizontal overflow, first-screen actions, tap targets, heading breaks, the visible word count,
// contrast for every text node, and the lineup motion mid-scroll. With outDir it also saves review screenshots there.
import { createRequire } from 'node:module';
import path from 'node:path';
import { mkdir } from 'node:fs/promises';
import { serve, loadAll } from '../screens/shoot.mjs';

const require = createRequire(path.join(process.env.ELF_ROOT || process.cwd(), 'package.json'));
const { chromium } = require('playwright');

const outDir = process.argv[2];
if (outDir) await mkdir(outDir, { recursive: true });
const sizes = [[1440, 900], [1440, 1110], [1280, 720], [1366, 768], [1024, 768], [768, 1024], [390, 844], [320, 640]];
let failed = 0;
const fail = (m) => { failed++; console.log('FAIL ' + m); };

const { server, url } = await serve();
const browser = await chromium.launch();
try {
  for (const [w, h] of sizes) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 600, hasTouch: w < 600 });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    if (outDir) await page.screenshot({ path: path.join(outDir, `first-${w}x${h}.png`) });
    const r = await page.evaluate(() => {
      const box = (el) => { const b = el.getBoundingClientRect(); return { top: Math.round(b.top), bottom: Math.round(b.bottom), left: Math.round(b.left), right: Math.round(b.right), w: Math.round(b.width), h: Math.round(b.height) }; };
      const q = (s) => document.querySelector(s);
      const lines = (el) => { const r = document.createRange(); r.selectNodeContents(el); return new Set([...r.getClientRects()].map((c) => Math.round(c.top))).size; };
      const textWidth = (el) => {
        const rs = []; const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        for (let n; (n = tw.nextNode());) { if (!n.data.trim()) continue; const r = document.createRange(); r.selectNodeContents(n); rs.push(...r.getClientRects()); }
        return Math.round(Math.max(...rs.map((c) => c.right)) - Math.min(...rs.map((c) => c.left)));
      };
      // Any heading that breaks inside a word: compare each word's rects.
      const broken = [];
      for (const hd of document.querySelectorAll('h1, h2, h3, .names, .statement, .who')) {
        const walker = document.createTreeWalker(hd, NodeFilter.SHOW_TEXT);
        for (let n; (n = walker.nextNode());) {
          const re = /\S+/g; let m;
          while ((m = re.exec(n.data))) {
            const rg = document.createRange(); rg.setStart(n, m.index); rg.setEnd(n, m.index + m[0].length);
            if (new Set([...rg.getClientRects()].map((c) => Math.round(c.top))).size > 1) broken.push(m[0]);
          }
        }
        if (hd.scrollWidth > hd.clientWidth + 1) broken.push('overflow:' + hd.textContent.trim().slice(0, 24));
      }
      const small = [...document.querySelectorAll('a, button')].filter((a) => a.offsetParent).map((a) => ({ t: a.textContent.trim().slice(0, 28), ...box(a) })).filter((b) => b.h < 48);
      return {
        overflow: document.documentElement.scrollWidth - innerWidth,
        donate: box(q('.masthead__actions .btn:not(.btn--outline)')), volunteer: box(q('.masthead__actions .btn--outline')), help: box(q('.help')),
        lead: box(q('.hero__lead')), leadLines: lines(q('.hero__lead')), rest: box(q('.hero__rest')), restLines: lines(q('.hero__rest')),
        photo: box(q('.hero__photo img')), h1: box(q('h1')), broken, small, textW: textWidth(q('h1')),
        h1Count: document.querySelectorAll('h1').length,
      };
    });
    console.log(`${w}x${h}: overflow ${r.overflow}; headline text ${r.textW}px wide, ${r.leadLines} line(s); rest ${r.restLines} line(s); h1 bottom ${r.h1.bottom}; photo ${r.photo.left}-${r.photo.right} (${r.photo.w}x${r.photo.h}) top ${r.photo.top}, shows ${Math.max(0, Math.min(h, r.photo.bottom) - r.photo.top)}px (${Math.round(100 * Math.max(0, Math.min(h, r.photo.bottom) - r.photo.top) / r.photo.h)}%)`);
    if (r.overflow > 0) fail(`${w}: horizontal overflow ${r.overflow}px`);
    for (const k of ['donate', 'volunteer', 'help']) if (r[k].bottom > h || r[k].h === 0) fail(`${w}x${h}: ${k} is not on the first screen`);
    if (r.broken.length) fail(`${w}: breaks inside a word or overflows: ${r.broken.join(', ')}`);
    if (r.small.length) fail(`${w}: tap targets under 48px: ${JSON.stringify(r.small)}`);
    if (r.h1Count !== 1) fail('expected one h1');
    if (w >= 600 && r.photo.w <= r.textW) fail(`${w}: photo (${r.photo.w}) is not wider than the text block (${r.textW})`);
    await ctx.close();
  }

  // Word count, contrast, and alt text at 1440.
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await loadAll(page);
    const r = await page.evaluate(() => {
      const words = (s) => (s.trim().match(/\S+/g) || []).length;
      const main = words(document.querySelector('main').innerText) + words(document.querySelector('.masthead').innerText);
      const footer = words(document.querySelector('footer').innerText);
      const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
      const parse = (s) => { const m = s.match(/[\d.]+/g).map(Number); return { rgb: m.slice(0, 3), a: m.length > 3 ? m[3] : 1 }; };
      const bgOf = (el) => { for (let e = el; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c.a > 0.99) return c.rgb; } return [255, 255, 255]; };
      const pairs = new Map();
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let n; (n = walker.nextNode());) {
        if (!n.data.trim()) continue;
        const el = n.parentElement; if (!el.offsetParent || el.closest('.skip')) continue;
        const cs = getComputedStyle(el); const fg = parse(cs.color).rgb; const bg = bgOf(el);
        const a = lum(fg), b = lum(bg); const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
        const key = `${fg} on ${bg}`;
        const size = parseFloat(cs.fontSize);
        const prev = pairs.get(key);
        if (!prev || size < prev.minSize) pairs.set(key, { ratio: ratio.toFixed(2), minSize: size, sample: n.data.trim().slice(0, 30) });
      }
      const noAlt = [...document.images].filter((i) => !i.alt).map((i) => i.src);
      const notLoaded = [...document.images].filter((i) => !i.naturalWidth).map((i) => i.src);
      const heads = [...document.querySelectorAll('h1, h2, h3')].map((x) => x.tagName + ' ' + x.textContent.trim().replace(/\s+/g, ' '));
      const smallest = Math.min(...[...document.querySelectorAll('main p, main li, main a, .masthead a')].filter((e) => e.offsetParent).map((e) => parseFloat(getComputedStyle(e).fontSize)));
      return { main, footer, pairs: [...pairs], noAlt, notLoaded, heads, smallest, text: document.body.innerText };
    });
    console.log(`words: ${r.main} in the header and main, ${r.footer} in the footer`);
    if (r.main > 450) fail(`word count ${r.main} is over 450`);
    for (const [k, v] of r.pairs) { console.log(`contrast ${v.ratio} rgb(${k}) smallest ${v.minSize}px "${v.sample}"`); if (v.ratio < 4.5) fail(`contrast ${v.ratio} for ${k}`); }
    if (r.noAlt.length) fail('images without alt: ' + r.noAlt.join(', '));
    if (r.notLoaded.length) fail('images not loaded: ' + r.notLoaded.join(', '));
    if (/\u2014| \u2013 /.test(r.text)) fail('em dash or spaced en dash in page text');
    console.log('smallest text in the header and main: ' + r.smallest + 'px');
    console.log(r.heads.join('\n'));
    await ctx.close();
  }

  // Motion: the fair lineup mid-scroll at 1440x900 and at 390x844, and the sticky call block.
  for (const [w, h] of [[1440, 900], [768, 1024], [390, 844]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: w < 600, hasTouch: w < 600 });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await loadAll(page);
    for (const sel of ['.lineup--fair', '.lineup--homes']) {
      for (const at of [0.95, 0.6, 0.2]) {
        const g = await page.evaluate(async ([sel, at]) => {
          const el = document.querySelector(sel);
          scrollTo(0, el.getBoundingClientRect().top + scrollY - innerHeight * at);
          await new Promise((r) => setTimeout(r, 250));
          const b = [...el.querySelectorAll('img')].map((i) => i.getBoundingClientRect());
          return { gaps: [Math.round(b[1].left - b[0].right), Math.round(b[2].left - b[1].right)], overflow: document.documentElement.scrollWidth - innerWidth, left: Math.round(b[0].left), right: Math.round(b[2].right), row: Math.round(b[1].top - b[0].top) };
        }, [sel, at]);
        console.log(`${w} ${sel} top at ${at * 100}% of the screen: gaps ${g.gaps} (left ${g.left}, right ${g.right}), overflow ${g.overflow}`);
        if (g.overflow > 0) fail(`${w}: overflow ${g.overflow} mid-motion`);
        if (outDir) await page.screenshot({ path: path.join(outDir, `motion-${w}-${sel.slice(9)}-${at * 100}.png`) });
      }
    }
    if (w >= 1000) {
      const s = await page.evaluate(async () => {
        const lead = document.querySelector('.alone__lead'); const list = document.querySelector('.pairs');
        const travel = Math.round(document.querySelector('.alone__track').getBoundingClientRect().height - lead.getBoundingClientRect().height);
        scrollTo(0, list.getBoundingClientRect().top + scrollY + Math.min(120, travel - 40));
        await new Promise((r) => setTimeout(r, 200));
        return { top: Math.round(lead.getBoundingClientRect().top), travel };
      });
      console.log(`${w}: call block top while the list scrolls: ${s.top}px (sticky at 36), with ${s.travel}px of travel`);
      if (s.top !== 36 || s.travel < 100) fail('the call block is not keeping pace');
      if (outDir) await page.screenshot({ path: path.join(outDir, `sticky-${w}.png`) });
    }
    await ctx.close();
  }

  if (outDir) {
    for (const [w, h, mobile] of [[1440, 900, false], [1024, 768, false], [768, 1024, false], [390, 844, true]]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce', isMobile: mobile, hasTouch: mobile });
      const page = await ctx.newPage();
      await page.goto(url, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await loadAll(page);
      await page.screenshot({ path: path.join(outDir, `full-${w}.png`), fullPage: true });
      await ctx.close();
    }
  }
} finally {
  await browser.close();
  server.close();
}
console.log(failed ? `${failed} check(s) failed` : 'all checks passed');
process.exit(failed ? 1 : 0);
