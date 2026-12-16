import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';

async function optimizePng(filePath) {
  const buf = await sharp(filePath)
    .png({ compressionLevel: 9, palette: true, quality: 92 })
    .toBuffer();
  await fs.writeFile(filePath, buf);
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const conceptDir = path.resolve(__dirname, '..');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
};

function startServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer(async (req, res) => {
      const reqPath = new URL(req.url, 'http://127.0.0.1').pathname;
      const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, '');
      const filePath = path.join(rootDir, safePath === '/' ? 'index.html' : safePath);
      try {
        const data = await fs.readFile(filePath);
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
        res.end(data);
      } catch {
        res.writeHead(404);
        res.end('Not found');
      }
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, url: `http://127.0.0.1:${addr.port}/` });
    });
  });
}

async function scrollToLoadAll(page) {
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y <= height; y += 500) {
    await page.evaluate((pos) => window.scrollTo(0, pos), y);
    await page.waitForTimeout(80);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(200);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      Array.from(document.images).map((img) =>
        img.complete ? Promise.resolve() : new Promise((r) => { img.onload = r; img.onerror = r; })
      )
    );
  });
}

async function run() {
  const { server, url } = await startServer(conceptDir);
  const browser = await chromium.launch();

  try {
    // 1. Desktop first screen (1440x900, normal motion)
    {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();
      await page.goto(url, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(200);
      await page.screenshot({ path: path.join(__dirname, 'desktop-first.png') });
      await optimizePng(path.join(__dirname, 'desktop-first.png'));

      const metrics = await page.evaluate(() => {
        const mainWords = (document.querySelector('main')?.innerText || '').trim().split(/\s+/).filter(Boolean).length;
        const headerWords = (document.querySelector('header')?.innerText || '').trim().split(/\s+/).filter(Boolean).length;
        const footerWords = (document.querySelector('footer')?.innerText || '').trim().split(/\s+/).filter(Boolean).length;
        return {
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          headerWords,
          mainWords,
          footerWords,
          totalVisibleWords: headerWords + mainWords + footerWords,
          brokenImages: Array.from(document.images).filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src),
        };
      });
      console.log('Desktop 1440 metrics:', JSON.stringify(metrics));
      await context.close();
    }

    // 2. Desktop full page (1440 wide, reducedMotion: 'reduce')
    {
      const context = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();
      await page.goto(url, { waitUntil: 'networkidle' });
      await scrollToLoadAll(page);
      const fullMetrics = await page.evaluate(() => ({
        brokenImagesAfterScroll: Array.from(document.images).filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src),
      }));
      console.log('Desktop full image check:', JSON.stringify(fullMetrics));
      await page.screenshot({ path: path.join(__dirname, 'desktop-full.png'), fullPage: true });
      await optimizePng(path.join(__dirname, 'desktop-full.png'));
      await context.close();
    }

    // 3. Mobile first screen (390x844, deviceScaleFactor 2)
    {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true,
      });
      const page = await context.newPage();
      await page.goto(url, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(200);
      await page.screenshot({ path: path.join(__dirname, 'mobile-first.png') });
      await optimizePng(path.join(__dirname, 'mobile-first.png'));

      const metrics = await page.evaluate(() => {
        const hotline = document.querySelector('.mobile-call-btn');
        const donate = document.querySelector('.mobile-donate-link');
        const whenAct = document.querySelector('.mobile-action-link');
        const rect = (el) => (el ? el.getBoundingClientRect().toJSON() : null);
        return {
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          hotlineRect: rect(hotline),
          donateRect: rect(donate),
          whenActRect: rect(whenAct),
        };
      });
      console.log('Mobile 390 metrics:', JSON.stringify(metrics));
      await context.close();
    }

    // 4. Mobile full page (390 wide, 1x, reducedMotion: 'reduce')
    {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 1,
        isMobile: true,
        hasTouch: true,
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();
      await page.goto(url, { waitUntil: 'networkidle' });
      await scrollToLoadAll(page);
      await page.screenshot({ path: path.join(__dirname, 'mobile-full.png'), fullPage: true });
      await optimizePng(path.join(__dirname, 'mobile-full.png'));
      await context.close();
    }

    // 5. Check overflow at 1024 and 768, plus date hiding after 2026-12-20
    for (const width of [1024, 768]) {
      const context = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await context.newPage();
      await page.goto(url, { waitUntil: 'networkidle' });
      const check = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      console.log(`Width ${width} overflow check:`, JSON.stringify(check));
      await context.close();
    }

    // 6. Verify Dec 20, 2026 notice hides after 2026-12-20
    {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();
      await page.clock.install({ time: new Date('2026-12-21T10:00:00') });
      await page.goto(url, { waitUntil: 'networkidle' });
      const hiddenAfter = await page.evaluate(() => {
        const el = document.querySelector('[data-expires="2026-12-20"]');
        return el ? { hiddenAttr: el.hidden, display: getComputedStyle(el).display } : null;
      });
      console.log('After 2026-12-20 notice check:', JSON.stringify(hiddenAfter));
      await context.close();
    }
  } finally {
    await browser.close();
    server.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
