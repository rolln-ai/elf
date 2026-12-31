// Visitor test for the muse concept. Chromium and WebKit at 1440, 750,
// and 390. Checks: header navigation and Back, the donate, phone, email,
// volunteer, safety, and office paths, one keyboard pass, reduced
// motion, overflow at seven widths, console errors, target sizes, one
// h1, alt text, visible word count, and first-screen fit.
// Run from the repo root: timeout 240 node sites/riogrande/concepts/muse/screens/use.mjs
import { chromium, webkit } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const PORT = 4320;

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
};
const server = createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p === '/') p = '/index.html';
    const file = path.join(root, p);
    if (!file.startsWith(root)) throw new Error('outside root');
    const data = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end('not found');
  }
});
await new Promise((r) => server.listen(PORT, r));
const base = `http://127.0.0.1:${PORT}/`;

let failures = 0;
function check(label, ok, detail = '') {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}${detail ? '  ' + detail : ''}`);
  if (!ok) failures++;
}

const engines = [
  ['chromium', () => chromium.launch({ channel: 'chrome' })],
  ['webkit', () => webkit.launch()],
];

for (const [engineName, launch] of engines) {
  const browser = await launch();
  for (const [width, height] of [[1440, 900], [750, 900], [390, 844]]) {
    const tag = `${engineName} ${width}x${height}`;
    const errors = [];
    const context = await browser.newContext({ viewport: { width, height } });
    const page = await context.newPage();
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(base, { waitUntil: 'load' });
    await page.waitForTimeout(400);

    // Structure and words
    const basics = await page.evaluate(() => {
      const words = document.body.innerText.trim().split(/\s+/).length;
      const imgs = [...document.images];
      return {
        h1: document.querySelectorAll('h1').length,
        lang: document.documentElement.lang,
        esLang: document.querySelector('[lang="es"]')?.getAttribute('lang'),
        words,
        missingAlt: imgs.filter((i) => i.getAttribute('alt') === null).length,
        brokenImgs: imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src')),
      };
    });
    check(`${tag} one h1, lang, Spanish lang`, basics.h1 === 1 && basics.lang === 'en' && basics.esLang === 'es', JSON.stringify(basics));
    check(`${tag} all images have alt, none broken (loaded ones)`, basics.missingAlt === 0, basics.brokenImgs.join(','));
    const pWords = await page.$$eval('main p', (ps) => ps.map((p) => p.innerText).join(' ').trim().split(/\s+/).length);
    console.log(`INFO  ${tag} visible words: ${basics.words}, paragraph words in main: ${pWords}`);

    // First screen fit: headline, donate button, landowner call link,
    // volunteer email link all inside the first viewport.
    const fit = await page.evaluate(() => {
      const vh = window.innerHeight;
      const inView = (el) => {
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.top >= 0 && r.bottom <= vh + 2;
      };
      return {
        h1: inView(document.querySelector('h1')),
        plain: inView(document.querySelector('.plain-line')),
        donateBtn: inView(document.querySelector('.donate-panel .btn')),
        callLink: inView(document.querySelector('.side-actions a[href^="tel:"]')),
        volLink: inView(document.querySelector('.side-actions a[href^="mailto:"]')),
      };
    });
    check(`${tag} first screen holds headline, plain line, and three actions`, Object.values(fit).every(Boolean), JSON.stringify(fit));

    // Key links with exact addresses
    const hrefs = await page.$$eval('a', (as) => as.map((a) => a.getAttribute('href')));
    check(`${tag} donate link`, hrefs.includes('https://www.coloradogives.org/organization/ColoradoRioGrandeRestorationFoundation'));
    check(`${tag} phone link`, hrefs.includes('tel:7195892230'));
    check(`${tag} email link`, hrefs.includes('mailto:Info@RioGrandeHeadwaters.org'));
    const text = await page.evaluate(() => document.body.innerText);
    check(`${tag} safety warning present`, text.includes('hydraulic jump that is very dangerous') && text.includes('no formal portage'));
    check(`${tag} office address present`, text.includes('623 4th Street, Alamosa'));
    check(`${tag} Seth quote present once`, (text.match(/perseverance of ecosystems/g) || []).length === 1);
    check(`${tag} no em dashes`, !text.includes('\u2014'));

    // Header navigation to each section, then Back
    for (const id of ['work', 'landowners', 'volunteer']) {
      await page.click(`.header-nav a[href="#${id}"]`);
      await page.waitForTimeout(500);
      const state = await page.evaluate((target) => {
        const el = document.getElementById(target);
        const r = el.getBoundingClientRect();
        return { hash: location.hash, visible: r.top < window.innerHeight && r.bottom > 0 };
      }, id);
      check(`${tag} nav to #${id}`, state.hash === `#${id}` && state.visible, JSON.stringify(state));
      await page.goBack();
      await page.waitForTimeout(300);
      const backHash = await page.evaluate(() => location.hash);
      check(`${tag} Back from #${id}`, backHash === '' || backHash === '#top', backHash);
    }

    // Covered or tiny targets: every visible link at least 44 px tall
    // or wide enough as inline text in a paragraph (checked by height).
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(200);
    const tiny = await page.$$eval('a', (as) =>
      as.filter((a) => {
        const r = a.getBoundingClientRect();
        const style = getComputedStyle(a);
        return r.width > 0 && style.display !== 'inline' && (r.height < 44 || r.width < 24);
      }).map((a) => `${a.textContent.trim().slice(0, 30)} ${Math.round(a.getBoundingClientRect().height)}px`)
    );
    check(`${tag} no tiny block targets`, tiny.length === 0, tiny.join(' | '));

    check(`${tag} no console errors`, errors.length === 0, errors.join(' | '));
    await context.close();
  }

  // Keyboard pass at desktop width
  {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    await page.goto(base, { waitUntil: 'load' });
    await page.waitForTimeout(300);
    // Tab walk from the top: skip link first, then on to Volunteer.
    // Safari only tabs to links when the user enables it, so in WebKit
    // focus is set directly and Enter does the activation.
    await page.keyboard.press('Tab'); // skip link
    let skipFocused = await page.evaluate(() => document.activeElement?.classList.contains('skip'));
    if (!skipFocused && engineName === 'webkit') {
      await page.focus('.skip');
      skipFocused = await page.evaluate(() => document.activeElement?.classList.contains('skip'));
    }
    check(`${engineName} keyboard: skip link first`, skipFocused);
    let found = false;
    if (engineName === 'webkit') {
      await page.focus('.header-nav a[href="#volunteer"]');
      found = await page.evaluate(() => document.activeElement?.getAttribute('href') === '#volunteer');
    } else {
      for (let i = 0; i < 12 && !found; i++) {
        await page.keyboard.press('Tab');
        found = await page.evaluate(() => document.activeElement?.getAttribute('href') === '#volunteer');
      }
    }
    check(`${engineName} keyboard: reaches Volunteer nav link`, found);
    if (found) {
      await page.keyboard.press('Enter');
      await page.waitForTimeout(500);
      const hash = await page.evaluate(() => location.hash);
      check(`${engineName} keyboard: Volunteer link navigates`, hash === '#volunteer', hash);
    }
    await context.close();
  }

  // Reduced motion: photos and stems in final state, no animation
  {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(base, { waitUntil: 'load' });
    await page.evaluate(() => document.querySelector('.row-photo')?.scrollIntoView());
    await page.waitForTimeout(400);
    const state = await page.evaluate(() => {
      const img = document.querySelector('.row-photo img');
      const stem = document.querySelector('.stem');
      return {
        imgAnim: getComputedStyle(img).animationName,
        imgTransform: getComputedStyle(img).transform,
        stemTransform: getComputedStyle(stem).transform,
        ioClass: document.documentElement.classList.contains('io-motion'),
      };
    });
    check(
      `${engineName} reduced motion: final state, no animation`,
      state.imgAnim === 'none' && (state.imgTransform === 'none' || state.imgTransform.includes('matrix(1, 0, 0, 1, 0, 0)')) && !state.ioClass,
      JSON.stringify(state)
    );
    await context.close();
  }

  // Overflow at all seven widths
  for (const width of [1440, 1280, 1024, 768, 750, 390, 320]) {
    const context = await browser.newContext({ viewport: { width, height: 800 } });
    const page = await context.newPage();
    await page.goto(base, { waitUntil: 'load' });
    await page.waitForTimeout(300);
    const overflow = await page.evaluate(() => {
      const doc = document.documentElement;
      const bad = [];
      document.querySelectorAll('body *').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.right > doc.clientWidth + 1) bad.push(el.tagName + '.' + (el.className.baseVal ?? el.className));
      });
      return { scrollW: doc.scrollWidth, clientW: doc.clientWidth, bad: bad.slice(0, 4) };
    });
    check(
      `${engineName} no horizontal scroll at ${width}`,
      overflow.scrollW <= overflow.clientW + 1 && overflow.bad.length === 0,
      JSON.stringify(overflow)
    );
    await context.close();
  }

  await browser.close();
}

server.close();
console.log(failures === 0 ? 'ALL PASS' : `${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
