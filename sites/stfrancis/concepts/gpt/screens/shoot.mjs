import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('..', import.meta.url)).replace(/\/$/, '');
const prefix = '/elf/review/day-11/gpt/';
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};

const server = createServer(async (req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  const file = resolve(root, pathname.slice(prefix.length) || 'index.html');
  if (!pathname.startsWith(prefix) || !file.startsWith(root + sep)) {
    res.writeHead(404).end();
    return;
  }
  try {
    const bytes = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' }).end(bytes);
  } catch {
    res.writeHead(404).end();
  }
});

await new Promise((ready) => server.listen(0, '127.0.0.1', ready));
const origin = `http://127.0.0.1:${server.address().port}`;
const url = origin + prefix;
const browser = await chromium.launch();

const phone = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
const wide = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };
const out = (file) => fileURLToPath(new URL(file, import.meta.url));
const destinations = {
  Donate: 'https://secure.etransfer.com/StFrancisCenter/donate.cfm',
  'Get help': 'https://www.sfcdenver.org/need-help/',
  Volunteer: 'https://www.sfcdenver.org/volunteer/',
  'In-kind donations': 'https://www.sfcdenver.org/donate/in-kind/',
  'Take a tour': 'https://www.sfcdenver.org/events/sfc-tour/',
  'Explore housing': 'https://www.sfcdenver.org/programs-services/housing/',
  'Elf Days': 'https://elf.rolln.ai/',
};

async function load(page) {
  const externalRequests = [];
  const failures = [];
  page.on('response', (response) => {
    if (response.status() >= 400) failures.push(response.url());
  });
  page.on('pageerror', (error) => failures.push(error.message));
  await page.route('**/*', (route) => {
    if (new URL(route.request().url()).origin === origin) return route.continue();
    externalRequests.push(route.request().url());
    return route.abort();
  });
  const response = await page.goto(url);
  assert.equal(response.status(), 200);
  await page.evaluate(() => document.fonts.ready);
  return () => {
    assert.deepEqual(externalRequests, [], 'The preview made an external request');
    assert.deepEqual(failures, [], 'A local asset or script failed');
  };
}

async function checkLayout(page) {
  const metrics = await page.evaluate(() => {
    const shell = document.querySelector('.hero-grid').getBoundingClientRect();
    const rect = (selector) => document.querySelector(selector).getBoundingClientRect();
    const lines = Array.from({ length: 13 }, (_, i) => shell.left + shell.width * i / 12);
    const blocks = [
      '.masthead-inner', '.hero-photo', '.hero-copy', '.visit-sign',
      '.visit-intro', '.hours', '.programs-photo', '.programs-copy',
      '.housing-photo', '.housing-sign', '.together-photo', '.together-copy', '.footer-grid',
    ];
    const offGrid = blocks.filter((sel) =>
      [rect(sel).left, rect(sel).right].some((x) => !lines.some((line) => Math.abs(x - line) < 1))
    );
    const sharedEdges = [
      ['.hero-photo', '.hero-copy'],
      ['.programs-photo', '.programs-copy'],
      ['.housing-photo', '.housing-sign'],
      ['.together-photo', '.together-copy'],
    ];
    const gaps = sharedEdges.filter(([one, two]) => {
      const a = rect(one), b = rect(two);
      if (innerWidth > 800 && one !== '.housing-photo') {
        return Math.min(Math.abs(a.right - b.left), Math.abs(b.right - a.left)) >= 1;
      }
      return Math.abs(a.bottom - b.top) >= 1;
    });
    return {
      viewport: innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      headings: document.querySelectorAll('h1').length,
      altMissing: [...document.images].filter((img) => !img.hasAttribute('alt')).length,
      words: document.body.innerText.replaceAll('↗', '').trim().split(/\s+/).length,
      offGrid,
      gaps,
    };
  });
  assert(metrics.scrollWidth <= metrics.viewport, JSON.stringify(metrics));
  assert.equal(metrics.headings, 1);
  assert.equal(metrics.altMissing, 0);
  assert(metrics.words <= 450, `Visible word count: ${metrics.words}`);
  assert.deepEqual(metrics.offGrid, []);
  assert.deepEqual(metrics.gaps, []);
  console.log(`${metrics.viewport}px: page width ${metrics.scrollWidth}px, shared edges, ${metrics.words} visible words`);
}

async function checkHelp(page, navigation) {
  const trigger = page.getByRole('navigation', { name: navigation }).getByRole('link', { name: 'Get help' });
  await trigger.click();
  assert.equal(new URL(page.url()).hash, '#visit');
  const visit = page.locator('#visit');
  const facts = [visit.locator('.address'), visit.locator('.hours-today')];
  for (const fact of facts) {
    assert(await fact.isVisible());
    const box = await fact.boundingBox();
    const usableHeight = page.viewportSize().height - (navigation === 'Quick actions' ? 70 : 0);
    assert(box.y >= 0 && box.y + box.height <= usableHeight, 'Address and today’s hours should both fit after one tap');
  }
  assert(await visit.locator('.hours-today').innerText().then((value) => value.includes('7 a.m. to ')));
}

async function checkKeyboard(page) {
  await page.keyboard.press('Tab');
  const active = page.locator(':focus');
  assert.equal(await active.textContent(), 'Skip to content');
  assert.equal(await active.evaluate((node) => getComputedStyle(node).outlineStyle), 'solid');
  await page.keyboard.press('Enter');
  assert.equal(await page.locator(':focus').getAttribute('id'), 'main');
  await page.keyboard.press('Tab');
  assert.match(await page.locator(':focus').innerText(), /Volunteer/);
}

async function checkDestinations(page) {
  for (const [label, href] of Object.entries(destinations)) {
    const links = await page.getByRole('link', { name: label, exact: true }).evaluateAll((nodes) =>
      nodes.map((node) => node.href)
    );
    assert(links.includes(href), `Missing expected destination for ${label}`);
  }
}

async function loadAllImages(page) {
  await page.evaluate(async () => {
    const nextFrame = () => new Promise((done) => requestAnimationFrame(done));
    const { scrollHeight } = document.documentElement;
    for (let y = 0; y < scrollHeight; y += Math.round(innerHeight * 0.8)) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await nextFrame();
    }
    await nextFrame();
    await Promise.all([...document.images].map((image) => image.decode()));
    window.scrollTo({ top: 0, behavior: 'instant' });
    await nextFrame();
  });
}

try {
  for (const [device, options] of [['desktop', wide], ['mobile', phone]]) {
    const page = await browser.newPage({ ...options, reducedMotion: 'no-preference' });
    const checkRequests = await load(page);
    await checkLayout(page);
    await page.screenshot({ path: out(`${device}-first.png`), scale: 'device' });
    await checkKeyboard(page);
    await checkHelp(page, device === 'mobile' ? 'Quick actions' : 'Main navigation');
    await checkDestinations(page);
    const door = page.locator('.door-icon i');
    const doorStyle = (property) => door.evaluate((node, key) => getComputedStyle(node)[key], property);
    assert.equal(await doorStyle('animationName'), 'turn-on-the-hinge');
    const before = await doorStyle('transform');
    await door.evaluate((node) => window.scrollBy(0, node.getBoundingClientRect().top - innerHeight / 2));
    await page.evaluate(() => new Promise((ready) => requestAnimationFrame(() => requestAnimationFrame(ready))));
    assert.notEqual(await doorStyle('transform'), before, 'The hinge should move as the housing sign enters view');
    checkRequests();
    await page.close();

    const full = await browser.newPage({ ...options, reducedMotion: 'reduce' });
    const checkFullRequests = await load(full);
    await loadAllImages(full);
    assert.equal(await full.locator('.door-icon i').evaluate((node) => getComputedStyle(node).animationName), 'none');
    // Put the fixed phone dock at the foot so it does not cover content in a full-page still.
    await full.screenshot({
      path: out(`${device}-full.png`),
      fullPage: true,
      scale: 'css',
      style: '.dock { position: static } .footer { padding-block-end: 0 }',
    });
    checkFullRequests();
    await full.close();
  }

  for (const width of [1024, 768, 320]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const checkRequests = await load(page);
    await checkLayout(page);
    checkRequests();
    await page.close();
  }

  const clock = await browser.newPage({ ...phone, timezoneId: 'Asia/Tokyo' });
  for (const [instant, expectedDay, expectedHours] of [
    ['2026-12-17T04:00:00Z', 'Wednesday', '7 a.m. to noon'],
    ['2026-12-09T16:00:00Z', 'Wednesday', '7 a.m. to 1 p.m.'],
    ['2026-12-19T16:00:00Z', 'Saturday', '7 a.m. to 2 p.m.'],
    ['2026-12-21T16:00:00Z', 'Monday', '7 a.m. to 3 p.m.'],
  ]) {
    await clock.clock.setFixedTime(new Date(instant));
    await clock.goto(url);
    assert.equal(await clock.locator('.hours-today [data-today-day]').innerText(), 'Today · ' + expectedDay);
    assert.equal(await clock.locator('.hours-today [data-today-hours]').innerText(), expectedHours);
  }
  await clock.close();

  const noScript = await browser.newPage({ ...phone, javaScriptEnabled: false });
  await noScript.goto(url);
  await noScript.getByRole('navigation', { name: 'Quick actions' }).getByRole('link', { name: 'Get help' }).click();
  assert.equal(new URL(noScript.url()).hash, '#visit');
  assert(await noScript.locator('.address').isVisible());
  assert(await noScript.getByText('Third Wednesday', { exact: true }).isVisible());
  assert.equal(await noScript.locator('.hours-today').isVisible(), false);
  await noScript.close();

  console.log('Passed keyboard, one-tap help, links, Denver time, no-JS, and reduced-motion checks.');
} finally {
  await browser.close();
  server.close();
}
