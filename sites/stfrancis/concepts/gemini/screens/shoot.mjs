import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const conceptDir = path.resolve(__dirname, "..");
const screensDir = __dirname;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".json": "application/json; charset=utf-8",
};

const SUB_PATH = "/preview/stfrancis-gemini";

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqUrl = new URL(req.url || "/", "http://127.0.0.1");
      let rel = reqUrl.pathname;
      if (rel.startsWith(SUB_PATH)) {
        rel = rel.slice(SUB_PATH.length) || "/";
      }
      if (rel === "/" || rel === "") rel = "/index.html";
      const filePath = path.resolve(conceptDir, "." + rel);
      if (!filePath.startsWith(conceptDir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404);
        res.end("Not found");
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      resolve({ server, url: `http://127.0.0.1:${port}${SUB_PATH}/` });
    });
  });
}

async function scrollAndLoadImages(page) {
  await page.evaluate(async () => {
    const total = document.body.scrollHeight;
    const step = Math.max(300, Math.floor(window.innerHeight * 0.7));
    for (let y = 0; y <= total; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 80));
    }
    window.scrollTo(0, total);
    await new Promise((r) => setTimeout(r, 150));
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 150));
    await Promise.all(
      Array.from(document.images).map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise((resolve) => {
              img.addEventListener("load", resolve, { once: true });
              img.addEventListener("error", resolve, { once: true });
            })
      )
    );
  });
}

async function checkLayout(page, label, checkAllImages = false) {
  const report = await page.evaluate((allImgs) => {
    const overflow = document.documentElement.scrollWidth > window.innerWidth;
    const brokenImages = Array.from(document.images)
      .filter((i) => (allImgs || i.loading !== "lazy") && (!i.complete || i.naturalWidth === 0))
      .map((i) => i.getAttribute("src"));

    const wraps = Array.from(document.querySelectorAll(".wrap")).map((el) => {
      const r = el.getBoundingClientRect();
      return { left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width) };
    });

    const fonts = Array.from(document.fonts).map((f) => `${f.family}:${f.weight}:${f.status}`);
    const words = (document.body.innerText || "").trim().split(/\s+/).filter(Boolean).length;
    const mainWords = (document.querySelector("main")?.innerText || "").trim().split(/\s+/).filter(Boolean).length;

    return {
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      overflow,
      brokenImages,
      wrapEdges: Array.from(new Set(wraps.map((w) => `${w.left}..${w.right} (w=${w.width})`))),
      loadedFontCount: fonts.filter((f) => f.endsWith(":loaded")).length,
      words,
      mainWords,
    };
  }, checkAllImages);
  console.log(`[${label}]`, JSON.stringify(report));
  if (report.overflow) {
    throw new Error(`Horizontal overflow at ${label}: ${report.scrollWidth} > ${report.innerWidth}`);
  }
  if (report.brokenImages.length > 0) {
    throw new Error(`Broken images at ${label}: ${report.brokenImages.join(", ")}`);
  }
}

async function main() {
  const { server, url } = await startServer();
  const browser = await chromium.launch();

  try {
    // 1. Desktop first screen (1440x900)
    const desktopCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const desktopPage = await desktopCtx.newPage();
    await desktopPage.goto(url, { waitUntil: "networkidle" });
    await desktopPage.evaluate(() => document.fonts.ready);
    await desktopPage.waitForTimeout(250);
    await desktopPage.screenshot({ path: path.join(screensDir, "desktop-first.png") });
    await checkLayout(desktopPage, "desktop-1440-first");
    await desktopCtx.close();

    // 2. Desktop full page (1440 wide, reducedMotion: reduce)
    const desktopFullCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
    });
    const desktopFullPage = await desktopFullCtx.newPage();
    await desktopFullPage.goto(url, { waitUntil: "networkidle" });
    await desktopFullPage.evaluate(() => document.fonts.ready);
    await scrollAndLoadImages(desktopFullPage);
    await desktopFullPage.screenshot({ path: path.join(screensDir, "desktop-full.png"), fullPage: true });
    await checkLayout(desktopFullPage, "desktop-1440-full", true);

    // Check intermediate widths (1024 and 768) for grid edges and overflow
    for (const w of [1024, 768]) {
      await desktopFullPage.setViewportSize({ width: w, height: 900 });
      await desktopFullPage.waitForTimeout(150);
      await checkLayout(desktopFullPage, `width-${w}`);
    }
    await desktopFullCtx.close();

    // 3. Mobile first screen (390x844, deviceScaleFactor 2)
    const mobileCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      hasTouch: true,
      isMobile: true,
    });
    const mobilePage = await mobileCtx.newPage();
    await mobilePage.goto(url, { waitUntil: "networkidle" });
    await mobilePage.evaluate(() => document.fonts.ready);
    await mobilePage.waitForTimeout(250);
    await mobilePage.screenshot({ path: path.join(screensDir, "mobile-first.png") });
    await checkLayout(mobilePage, "mobile-390-first");
    await mobileCtx.close();

    // 4. Mobile full page (390 wide, reducedMotion: reduce)
    const mobileFullCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 1,
      hasTouch: true,
      isMobile: true,
      reducedMotion: "reduce",
    });
    const mobileFullPage = await mobileFullCtx.newPage();
    await mobileFullPage.goto(url, { waitUntil: "networkidle" });
    await mobileFullPage.evaluate(() => document.fonts.ready);
    await scrollAndLoadImages(mobileFullPage);
    await mobileFullPage.addStyleTag({ content: ".phone-dock { position: static !important; } body { padding-bottom: 0 !important; }" });
    await mobileFullPage.screenshot({ path: path.join(screensDir, "mobile-full.png"), fullPage: true });
    await checkLayout(mobileFullPage, "mobile-390-full", true);
    await mobileFullCtx.close();
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
