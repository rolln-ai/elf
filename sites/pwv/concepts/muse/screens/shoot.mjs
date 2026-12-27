import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const pageUrl = 'file://' + path.join(here, '..', 'index.html');
const browser = await chromium.launch();

async function openPage({ width, height, dsf = 1, reducedMotion = 'no-preference', isMobile = false }) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: dsf,
    reducedMotion,
    isMobile,
    hasTouch: isMobile,
  });
  const page = await context.newPage();
  await page.goto(pageUrl, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  return { context, page };
}

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = Math.floor(innerHeight * 0.8);
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 250));
  });
}

async function measure(page, label) {
  const m = await page.evaluate(() => {
    const boxes = {};
    for (const [key, sel] of Object.entries({
      headline: 'h1',
      photo: '.hero-photo',
      join: '.choice-join .act',
      trail: '.choice-trail .act',
      donate: '.choice-donate .act',
    })) {
      const el = document.querySelector(sel);
      const r = el.getBoundingClientRect();
      boxes[key] = { top: Math.round(r.top), bottom: Math.round(r.bottom) };
    }
    return {
      innerWidth,
      innerHeight,
      scrollWidth: document.documentElement.scrollWidth,
      boxes,
    };
  });
  const okWidth = m.scrollWidth <= m.innerWidth;
  const allChoicesVisible = ['join', 'trail', 'donate'].every((k) => m.boxes[k].bottom <= m.innerHeight);
  console.log(
    `${label}: ${m.innerWidth}x${m.innerHeight} scrollWidth=${m.scrollWidth} hscroll=${okWidth ? 'none' : 'FAIL'} ` +
    `headline=${m.boxes.headline.top}..${m.boxes.headline.bottom} photo=${m.boxes.photo.top}..${m.boxes.photo.bottom} ` +
    `joinActBottom=${m.boxes.join.bottom} trailActBottom=${m.boxes.trail.bottom} donateActBottom=${m.boxes.donate.bottom} ` +
    `choicesOnFirstScreen=${allChoicesVisible ? 'yes' : 'NO'}`
  );
  return m;
}

// Required shots
{
  const { context, page } = await openPage({ width: 1440, height: 900 });
  await measure(page, 'desktop-first');
  await page.screenshot({ path: path.join(here, 'desktop-first.png') });
  await context.close();
}
{
  const { context, page } = await openPage({ width: 1440, height: 900, reducedMotion: 'reduce' });
  await scrollThrough(page);
  await page.screenshot({ path: path.join(here, 'desktop-full.png'), fullPage: true });
  await context.close();
}
{
  const { context, page } = await openPage({ width: 390, height: 844, dsf: 2, isMobile: true });
  await measure(page, 'mobile-first');
  await page.screenshot({ path: path.join(here, 'mobile-first.png') });
  await context.close();
}
{
  const { context, page } = await openPage({ width: 390, height: 844, dsf: 1, reducedMotion: 'reduce', isMobile: true });
  await scrollThrough(page);
  await page.screenshot({ path: path.join(here, 'mobile-full.png'), fullPage: true });
  await context.close();
}

// Extra width checks, measurements only
for (const [w, h] of [[1280, 720], [1024, 768], [768, 1024], [750, 900], [1440, 1110]]) {
  const { context, page } = await openPage({ width: w, height: h });
  await measure(page, `check-${w}`);
  await context.close();
}

await browser.close();
console.log('done');
