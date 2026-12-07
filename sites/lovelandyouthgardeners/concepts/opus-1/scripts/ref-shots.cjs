// Reference scan for Day 7 (Loveland Youth Gardeners) concept pitches: first screens at 1440 and 390.
// Firecrawl is not on this machine, so this uses headless Chrome (Playwright).
// usage (from repo root, with playwright on NODE_PATH): node sites/lovelandyouthgardeners/concepts/opus-1/scripts/ref-shots.cjs <outdir>
const { chromium } = require('playwright');
const { mkdirSync, writeFileSync } = require('node:fs');
const out = process.argv[2];
mkdirSync(out, { recursive: true });
const sites = [
  ['west8', 'https://www.west8.com/'],
  ['fieldoperations', 'https://www.fieldoperations.net/'],
  ['olin', 'https://www.theolinstudio.com/'],
  ['kew', 'https://www.kew.org/'],
  ['riverford', 'https://www.riverford.co.uk/'],
  ['graza', 'https://www.graza.co/'],
  ['fishwife', 'https://eatfishwife.com/'],
  ['aesop', 'https://www.aesop.com/us/'],
  ['patagonia', 'https://www.patagonia.com/home/'],
  ['mailchimp', 'https://mailchimp.com/'],
  ['collins', 'https://www.wearecollins.com/'],
  ['pitch', 'https://pitch.com/'],
];
(async () => {
  const browser = await chromium.launch();
  const log = [];
  for (const [name, url] of sites) {
    for (const [w, h, tag] of [[1440, 900, '1440'], [390, 844, '390']]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 500, hasTouch: w < 500,
        userAgent: w < 500 ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1' : 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' });
      const page = await ctx.newPage();
      try {
        await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
        await page.waitForTimeout(4000);
        for (const label of ['Accept all', 'Accept All', 'Accept', 'Accept All Cookies', 'Accept all cookies', 'I agree', 'Agree', 'Allow all', 'OK', 'Got it']) {
          const b = page.getByRole('button', { name: label, exact: true }).first();
          if (await b.isVisible().catch(() => false)) { await b.click({ timeout: 2000 }).catch(() => {}); await page.waitForTimeout(800); break; }
        }
        await page.keyboard.press('Escape').catch(() => {});
        await page.screenshot({ path: `${out}/${name}-${tag}.jpg`, type: 'jpeg', quality: 70 });
        log.push(`${name}\t${tag}\tok\t${await page.title()}\t${url}`);
      } catch (e) { log.push(`${name}\t${tag}\tfail\t${String(e.message).slice(0, 80)}\t${url}`); }
      await ctx.close();
    }
  }
  await browser.close();
  writeFileSync(`${out}/log.tsv`, log.join('\n') + '\n');
  console.log(log.join('\n'));
})();
