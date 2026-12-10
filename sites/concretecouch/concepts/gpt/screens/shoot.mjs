import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { basename, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';

const root = fileURLToPath(new URL('../', import.meta.url));
const prefix = '/reviews/day-10/concepts/gpt/';
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};

const server = createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  const rel = pathname.slice(prefix.length) || 'index.html';
  const type = mime[extname(rel)];
  if (!pathname.startsWith(prefix) || !type ||
      ![basename(rel), 'assets/' + basename(rel)].includes(rel)) {
    res.writeHead(404).end();
    return;
  }
  try {
    const body = await readFile(join(root, rel));
    res.writeHead(200, { 'Content-Type': type }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});

await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const origin = 'http://127.0.0.1:' + server.address().port;
const url = origin + prefix;
const day10 = new Date('2026-12-10T12:00:00-07:00');
let browser;

async function settle(page) {
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
}

async function capture(page, name) {
  await page.screenshot({ path: join(root, 'screens', name + '-first.png') });
  await page.evaluate(async () => {
    for (let y = 0; y <= document.documentElement.scrollHeight + innerHeight; y += innerHeight * .47) {
      scrollTo(0, y);
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    }
    await Promise.all([...document.images].map(img => img.decode()));
    scrollTo(0, 0);
  });
  await settle(page);
  // Print the dock where it sits at the bottom of the document, so the
  // long PNG doesn't paste a floating bar over the Calendar heading.
  const full = await page.screenshot({
    fullPage: true,
    style: '.dock { position: static !important; }',
  });
  await sharp(full).png({
    compressionLevel: 9,
    adaptiveFiltering: true,
    // The long phone overview is indexed to keep the four PNGs portable.
    palette: name === 'mobile',
    dither: .85,
  }).toFile(join(root, 'screens', name + '-full.png'));
}

try {
  browser = await chromium.launch();
  for (const { name, width, height, dpr } of [
    { name: 'desktop', width: 1440, height: 900, dpr: 1 },
    { name: 'mobile', width: 390, height: 844, dpr: 2 },
  ]) {
    const context = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor: dpr,
      isMobile: name === 'mobile',
      hasTouch: name === 'mobile',
      reducedMotion: 'no-preference',
    });
    const external = [];
    const errors = [];
    await context.route('**/*', route => {
      if (new URL(route.request().url()).origin === origin) return route.continue();
      external.push(route.request().url());
      return route.abort();
    });

    const page = await context.newPage();
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => {
      if (!response.ok()) errors.push(response.status() + ' ' + response.url());
    });
    await page.clock.setFixedTime(day10);
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await settle(page);

    const info = await page.evaluate(() => ({
      width: innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      words: document.body.innerText.match(/\S+/g).length,
      headings: document.querySelectorAll('h1').length,
      altsMissing: [...document.images].filter(x => !x.hasAttribute('alt')).length,
      fonts: [...document.fonts].every(font => font.status === 'loaded'),
      robots: document.querySelector('meta[name="robots"]').content,
    }));
    assert.equal(info.width, width, name + ' viewport');
    assert.ok(info.scrollWidth <= info.width, name + ' horizontal overflow');
    assert.ok(info.words <= 450);
    assert.equal(info.headings, 1);
    assert.equal(info.altsMissing, 0);
    assert.ok(info.fonts);
    assert.equal(info.robots, 'noindex, nofollow');
    assert.equal(await page.getByRole('heading', { level: 1 }).innerText().then(x => x.replace(/\s+/g, ' ')), 'We build community through creative projects.');
    assert.equal(await page.locator('.masthead__actions a').count(), 2);
    assert.equal(await page.locator('.masthead__actions .button').getAttribute('href'), 'https://www.concretecouch.org/donate');
    assert.equal(await page.getByRole('link', { name: 'See what\'s on' }).getAttribute('href'), 'https://www.concretecouch.org/calendar');
    assert.equal(await page.getByRole('link', { name: 'Pitch us a project' }).getAttribute('href'), 'https://www.concretecouch.org/projects');
    if (name === 'mobile') {
      assert.ok(await page.locator('.dock').isVisible());
      assert.equal(await page.locator('.dock .text-link').getAttribute('href'), 'https://www.concretecouch.org/programs/voluntopia');
      const photo = await page.locator('.hero__photo').boundingBox();
      const copy = await page.locator('.hero__copy').boundingBox();
      assert.ok(photo.y + photo.height <= copy.y + .5, 'Hero photo should end before the copy begins');
    }

    const tile = page.locator('.tile--clay');
    const bed = page.locator('.work__tiles');
    const transform = () => tile.evaluate(el => getComputedStyle(el).transform);
    const identity = 'matrix(1, 0, 0, 1, 0, 0)';
    await bed.evaluate(el => scrollTo(0, el.getBoundingClientRect().top + scrollY - innerHeight + 15));
    await page.waitForFunction(value => getComputedStyle(document.querySelector('.tile--clay')).transform !== value, identity);
    const before = await transform();
    await bed.evaluate(el => scrollTo(0, el.getBoundingClientRect().top + scrollY - innerHeight * .16));
    await page.waitForFunction(value => getComputedStyle(document.querySelector('.tile--clay')).transform !== value, before);
    await page.evaluate(() => scrollTo(0, 0));
    await settle(page);

    if (process.env.AXE_PATH) {
      await page.addScriptTag({ path: process.env.AXE_PATH });
      const audit = await page.evaluate(() => axe.run({
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
      }));
      assert.deepEqual(audit.violations.map(x => [x.id, x.nodes.map(n => n.target)]), []);
      console.log(name + ' axe WCAG 2.1 AA', { passed: audit.passes.length, needsManualReview: audit.incomplete.map(x => x.id) });
    }

    await capture(page, name);
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Skip to content');
    assert.ok(await page.locator('.skip').evaluate(el => el.matches(':focus-visible') && el.getBoundingClientRect().y >= 0));
    await page.keyboard.press('Enter');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'main');
    const pitch = page.getByRole('link', { name: 'Pitch us a project' });
    // Tab through all links without activating an external destination.
    for (let i = 0; i < 30; i++) {
      if (await pitch.evaluate(el => el === document.activeElement)) break;
      await page.keyboard.press('Tab');
    }
    assert.ok(await pitch.evaluate(el => el.matches(':focus-visible') &&
      getComputedStyle(el).outlineStyle !== 'none'));
    if (name === 'mobile') {
      const box = await pitch.boundingBox();
      const dock = await page.locator('.dock').boundingBox();
      assert.ok(box.y + box.height <= dock.y + .5, 'Dock must not hide the focused project link');
    }

    await page.emulateMedia({ reducedMotion: 'reduce' });
    assert.equal(await tile.evaluate(el => getComputedStyle(el).animationName), 'none');
    assert.equal(await tile.evaluate(el => getComputedStyle(el).transform), 'none');

    await page.clock.setFixedTime(new Date('2026-12-16T00:01:00-07:00'));
    await page.reload();
    assert.ok(await page.locator('#recurring-events').isVisible());
    assert.ok(await page.locator('#dated-events').isHidden());
    assert.deepEqual(external, [], 'The prototype must not load external resources');
    assert.deepEqual(errors, [], 'Failed local resources or browser errors');
    console.log(name, { ...info, scrollMotion: true, reducedMotion: true, calendarFallback: true });
    await context.close();
  }

  const responsive = await browser.newPage({ reducedMotion: 'reduce', javaScriptEnabled: false });
  await responsive.goto(url);
  for (const width of [320, 540, 768, 831, 1024, 1920]) {
    await responsive.setViewportSize({ width, height: 900 });
    assert.ok(await responsive.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'overflow at ' + width);
  }
  assert.ok(await responsive.locator('#dated-events').isVisible(), 'Dated calendar should work without scripts');
  console.log('Additional widths and no-JavaScript fallback passed');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
