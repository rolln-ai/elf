#!/usr/bin/env node
// Browser checks on every page at seven sizes:
// - no sideways scroll and no text cut off
// - a phone number or the page's main action on the first screen
// - axe-core: 0 violations
// - the menu works from the keyboard, and Escape puts focus back on Menu
// - the saw is tied to the scroll
// - the Trail Finder filters, a video plays in place, contact topics are chosen, and the preview form sends nothing
// - every internal link and #section exists, on every page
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

const all = fs.readdirSync(staticDir, { recursive: true }).map(String).filter((f) => f.endsWith('index.html') && !f.startsWith('admin')).map((f) => `/${f.replace(/index\.html$/, '')}`).sort();
// Every distinct page, plus a sample of the 62 trails and the posts: the longest, the shortest, and ones with tables or odd pictures.
const SAMPLE = [/\/trails\/[^/]+\/(greyrock[^/]*|flowers|pawnee-buttes|trap-park|corral-creek[^/]*|mt-mcconnel[^/]*|young-gulch|elkhorn-creek)\/$/, /\/news\/(661|269|379|437|510|521|524|658|649|112|72)-/];
const deep = (r) => /^\/trails\/[^/]+\/[^/]+\/$|^\/news-and-information\/news\/\d/.test(r);
const routes = [...all.filter((r) => !deep(r) || SAMPLE.some((re) => re.test(r))), '/404.html'];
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
          return box.width && getComputedStyle(el).visibility !== 'hidden' && !el.closest('.skip, .form__trap, .scroll, thead') && (box.right > innerWidth + 1 || box.left < -1);
        }).map((el) => `${el.tagName} "${el.textContent.trim().slice(0, 40)}"`);
        const acts = [...document.querySelectorAll('main .button:not([type=submit]), main .choice .arrow')].map((el) => el.getBoundingClientRect().bottom);
        return { overflow: document.documentElement.scrollWidth - innerWidth, cut, firstAction: Math.min(...acts), h1: document.querySelectorAll('h1').length };
      });
      if (state.overflow > 0) failures.push(`${r} @ ${w}x${h}: scrolls sideways by ${state.overflow}px`);
      if (state.cut.length) failures.push(`${r} @ ${w}x${h}: cut off: ${state.cut.slice(0, 3).join(', ')}`);
      if (state.h1 !== 1) failures.push(`${r}: ${state.h1} h1 elements`);
      if (Number.isFinite(state.firstAction) && state.firstAction > h) failures.push(`${r} @ ${w}x${h}: the first button ends at ${Math.round(state.firstAction)}px, below the ${h}px first screen`);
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
  const menu = () => page.evaluate(() => ({ expanded: document.querySelector('.menu-btn').ariaExpanded, shown: getComputedStyle(document.getElementById('all-pages')).display !== 'none', inside: document.getElementById('all-pages').contains(document.activeElement), onButton: document.activeElement === document.querySelector('.menu-btn') }));
  const open = await menu();
  if (open.expanded !== 'true' || !open.shown || !open.inside) failures.push(`Menu did not open from the keyboard: ${JSON.stringify(open)}`);
  await page.keyboard.press('Escape');
  const closed = await menu();
  if (closed.expanded !== 'false' || closed.shown || !closed.onButton) failures.push(`Escape did not close the menu: ${JSON.stringify(closed)}`);

  for (const w of [320, 390, 758, 1024, 1440]) {
    await page.setViewportSize({ width: w, height: 800 });
    await page.goto(`${base}/`, { waitUntil: 'load' });
    await page.click('.menu-btn');
    const wide = await page.$$eval('#all-pages *', (els) => els.filter((e) => e.getBoundingClientRect().right > innerWidth + 1).length);
    if (wide) failures.push(`Menu @ ${w}: ${wide} parts cut off`);
  }
  // The saw really moves with the scroll (a CSS minifier once broke this without an error).
  for (const r of ['/', '/public-workdays/', '/what-we-do/restoration/']) {
    await page.goto(`${base}${r}`, { waitUntil: 'load' });
    if (!await page.evaluate(() => document.getAnimations().some((a) => !(a.timeline instanceof DocumentTimeline) && a.effect.target.matches('.stroke')))) failures.push(`${r}: the saw is not tied to the scroll`);
  }

  // Trail Finder.
  const shown = () => page.$$eval('.trails-table tbody tr', (rows) => rows.filter((r) => r.offsetParent).length);
  await page.goto(`${base}/trails/`, { waitUntil: 'load' });
  const total = await shown();
  await page.selectOption('#f-interest', 'bikes');
  const bikes = await shown();
  if (!bikes || bikes >= total || !(await page.textContent('#f-count')).startsWith(String(bikes))) failures.push(`Trail Finder: bikes shows ${bikes} of ${total}`);
  await page.goto(`${base}/trails/?interest=dogs`, { waitUntil: 'load' });
  if (await page.inputValue('#f-interest') !== 'dogs' || await shown() >= total) failures.push('Trail Finder: ?interest=dogs did not filter');
  await page.fill('#f-name', 'zzz');
  if (await shown() || !(await page.textContent('#f-count')).includes('No trails match')) failures.push('Trail Finder: no message when nothing matches');
  await page.click('.finder [type=reset]');
  await page.waitForTimeout(50);
  if (await shown() !== total) failures.push('Trail Finder: Show all trails did not');

  // Videos.
  await page.goto(`${base}/trails/trailnotes-videos/`, { waitUntil: 'load' });
  await page.route('**/*.mp4', (route) => route.abort());
  await page.click('a.video >> nth=0');
  if (await page.$$eval('.videos video[controls]', (v) => v.length) !== 1) failures.push('Videos: the player did not open');

  // Each contact page has its topic chosen, and the preview form sends nothing.
  let posted = 0;
  page.on('request', (r) => r.method() === 'POST' && posted++);
  for (const r of all.filter((x) => /^\/contact-us\/./.test(x))) {
    await page.goto(`${base}${r}`, { waitUntil: 'load' });
    if (await page.inputValue('#topic') !== r.split('/')[2]) failures.push(`${r}: its topic is not chosen`);
  }
  await page.fill('#name', 'Test');
  await page.fill('#reach', 'test@example.com');
  await page.fill('#note', 'Test');
  await page.click('#message button');
  if (!(await page.textContent('#message .note')).includes('nothing was sent') || posted) failures.push('Preview form: expected the "nothing was sent" note and no request');

  // Every same-site link and #target exists.
  for (const r of all) {
    const html = fs.readFileSync(path.join(staticDir, r, 'index.html'), 'utf8');
    for (const [, href] of html.matchAll(/<(?:a|link)\b[^>]*?\shref="([/#][^"]*)"/g)) {
      const u = new URL(href.replace(/&amp;/g, '&'), `${base}${r}`);
      const file = path.join(staticDir, decodeURIComponent(u.pathname), u.pathname.endsWith('/') ? 'index.html' : '');
      if (!fs.existsSync(file)) failures.push(`${r}: link to missing page ${href}`);
      else if (u.hash && !fs.readFileSync(file, 'utf8').includes(`id="${decodeURIComponent(u.hash.slice(1))}"`)) failures.push(`${r}: link to missing section ${href}`);
    }
    for (const [, src] of html.matchAll(/<img\b[^>]*?\ssrc="([^"]+)"/g)) if (!fs.existsSync(path.join(staticDir, decodeURIComponent(src)))) failures.push(`${r}: missing picture ${src}`);
  }
} finally {
  await browser.close();
  server.close();
}

if (failures.length) {
  console.error('check-browser FAILED:\n' + failures.join('\n'));
  process.exit(1);
}
console.log(`check-browser: PASS (${routes.length} pages x ${viewports.length} sizes; no sideways scroll, no cut text, 0 axe violations, menu, Trail Finder, videos, message form, and every internal link on ${all.length} pages).`);
