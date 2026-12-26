#!/usr/bin/env node
// Screenshots for the muse concept. Run from the repo root:
//   timeout 180 node sites/posada/concepts/muse/screens/shoot.mjs
// First screens are taken untouched. Full pages emulate reduced motion,
// scroll top to bottom so lazy images load, then return to the top.
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const here = import.meta.dirname;
const conceptRoot = resolve(here, '..');
const repoRoot = resolve(here, '../../../../..');
const require = createRequire(join(repoRoot, 'package.json'));
const { chromium } = require('playwright');

const url = pathToFileURL(join(conceptRoot, 'index.html')).href;
await mkdir(here, { recursive: true });

const browser = await chromium.launch();

async function openPage({ width, height, deviceScaleFactor = 1, reducedMotion }) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor,
    ...(reducedMotion ? { reducedMotion } : {}),
  });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1200);
  const check = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  console.log(`${width}x${height} scrollWidth=${check.scrollWidth} innerWidth=${check.innerWidth}`);
  if (check.scrollWidth > check.innerWidth) {
    throw new Error(`Horizontal scroll at ${width}px wide`);
  }
  return { context, page };
}

async function walk(page) {
  await page.addStyleTag({ content: 'html,body{scroll-behavior:auto!important}' });
  await page.evaluate(async () => {
    const height = document.documentElement.scrollHeight;
    for (let y = 0; y <= height; y += 600) {
      window.scrollTo(0, y);
      await new Promise((done) => setTimeout(done, 120));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(800);
}

// Desktop first screen, 1440x900 viewport.
{
  const { context, page } = await openPage({ width: 1440, height: 900 });
  await page.screenshot({ path: join(here, 'desktop-first.png') });
  await context.close();
  console.log('desktop-first.png');
}

// Desktop full page, 1440 wide.
{
  const { context, page } = await openPage({ width: 1440, height: 900, reducedMotion: 'reduce' });
  await walk(page);
  await page.screenshot({ path: join(here, 'desktop-full.png'), fullPage: true });
  await context.close();
  console.log('desktop-full.png');
}

// Mobile first screen, 390x844 at deviceScaleFactor 2.
{
  const { context, page } = await openPage({ width: 390, height: 844, deviceScaleFactor: 2 });
  await page.screenshot({ path: join(here, 'mobile-first.png') });
  await context.close();
  console.log('mobile-first.png');
}

// Mobile full page, 390 wide.
{
  const { context, page } = await openPage({ width: 390, height: 844, reducedMotion: 'reduce' });
  await walk(page);
  await page.screenshot({ path: join(here, 'mobile-full.png'), fullPage: true });
  await context.close();
  console.log('mobile-full.png');
}

await browser.close();
console.log('Done.');
