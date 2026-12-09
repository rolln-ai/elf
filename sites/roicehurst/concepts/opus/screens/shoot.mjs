// Screenshots for the opus concept. Run from the repo root:
//   node sites/roicehurst/concepts/opus/screens/shoot.mjs
// Uses Playwright and sharp from the root node_modules.
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";

const here = path.dirname(fileURLToPath(import.meta.url));
const url = "file://" + path.join(here, "..", "index.html");

async function settle(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    document.querySelectorAll("img").forEach((img) => (img.loading = "eager"));
    await Promise.all(
      [...document.images].map((img) =>
        img.complete ? null : new Promise((r) => { img.onload = img.onerror = r; setTimeout(r, 5000); })
      )
    );
  });
}

async function scrollThrough(page) {
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    const total = document.documentElement.scrollHeight;
    for (let y = 0; y <= total; y += 300) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 50));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 300));
  });
}

async function save(page, name, opts = {}) {
  const buf = await page.screenshot(opts);
  await sharp(buf).png({ compressionLevel: 9, palette: true, quality: 92 }).toFile(path.join(here, name));
  console.log("wrote", name);
}

async function report(page, label) {
  const r = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    h1: document.querySelectorAll("h1").length,
    words: document.body.innerText.trim().split(/\s+/).length,
    imgsNoAlt: [...document.images].filter((i) => !i.hasAttribute("alt")).length,
  }));
  console.log(label, JSON.stringify(r));
}

// For full-page shots, show the settled (joined) state of every scroll-driven animation,
// since a single tall capture cannot show each section at its own scroll position.
const settledCss = `
  .pair__a, .pair__b, .pair__clasp, .pair__stem, .keep__1, .keep__2, .leash::before, .leash li::before,
  .tp .who, .tp .pet, .tp .amp { animation: none !important; }
  .dock { display: none !important; }
`;

const browser = await chromium.launch();
try {
  const shots = [
    { name: "desktop", viewport: { width: 1440, height: 900 }, scale: 1 },
    { name: "mobile", viewport: { width: 390, height: 844 }, scale: 2, isMobile: true, hasTouch: true },
  ];
  for (const s of shots) {
    const ctx = await browser.newContext({
      viewport: s.viewport, deviceScaleFactor: s.scale, isMobile: s.isMobile, hasTouch: s.hasTouch,
    });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: "networkidle" });
    await settle(page);
    await scrollThrough(page);
    await report(page, s.name);
    await save(page, `${s.name}-first.png`);
    await page.addStyleTag({ content: settledCss });
    await page.waitForTimeout(200);
    await save(page, `${s.name}-full.png`, { fullPage: true });
    await ctx.close();
  }
} finally {
  await browser.close();
}
