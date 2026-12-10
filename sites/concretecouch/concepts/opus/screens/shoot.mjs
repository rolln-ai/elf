// Screenshots for the opus concept ("Set by Hand"). Run from the repo root:
//   node sites/concretecouch/concepts/opus/screens/shoot.mjs
// Uses Playwright and sharp from the root node_modules.
// Pass a directory as the first argument to also save mid-scroll frames of the pinned
// "junk" section there (for checking the motion; not committed).
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(path.join(process.cwd(), "package.json"));
const { chromium } = require("playwright");
const sharp = require("sharp");

const here = path.dirname(fileURLToPath(import.meta.url));
const url = "file://" + path.join(here, "..", "index.html");
const framesDir = process.argv[2];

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
    const total = document.documentElement.scrollHeight;
    for (let y = 0; y <= total; y += 250) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 300));
  });
}

async function save(page, file, opts = {}) {
  const buf = await page.screenshot(opts);
  await sharp(buf).png({ compressionLevel: 9, palette: true, quality: 92 }).toFile(file);
  console.log("wrote", path.relative(process.cwd(), file));
}

async function report(page, label) {
  const r = await page.evaluate(() => {
    const main = document.querySelector("main").innerText + " " + document.querySelector("header").innerText;
    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      noHScroll: document.documentElement.scrollWidth <= window.innerWidth,
      h1: document.querySelectorAll("h1").length,
      wordsMainAndHeader: main.trim().split(/\s+/).length,
      wordsAll: document.body.innerText.trim().split(/\s+/).length,
      imgsNoAlt: [...document.images].filter((i) => !i.hasAttribute("alt")).length,
      timelines: CSS.supports("animation-timeline: view()"),
    };
  });
  console.log(label, JSON.stringify(r));
}

// A single tall capture cannot show each section at its own scroll position, so the
// full-page shots show every scroll-driven piece in its finished, set state.
const settledCss = `
  .courses, .lay img, .loose, .wordtiles li, .pile i { animation: none !important; }
  .junk { height: auto !important; }
  .junk__pin { position: static !important; min-height: 0 !important; }
  .dock { position: absolute !important; bottom: auto !important; top: 0 !important; visibility: hidden; }
  .top { position: relative !important; }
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
    await save(page, path.join(here, `${s.name}-first.png`));
    if (framesDir) {
      const top = await page.evaluate(() => document.querySelector(".junk").offsetTop);
      const h = await page.evaluate(() => document.querySelector(".junk").offsetHeight - innerHeight);
      for (const f of [0, 0.25, 0.5, 0.75, 1]) {
        await page.evaluate((y) => window.scrollTo(0, y), top + h * f);
        await page.waitForTimeout(250);
        await save(page, path.join(framesDir, `${s.name}-junk-${f}.png`));
      }
      for (const sel of [".ways", ".wall", ".on", ".give"]) {
        await page.evaluate((q) => document.querySelector(q).scrollIntoView(), sel);
        await page.evaluate(() => window.scrollBy(0, -200));
        await page.waitForTimeout(250);
        await save(page, path.join(framesDir, `${s.name}-${sel.slice(1)}.png`));
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(200);
    }
    await page.addStyleTag({ content: settledCss });
    await page.waitForTimeout(250);
    await save(page, path.join(here, `${s.name}-full.png`), { fullPage: true });
    await ctx.close();
  }
} finally {
  await browser.close();
}
