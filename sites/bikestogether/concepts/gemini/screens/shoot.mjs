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
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqUrl = new URL(req.url, 'http://127.0.0.1');
      // Serve at a sub-path (/preview/gemini/) to prove relative URLs work anywhere
      let rel = reqUrl.pathname.replace(/^\/preview\/gemini\/?/, '');
      if (!rel || rel.endsWith('/')) rel += 'index.html';
      const filePath = path.resolve(conceptDir, rel);
      if (!filePath.startsWith(conceptDir) || !fs.existsSync(filePath)) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, url: `http://127.0.0.1:${port}/preview/gemini/` });
    });
  });
}

async function scrollToLoadAll(page) {
  await page.evaluate(async () => {
    const step = 400;
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 150));
  });
  await page.evaluate(async () => {
    await Promise.all(
      Array.from(document.images).map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise((res) => {
              img.addEventListener('load', res, { once: true });
              img.addEventListener('error', res, { once: true });
            })
      )
    );
  });
}

async function run() {
  const { server, url } = await startServer();
  const browser = await chromium.launch({ headless: true });

  try {
    // 1. Desktop first screen (1440x900) + layout/word checks
    const desktopCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });
    const page = await desktopCtx.newPage();
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(250);

    const metrics = await page.evaluate(() => {
      const mainText = (document.querySelector('header')?.innerText || '') + ' ' + (document.querySelector('main')?.innerText || '');
      const words = mainText.trim().split(/\s+/).filter(Boolean).length;
      const fonts = Array.from(document.fonts)
        .filter((f) => f.status === 'loaded')
        .map((f) => `${f.family} (${f.weight} ${f.style})`);
      const imgs = Array.from(document.images).map((i) => ({
        src: i.getAttribute('src'),
        natW: i.naturalWidth,
        natH: i.naturalHeight,
      }));
      const wraps = Array.from(document.querySelectorAll('.wrap')).map((el) => {
        const r = el.getBoundingClientRect();
        return { left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width) };
      });
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        words,
        fonts: [...new Set(fonts)],
        brokenImgs: imgs.filter((i) => i.natW === 0).length,
        uniqueWrapEdges: [...new Set(wraps.map((w) => `${w.left}:${w.right}`))],
      };
    });
    console.log('Desktop 1440 metrics:', JSON.stringify(metrics, null, 2));

    await page.screenshot({ path: path.join(screensDir, 'desktop-first.png') });
    await desktopCtx.close();

    // Check overflow at 1024 and 768
    for (const width of [1024, 768]) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 } });
      const p = await ctx.newPage();
      await p.goto(url, { waitUntil: 'networkidle' });
      const sw = await p.evaluate(() => ({
        width: window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        wraps: [...new Set(Array.from(document.querySelectorAll('.wrap')).map((el) => {
          const r = el.getBoundingClientRect();
          return `${Math.round(r.left)}:${Math.round(r.right)}`;
        }))],
      }));
      console.log(`Width ${width} check:`, JSON.stringify(sw));
      await ctx.close();
    }

    // 2. Desktop full page (1440 wide, reducedMotion: reduce)
    const desktopFullCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
      reducedMotion: 'reduce',
    });
    const dFull = await desktopFullCtx.newPage();
    await dFull.goto(url, { waitUntil: 'networkidle' });
    await dFull.evaluate(() => document.fonts.ready);
    await scrollToLoadAll(dFull);
    const fullImgCheck = await dFull.evaluate(() => ({
      totalImgs: document.images.length,
      brokenImgs: Array.from(document.images).filter((i) => i.naturalWidth === 0).length,
      classesHeightDiff: Math.round(
        (document.querySelector('.classes-photos')?.getBoundingClientRect().height || 0) -
        (document.querySelector('.program-stack')?.getBoundingClientRect().height || 0)
      ),
    }));
    console.log('Desktop full image & balance check:', JSON.stringify(fullImgCheck));
    await dFull.screenshot({ path: path.join(screensDir, 'desktop-full.png'), fullPage: true });
    await desktopFullCtx.close();

    // 3. Mobile first screen (390x844, deviceScaleFactor 2)
    const mobileCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      hasTouch: true,
      isMobile: true,
    });
    const mPage = await mobileCtx.newPage();
    await mPage.goto(url, { waitUntil: 'networkidle' });
    await mPage.evaluate(() => document.fonts.ready);
    await mPage.waitForTimeout(250);
    const mMetrics = await mPage.evaluate(() => ({
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      heroBottom: Math.round(document.querySelector('.hero-band')?.getBoundingClientRect().bottom || 0),
    }));
    console.log('Mobile 390 metrics:', JSON.stringify(mMetrics));
    await mPage.screenshot({ path: path.join(screensDir, 'mobile-first.png') });
    await mobileCtx.close();

    // 4. Mobile full page (390 wide, reducedMotion: reduce)
    const mobileFullCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 1,
      hasTouch: true,
      isMobile: true,
      reducedMotion: 'reduce',
    });
    const mFull = await mobileFullCtx.newPage();
    await mFull.goto(url, { waitUntil: 'networkidle' });
    await mFull.evaluate(() => document.fonts.ready);
    await scrollToLoadAll(mFull);
    await mFull.screenshot({ path: path.join(screensDir, 'mobile-full.png'), fullPage: true });
    await mobileFullCtx.close();

    console.log('All 4 screenshots saved cleanly.');
  } finally {
    await browser.close();
    server.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
