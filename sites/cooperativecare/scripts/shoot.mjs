// Screenshots pages at 1440 and 390 for review. node scripts/shoot.mjs <base> <outdir> [paths...]
import { chromium } from 'playwright';
const [base, out, ...paths] = process.argv.slice(2);
const list = paths.length ? paths : ['/'];
const b = await chromium.launch();
for (const [w, h, tag, mobile] of [[1440, 900, 'd', false], [390, 844, 'm', true]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  p.on('pageerror', (e) => errs.push(String(e)));
  for (const path of list) {
    await p.goto(base + path, { waitUntil: 'networkidle' });
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } window.scrollTo(0, 0); });
    await p.waitForTimeout(1200);
    const name = path.replace(/\W+/g, '_') || 'home';
    await p.screenshot({ path: `${out}/${tag}${name}.png`, fullPage: true });
    const ov = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    if (ov) errs.push(`horizontal overflow on ${path}`);
  }
  if (errs.length) console.log(tag, errs);
  await ctx.close();
}
await b.close();
