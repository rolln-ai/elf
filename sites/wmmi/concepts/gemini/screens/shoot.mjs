import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const conceptDir = path.resolve(__dirname, "..");
const outDir = __dirname;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
  ".woff2": "font/woff2",
};

function startServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = (req.url || "/").split("?")[0];
      const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, "");
      let filePath = path.join(rootDir, safePath === "/" ? "index.html" : safePath);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(rootDir, "index.html");
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, url: `http://127.0.0.1:${addr.port}/` });
    });
  });
}

async function waitForVisibleReady(page, allImages = false) {
  await page.evaluate(async (waitAll) => {
    const withTimeout = (p, ms) =>
      Promise.race([p, new Promise((r) => setTimeout(r, ms))]);
    if (document.fonts && document.fonts.ready) {
      await withTimeout(document.fonts.ready, 5000);
    }
    const imgs = Array.from(document.querySelectorAll("img")).filter((img) => {
      if (waitAll) return true;
      const rect = img.getBoundingClientRect();
      return rect.top < window.innerHeight + 300;
    });
    await withTimeout(
      Promise.all(
        imgs.map((img) => {
          if (img.complete && img.naturalWidth > 0) return Promise.resolve();
          return new Promise((r) => {
            img.addEventListener("load", r, { once: true });
            img.addEventListener("error", r, { once: true });
          });
        })
      ),
      6000
    );
  }, allImages);
}

async function scrollThrough(page) {
  await page.evaluate(async () => {
    for (const img of document.querySelectorAll("img")) {
      img.loading = "eager";
    }
    const step = Math.max(350, Math.floor(window.innerHeight * 0.75));
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 70));
    }
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 120));
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 120));
  });
  await waitForVisibleReady(page, true);
}

const { server, url } = await startServer(conceptDir);
const browser = await chromium.launch();

try {
  // 1. Desktop first screen (1440x900)
  const desktopCtx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  const desktopPage = await desktopCtx.newPage();
  await desktopPage.goto(url, { waitUntil: "load", timeout: 30000 });
  await waitForVisibleReady(desktopPage, false);
  await desktopPage.screenshot({
    path: path.join(outDir, "desktop-first.png"),
    fullPage: false,
  });

  // Measure desktop first-screen geometry at y=0
  const firstScreenGeo = await desktopPage.evaluate(() => {
    const h1 = document.querySelector("h1");
    const photo = document.querySelector(".sight-window-hero");
    const links = document.querySelector(".hero-links");
    return {
      h1LinesApprox: h1 ? Math.round(h1.getBoundingClientRect().height / parseFloat(getComputedStyle(h1).lineHeight)) : null,
      h1Bottom: h1 ? Math.round(h1.getBoundingClientRect().bottom) : null,
      heroPhotoBottom: photo ? Math.round(photo.getBoundingClientRect().bottom) : null,
      heroLinksBottom: links ? Math.round(links.getBoundingClientRect().bottom) : null,
    };
  });

  // Check widths 1440, 1024, 768, 390 for zero horizontal overflow
  const audit = {};
  for (const w of [1440, 1024, 768, 390]) {
    await desktopPage.setViewportSize({ width: w, height: 900 });
    await desktopPage.waitForTimeout(80);
    audit[`overflow_${w}`] = await desktopPage.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth
    );
  }
  await desktopPage.setViewportSize({ width: 1440, height: 1110 });
  await desktopPage.waitForTimeout(80);
  await scrollThrough(desktopPage);
  const meta = await desktopPage.evaluate(() => {
    const clone = document.body.cloneNode(true);
    const footer = clone.querySelector("footer");
    if (footer) footer.remove();
    const skip = clone.querySelector(".skip-link");
    if (skip) skip.remove();
    const text = (clone.innerText || clone.textContent || "").replace(/\s+/g, " ").trim();
    const words = text ? text.split(" ").length : 0;
    const brokenImgs = Array.from(document.querySelectorAll("img"))
      .filter((i) => !i.complete || i.naturalWidth === 0)
      .map((i) => i.getAttribute("src"));
    const hasEmDash = (document.body.innerText || "").includes("\u2014");
    const loadedFonts = Array.from(document.fonts)
      .filter((f) => f.status === "loaded")
      .map((f) => `${f.family} ${f.weight}`);
    return {
      visibleWordsExcludingFooter: words,
      brokenImgs,
      hasEmDash,
      loadedFonts: [...new Set(loadedFonts)],
    };
  });
  console.log("Audit:", JSON.stringify({ ...audit, ...firstScreenGeo, ...meta }, null, 2));
  await desktopCtx.close();

  // 2. Desktop full page (1440 wide, reducedMotion: reduce)
  const desktopFullCtx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  const desktopFullPage = await desktopFullCtx.newPage();
  await desktopFullPage.goto(url, { waitUntil: "load", timeout: 30000 });
  await scrollThrough(desktopFullPage);
  await desktopFullPage.screenshot({
    path: path.join(outDir, "desktop-full.png"),
    fullPage: true,
  });
  await desktopFullCtx.close();

  // 3. Mobile first screen (390x844, deviceScaleFactor: 2)
  const mobileCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  const mobilePage = await mobileCtx.newPage();
  await mobilePage.goto(url, { waitUntil: "load", timeout: 30000 });
  await waitForVisibleReady(mobilePage, false);
  await mobilePage.screenshot({
    path: path.join(outDir, "mobile-first.png"),
    fullPage: false,
  });
  await mobileCtx.close();

  // 4. Mobile full page (390 wide, reducedMotion: reduce)
  const mobileFullCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
    reducedMotion: "reduce",
  });
  const mobileFullPage = await mobileFullCtx.newPage();
  await mobileFullPage.goto(url, { waitUntil: "load", timeout: 30000 });
  await scrollThrough(mobileFullPage);
  await mobileFullPage.screenshot({
    path: path.join(outDir, "mobile-full.png"),
    fullPage: true,
  });
  await mobileFullCtx.close();

  console.log("Screenshots saved to", outDir);
} finally {
  await browser.close();
  server.close();
}
