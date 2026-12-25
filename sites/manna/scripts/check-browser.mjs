#!/usr/bin/env node
// Browser verification across key routes at 1440x900, 1280x720, 768x1024, and 390x844:
// - zero horizontal overflow
// - address and phone above the fold on Home, Take-Out Meals, and Resource Center
// - axe-core 0 violations
// - keyboard menu open + Escape focus restoration
// - automatic data-until hiding once an event's date has passed (clock set to 2027-01-10)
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
  '/', '/take-out-meals/', '/resource-center/', '/community-expectations/', '/community-kitchen/', '/culinary-program/',
  '/garden/', '/housing/', '/wagees/', '/events/', '/volunteer/', '/donate/', '/resilience-housing-initiatives/',
  '/legacy-giving/', '/our-story/', '/board/', '/manna-staff/', '/our-supporters/', '/careers/', '/contact/',
  '/thank-you/', '/404.html',
];
const viewports = [
  [1440, 900],
  [1280, 720],
  [768, 1024],
  [390, 844],
  [320, 640],
];

const browser = await chromium.launch();
const failures = [];

try {
  const page = await browser.newPage();
  for (const [w, h] of viewports) {
    await page.setViewportSize({ width: w, height: h });
    for (const r of routes) {
      await page.goto(`${base}${r}`, { waitUntil: 'networkidle' });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (overflow > 0) failures.push(`${r} @ ${w}x${h}: horizontal overflow ${overflow}px`);

      // F1: on the two pages people land on for food, the address and phone end above the fold at every size.
      if (r === '/' || r === '/take-out-meals/' || r === '/resource-center/') {
        const sel = r === '/' ? '.hero__where a' : '.page-head__where a';
        // The links carry extra tap padding (offset by negative margins), so measure where the text itself ends.
        const bottoms = await page.$$eval(sel, (els) => els.map((el) => el.getBoundingClientRect().bottom - parseFloat(getComputedStyle(el).paddingBottom)));
        if (bottoms.length < 2) failures.push(`${r} @ ${w}x${h}: address and phone links not found (${sel})`);
        else if (Math.max(...bottoms) > h) failures.push(`${r} @ ${w}x${h}: address or phone ends at ${Math.round(Math.max(...bottoms))}px, below the ${h}px fold`);
      }

      if (w === 1440 || w === 390) {
        await page.addScriptTag({ content: axeSource });
        const axe = await page.evaluate(async () => await window.axe.run());
        if (axe.violations.length) {
          for (const v of axe.violations) {
            failures.push(`${r} @ ${w}x${h}: axe ${v.id} (${v.impact}) - ${v.nodes.length} node(s)`);
          }
        }
      }
    }
  }

  // Test keyboard menu open -> focus inside drawer -> Shift+Tab returns to Menu -> Escape closes & restores focus
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${base}/`, { waitUntil: 'networkidle' });
  await page.focus('#menu-toggle');
  await page.keyboard.press('Enter');
  const openState = await page.evaluate(() => ({
    expanded: document.getElementById('menu-toggle').getAttribute('aria-expanded'),
    hidden: document.getElementById('site-drawer').hidden,
    activeInDrawer: document.getElementById('site-drawer').contains(document.activeElement),
  }));
  if (openState.expanded !== 'true' || openState.hidden || !openState.activeInDrawer) {
    failures.push(`Menu open keyboard check failed: ${JSON.stringify(openState)}`);
  }
  await page.keyboard.press('Shift+Tab');
  const shiftTabBack = await page.evaluate(() => document.activeElement?.id === 'menu-toggle');
  if (!shiftTabBack) {
    failures.push('Shift+Tab from first drawer link did not return focus directly to #menu-toggle');
  }
  await page.keyboard.press('Tab');
  await page.keyboard.press('Escape');
  const closedState = await page.evaluate(() => ({
    expanded: document.getElementById('menu-toggle').getAttribute('aria-expanded'),
    hidden: document.getElementById('site-drawer').hidden,
    focusBack: document.activeElement?.id === 'menu-toggle',
  }));
  if (closedState.expanded !== 'false' || !closedState.hidden || !closedState.focusBack) {
    failures.push(`Menu Escape check failed: ${JSON.stringify(closedState)}`);
  }

  // Test automatic date hiding: on 2027-01-10 an injected event dated 2027-01-01 hides and the weekly meeting stays
  const page2 = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page2.clock.install({ time: new Date('2027-01-10T18:00:00Z') });
  // Add a past dated event to the served page so the test does not depend on what events.json holds today.
  await page2.route('**/events/', async (route) => {
    const res = await route.fetch();
    const body = (await res.text()).replace('<ul class="events" role="list">', '<ul class="events" role="list"><li class="event" data-until="2027-01-01"><div>Test event</div></li>');
    await route.fulfill({ response: res, body });
  });
  await page2.goto(`${base}/events/`, { waitUntil: 'networkidle' });
  const datedCheck = await page2.evaluate(() => ({
    visibleDated: [...document.querySelectorAll('[data-until]')].filter((el) => !el.hidden).length,
    visibleEvents: document.querySelectorAll('.event:not([hidden])').length,
    emptyVisible: !document.querySelector('[data-events-empty]').hidden,
  }));
  if (datedCheck.visibleDated !== 0 || datedCheck.visibleEvents < 1 || datedCheck.emptyVisible) {
    failures.push(`Date hiding failed on 2027-01-10: ${JSON.stringify(datedCheck)}`);
  }
  await page2.close();
} finally {
  await browser.close();
  server.close();
}

if (failures.length) {
  console.error('check-browser FAILED:\n' + failures.join('\n'));
  process.exit(1);
}
console.log(`check-browser: PASS (${routes.length} routes x ${viewports.length} viewports, 0 overflow, 0 axe violations, keyboard menu & date hiding verified).`);
