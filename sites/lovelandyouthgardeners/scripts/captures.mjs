// First-screen and full-page captures at 1440, 768, and 390 (the before set uses 1440 and 390 only).
// usage (from repo root): node sites/lovelandyouthgardeners/scripts/captures.mjs <before|after> <url> [path-label]
import { chromium } from 'playwright';
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
const [phase, url, label = 'home'] = process.argv.slice(2);
const out = `sites/lovelandyouthgardeners/docs/captures/${phase}`;
mkdirSync(out, { recursive: true });
// HOST_RULES (optional) pins a host to an IP while new DNS settles, e.g.
// HOST_RULES='MAP lyg.elf.rolln.ai 216.150.1.193'
const browser = await chromium.launch(process.env.HOST_RULES ? { args: [`--host-resolver-rules=${process.env.HOST_RULES}`] } : {});
for (const [w, h] of (phase === "before" ? [[1440, 900], [390, 844]] : [[1440, 900], [768, 1024], [390, 844]])) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 500, hasTouch: w < 500 });
  const page = await ctx.newPage();
  // The old host can rate-limit; wait and retry rather than capture a 429 page.
  for (let i = 0; i < 6; i++) {
    const r = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    if (r && r.status() < 400) break;
    if (i === 5) throw new Error(`${url} answered ${r?.status()}`);
    await page.waitForTimeout(20000 * (i + 1));
  }
  // Nothing is dismissed: the newsletter pop-up stays as a first-time visitor sees it.
  await page.waitForTimeout(phase === "before" ? 7000 : 2500);
  const first = await page.screenshot({ type: 'png' });
  await sharp(first).webp({ quality: 82 }).toFile(`${out}/${label}-${w}-first.webp`);
  // scroll through so lazy images load, then back to the top
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } window.scrollTo(0, 0); });
  await page.waitForTimeout(1200);
  const full = await page.screenshot({ type: 'png', fullPage: true });
  const m = await sharp(full).metadata();
  await sharp(full).extract({ left: 0, top: 0, width: m.width, height: Math.min(m.height, 16000) }).webp({ quality: 78 }).toFile(`${out}/${label}-${w}-full.webp`);
  console.log(label, w, m.height);
  await ctx.close();
}
await browser.close();
