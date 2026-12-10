import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { chromium } from "playwright";
import sharp from "sharp";

const conceptDir = path.resolve("sites/concretecouch/concepts/gemini-alt");
const screensDir = path.join(conceptDir, "screens");
fs.mkdirSync(screensDir, { recursive: true });

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".json": "application/json; charset=utf-8",
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || "/").split("?")[0];
      const cleanPath = urlPath.replace(/^\/preview\/gemini-alt/, "") || "/";
      const rel = cleanPath === "/" ? "index.html" : cleanPath.replace(/^\/+/, "");
      const filePath = path.resolve(conceptDir, rel);
      if (
        !filePath.startsWith(conceptDir) ||
        !fs.existsSync(filePath) ||
        fs.statSync(filePath).isDirectory()
      ) {
        res.writeHead(404);
        res.end("Not found");
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

async function scrollAndSettle(page) {
  await page.evaluate(async () => {
    const html = document.documentElement;
    const prevBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    const step = 360;
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 55));
    }
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 180));
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 180));
    html.style.scrollBehavior = prevBehavior;
  });
}

async function savePng(page, fileName, options) {
  const raw = await page.screenshot(options);
  const outPath = path.join(screensDir, fileName);
  await sharp(raw)
    .png({ palette: true, quality: 92, compressionLevel: 9, effort: 8 })
    .toFile(outPath);
}

const { server, port } = await startServer();
const baseUrl = `http://127.0.0.1:${port}/preview/gemini-alt/`;
let browser;

try {
  browser = await chromium.launch();

  // Desktop 1440x900
  const desktopCtx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  const desktopPage = await desktopCtx.newPage();
  await desktopPage.goto(baseUrl, { waitUntil: "networkidle" });
  await desktopPage.evaluate(() => document.fonts.ready);
  await desktopPage.waitForTimeout(250);

  await savePng(desktopPage, "desktop-first.png", { fullPage: false });

  await scrollAndSettle(desktopPage);
  await savePng(desktopPage, "desktop-full.png", { fullPage: true });

  const desktopStats = await desktopPage.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll("img"));
    const brokenImgs = imgs
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((i) => i.src);
    const words = document.body.innerText.trim().split(/\s+/).filter(Boolean).length;
    const headings = Array.from(document.querySelectorAll("h1,h2,h3,h4")).map(
      (h) => `${h.tagName}: ${h.textContent.trim()}`
    );
    const loadedFonts = Array.from(document.fonts)
      .filter((f) => f.status === "loaded")
      .map((f) => `${f.family} (${f.weight})`);
    return {
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      scrollHeight: document.documentElement.scrollHeight,
      words,
      brokenImgs,
      headings,
      loadedFonts: [...new Set(loadedFonts)],
    };
  });
  await desktopCtx.close();

  // Mobile first screen (390x844, deviceScaleFactor 2)
  const mobileFirstCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  const mobileFirstPage = await mobileFirstCtx.newPage();
  await mobileFirstPage.goto(baseUrl, { waitUntil: "networkidle" });
  await mobileFirstPage.evaluate(() => document.fonts.ready);
  await mobileFirstPage.waitForTimeout(250);

  await savePng(mobileFirstPage, "mobile-first.png", { fullPage: false });

  await mobileFirstPage.click(".menu-toggle");
  const menuExpanded = await mobileFirstPage.getAttribute(".menu-toggle", "aria-expanded");
  await mobileFirstPage.keyboard.press("Escape");
  const menuClosed = await mobileFirstPage.getAttribute(".menu-toggle", "aria-expanded");
  await mobileFirstCtx.close();

  // Mobile full page (390 wide, deviceScaleFactor 1)
  const mobileFullCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
  });
  const mobileFullPage = await mobileFullCtx.newPage();
  await mobileFullPage.goto(baseUrl, { waitUntil: "networkidle" });
  await mobileFullPage.evaluate(() => document.fonts.ready);
  await scrollAndSettle(mobileFullPage);
  // Keep fixed phone dock out of mid-page full-page stitch while preserving layout
  await mobileFullPage.addStyleTag({
    content: ".phone-dock { position: static !important; } .site-footer { padding-bottom: 36px !important; }",
  });

  const mobileStats = await mobileFullPage.evaluate(() => ({
    innerWidth: window.innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    scrollHeight: document.documentElement.scrollHeight,
    brokenImgs: Array.from(document.querySelectorAll("img"))
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((i) => i.src),
  }));

  await savePng(mobileFullPage, "mobile-full.png", { fullPage: true });
  await mobileFullCtx.close();

  console.log("Desktop stats:", JSON.stringify(desktopStats, null, 2));
  console.log("Mobile stats:", JSON.stringify({ ...mobileStats, menuExpanded, menuClosed }, null, 2));
} finally {
  if (browser) await browser.close();
  server.close();
}
