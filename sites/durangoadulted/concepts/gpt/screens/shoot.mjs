// Run with node sites/durangoadulted/concepts/gpt/screens/shoot.mjs from the repo root.
import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { chromium } from 'playwright';
import sharp from 'sharp';

const root = new URL('../', import.meta.url);
const prefix = '/concepts/gpt/';
const types = {
  html: 'text/html', css: 'text/css', js: 'text/javascript',
  svg: 'image/svg+xml', webp: 'image/webp', woff2: 'font/woff2',
};

// Exercise sub-path hosting, including SVG artwork and fonts, without a second terminal.
const server = createServer(async (req, res) => {
  try {
    const path = new URL(req.url, 'http://localhost').pathname;
    if (!path.startsWith(prefix)) throw new Error('Missing prefix');
    const file = path.slice(prefix.length) || 'index.html';
    if (!/^(?:assets\/(?:fonts\/)?)?[\w-]+\.[a-z0-9]+$/i.test(file)) throw new Error('Bad path');
    const bytes = await readFile(new URL(file, root));
    res.writeHead(200, { 'Content-Type': types[file.split('.').pop()] });
    res.end(bytes);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const origin = 'http://127.0.0.1:' + server.address().port;
const browser = await chromium.launch().catch(error => { server.close(); throw error; });

async function capture(page, name, fullPage) {
  const buffer = await page.screenshot({ fullPage });
  const png = await sharp(buffer).png({ compressionLevel: 9, adaptiveFiltering: true }).toBuffer();
  await writeFile(new URL(name + '.png', import.meta.url), png);
  console.log(name, (png.length / 1024).toFixed(), 'KiB');
}

async function shoot(width, height, scale, name) {
  const page = await browser.newPage({
    viewport: { width, height }, deviceScaleFactor: scale,
    isMobile: name === 'mobile', hasTouch: name === 'mobile', reducedMotion: 'no-preference',
  });
  const failures = [];
  page.on('pageerror', error => failures.push(error.message));
  page.on('response', response => { if (!response.ok()) failures.push(response.url()); });
  await page.route('**/*', route => {
    if (route.request().url().startsWith(origin + '/')) return route.continue();
    failures.push(route.request().url());
    return route.abort();
  });
  await page.goto(origin + prefix);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.querySelectorAll('img:not([loading=lazy])')].map(img => img.decode()));
  });
  const metrics = await page.evaluate(() => ({
    width: innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    words: document.body.innerText.trim().split(/\s+/).length,
    edges: [...document.querySelectorAll('.wrap')].map(el => {
      const { left, right } = el.getBoundingClientRect();
      return [Math.round(left), Math.round(right)].join('..');
    }),
  }));
  console.log(metrics);
  assert.equal(metrics.width, width);
  assert.ok(metrics.scrollWidth <= width);
  assert.equal(new Set(metrics.edges).size, 1);
  assert.ok(metrics.words <= 450);
  assert.equal(await page.locator('h1').count(), 1);
  assert.ok(await page.getByRole('heading', { level: 1, name: /GED and English classes/ }).count());
  assert.ok(await page.locator('.offer .left', { hasText: 'No high school diploma?' }).isVisible());
  assert.ok(await page.locator('.offer .right', { hasText: 'Learning English?' }).isVisible());
  assert.equal(await page.locator('img:not([alt])').count(), 0);
  const targets = await page.locator('a:visible:not(.skip), summary:visible').evaluateAll(items =>
    items.filter(item => {
      const box = item.getBoundingClientRect();
      return box.width < 48 || box.height < 48;
    }).map(item => item.innerText)
  );
  assert.deepEqual(targets, []);
  if (name) {
    assert.ok(await page.locator('.phones a').last().evaluate(a => a.getBoundingClientRect().bottom <= innerHeight));
    await capture(page, name + '-first', false);
  }

  // Read the painted position, so a frozen timeline also fails this check.
  const moved = await page.locator('.track img').evaluate(async train => {
    const start = train.getBoundingClientRect().top + scrollY;
    const points = [];
    for (const fraction of [.85, .5, .15]) {
      scrollTo(0, start - innerHeight * fraction);
      await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
      points.push(train.getBoundingClientRect().left);
    }
    return points[0] < points[1] && points[1] < points[2];
  });
  assert.ok(moved);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.evaluate(async () => {
    const paint = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    for (let y = 0; y <= document.documentElement.scrollHeight; y += innerHeight * .75) {
      scrollTo(0, y);
      await paint();
    }
    await Promise.all([...document.images].map(img => img.decode()));
    await document.fonts.ready;
    scrollTo(0, 0);
    await paint();
  });
  assert.equal(await page.locator('.track img').evaluate(img => img.getAnimations().length), 0);
  assert.deepEqual(failures, []);
  if (name) await capture(page, name + '-full', true);
  await page.close();
}

try {
  await shoot(1440, 900, 1, 'desktop');
  await shoot(1024, 768, 1);
  await shoot(768, 1024, 1);
  await shoot(390, 844, 2, 'mobile');
} finally {
  await browser.close();
  server.close();
}
