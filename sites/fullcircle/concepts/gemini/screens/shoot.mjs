import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const conceptDir = path.resolve(__dirname, "..");
const indexUrl = "file://" + path.join(conceptDir, "index.html");

async function savePng(page, filename, options) {
  const buf = await page.screenshot(options);
  await sharp(buf)
    .png({ palette: true, quality: 90, compressionLevel: 9 })
    .toFile(path.join(__dirname, filename));
}

async function scrollTopToBottom(page) {
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    const step = 360;
    const total = document.body.scrollHeight;
    for (let y = 0; y <= total; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, total);
    await new Promise((r) => setTimeout(r, 200));
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 250));
  });
}

async function waitForPageReady(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    const imgs = Array.from(document.querySelectorAll("img"));
    await Promise.all(
      imgs.map((img) => {
        if (img.complete && img.naturalWidth > 0) return Promise.resolve();
        img.loading = "eager";
        return new Promise((resolve) => {
          img.addEventListener("load", resolve, { once: true });
          img.addEventListener("error", resolve, { once: true });
          setTimeout(resolve, 4000);
        });
      })
    );
  });
}

const browser = await chromium.launch({ channel: "chrome" });

try {
  // Desktop first screen (1440x900 @ 2x)
  const dFirstCtx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });
  const dFirstPage = await dFirstCtx.newPage();
  await dFirstPage.goto(indexUrl, { waitUntil: "networkidle" });
  await waitForPageReady(dFirstPage);
  await savePng(dFirstPage, "desktop-first.png", { fullPage: false });

  // Verify loaded fonts and interactive dial tabs
  const desktopChecks = await dFirstPage.evaluate(() => {
    const loadedFonts = Array.from(document.fonts)
      .filter((f) => f.status === "loaded")
      .map((f) => `${f.family} (${f.weight})`);
    const scrollW = document.documentElement.scrollWidth;
    const innerW = window.innerWidth;
    const headerRect = document.querySelector(".site-header").getBoundingClientRect();
    const h1Rect = document.querySelector("h1").getBoundingClientRect();
    return {
      loadedFonts: [...new Set(loadedFonts)],
      horizontalOverflow: scrollW > innerW,
      scrollWidth: scrollW,
      headerBottom: Math.round(headerRect.bottom),
      h1Top: Math.round(h1Rect.top),
    };
  });
  console.log("Desktop checks:", JSON.stringify(desktopChecks, null, 2));

  // Test clicking dial tabs
  await dFirstPage.click("#tab-middle");
  const middleVisible = await dFirstPage.isVisible("#panel-middle");
  const grade45Hidden = await dFirstPage.isHidden("#panel-grade45");
  console.log("Dial interaction check:", { middleVisible, grade45Hidden });
  await dFirstCtx.close();

  // Desktop full page (1440x900 @ 1x)
  const dFullCtx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  const dFullPage = await dFullCtx.newPage();
  await dFullPage.goto(indexUrl, { waitUntil: "networkidle" });
  await waitForPageReady(dFullPage);
  await scrollTopToBottom(dFullPage);
  await waitForPageReady(dFullPage);
  await savePng(dFullPage, "desktop-full.png", { fullPage: true });
  await dFullCtx.close();

  // Mobile first screen (390x844 @ 2x)
  const mFirstCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  const mFirstPage = await mFirstCtx.newPage();
  await mFirstPage.goto(indexUrl, { waitUntil: "networkidle" });
  await waitForPageReady(mFirstPage);
  await savePng(mFirstPage, "mobile-first.png", { fullPage: false });

  const mobileChecks = await mFirstPage.evaluate(() => {
    const scrollW = document.documentElement.scrollWidth;
    const heroActionsRect = document.querySelector(".hero-actions").getBoundingClientRect();
    const heroPhotoRect = document.querySelector(".hero-main-frame").getBoundingClientRect();
    const langRect = document.querySelector(".lang-link").getBoundingClientRect();
    return {
      scrollWidth: scrollW,
      overflowAt390: scrollW > 390,
      langVisible: langRect.bottom <= 844 && langRect.right <= 390,
      heroActionsBottom: Math.round(heroActionsRect.bottom),
      heroPhotoTop: Math.round(heroPhotoRect.top),
      heroPhotoBottom: Math.round(heroPhotoRect.bottom),
    };
  });
  console.log("Mobile 390 checks:", JSON.stringify(mobileChecks, null, 2));

  // Check intermediate widths for horizontal overflow
  for (const w of [480, 640, 768, 960, 1100, 1280]) {
    await mFirstPage.setViewportSize({ width: w, height: 900 });
    const sw = await mFirstPage.evaluate(() => document.documentElement.scrollWidth);
    if (sw > w) {
      console.error(`OVERFLOW at ${w}px: scrollWidth=${sw}`);
    } else {
      console.log(`Width ${w}px OK (scrollWidth=${sw})`);
    }
  }
  await mFirstCtx.close();

  // Mobile full page (390x844 @ 1x)
  const mFullCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
  });
  const mFullPage = await mFullCtx.newPage();
  await mFullPage.goto(indexUrl, { waitUntil: "networkidle" });
  await waitForPageReady(mFullPage);
  await scrollTopToBottom(mFullPage);
  await waitForPageReady(mFullPage);
  await savePng(mFullPage, "mobile-full.png", { fullPage: true });
  await mFullCtx.close();

  console.log("All screenshots saved successfully.");
} finally {
  await browser.close();
}
