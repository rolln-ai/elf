// Reference scan (Firecrawl not installed here): first screens + one scroll at 1440 and 390.
// usage (from repo root): node sites/lakewoodarts/concepts/opus/scripts/ref-shots.mjs <outdir>
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
const out = process.argv[2];
mkdirSync(out, { recursive: true });
const sites = [
  ['teenage-engineering', 'https://teenage.engineering/'],
  ['mailchimp', 'https://mailchimp.com/'],
  ['pitch', 'https://pitch.com/'],
  ['arc', 'https://arc.net/'],
  ['linear', 'https://linear.app/'],
  ['walker', 'https://walkerart.org/'],
  ['serpentine', 'https://www.serpentinegalleries.org/'],
  ['moma', 'https://www.moma.org/'],
  ['itsnicethat', 'https://www.itsnicethat.com/'],
  ['kinfolk', 'https://www.kinfolk.com/'],
  ['pentagram', 'https://www.pentagram.com/'],
  ['collins', 'https://www.wearecollins.com/'],
  ['figma-config', 'https://www.figma.com/'],
  ['tldraw', 'https://www.tldraw.com/'],
  ['poolsuite', 'https://poolsuite.net/'],
  ['whitney', 'https://whitney.org/'],
  ['exploratorium', 'https://www.exploratorium.edu/'],
  ['cooper-hewitt', 'https://www.cooperhewitt.org/'],
];
const browser = await chromium.launch();
const log = [];
for (const [name, url] of sites) {
  for (const [w, h, tag] of [[1440, 900, '1440'], [390, 844, '390']]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 500, hasTouch: w < 500 });
    const page = await ctx.newPage();
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForTimeout(4000);
      const title = await page.title();
      await page.screenshot({ path: `${out}/${name}-${tag}.jpg`, type: 'jpeg', quality: 62 });
      if (tag === '1440') { await page.mouse.wheel(0, 1400); await page.waitForTimeout(1800); await page.screenshot({ path: `${out}/${name}-1440-scroll.jpg`, type: 'jpeg', quality: 62 }); }
      log.push(`${name}\t${tag}\tok\t${title}\t${url}`);
    } catch (e) { log.push(`${name}\t${tag}\tfail\t${String(e.message).slice(0, 80)}\t${url}`); }
    await ctx.close();
  }
}
await browser.close();
writeFileSync(`${out}/log.tsv`, log.join('\n') + '\n');
console.log(log.join('\n'));
