import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const conceptDir = path.resolve(__dirname, '..');
const outDir = __dirname;
const subPath = '/preview/gemini';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.json': 'application/json; charset=utf-8',
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
      let rel = reqUrl.pathname;
      if (rel.startsWith(subPath)) {
        rel = rel.slice(subPath.length);
      }
      if (rel === '' || rel === '/') rel = '/index.html';
      const safePath = path.normalize(rel).replace(/^(\.\.(\/|\\|$))+/, '');
      const fullPath = path.join(conceptDir, safePath);
      if (!fullPath.startsWith(conceptDir) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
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
      resolve({ server, url: `http://127.0.0.1:${port}${subPath}/` });
    });
  });
}

async function scrollSweep(page) {
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = 'auto';
    const step = Math.max(240, Math.floor(window.innerHeight * 0.65));
    const maxY = document.documentElement.scrollHeight;
    for (let y = 0; y <= maxY; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 90));
    }
    window.scrollTo(0, maxY);
    await new Promise((r) => setTimeout(r, 180));
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 200));
  });
}

async function savePng(buffer, filePath) {
  await sharp(buffer)
    .png({ compressionLevel: 9, adaptiveFiltering: true, palette: true, quality: 92, effort: 8 })
    .toFile(filePath);
}

async function run() {
  const { server, url } = await startServer();
  const browser = await chromium.launch();

  try {
    // Desktop 1440x900
    const desktopCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });
    const dPage = await desktopCtx.newPage();
    await dPage.goto(url, { waitUntil: 'networkidle' });
    await dPage.evaluate(() => document.fonts.ready);
    await dPage.waitForTimeout(250);

    await savePng(await dPage.screenshot(), path.join(outDir, 'desktop-first.png'));

    // Check scroll-driven animation attachment before reducedMotion
    const motionCheck = await dPage.evaluate(() => {
      const pick = (sel) => {
        const el = document.querySelector(sel);
        if (!el) return null;
        const cs = getComputedStyle(el);
        return { name: cs.animationName, timeline: cs.animationTimeline };
      };
      return {
        supportsView: CSS.supports('animation-timeline: view()'),
        bondProgress: pick('.bond-progress'),
        pairLeft: pick('.pair-left'),
        aperture: pick('.aperture-reveal img'),
        snapshotA: pick('.snapshot-a'),
      };
    });

    await scrollSweep(dPage);
    await dPage.waitForTimeout(200);

    await dPage.evaluate(async () => {
      const imgs = Array.from(document.images);
      await Promise.all(
        imgs.map((img) =>
          img.complete ? Promise.resolve() : new Promise((res) => { img.onload = res; img.onerror = res; })
        )
      );
    });

    const dAudit = await dPage.evaluate(() => {
      const brokenImgs = Array.from(document.images)
        .filter((i) => i.naturalWidth === 0)
        .map((i) => i.src);
      const missingAlt = Array.from(document.images)
        .filter((i) => !i.hasAttribute('alt'))
        .map((i) => i.src);
      const h1Count = document.querySelectorAll('h1').length;
      const bodyWords = document.body.innerText.trim().split(/\s+/).filter(Boolean).length;
      const mainWords = document.querySelector('main').innerText.trim().split(/\s+/).filter(Boolean).length;
      const loadedFonts = Array.from(document.fonts)
        .filter((f) => f.status === 'loaded')
        .map((f) => `${f.family} ${f.weight}`);
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        overflowX: document.documentElement.scrollWidth > window.innerWidth,
        scrollHeight: document.documentElement.scrollHeight,
        brokenImgs,
        missingAlt,
        h1Count,
        bodyWords,
        mainWords,
        loadedFonts: [...new Set(loadedFonts)],
      };
    });

    await dPage.emulateMedia({ reducedMotion: 'reduce' });
    const reducedCheck = await dPage.evaluate(() => getComputedStyle(document.querySelector('.pair-left')).animationName);
    await dPage.waitForTimeout(100);
    await savePng(await dPage.screenshot({ fullPage: true }), path.join(outDir, 'desktop-full.png'));
    await desktopCtx.close();

    // Mobile first screen: 390x844 @ 2x
    const mobileFirstCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    });
    const mFirstPage = await mobileFirstCtx.newPage();
    await mFirstPage.goto(url, { waitUntil: 'networkidle' });
    await mFirstPage.evaluate(() => document.fonts.ready);
    await mFirstPage.waitForTimeout(250);
    await savePng(await mFirstPage.screenshot(), path.join(outDir, 'mobile-first.png'));

    await mFirstPage.click('.menu-toggle');
    const drawerOpened = await mFirstPage.evaluate(() => !document.getElementById('mobile-drawer').hidden);
    await mFirstPage.keyboard.press('Escape');
    const drawerClosed = await mFirstPage.evaluate(() => document.getElementById('mobile-drawer').hidden);
    await mobileFirstCtx.close();

    // Mobile full page: 390 wide @ 1x
    const mobileFullCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 1,
      isMobile: true,
      hasTouch: true,
    });
    const mFullPage = await mobileFullCtx.newPage();
    await mFullPage.goto(url, { waitUntil: 'networkidle' });
    await mFullPage.evaluate(() => document.fonts.ready);
    await scrollSweep(mFullPage);
    await mFullPage.evaluate(async () => {
      const imgs = Array.from(document.images);
      await Promise.all(
        imgs.map((img) =>
          img.complete ? Promise.resolve() : new Promise((res) => { img.onload = res; img.onerror = res; })
        )
      );
    });

    const mAudit = await mFullPage.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
      scrollHeight: document.documentElement.scrollHeight,
    }));

    await mFullPage.emulateMedia({ reducedMotion: 'reduce' });
    await mFullPage.addStyleTag({ content: '.phone-dock { position: static !important; }' });
    await mFullPage.waitForTimeout(100);
    await savePng(await mFullPage.screenshot({ fullPage: true }), path.join(outDir, 'mobile-full.png'));
    await mobileFullCtx.close();

    console.log('Motion check:', JSON.stringify({ ...motionCheck, reducedMotionName: reducedCheck }, null, 2));
    console.log('Desktop audit:', JSON.stringify(dAudit, null, 2));
    console.log('Mobile audit:', JSON.stringify({ ...mAudit, drawerOpened, drawerClosed }, null, 2));
  } finally {
    await browser.close();
    server.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
