// Reference scan for Day 6 (Lakewood Arts) concept pitches: first screens at 1440 and 390.
// Firecrawl is not installed on this machine, so this uses headless Chrome (Playwright).
// usage (from repo root): node sites/lakewoodarts/concepts/fable/scripts/ref-shots.mjs <outdir>
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.argv[2];
mkdirSync(out, { recursive: true });
const sites = [
  ['walker', 'https://walkerart.org/'],
  ['moma', 'https://www.moma.org/'],
  ['serpentine', 'https://www.serpentinegalleries.org/'],
  ['stedelijk', 'https://www.stedelijk.nl/en'],
  ['whitney', 'https://whitney.org/'],
  ['barbican', 'https://www.barbican.org.uk/'],
  ['cooperhewitt', 'https://www.cooperhewitt.org/'],
  ['itsnicethat', 'https://www.itsnicethat.com/'],
  ['wepresent', 'https://wepresent.wetransfer.com/'],
  ['pentagram', 'https://www.pentagram.com/'],
  ['collins', 'https://www.wearecollins.com/'],
  ['teenage-engineering', 'https://teenage.engineering/'],
  ['mailchimp', 'https://mailchimp.com/'],
  ['pitch', 'https://pitch.com/'],
  ['arc', 'https://arc.net/'],
  ['poolsuite', 'https://poolsuite.net/'],
  ['risotto', 'https://risottostudio.com/'],
  ['peopleofprint', 'https://www.peopleofprint.com/'],
  ['hatopress', 'https://hatopress.net/'],
  ['printedmatter', 'https://www.printedmatter.org/'],
  ['colophon', 'https://www.colophon-foundry.org/'],
  ['ohnotype', 'https://ohnotype.co/'],
];
const browser = await chromium.launch();
const log = [];
for (const [name, url] of sites) {
  for (const [w, h, tag] of [[1440, 900, '1440'], [390, 844, '390']]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 500, hasTouch: w < 500,
      userAgent: w < 500 ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1' : 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' });
    const page = await ctx.newPage();
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForTimeout(3500);
      // Try the common cookie-banner buttons so the shot shows the design, not the banner.
      for (const label of ['Accept all', 'Accept All', 'Accept', 'I agree', 'Agree', 'Allow all', 'OK', 'Got it', 'Reject all']) {
        const b = page.getByRole('button', { name: label, exact: true }).first();
        if (await b.isVisible().catch(() => false)) { await b.click({ timeout: 2000 }).catch(() => {}); await page.waitForTimeout(800); break; }
      }
      const title = await page.title();
      await page.screenshot({ path: `${out}/${name}-${tag}.jpg`, type: 'jpeg', quality: 72 });
      log.push(`${name}\t${tag}\tok\t${title}\t${url}`);
    } catch (e) {
      log.push(`${name}\t${tag}\tfail\t${String(e.message).slice(0, 80)}\t${url}`);
    }
    await ctx.close();
  }
}
await browser.close();
writeFileSync(`${out}/log.tsv`, log.join('\n') + '\n');
console.log(log.join('\n'));
