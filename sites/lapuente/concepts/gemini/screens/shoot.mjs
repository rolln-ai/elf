import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const conceptDir = path.resolve(__dirname, '..');
const outDir = __dirname;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || '/').split('?')[0];
      const relPath = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
      const fullPath = path.resolve(conceptDir, relPath);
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

async function scrollAndLoadAll(page) {
  await page.evaluate(async () => {
    const step = 350;
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 120));
    const imgs = Array.from(document.querySelectorAll('img'));
    await Promise.all(
      imgs.map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise((res) => {
              img.addEventListener('load', res, { once: true });
              img.addEventListener('error', res, { once: true });
            })
      )
    );
  });
  await page.evaluate(() => document.fonts.ready);
}

async function savePng(page, filename, opts = {}) {
  const buf = await page.screenshot(opts);
  await sharp(buf).png({ compressionLevel: 9, palette: true, quality: 92 }).toFile(path.join(outDir, filename));
}

const { server, url } = await startServer();
const browser = await chromium.launch();

try {
  // Desktop first screen (1440x900)
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await savePng(page, 'desktop-first.png');

    const metrics = await page.evaluate(() => {
      const words = (document.body.innerText || '').trim().split(/\s+/).filter(Boolean).length;
      const fonts = Array.from(document.fonts).map((f) => `${f.family}:${f.weight}:${f.status}`);
      const h1 = document.querySelector('h1');
      const heroRect = document.querySelector('.porch-board')?.getBoundingClientRect();
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        words,
        heroBottom: heroRect ? Math.round(heroRect.bottom) : null,
        h1Font: h1 ? getComputedStyle(h1).fontFamily : '',
        bodyFont: getComputedStyle(document.body).fontFamily,
        fontsLoaded: [...new Set(fonts.filter((x) => x.endsWith(':loaded')))],
      };
    });
    console.log('Desktop 1440 metrics:', JSON.stringify(metrics, null, 2));
    await ctx.close();
  }

  // Desktop full page (1440 wide, reducedMotion: reduce)
  {
    const ctx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: 'reduce',
    });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'networkidle' });
    await scrollAndLoadAll(page);
    await savePng(page, 'desktop-full.png', { fullPage: true });
    const brokenImgs = await page.evaluate(() =>
      Array.from(document.querySelectorAll('img'))
        .filter((i) => i.naturalWidth === 0)
        .map((i) => i.src)
    );
    console.log('Broken images (desktop):', brokenImgs.length ? brokenImgs : 'none');
    await ctx.close();
  }

  // Mobile first screen (390x844, 2x)
  {
    const ctx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await savePng(page, 'mobile-first.png');

    const mobileMetrics = await page.evaluate(() => {
      const heroRect = document.querySelector('.porch-board')?.getBoundingClientRect();
      const ctaRect = document.querySelector('.board-actions .btn-gold')?.getBoundingClientRect();
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        heroBottom: heroRect ? Math.round(heroRect.bottom) : null,
        ctaBottom: ctaRect ? Math.round(ctaRect.bottom) : null,
      };
    });
    console.log('Mobile 390 metrics:', JSON.stringify(mobileMetrics, null, 2));
    await ctx.close();
  }

  // Mobile full page (390 wide, reducedMotion: reduce)
  {
    const ctx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 1,
      reducedMotion: 'reduce',
      isMobile: true,
      hasTouch: true,
    });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'networkidle' });
    await scrollAndLoadAll(page);
    await savePng(page, 'mobile-full.png', { fullPage: true });
    await ctx.close();
  }

  // Check intermediate widths (1024 and 768) for overflow and grid edge alignment
  for (const width of [1024, 768]) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'networkidle' });
    const check = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    console.log(`Width ${width}:`, check);
    await ctx.close();
  }
} finally {
  await browser.close();
  server.close();
}
