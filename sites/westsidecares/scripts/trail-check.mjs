// Checks for the range and its trail (docs/climb/, v4). Run against a local build:
//
//   pnpm build && node scripts/serve-local.mjs &
//   node scripts/trail-check.mjs [base-url]
//
// At each width: the layers are hidden from assistive tech and have nothing
// to focus; nothing scrolls sideways; the ranges drift no further than the
// design allows and stay clear of the caption above the band. From 1100 px,
// where the trail is shown, it is measured from its drawn geometry: 18 px or
// more from the band's words, 32 px or more from the hours panel, no wider
// than 460 px, ending 6 px under the summit, and drawing from nothing to
// complete. Below 1100 px the trail must be absent. The closing ridge must be
// the footer's top edge (same color, no gap).
// Playwright comes from the repository root.
import { chromium, webkit, firefox } from 'playwright';

const base = process.argv[2] || 'http://localhost:4330';
const engines = { chromium, webkit, firefox };
const SIZES = [
  ['chromium', 1920, 1080], ['chromium', 1440, 900], ['chromium', 1280, 800], ['chromium', 1100, 800], ['chromium', 1024, 800], ['chromium', 390, 844], ['chromium', 320, 568],
  ['webkit', 1440, 900], ['firefox', 1440, 900],
];
let failed = 0;
const fail = (m) => { failed++; console.log('  FAIL', m); };

// Geometry in page coordinates, from what is drawn.
const geometry = () => {
  const sample = (path, n = 240) => {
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
  const band = rect(document.querySelector('.band'));
  const caption = rect(document.getElementById('hero-caption'));
  const top = (sel) => Math.min(...sample(document.querySelector(sel)).map(([, y]) => y));
  const out = { farTop: top('.range__layer--far path'), caption: caption.b, bandTop: band.t, sideways: document.documentElement.scrollWidth - innerWidth };
  const ascent = document.querySelector('.ascent');
  out.trailShown = !!ascent && getComputedStyle(ascent).display !== 'none';
  if (out.trailShown) {
    const t = sample(document.querySelector('.ascent__trail path'));
    const words = [...document.querySelectorAll('.band__status, .band__line, .rail:not([hidden])')].map(rect);
    const card = rect(document.querySelector('.band__notice'));
    let clear = Infinity, toCard = Infinity;
    for (const [x, y] of t) {
      for (const w of words) {
        const dx = Math.max(w.l - x, 0, x - w.r), dy = Math.max(w.t - y, 0, y - w.b);
        clear = Math.min(clear, Math.hypot(dx, dy));
      }
      const dx = Math.max(card.l - x, 0, x - card.r), dy = Math.max(card.t - y, 0, y - card.b);
      toCard = Math.min(toCard, Math.hypot(dx, dy));
    }
    const xs = t.map((p) => p[0]);
    const end = t[t.length - 1];
    const ridgeBox = rect(ascent);
    out.trail = { clear, toCard, width: Math.max(...xs) - Math.min(...xs), left: Math.min(...xs), endX: end[0] - band.l - (band.r - band.l) * 0.372, endBelowSummit: end[1] - (ridgeBox.t + (ridgeBox.b - ridgeBox.t) * 0.05) };
  }
  const end = document.querySelector('.range-end');
  const foot = document.querySelector('.range-end + .site-footer');
  out.ending = end && foot ? { same: getComputedStyle(end.querySelector('svg')).fill === getComputedStyle(foot).backgroundColor, gap: Math.round(foot.getBoundingClientRect().top - end.getBoundingClientRect().bottom) } : null;
  return out;
};

for (const [engine, w, h] of SIZES) {
  const browser = await engines[engine].launch();
  console.log(`${engine} ${w}x${h}`);
  // Still picture first: reduced motion.
  {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto(base + '/', { waitUntil: 'networkidle' });
    const g = await page.evaluate(geometry);
    const still = await page.evaluate(() => ({
      running: document.getAnimations().filter((a) => a.playState === 'running' && a.effect?.target?.closest?.('.landscape, .range-end')).length,
      dash: [...document.querySelectorAll('.ascent path')].map((p) => getComputedStyle(p).strokeDasharray),
    }));
    if (still.running) fail(`reduced motion: ${still.running} animations running`);
    if (still.dash.some((d) => d !== 'none')) fail(`reduced motion: trail dashed (${still.dash})`);
    const drift = w >= 700 ? 32 : 8; // the far range at its highest: 2 × --drift
    const room = g.farTop - drift - g.caption;
    let line = `  still: far range ${room.toFixed(0)} px under the caption at full drift; sideways ${g.sideways}`;
    if (g.trailShown) {
      const t = g.trail;
      line += `; trail ${t.width.toFixed(0)} px wide from x ${t.left.toFixed(0)}, ${t.clear.toFixed(0)} px from the words, ${t.toCard.toFixed(0)} px from the hours panel, ends ${t.endBelowSummit.toFixed(1)} px under the summit (${t.endX.toFixed(1)} px across)`;
      if (t.clear < 18) fail(`trail within ${t.clear.toFixed(1)} px of the band's words`);
      if (t.toCard < 32) fail(`trail within ${t.toCard.toFixed(1)} px of the hours panel`);
      if (t.width > 460) fail(`trail ${t.width.toFixed(0)} px wide`);
      if (Math.abs(t.endBelowSummit - 6) > 1.5 || Math.abs(t.endX) > 1.5) fail('trail does not end 6 px under the summit');
      if (w < 1100) fail('trail shown below 1100 px');
    } else {
      line += '; trail not shown (ranges alone)';
      if (w >= 1100) fail('trail missing from 1100 px');
    }
    if (g.ending) {
      line += `; closing ridge ${g.ending.same ? 'matches' : 'does NOT match'} the footer, gap ${g.ending.gap} px`;
      if (!g.ending.same || g.ending.gap > 0) fail("closing ridge is not the footer's top edge");
    }
    console.log(line);
    if (room < 16) fail('far range reaches the caption');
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
  const supported = await page.evaluate(() => CSS.supports('animation-timeline: view()'));
  let minDrift = 0, maxDrift = 0, first = null, last = null, sideways = 0;
  for (let y = 0; y <= max; y += 40) {
    await page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), y);
    const s = await page.evaluate(() => {
      const ty = (el) => new DOMMatrix(getComputedStyle(el).transform === 'none' ? undefined : getComputedStyle(el).transform).m42;
      const p = document.querySelector('.ascent__trail path');
      const len = p ? parseFloat(getComputedStyle(p).strokeDasharray) || 0 : 0;
      return { far: ty(document.querySelector('.range__layer--far')), undrawn: len ? (parseFloat(getComputedStyle(p).strokeDashoffset) || 0) / len : 0, sideways: document.documentElement.scrollWidth - innerWidth };
    });
    minDrift = Math.min(minDrift, s.far);
    maxDrift = Math.max(maxDrift, s.far);
    first ??= s.undrawn;
    last = s.undrawn;
    sideways = Math.max(sideways, s.sideways);
  }
  console.log(`  motion (${supported ? 'scroll timelines' : 'no scroll timelines: still picture'}): far range drift ${minDrift.toFixed(1)} to ${maxDrift.toFixed(1)} px${w >= 1100 ? `; trail undrawn ${(first * 100).toFixed(0)}% at the top of the page, ${(last * 100).toFixed(0)}% at the end` : ''}; sideways ${sideways}`);
  if (supported) {
    if (w >= 1100 && first < 0.99) fail('trail is already drawn at the top of the page');
    if (w >= 1100 && last > 0.001) fail('trail never completes');
    if (Math.max(-minDrift, maxDrift) > 40.5) fail('drift over 40 px');
  }
  if (sideways) fail(`sideways scroll ${sideways}`);
  await ctx.close();
  await browser.close();
}
console.log(failed ? `${failed} failed` : 'all checks pass');
process.exit(failed ? 1 : 0);
