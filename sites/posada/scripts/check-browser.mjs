#!/usr/bin/env node
// Browser checks on every page at seven sizes:
// - no sideways scroll and no text cut off
// - a phone number or the page's main action on the first screen
// - axe-core: 0 violations
// - the menu works from the keyboard, and Escape puts focus back on Menu
// - every drawing and photo lineup is tied to the scroll
// - links that carry a topic fill in the message form, and the preview form sends nothing
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(path.resolve('../../package.json'));
const { chromium } = require('playwright');
const axePath = path.resolve('node_modules/axe-core/axe.min.js');
const axeSource = fs.readFileSync(axePath, 'utf8');
const staticDir = path.resolve('.vercel/output/static');

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
};

const server = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://127.0.0.1');
  let file = path.join(staticDir, decodeURIComponent(u.pathname));
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file)) {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(fs.readFileSync(path.join(staticDir, '404.html')));
    return;
  }
  const ext = path.extname(file);
  res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});

await new Promise((r) => server.listen(0, '127.0.0.1', r));
const { port } = server.address();
const base = `http://127.0.0.1:${port}`;

const routes = [
  '/', '/get-help/', '/programs/', '/services/', '/housing/', '/donate/', '/get-involved/', '/events/', '/about-us/',
  '/our-team/', '/annual-reports/', '/contact/', '/privacy-policy/', '/message-sent/', '/message-not-sent/', '/gone/', '/404.html',
];
const viewports = [[1920, 1080], [1440, 900], [1280, 720], [1024, 768], [758, 900], [390, 844], [320, 640]];

const browser = await chromium.launch();
const failures = [];

try {
  // One page per size, all at once.
  await Promise.all(viewports.map(async ([w, h]) => {
    const page = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
    page.on('pageerror', (e) => failures.push(`${page.url()} @ ${w}: script error ${e.message}`));
    page.on('console', (m) => m.type() === 'error' && failures.push(`${page.url()} @ ${w}: console ${m.text()}`));
    for (const r of routes) {
      await page.goto(`${base}${r}`, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      const state = await page.evaluate(() => {
        const cut = [...document.querySelectorAll('h1, h2, h3, p, a, li, dd, summary, button')].filter((el) => {
          const box = el.getBoundingClientRect();
          return box.width && getComputedStyle(el).visibility !== 'hidden' && !el.closest('.skip, .form__trap') && (box.right > innerWidth + 1 || box.left < -1);
        }).map((el) => `${el.tagName} "${el.textContent.trim().slice(0, 40)}"`);
        const acts = [...document.querySelectorAll('main .btn')].map((el) => el.getBoundingClientRect().bottom);
        return { overflow: document.documentElement.scrollWidth - innerWidth, cut, firstAction: Math.min(...acts), h1: document.querySelectorAll('h1').length };
      });
      if (state.overflow > 0) failures.push(`${r} @ ${w}x${h}: scrolls sideways by ${state.overflow}px`);
      if (state.cut.length) failures.push(`${r} @ ${w}x${h}: cut off: ${state.cut.slice(0, 3).join(', ')}`);
      if (state.h1 !== 1) failures.push(`${r}: ${state.h1} h1 elements`);
      if (r !== '/privacy-policy/' && state.firstAction > h) failures.push(`${r} @ ${w}x${h}: the first button ends at ${Math.round(state.firstAction)}px, below the ${h}px first screen`);
      if ([1440, 758, 390].includes(w)) {
        await page.evaluate(axeSource);
        const axe = await page.evaluate(() => window.axe.run());
        for (const v of axe.violations) failures.push(`${r} @ ${w}x${h}: axe ${v.id} (${v.impact}): ${v.nodes.map((n) => n.target).slice(0, 3).join(' ')}`);
      }
    }
    await page.close();
  }));

  // The menu, from the keyboard.
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`${base}/`, { waitUntil: 'load' });
  await page.focus('.menu-btn');
  await page.keyboard.press('Enter');
  const menu = () => page.evaluate(() => ({ expanded: document.querySelector('.menu-btn').ariaExpanded, shown: getComputedStyle(document.getElementById('site-nav')).display !== 'none', inside: document.getElementById('site-nav').contains(document.activeElement), onButton: document.activeElement === document.querySelector('.menu-btn') }));
  const open = await menu();
  if (open.expanded !== 'true' || !open.shown || !open.inside) failures.push(`Menu did not open from the keyboard: ${JSON.stringify(open)}`);
  await page.keyboard.press('Escape');
  const closed = await menu();
  if (closed.expanded !== 'false' || closed.shown || !closed.onButton) failures.push(`Escape did not close the menu: ${JSON.stringify(closed)}`);

  // Every drawing and photo lineup really moves with the scroll (a CSS minifier once broke this without an error).
  for (const r of ['/', '/get-help/', '/programs/', '/housing/', '/donate/', '/get-involved/', '/events/']) {
    await page.setViewportSize({ width: 758, height: 900 });
    await page.goto(`${base}${r}`, { waitUntil: 'load' });
    const still = await page.evaluate(() => {
      const moving = document.getAnimations().filter((a) => !(a.timeline instanceof DocumentTimeline)).map((a) => a.effect.target);
      return [...document.querySelectorAll('.patio, .lineup')].filter((el) => !moving.some((t) => el.contains(t))).map((el) => el.classList[1]);
    });
    if (still.length) failures.push(`${r}: not tied to the scroll: ${still.join(', ')}`);
  }
  // The Contact page's drawing is on the first screen, so it plays once and finishes without a scroll.
  await page.goto(`${base}/contact/`, { waitUntil: 'load' });
  await page.waitForTimeout(2400);
  const unfinished = await page.evaluate(() => document.getAnimations().filter((a) => a.effect.target.closest('.patio') && a.playState !== 'finished').length);
  if (unfinished) failures.push(`/contact/: ${unfinished} parts of the drawing never finished`);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${base}/`, { waitUntil: 'load' });

  // Topics reach the form, and the preview form sends nothing.
  let posted = 0;
  page.on('request', (r) => r.method() === 'POST' && posted++);
  await page.click('.paths a[data-topic]');
  if (await page.inputValue('#topic') !== 'volunteering') failures.push('Home: "Offer your time" did not choose Volunteering');
  for (const topic of ['housing-support', 'an-apartment', 'volunteering', 'donating', 'events', 'email-updates', 'something-else']) {
    await page.goto(`${base}/contact/?topic=${topic}#message`, { waitUntil: 'load' });
    if (await page.inputValue('#topic') !== topic) failures.push(`/contact/?topic=${topic}: the form did not choose it`);
  }
  await page.goto(`${base}/contact/?topic=%22%3E%3Cb%3E`, { waitUntil: 'load' });
  if (await page.inputValue('#topic') !== 'housing-support') failures.push('/contact/: an unknown topic changed the form');
  await page.fill('#name', 'Test');
  await page.fill('#reach', '719-555-0100');
  await page.click('#message button');
  if (!(await page.textContent('#message .note')).includes('nothing was sent') || posted) failures.push('Preview form: expected the "nothing was sent" note and no request');

  // Every same-site link and #target exists.
  for (const r of routes) {
    await page.goto(`${base}${r}`, { waitUntil: 'load' });
    for (const href of await page.$$eval('a[href^="/"], a[href^="#"]', (as) => as.map((a) => a.getAttribute('href')))) {
      const u = new URL(href, page.url());
      const file = path.join(staticDir, u.pathname, u.pathname.endsWith('/') ? 'index.html' : '');
      if (!fs.existsSync(file)) failures.push(`${r}: link to missing page ${href}`);
      else if (u.hash && !fs.readFileSync(file, 'utf8').includes(`id="${u.hash.slice(1)}"`)) failures.push(`${r}: link to missing section ${href}`);
    }
  }
} finally {
  await browser.close();
  server.close();
}

if (failures.length) {
  console.error('check-browser FAILED:\n' + failures.join('\n'));
  process.exit(1);
}
console.log(`check-browser: PASS (${routes.length} pages x ${viewports.length} sizes; no sideways scroll, no cut text, 0 axe violations, menu, message form, and every internal link).`);
