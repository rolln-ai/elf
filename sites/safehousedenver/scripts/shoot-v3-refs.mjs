#!/usr/bin/env node
// Reference scan for v3 (docs/v3/references.md). For Awwwards entries it reads
// the "Visit Site" link, then shoots the live site's first screen at 1440x900
// and 390x844 into docs/v3/references/. Prints the resolved URLs.
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';

const out = 'docs/v3/references';
mkdirSync(out, { recursive: true });
const awwwards = ['dictionary-of-free-speech', 'poor-charlies-almanack', 'lifeworld-by-olafur-eliasson', 'exat-typeface', 'monolog'];
const direct = {
  things: 'https://culturedcode.com/things/',
  linear: 'https://linear.app/',
  'stripe-press': 'https://press.stripe.com/',
  'teenage-engineering': 'https://teenage.engineering/',
};
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM ? {} : { channel: 'chrome' });
const ua = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36';
const resolved = {};
const ctx0 = await browser.newContext({ viewport: { width: 1440, height: 900 }, userAgent: ua });
for (const slug of awwwards) {
  const page = await ctx0.newPage();
  try {
    await page.goto(`https://www.awwwards.com/sites/${slug}`, { waitUntil: 'domcontentloaded', timeout: 30000 });
    const href = await page.evaluate(() => {
      const a = [...document.querySelectorAll('a[href^="http"]')].find((x) => /visit site/i.test(x.textContent || '') && !/awwwards\.com/.test(x.href));
      return a ? a.href : null;
    });
    resolved[slug] = href;
    console.log(slug, '->', href);
  } catch (e) {
    console.log(slug, 'failed', String(e).slice(0, 120));
  }
  await page.close();
}
await ctx0.close();
const targets = { ...direct };
for (const [k, v] of Object.entries(resolved)) if (v) targets[k] = v.replace(/[?&]utm_[^&]+/g, '').replace(/[?&]ref=[^&]+/g, '');
for (const [name, url] of Object.entries(targets)) {
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, userAgent: w < 500 ? undefined : ua, isMobile: w < 500, hasTouch: w < 500, reducedMotion: 'no-preference' });
    const page = await ctx.newPage();
    try {
      await page.goto(url, { waitUntil: 'load', timeout: 40000 });
    } catch {}
    await page.waitForTimeout(4000);
    try {
      await page.screenshot({ path: `${out}/${name}-${w}.jpg`, type: 'jpeg', quality: 72 });
      console.log('shot', name, w);
    } catch (e) {
      console.log('no shot', name, w);
    }
    await ctx.close();
  }
}
writeFileSync(`${out}/urls.json`, JSON.stringify(targets, null, 2));
await browser.close();
