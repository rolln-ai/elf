// First-screen shots at 1440x900 and 390x844 (2x). node scripts/first.mjs <url> <outprefix>
import { chromium } from 'playwright';
const [url, out] = process.argv.slice(2);
const b = await chromium.launch();
for (const [w, h, tag, mobile] of [[1440, 900, 'desktop', false], [390, 844, 'mobile', true]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: 'networkidle' });
  await p.waitForTimeout(1500);
  await p.screenshot({ path: `${out}-${tag}.png` });
  await ctx.close();
}
await b.close();
