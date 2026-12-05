// Reference scan: first screens of reference sites at 1440 and 390.
// usage (from repo root): node sites/ensightskills/scripts/ref-shots.mjs <outdir>
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.argv[2];
mkdirSync(out, { recursive: true });
const sites = [
  ['perkins', 'https://www.perkins.org/'],
  ['rnib', 'https://www.rnib.org.uk/'],
  ['lighthouseguild', 'https://lighthouseguild.org/'],
  ['lighthouse-sf', 'https://lighthouse-sf.org/'],
  ['visionaustralia', 'https://www.visionaustralia.org/'],
  ['guidedogs-uk', 'https://www.guidedogs.org.uk/'],
  ['bemyeyes', 'https://www.bemyeyes.com/'],
  ['sightsavers', 'https://www.sightsavers.org/'],
  ['aph', 'https://www.aph.org/'],
  ['nhs', 'https://www.nhs.uk/'],
  ['govuk', 'https://www.gov.uk/'],
  ['onemedical', 'https://www.onemedical.com/'],
  ['forwardfamily-maggies', 'https://www.maggies.org/'],
  ['citymd-parsley', 'https://www.parsleyhealth.com/'],
  ['scope', 'https://www.scope.org.uk/'],
  ['mencap', 'https://www.mencap.org.uk/'],
];
const browser = await chromium.launch();
const log = [];
for (const [name, url] of sites) {
  for (const [w, h, tag] of [[1440, 900, '1440'], [390, 844, '390']]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 500, hasTouch: w < 500 });
    const page = await ctx.newPage();
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForTimeout(3500);
      const title = await page.title();
      await page.screenshot({ path: `${out}/${name}-${tag}.jpg`, type: 'jpeg', quality: 70 });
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
