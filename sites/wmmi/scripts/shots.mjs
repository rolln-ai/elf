// Screenshots for review (never committed output): node scripts/shots.mjs base outdir path[,path] [widths]
import { launch, heightFor } from './lib/browser.mjs';
const [base, out, list, ws = '1440,1024,768,390,320', full = 'full'] = process.argv.slice(2);
const browser = await launch();
for (const w of ws.split(',').map(Number)) {
  const ctx = await browser.newContext({ viewport: { width: w, height: heightFor(w) }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  for (const p of list.split(',')) {
    await page.goto(base + p, { waitUntil: 'networkidle' });
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
    await page.waitForLoadState('networkidle');
    const name = `${out}/${(p.replace(/\//g, '_').replace(/^_$/, '_home'))}-${w}.png`;
    await page.screenshot({ path: name, fullPage: full === 'full' });
    console.log(name);
  }
  await ctx.close();
}
await browser.close();
