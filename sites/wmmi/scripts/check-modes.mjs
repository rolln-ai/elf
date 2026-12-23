// The page for every reader: simulated color vision, forced colors (Windows
// High Contrast), and prefers-contrast: more. On a set of pages that covers
// every layout, at 390 and 1440:
//   1. Color vision. Every pair of text color and the solid ground behind it,
//      as rendered, still reads at 4.5 to 1 (3 to 1 for large type) under
//      protanopia, deuteranopia, and tritanopia (Machado, Oliveira, and
//      Fernandes 2009, full severity) and with no color at all. Links inside a
//      sentence are underlined, so they never depend on color alone.
//   2. Forced colors. Every button keeps a visible border, every icon is drawn
//      in the color of its words (so the system palette reaches it), the menu
//      button shows, and a focused link still shows its ring.
//   3. prefers-contrast: more. Every button carries a solid border at least
//      2px wide in the color of its words, or (Donate in the black header, whose
//      words are black on pink) in a color that stands out from the ground
//      around it at 3 to 1, and the lines between rows (.ruled, .person,
//      .menu-list) stand out from their ground at 3 to 1.
// Screenshots of each mode go to the folder given with --shots, for a look.
//   node scripts/check-modes.mjs [base-url] [/path ...] [--widths 390,1440] [--shots dir]
// Exits 1 on any finding.
import fs from 'node:fs';
import { input, launch, heightFor, MISSING } from './lib/browser.mjs';
const si = process.argv.indexOf('--shots');
const shots = si >= 0 ? process.argv.splice(si, 2)[1] : null;
const run = input([390, 1440]);
run.paths = [...new Set([...run.paths, MISSING])];
if (shots) fs.mkdirSync(shots, { recursive: true });

const SIM = {
  protanopia: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  deuteranopia: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
  tritanopia: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.3039]],
  achromatopsia: [[0.2126, 0.7152, 0.0722], [0.2126, 0.7152, 0.0722], [0.2126, 0.7152, 0.0722]],
};
const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const sim = (m, rgb) => { const l = rgb.map(lin); return m.map((row) => Math.min(1, Math.max(0, row[0] * l[0] + row[1] * l[1] + row[2] * l[2]))); };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

let bad = 0, pairs = 0, pages = 0;
const fail = (m) => { bad++; console.log('FAIL ' + m); };
const browser = await launch();
for (const w of run.widths) {
  for (const mode of ['normal', 'forced', 'more']) {
    const ctx = await browser.newContext({ viewport: { width: w, height: heightFor(w) }, reducedMotion: 'reduce', forcedColors: mode === 'forced' ? 'active' : 'none', contrast: mode === 'more' ? 'more' : 'no-preference' });
    const page = await ctx.newPage();
    for (const p of run.paths) {
      await page.goto(run.base + p, { waitUntil: 'load' });
      pages++;
      if (shots) await page.screenshot({ path: `${shots}/${mode}-${(p.replace(/\//g, '_') || '_home')}-${w}.png`, fullPage: false });
      if (mode === 'normal') {
        // 1. the text pairs as rendered, and underlined links
        const found = await page.evaluate(() => {
          const rgb = (s) => { const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return null; const v = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return v.length > 3 && v[3] < 1 ? null : v.slice(0, 3); };
          const ground = (el) => { for (let e = el; e; e = e.parentElement) { const c = getComputedStyle(e); if (c.backgroundImage !== 'none' && !e.matches('body, html')) return 'image'; const b = rgb(c.backgroundColor); if (b) return b; } return [255, 255, 255]; };
          const seen = new Map(), links = [];
          const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
          while (walk.nextNode()) {
            const t = walk.currentNode, el = t.parentElement;
            if (!t.data.trim() || el.closest('script, style, .sr, [hidden], svg') || !el.getClientRects().length) continue;
            const c = getComputedStyle(el);
            const fg = rgb(c.color), bg = ground(el);
            if (!fg || bg === 'image') continue;
            const large = parseFloat(c.fontSize) >= 24 || (parseFloat(c.fontSize) >= 18.66 && parseInt(c.fontWeight, 10) >= 700);
            const key = `${fg}|${bg}|${large}`;
            if (!seen.has(key)) seen.set(key, { fg, bg, large, sample: t.data.trim().slice(0, 30) });
          }
          for (const a of document.querySelectorAll('main p a, main li a, main dd a, main td a')) {
            const line = a.closest('p, li, dd, td');
            if (a.closest('.btn, nav, .kicker, .actions') || a.matches('.btn, .link') || a.parentElement.matches('h2, h3, h4') || line.textContent.trim().length <= a.textContent.trim().length + 3) continue;
            if (!getComputedStyle(a).textDecorationLine.includes('underline')) links.push(a.textContent.trim().slice(0, 30));
          }
          return { pairs: [...seen.values()], links };
        });
        for (const { fg, bg, large, sample } of found.pairs) {
          pairs++;
          for (const [name, m] of Object.entries(SIM)) {
            const r = ratio(sim(m, fg), sim(m, bg));
            if (r < (large ? 3 : 4.5)) fail(`${p} @${w}: "${sample}" (rgb ${fg} on rgb ${bg}) falls to ${r.toFixed(2)} to 1 with ${name}`);
          }
        }
        for (const l of found.links) fail(`${p} @${w}: the link "${l}" inside a sentence is not underlined`);
      } else if (mode === 'forced') {
        // 2. buttons, icons, the menu button, and the focus ring
        const found = await page.evaluate(() => {
          const out = [];
          for (const b of document.querySelectorAll('.btn')) {
            if (!b.getClientRects().length) continue;
            const c = getComputedStyle(b);
            if (parseFloat(c.borderTopWidth) < 1 || c.borderTopStyle === 'none') out.push(`the button "${b.textContent.trim().slice(0, 30)}" has no border`);
          }
          for (const u of document.querySelectorAll('svg[aria-hidden="true"]')) {
            if (!u.getClientRects().length || u.closest('svg.receiver, svg.telephone')) continue;
            const c = getComputedStyle(u);
            const paint = [c.fill, c.stroke].filter((x) => x && x !== 'none');
            if (paint.length && !paint.includes(c.color)) out.push(`an icon in "${(u.parentElement.textContent || '').trim().slice(0, 30)}" is painted ${paint.join('/')}, not the color of its words (${c.color})`);
          }
          const menu = document.querySelector('header details.menu summary');
          if (innerWidth < 1024 && (!menu.getClientRects().length || getComputedStyle(menu).visibility === 'hidden')) out.push('the menu button does not show');
          return out;
        });
        for (const m of [...new Set(found)]) fail(`${p} @${w} forced colors: ${m}`);
        await page.keyboard.press('Tab'); await page.keyboard.press('Tab');
        const ring = await page.evaluate(() => { const c = getComputedStyle(document.activeElement); return c.outlineStyle !== 'none' && parseFloat(c.outlineWidth) >= 2; });
        if (!ring) fail(`${p} @${w} forced colors: the focused element shows no ring`);
      } else {
        // 3. prefers-contrast: more
        const found = await page.evaluate(() => {
          const out = [];
          const rgb = (s) => (s.match(/[\d.]+/g) || []).map(Number);
          const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
          const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
          const ratio = (a, b) => { const x = lum(rgb(a)), y = lum(rgb(b)); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
          const ground = (el) => { for (let e = el; e; e = e.parentElement) { const bg = getComputedStyle(e).backgroundColor; if (rgb(bg)[3] !== 0 && bg !== 'transparent' && bg !== 'rgba(0, 0, 0, 0)') return bg; } return 'rgb(255, 255, 255)'; };
          for (const b of document.querySelectorAll('.btn')) {
            if (!b.getClientRects().length) continue;
            const c = getComputedStyle(b);
            const edge = c.borderTopStyle === 'solid' && parseFloat(c.borderTopWidth) >= 2;
            if (!edge || (c.borderTopColor !== c.color && ratio(c.borderTopColor, ground(b.parentElement)) < 3)) out.push(`the button "${b.textContent.trim().slice(0, 30)}" has no 2px edge in the color of its words, or one that stands out from its ground`);
          }
          for (const r of document.querySelectorAll('.ruled > li, .person, .menu-list li')) {
            if (!r.getClientRects().length) continue;
            const c = getComputedStyle(r);
            const w = ['Top', 'Bottom'].find((s) => parseFloat(c[`border${s}Width`]) > 0);
            if (w && ratio(c[`border${w}Color`], ground(r)) < 3) out.push(`a .${r.className.split(' ')[0] || r.parentElement.className.split(' ')[0]} line (${c[`border${w}Color`]}) does not stand out from its ground at 3 to 1`);
          }
          return out;
        });
        for (const m of [...new Set(found)]) fail(`${p} @${w} more contrast: ${m}`);
      }
    }
    await ctx.close();
  }
}
await browser.close();
console.log(bad ? `check-modes: ${bad} problem(s)` : `check-modes: ${pairs} text pairs read at AA under protanopia, deuteranopia, tritanopia, and no color; links in sentences are underlined; forced colors keep borders, the menu, and the ring; more contrast edges every button and every rule line so it stands out (${run.paths.length} pages at ${run.widths.join(' and ')}, ${pages} page loads)`);
process.exit(bad ? 1 : 0);
