// A continuity check for the trail's marker: scroll the home page in small
// steps and, at each one, find every visible marker. On desktop there should
// be exactly one, and it should never jump. Run against a local build:
//
//   node scripts/trail-check.mjs [base-url] [engine: chromium|webkit|firefox] [width] [height]
import * as pw from 'playwright';
const base = process.argv[2] || 'http://localhost:4330';
const engine = process.argv[3] || 'chromium';
const width = Number(process.argv[4] || 1440);
const height = Number(process.argv[5] || 900);
const browser = await pw[engine].launch();
const page = await (await browser.newContext({ viewport: { width, height } })).newPage();
await page.goto(base + '/', { waitUntil: 'networkidle' });
const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
let prev = null, none = 0, many = 0, worst = 0, worstAt = 0, minY = 1e9, maxY = -1e9, seen = 0;
const STEP = 6;
for (let y = 0; y <= max; y += STEP) {
  const dots = await page.evaluate(async (y) => {
    scrollTo({ top: y, behavior: 'instant' });
    // Scroll timelines update with the frame, so wait for two before reading.
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    return [...document.querySelectorAll('.trail__dot, .summit__dot')].filter((d) => getComputedStyle(d).display !== 'none' && getComputedStyle(d).opacity === '1').map((d) => { const r = d.getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; });
  }, Math.min(y, max));
  // Two markers in the same place (a hand-off) count as one.
  const uniq = dots.filter((d, i) => !dots.slice(0, i).some((e) => Math.hypot(e[0] - d[0], e[1] - d[1]) < 6));
  if (uniq.length === 0) none++;
  if (uniq.length > 1) many++;
  if (uniq.length === 1) {
    seen++;
    const d = uniq[0];
    minY = Math.min(minY, d[1]); maxY = Math.max(maxY, d[1]);
    if (prev) { const j = Math.hypot(d[0] - prev[0], d[1] - prev[1]); if (j > worst) { worst = j; worstAt = y; } }
    prev = d;
  } else prev = null;
}
console.log(`${engine} ${width}x${height}: steps ${Math.floor(max / STEP) + 1}, one marker ${seen}, none ${none}, more than one ${many}, biggest move in ${STEP}px of scroll ${Math.round(worst)}px (at ${worstAt}), marker screen y from ${minY} to ${maxY}`);
await browser.close();
