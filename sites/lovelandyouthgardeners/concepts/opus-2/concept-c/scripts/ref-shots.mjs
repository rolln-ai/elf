// Day 7 concept C reference scan: first screens at 1440x900 and 390x844 with headless Chromium (Playwright).
// usage (from repo root, with playwright resolvable): node sites/lovelandyouthgardeners/concepts/opus-2/concept-c/scripts/ref-shots.mjs <outdir>
import { chromium } from 'playwright';
const out = process.argv[2];
const sites = [
  ['burton', 'https://www.burton.com/us/en/home'],
  ['duolingo', 'https://www.duolingo.com/'],
  ['palace', 'https://www.palaceskateboards.com/'],
  ['config', 'https://config.figma.com/'],
  ['mailchimp', 'https://mailchimp.com/'],
  ['angelcity', 'https://angelcity.com/'],
  ['wrexham', 'https://www.wrexhamafc.co.uk/'],
];
const browser = await chromium.launch();
for (const [name, url] of sites) {
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36' });
    const page = await ctx.newPage();
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForTimeout(5000);
      await page.screenshot({ path: `${out}/${name}-${w}.jpg`, type: 'jpeg', quality: 72 });
      console.log('ok', name, w);
    } catch (e) { console.log('fail', name, w, e.message.split('\n')[0]); }
    await ctx.close();
  }
}
await browser.close();
