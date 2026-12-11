#!/usr/bin/env node
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright';
import sharp from 'sharp';

const concept = resolve(import.meta.dirname, '..');
const mount = '/day-11/prototypes/stfrancis/gpt-alt/';
const mime = {
  html: 'text/html',
  css: 'text/css',
  js: 'text/javascript',
  woff2: 'font/woff2',
  webp: 'image/webp',
};

const server = createServer(async (request, response) => {
  const pathname = new URL(request.url, 'http://localhost').pathname;
  if (!pathname.startsWith(mount)) {
    response.writeHead(404).end();
    return;
  }
  const file = pathname.slice(mount.length) || 'index.html';
  if (!/^(?:index\.html|style\.css|hours\.js|assets\/[a-z0-9.-]+\.(?:woff2|webp))$/.test(file)) {
    response.writeHead(404).end();
    return;
  }
  try {
    response.setHeader('Content-Type', mime[file.split('.').at(-1)]);
    response.end(await readFile(join(concept, file)));
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise(resolveReady => server.listen(0, '127.0.0.1', resolveReady));
const origin = `http://127.0.0.1:${server.address().port}`;
const url = origin + mount;
let browser;
const problems = [];

async function open(options, beforeNavigation) {
  const context = await browser.newContext(options);
  const page = await context.newPage();
  await context.route('**/*', route => {
    const requested = route.request().url();
    if (!requested.startsWith(url)) {
      problems.push(`Unexpected external request: ${requested}`);
      return route.abort();
    }
    return route.continue();
  });
  page.on('pageerror', error => problems.push(error.message));
  page.on('response', response => {
    if (!response.ok()) problems.push(`${response.status()} ${response.url()}`);
  });
  if (beforeNavigation) await beforeNavigation(page);
  await page.goto(url, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  return { page, context };
}

async function gridAndWidth(page) {
  const result = await page.evaluate(() => {
    const viewport = innerWidth;
    const rects = [...document.querySelectorAll('.grid')]
      .filter(el => el.getClientRects().length)
      .map(el => ({ left: el.getBoundingClientRect().left, width: el.getBoundingClientRect().width }));
    const first = rects[0];
    const step = first.width / 12;
    const selectors = ['.mission', '.visit', '.morning-copy', '.morning-photo', '.support-copy',
      '.support-photo', '.housing h2', '.housing-copy', '.housing-photo', '.contact', '.preview-note'];
    const gridErrors = selectors.filter(selector => {
      const box = document.querySelector(selector).getBoundingClientRect();
      return [box.left, box.right].some(x => {
        const column = (x - first.left) / step;
        return Math.abs(column - Math.round(column)) * step > 1;
      });
    });
    return {
      viewport,
      scrollWidth: document.documentElement.scrollWidth,
      gridErrors,
      aligned: rects.every(r => Math.abs(r.left - first.left) < 1 && Math.abs(r.width - first.width) < 1),
    };
  });
  assert.ok(result.scrollWidth <= result.viewport, JSON.stringify(result));
  assert.ok(result.aligned, JSON.stringify(result));
  assert.deepEqual(result.gridErrors, []);
  return result.viewport;
}

async function loadImages(page) {
  await page.evaluate(async () => {
    const frame = () => new Promise(next => requestAnimationFrame(() => requestAnimationFrame(next)));
    for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * .8) {
      scrollTo(0, y);
      await frame();
    }
    await Promise.all([...document.images].map(image => image.decode()));
    scrollTo(0, 0);
    await frame();
  });
}

async function shoot(name, viewport, isMobile) {
  for (const frame of ['first', 'full']) {
    const fullPage = frame === 'full';
    const scale = isMobile && !fullPage ? 2 : 1;
    const { page, context } = await open({
      viewport, isMobile, hasTouch: isMobile, deviceScaleFactor: scale,
      reducedMotion: fullPage ? 'reduce' : 'no-preference',
    });
    await gridAndWidth(page);
    if (fullPage) await loadImages(page);
    // Move the fixed dock to the end of a full-page phone capture so it won't split a photo.
    const style = isMobile && fullPage
      ? 'body { position: relative; } .dock { position: absolute; }'
      : undefined;
    const screenshot = await page.screenshot({ fullPage, type: 'png', style });
    const png = await sharp(screenshot).png({ compressionLevel: 9, adaptiveFiltering: true }).toBuffer();
    const image = await sharp(png).metadata();
    assert.equal(image.width, viewport.width * scale);
    if (!fullPage) assert.equal(image.height, viewport.height * scale);
    await writeFile(join(import.meta.dirname, `${name}-${frame}.png`), png);
    await context.close();
    console.log(`${name}-${frame}.png ${image.width}×${image.height}, ${Math.round(png.length / 1024)} KiB`);
  }
}

try {
  browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM ? {} : { channel: 'chrome' });
  for (const width of [1440, 1024, 768, 390]) {
    const { page, context } = await open({ viewport: { width, height: 900 } });
    assert.equal(await gridAndWidth(page), width);
    assert.equal(await page.locator('h1').count(), 1);
    assert.equal(await page.locator('img:not([alt])').count(), 0);
    assert.equal(await page.locator('meta[name=robots]').getAttribute('content'), 'noindex, nofollow');
    await context.close();
  }

  const phone = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true };
  const mobile = await open(phone);
  // First tab stop is the visible skip link.
  await mobile.page.keyboard.press('Tab');
  assert.equal(await mobile.page.evaluate(() => document.activeElement.textContent), 'Skip to content');
  await mobile.page.keyboard.press('Enter');
  assert.equal(await mobile.page.evaluate(() => document.activeElement.id), 'main');
  await mobile.page.locator('.dock a[href="#visit"]').focus();
  await mobile.page.keyboard.press('Enter');
  assert.equal(new URL(mobile.page.url()).hash, '#visit');
  assert.equal(await mobile.page.evaluate(() => document.activeElement.id), 'visit');
  const visit = await mobile.page.locator('#visit').boundingBox();
  const dock = await mobile.page.locator('.dock').boundingBox();
  assert.ok(visit.y >= 0 && visit.y + visit.height < dock.y, 'Visit details hidden under dock');
  await mobile.page.locator('.visit a[href="#weekly-hours"]').focus();
  await mobile.page.keyboard.press('Enter');
  assert.equal(new URL(mobile.page.url()).hash, '#weekly-hours');
  assert.ok(await mobile.page.locator('#weekly-hours').evaluate(el => el.open));
  await mobile.page.locator('#weekly-hours summary').focus();
  await mobile.page.keyboard.press('Space');
  await mobile.page.waitForFunction(() => !document.getElementById('weekly-hours').open);
  const links = await mobile.page.locator('a').evaluateAll(els => els.map(el => el.getAttribute('href')));
  for (const href of [
    'https://secure.etransfer.com/StFrancisCenter/donate.cfm',
    'https://www.sfcdenver.org/need-help/',
    'https://www.sfcdenver.org/volunteer/',
    'https://www.sfcdenver.org/donate/in-kind/',
    'https://www.sfcdenver.org/events/sfc-tour/',
    'https://www.sfcdenver.org/programs-services/housing/',
  ]) assert.ok(links.includes(href), `Missing destination: ${href}`);
  await mobile.context.close();

  const jsOff = await open({ ...phone, javaScriptEnabled: false, reducedMotion: 'reduce' });
  assert.ok(await jsOff.page.locator('#today-fallback').isVisible());
  await jsOff.page.locator('#weekly-hours summary').click();
  assert.ok(await jsOff.page.locator('#weekly-hours').evaluate(el => el.open));
  assert.equal(await jsOff.page.locator('.daybreak').evaluate(el =>
    getComputedStyle(el, '::after').animationName), 'none');
  await jsOff.context.close();

  for (const [utc, day, close] of [
    ['2026-12-09T18:00:00Z', 'Wednesday', '1 pm'],
    ['2026-12-16T18:00:00Z', 'Wednesday', 'noon'],
    ['2026-12-19T18:00:00Z', 'Saturday', '2 pm'],
    ['2026-12-21T05:00:00Z', 'Sunday', '2 pm'], // Monday UTC, still Sunday in Denver.
    ['2026-12-21T12:00:00Z', 'Monday', '3 pm'],
  ]) {
    const { page, context } = await open({ timezoneId: 'UTC' }, p => p.clock.setFixedTime(new Date(utc)));
    assert.equal(await page.locator('#today-label').textContent(), `Today, ${day}`);
    assert.equal(await page.locator('#today-hours').textContent(), `7 am to ${close}`);
    await context.close();
  }

  await shoot('desktop', { width: 1440, height: 900 }, false);
  await shoot('mobile', phone.viewport, true);
  assert.deepEqual(problems, []);
  console.log('Verified the shared grid at 1440, 1024, 768, and 390 px, keyboard and no-JS paths, and Denver schedule.');
} finally {
  await browser?.close();
  server.close();
}
