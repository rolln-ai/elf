// Captures for the Day 4 directions pass (docs/directions/).
//   node scripts/directions-shots.mjs fix   <base> <before|after>   hero at 390/768/1024/1440, impact at 390/1440
//   node scripts/directions-shots.mjs theme <base> <name>           home and /give/ full pages at 390 and 1440
//   node scripts/directions-shots.mjs final <base> [folder]         the chosen design, to docs/directions/<folder>/
//                                                                   (union-final by default; brand-motion for the current look).
//                                                                   Stills are taken with reduced motion, so they show the settled page.
// Also prints how far the hours sign overlaps the hero photo at each width.
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { mkdirSync } from 'node:fs';
import sharp from 'sharp';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const [mode, base, tag] = process.argv.slice(2);
const dir = resolve(import.meta.dirname, '../docs/directions', mode === 'fix' ? 'fixes' : mode === 'final' ? (tag || 'union-final') : tag);
mkdirSync(dir, { recursive: true });
const jpg = (buf, file) => sharp(buf).jpeg({ quality: 82, mozjpeg: true }).toFile(resolve(dir, file));
const b = await chromium.launch();
const open = async (w, h) => {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: w < 700 ? 2 : 1, isMobile: w < 700, hasTouch: w < 700, reducedMotion: 'reduce' });
  return [ctx, await ctx.newPage()];
};
const settle = async (p) => {
  await p.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 50)); } window.scrollTo(0, 0); await document.fonts.ready; });
  await p.waitForTimeout(400);
};

if (mode === 'fix') {
  for (const [w, h] of [[390, 844], [768, 1024], [1024, 768], [1440, 900]]) {
    const [ctx, p] = await open(w, h);
    await p.goto(base + '/', { waitUntil: 'networkidle' });
    await settle(p);
    await p.addStyleTag({ content: '.hd{position:static!important}' });
    const o = await p.evaluate(() => {
      const s = document.querySelector('.sign').getBoundingClientRect();
      const f = document.querySelector('.hero__frame').getBoundingClientRect();
      const x = Math.max(0, Math.min(s.right, f.right) - Math.max(s.left, f.left));
      const y = Math.max(0, Math.min(s.bottom, f.bottom) - Math.max(s.top, f.top));
      return { overlapW: Math.round(x), overlapH: Math.round(y), sign: [s.left, s.top, s.right, s.bottom].map(Math.round), photo: [f.left, f.top, f.right, f.bottom].map(Math.round), overflow: document.documentElement.scrollWidth > innerWidth };
    });
    console.log(tag, w, JSON.stringify(o));
    await jpg(await p.locator('.hero').screenshot(), `${tag}-hero-${w}.jpg`);
    if (w === 390 || w === 1440) await jpg(await p.locator('#impact').screenshot(), `${tag}-impact-${w}.jpg`);
    await ctx.close();
  }
} else if (mode === 'final') {
  // The chosen design. Home and /give/ at 390 and 1440; the hours band and hero
  // together at six widths, so the faces can be checked; the impact section.
  for (const [w, h] of [[375, 812], [390, 844], [768, 1024], [1024, 768], [1280, 800], [1440, 900]]) {
    const [ctx, p] = await open(w, h);
    await p.goto(base + '/', { waitUntil: 'networkidle' });
    await settle(p);
    if (w === 390 || w === 1440) {
      await jpg(await p.screenshot({ fullPage: true }), `home-${w}.jpg`);
      await jpg(await p.screenshot(), `home-${w}-first.jpg`);
    }
    await p.addStyleTag({ content: '.hd{position:static!important}' });
    const o = await p.evaluate(() => {
      const s = document.querySelector('.sign').getBoundingClientRect(); const f = document.querySelector('.hero__fig').getBoundingClientRect(); const hero = document.querySelector('.hero').getBoundingClientRect();
      const img = document.querySelector('.hero__frame img').getBoundingClientRect();
      const x = Math.min(s.right, f.right) - Math.max(s.left, f.left); const y = Math.min(s.bottom, f.bottom) - Math.max(s.top, f.top);
      return { overlap: x > 0.5 && y > 0.5 ? Math.round(x * y) : 0, bandEndsAbovePhoto: Math.round(f.top - s.bottom), photoShowsTopPx: Math.round(img.height / (img.width / 502)), clip: { x: 0, y: s.top + scrollY, width: innerWidth, height: hero.bottom - s.top }, overflow: document.documentElement.scrollWidth > innerWidth };
    });
    console.log(w, JSON.stringify({ ...o, clip: undefined }));
    await jpg(await p.screenshot({ fullPage: true, clip: o.clip }), `hero-${w}.jpg`);
    if (w === 390 || w === 1440) {
      await jpg(await p.locator('#impact').screenshot(), `impact-${w}.jpg`);
      await p.goto(base + '/give/', { waitUntil: 'networkidle' });
      await settle(p);
      await jpg(await p.screenshot({ fullPage: true }), `give-${w}.jpg`);
      await jpg(await p.screenshot(), `give-${w}-first.jpg`);
    }
    await ctx.close();
  }
} else {
  for (const [w, h] of [[390, 844], [1440, 900]]) {
    const [ctx, p] = await open(w, h);
    for (const [path, n] of [['/', 'home'], ['/give/', 'give']]) {
      await p.goto(base + path, { waitUntil: 'networkidle' });
      await settle(p);
      await jpg(await p.screenshot({ fullPage: true }), `${tag}-${n}-${w}.jpg`);
      await jpg(await p.screenshot(), `${tag}-${n}-${w}-first.jpg`);
      const ov = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth);
      if (ov) console.log('OVERFLOW', tag, path, w);
    }
    await ctx.close();
  }
}
await b.close();
console.log('done', mode, tag);
