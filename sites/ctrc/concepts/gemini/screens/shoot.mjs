import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const conceptDir = path.resolve(__dirname, '..');
const screensDir = __dirname;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = (req.url || '/').split('?')[0];
      const safePath = reqPath === '/' ? '/index.html' : reqPath;
      const fullPath = path.join(conceptDir, safePath);
      if (!fullPath.startsWith(conceptDir) || !fs.existsSync(fullPath)) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(fullPath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(fullPath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, url: `http://127.0.0.1:${port}/` });
    });
  });
}

async function scrollAndReturn(page) {
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = 'auto';
    const step = Math.max(300, Math.floor(window.innerHeight * 0.7));
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 200));
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 200));
  });
  // Wait for every image to decode
  await page.evaluate(async () => {
    await Promise.all(
      Array.from(document.images).map((img) =>
        img.complete ? img.decode().catch(() => {}) : new Promise((r) => { img.onload = img.onerror = r; })
      )
    );
  });
}

async function runChecks(page, label, { checkAllImages = false } = {}) {
  const report = await page.evaluate((allImgs) => {
    const overflow = document.documentElement.scrollWidth > window.innerWidth;
    const h1 = document.querySelector('h1');
    const h1Rect = h1 ? h1.getBoundingClientRect() : null;
    const heroBtn = document.querySelector('.hero-actions .btn');
    const heroBtnRect = heroBtn ? heroBtn.getBoundingClientRect() : null;
    const headerBtns = Array.from(document.querySelectorAll('.header-actions a')).map((a) => {
      const r = a.getBoundingClientRect();
      return { text: a.textContent.trim(), width: Math.round(r.width), height: Math.round(r.height), visible: r.width > 0 && r.height > 0 && r.right <= window.innerWidth };
    });
    const imgsToCheck = Array.from(document.images).filter((i) => allImgs || i.loading !== 'lazy');
    const brokenImgs = imgsToCheck.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute('src'));
    const mainText = (document.querySelector('header')?.innerText || '') + ' ' + (document.querySelector('main')?.innerText || '');
    const wordCount = mainText.trim().split(/\s+/).filter(Boolean).length;
    return {
      innerWidth: window.innerWidth,
      innerHeight: window.innerHeight,
      scrollWidth: document.documentElement.scrollWidth,
      overflow,
      h1Bottom: h1Rect ? Math.round(h1Rect.bottom) : null,
      heroBtnBottom: heroBtnRect ? Math.round(heroBtnRect.bottom) : null,
      headerBtns,
      brokenImgs,
      wordCount,
    };
  }, checkAllImages);
  console.log(`[${label}]`, JSON.stringify(report));
  if (report.overflow) {
    throw new Error(`Horizontal overflow detected at ${label}: scrollWidth=${report.scrollWidth} > innerWidth=${report.innerWidth}`);
  }
  if (report.brokenImgs.length > 0) {
    throw new Error(`Broken images at ${label}: ${report.brokenImgs.join(', ')}`);
  }
}

async function main() {
  const { server, url } = await startServer();
  const browser = await chromium.launch();
  try {
    // 1. Desktop 1440x900 first screen
    const ctxDeskFirst = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    const pageDeskFirst = await ctxDeskFirst.newPage();
    await pageDeskFirst.goto(url, { waitUntil: 'networkidle' });
    await pageDeskFirst.evaluate(() => document.fonts.ready);
    await pageDeskFirst.waitForTimeout(250);
    await runChecks(pageDeskFirst, 'desktop-1440x900');
    await pageDeskFirst.screenshot({ path: path.join(screensDir, 'desktop-first.png'), fullPage: false });
    await ctxDeskFirst.close();

    // 2. Desktop 1440 full page (reduced motion, scrolled to load lazy images, returned to top)
    const ctxDeskFull = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    const pageDeskFull = await ctxDeskFull.newPage();
    await pageDeskFull.goto(url, { waitUntil: 'networkidle' });
    await pageDeskFull.evaluate(() => document.fonts.ready);
    await scrollAndReturn(pageDeskFull);
    await runChecks(pageDeskFull, 'desktop-full-1440', { checkAllImages: true });
    await pageDeskFull.screenshot({ path: path.join(screensDir, 'desktop-full.png'), fullPage: true });
    await ctxDeskFull.close();

    // 3. Mobile 390x844 first screen (2x DPR)
    const ctxMobFirst = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const pageMobFirst = await ctxMobFirst.newPage();
    await pageMobFirst.goto(url, { waitUntil: 'networkidle' });
    await pageMobFirst.evaluate(() => document.fonts.ready);
    await pageMobFirst.waitForTimeout(250);
    await runChecks(pageMobFirst, 'mobile-390x844');
    await pageMobFirst.screenshot({ path: path.join(screensDir, 'mobile-first.png'), fullPage: false });
    await ctxMobFirst.close();

    // 4. Mobile 390 full page (reduced motion, scrolled to load lazy images, returned to top)
    const ctxMobFull = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
    const pageMobFull = await ctxMobFull.newPage();
    await pageMobFull.goto(url, { waitUntil: 'networkidle' });
    await pageMobFull.evaluate(() => document.fonts.ready);
    await scrollAndReturn(pageMobFull);
    await runChecks(pageMobFull, 'mobile-full-390', { checkAllImages: true });
    await pageMobFull.screenshot({ path: path.join(screensDir, 'mobile-full.png'), fullPage: true });
    await ctxMobFull.close();

    // 5. Extra width checks (1280x720, 1024x768, 768x1024, 1440x1110)
    for (const [w, h, tag] of [[1280, 720, 'laptop-1280x720'], [1024, 768, 'tablet-1024x768'], [768, 1024, 'tablet-768x1024'], [1440, 1110, 'card-1440x1110']]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
      const p = await ctx.newPage();
      await p.goto(url, { waitUntil: 'networkidle' });
      await p.evaluate(() => document.fonts.ready);
      await p.waitForTimeout(200);
      await runChecks(p, tag);
      if (process.env.SAVE_EXTRA_DIR) {
        await p.screenshot({ path: path.join(process.env.SAVE_EXTRA_DIR, `${tag}.png`), fullPage: false });
      }
      await ctx.close();
    }

    console.log('All screenshots and viewport checks passed.');
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
