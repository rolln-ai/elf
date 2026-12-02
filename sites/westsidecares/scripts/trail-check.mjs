// Checks for the range and its trail (docs/climb/, v4). Run against a local build:
//
//   pnpm build && node scripts/serve-local.mjs &
//   node scripts/trail-check.mjs [base-url]
//
// At each width: the layer is hidden from assistive tech and has nothing to
// focus; nothing scrolls sideways; the band's trail draws from nothing to
// complete; the closing trail is complete before the page ends; the ranges
// drift no further than the design allows; and the trail and the ridges keep
// clear of the words around them (measured from the drawn geometry).
// Playwright comes from the repository root.
import { chromium, webkit, firefox } from 'playwright';

const base = process.argv[2] || 'http://localhost:4330';
const engines = { chromium, webkit, firefox };
const SIZES = [
  ['chromium', 1920, 1080], ['chromium', 1440, 900], ['chromium', 1024, 800], ['chromium', 390, 844], ['chromium', 320, 568],
  ['webkit', 1440, 900], ['firefox', 1440, 900],
];
let failed = 0;
const fail = (m) => { failed++; console.log('  FAIL', m); };

// Screen geometry of an SVG path, sampled along its length (page coordinates).
const geometry = () => {
  const sample = (path, n = 160) => {
    const m = path.getScreenCTM();
    const L = path.getTotalLength();
    const out = [];
    for (let i = 0; i <= n; i++) {
      const p = path.getPointAtLength((L * i) / n).matrixTransform(m);
      out.push([p.x, p.y + scrollY]);
    }
    return out;
  };
  const rect = (el) => { const r = el.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top + scrollY, b: r.bottom + scrollY }; };
  const trail = sample(document.querySelector('.ascent path'));
  // The band's words and the hours panel.
  const words = [...document.querySelectorAll('.band__status, .band__line, .band__notice, .rail:not([hidden])')].map(rect);
  let clear = Infinity;
  for (const [x, y] of trail) for (const w of words) if (x >= w.l - 8 && x <= w.r + 8) clear = Math.min(clear, w.t - y);
  // Highest point of each back range at rest, against the caption above the band.
  const top = (sel) => Math.min(...sample(document.querySelector(sel)).map(([, y]) => y));
  const caption = rect(document.getElementById('hero-caption'));
  const band = rect(document.querySelector('.band'));
  return { clear, farTop: top('.range__layer--far path'), midTop: top('.range__layer--mid path'), caption: caption.b, bandTop: band.t, sideways: document.documentElement.scrollWidth - innerWidth };
};

for (const [engine, w, h] of SIZES) {
  const browser = await engines[engine].launch();
  console.log(`${engine} ${w}x${h}`);
  // Still picture first: reduced motion. (drift: the far range at its highest, 2 × --drift)
  {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto(base + '/', { waitUntil: 'networkidle' });
    const g = await page.evaluate(geometry);
    const still = await page.evaluate(() => ({
      running: document.getAnimations().filter((a) => a.playState === 'running' && a.effect?.target?.closest?.('.landscape, .range-end')).length,
      dash: [...document.querySelectorAll('.ascent path, .range-end__trail path')].map((p) => getComputedStyle(p).strokeDasharray),
    }));
    if (still.running) fail(`reduced motion: ${still.running} animations running`);
    if (still.dash.some((d) => d !== 'none')) fail(`reduced motion: trail dashed (${still.dash})`);
    const drift = w >= 700 ? 32 : 8; // the far range's furthest drift upward
    console.log(`  still: trail-to-words ${g.clear.toFixed(0)} px; far range peak ${(g.bandTop - g.farTop).toFixed(0)} px above the band, ${(g.farTop - drift - g.caption).toFixed(0)} px under the caption at full drift; sideways ${g.sideways}`);
    if (g.clear < 12) fail(`trail within ${g.clear.toFixed(1)} px of the band's words`);
    if (g.farTop - drift - g.caption < 16) fail('far range reaches the caption');
    if (g.sideways) fail(`sideways scroll ${g.sideways}`);
    await ctx.close();
  }
  // Motion.
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  const a11y = await page.evaluate(() => {
    const layers = [...document.querySelectorAll('.range, .ascent, .range-end')];
    return {
      hidden: layers.every((l) => l.getAttribute('aria-hidden') === 'true'),
      focusable: layers.flatMap((l) => [...l.querySelectorAll('a, button, input, [tabindex], svg:not([focusable="false"])')]).length,
      count: layers.length,
    };
  });
  if (a11y.count !== 3 || !a11y.hidden || a11y.focusable) fail(`layers ${a11y.count}, aria-hidden ${a11y.hidden}, focusable ${a11y.focusable}`);
  const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  let minDrift = 0, maxDrift = 0, ascStart = null, ascEnd = null, sideways = 0;
  const supported = await page.evaluate(() => CSS.supports('animation-timeline: view()'));
  for (let y = 0; y <= max; y += 40) {
    await page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), y);
    const s = await page.evaluate(() => {
      const ty = (el) => new DOMMatrix(getComputedStyle(el).transform === 'none' ? undefined : getComputedStyle(el).transform).m42;
      const off = (p) => parseFloat(getComputedStyle(p).strokeDashoffset) || 0;
      const len = (p) => parseFloat(getComputedStyle(p).strokeDasharray) || 0;
      const a = document.querySelector('.ascent path');
      return { far: ty(document.querySelector('.range__layer--far')), asc: len(a) ? off(a) / len(a) : 0, sideways: document.documentElement.scrollWidth - innerWidth };
    });
    minDrift = Math.min(minDrift, s.far);
    maxDrift = Math.max(maxDrift, s.far);
    if (y === 0) ascStart = s.asc;
    ascEnd = s.asc;
    sideways = Math.max(sideways, s.sideways);
  }
  await page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), max);
  await page.waitForTimeout(100);
  const end = await page.evaluate(() => {
    const p = document.querySelector('.range-end__trail path');
    const len = parseFloat(getComputedStyle(p).strokeDasharray) || 0;
    const r = document.querySelector('.range-end').getBoundingClientRect();
    return { left: len ? (parseFloat(getComputedStyle(p).strokeDashoffset) || 0) / len : 0, top: Math.round(r.top) };
  });
  console.log(`  motion (${supported ? 'scroll timelines' : 'no scroll timelines: still picture'}): far range drift ${minDrift.toFixed(1)} to ${maxDrift.toFixed(1)} px; band trail undrawn ${(ascStart * 100).toFixed(0)}% at top, ${(ascEnd * 100).toFixed(0)}% at end; closing trail undrawn ${(end.left * 100).toFixed(1)}% at the end of the page (its ridge at y ${end.top}); sideways ${sideways}`);
  if (supported) {
    if (ascStart < 0.99) fail('band trail is already drawn at the top of the page');
    if (ascEnd > 0.001) fail('band trail never completes');
    if (Math.max(-minDrift, maxDrift) > 40.5) fail('drift over 40 px');
  }
  if (end.left > 0.001) fail('closing trail not complete at the end of the page');
  if (sideways) fail(`sideways scroll ${sideways}`);
  await ctx.close();
  await browser.close();
}
console.log(failed ? `${failed} failed` : 'all checks pass');
process.exit(failed ? 1 : 0);
