import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const conceptDir = path.resolve("sites/matthewshouse/concepts/gemini");
const screensDir = path.join(conceptDir, "screens");
fs.mkdirSync(screensDir, { recursive: true });

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};

const PREFIX = "/matthewshouse/gemini/";

const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];
  let rel = urlPath.startsWith(PREFIX) ? urlPath.slice(PREFIX.length) : urlPath.replace(/^\/+/, "");
  if (!rel || rel.endsWith("/")) rel += "index.html";
  const filePath = path.resolve(conceptDir, rel);
  if (!filePath.startsWith(conceptDir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404);
    res.end("Not found");
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

async function scrollAndLoadAll(page) {
  await page.evaluate(async () => {
    const step = Math.max(300, Math.floor(window.innerHeight * 0.7));
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 80));
    }
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 150));
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 150));
  });
  await page.evaluate(async () => {
    const imgs = [...document.querySelectorAll("img")];
    await Promise.all(
      imgs.map((img) =>
        img.complete && img.naturalWidth > 0
          ? Promise.resolve()
          : new Promise((resolve) => {
              img.addEventListener("load", resolve, { once: true });
              img.addEventListener("error", resolve, { once: true });
              setTimeout(resolve, 4000);
            })
      )
    );
  });
}

async function run() {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}${PREFIX}`;

  const browser = await chromium.launch();
  try {
    // 1. Desktop first screen (1440x900)
    const desktopCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });
    const page = await desktopCtx.newPage();
    await page.goto(baseUrl, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(screensDir, "desktop-first.png"), fullPage: false });

    // Audit metrics at 1440, 1024, 768, 390
    const report = await page.evaluate(() => {
      const mainText = document.querySelector("main")?.innerText || "";
      const words = mainText.trim().split(/\s+/).filter(Boolean).length;
      const fonts = [...document.fonts].filter((f) => f.status === "loaded").map((f) => `${f.family}:${f.weight}`);
      const h1 = document.querySelector("h1");
      const h1Rect = h1?.getBoundingClientRect();
      const bar = document.querySelector(".direct-line-bar");
      const barRect = bar?.getBoundingClientRect();
      return {
        mainWordCount: words,
        loadedFonts: [...new Set(fonts)],
        h1Bottom: Math.round(h1Rect?.bottom || 0),
        directLineBottom: Math.round(barRect?.bottom || 0),
        bodyFontSize: getComputedStyle(document.body).fontSize,
      };
    });
    console.log("Desktop audit:", JSON.stringify(report, null, 2));

    for (const width of [1440, 1024, 768, 390]) {
      await page.setViewportSize({ width, height: width <= 420 ? 844 : 900 });
      await page.waitForTimeout(100);
      const check = await page.evaluate(() => {
        const overflow = document.documentElement.scrollWidth > window.innerWidth;
        const containers = [...document.querySelectorAll(".container")].map((el) => {
          const r = el.getBoundingClientRect();
          return { left: Math.round(r.left), right: Math.round(r.right) };
        });
        const uniqueLefts = [...new Set(containers.map((c) => c.left))];
        const uniqueRights = [...new Set(containers.map((c) => c.right))];
        return {
          innerWidth: window.innerWidth,
          scrollWidth: document.documentElement.scrollWidth,
          overflow,
          uniqueLefts,
          uniqueRights,
        };
      });
      console.log(`Width ${width}:`, JSON.stringify(check));
    }
    await desktopCtx.close();

    // 2. Desktop full page (1440 wide, reducedMotion: 'reduce')
    const desktopFullCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
    });
    const pageFull = await desktopFullCtx.newPage();
    await pageFull.goto(baseUrl, { waitUntil: "networkidle" });
    await pageFull.evaluate(() => document.fonts.ready);
    await scrollAndLoadAll(pageFull);

    const imgCheck = await pageFull.evaluate(() =>
      [...document.querySelectorAll("img")].map((img) => ({
        src: img.getAttribute("src"),
        natural: `${img.naturalWidth}x${img.naturalHeight}`,
        rendered: `${Math.round(img.getBoundingClientRect().width)}x${Math.round(img.getBoundingClientRect().height)}`,
        stretched: img.getBoundingClientRect().width > img.naturalWidth * 1.05,
        broken: !img.complete || img.naturalWidth === 0,
      }))
    );
    console.log("Images:", JSON.stringify(imgCheck, null, 2));

    await pageFull.screenshot({ path: path.join(screensDir, "desktop-full.png"), fullPage: true });
    await desktopFullCtx.close();

    // 3. Mobile first screen (390x844, deviceScaleFactor 2)
    const mobileCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      hasTouch: true,
      isMobile: true,
    });
    const mPage = await mobileCtx.newPage();
    await mPage.goto(baseUrl, { waitUntil: "networkidle" });
    await mPage.evaluate(() => document.fonts.ready);
    await mPage.waitForTimeout(250);
    await mPage.screenshot({ path: path.join(screensDir, "mobile-first.png"), fullPage: false });

    const mobileAudit = await mPage.evaluate(async () => {
      const dock = document.querySelector(".phone-dock");
      const atTop = Math.round(dock?.getBoundingClientRect().top || 0);
      window.scrollTo({ top: 1400, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 80));
      const atMid = Math.round(dock?.getBoundingClientRect().top || 0);
      window.scrollTo({ top: 0, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 80));
      const dockRect = dock?.getBoundingClientRect();
      const dockLinks = [...document.querySelectorAll(".phone-dock a")].map((a) => ({
        text: a.innerText.replace(/\s+/g, " ").trim(),
        h: Math.round(a.getBoundingClientRect().height),
        w: Math.round(a.getBoundingClientRect().width),
      }));
      const heroCopy = document.querySelector(".hero-copy")?.getBoundingClientRect();
      const heroMedia = document.querySelector(".hero-media")?.getBoundingClientRect();
      const crisisBox = document.querySelector(".hero-mobile-crisis")?.getBoundingClientRect();
      return {
        bodyFontSize: getComputedStyle(document.body).fontSize,
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        heroMediaBottom: Math.round(heroMedia?.bottom || 0),
        heroCopyBottom: Math.round(heroCopy?.bottom || 0),
        crisisBoxBottom: Math.round(crisisBox?.bottom || 0),
        dockTopAtTop: atTop,
        dockTopAtMid: atMid,
        dockHeight: Math.round(dockRect?.height || 0),
        dockLinks,
      };
    });
    console.log("Mobile audit:", JSON.stringify(mobileAudit, null, 2));
    await mobileCtx.close();

    // 4. Mobile full page (390 wide, full page, reducedMotion: 'reduce')
    const mobileFullCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 1,
      hasTouch: true,
      isMobile: true,
      reducedMotion: "reduce",
    });
    const mFull = await mobileFullCtx.newPage();
    await mFull.goto(baseUrl, { waitUntil: "networkidle" });
    await mFull.evaluate(() => document.fonts.ready);
    await scrollAndLoadAll(mFull);
    await mFull.screenshot({ path: path.join(screensDir, "mobile-full.png"), fullPage: true });
    await mobileFullCtx.close();

    console.log("All 4 screenshots saved in", screensDir);
  } finally {
    await browser.close();
    server.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
