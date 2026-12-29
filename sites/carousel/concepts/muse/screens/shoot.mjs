// Screenshots for the muse concept. Run from the repo root:
//   node sites/carousel/concepts/muse/screens/shoot.mjs
import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const PORT = 8471;
const server = spawn("python3", ["-m", "http.server", String(PORT), "--bind", "127.0.0.1"], { cwd: root, stdio: "ignore" });
const base = `http://127.0.0.1:${PORT}/index.html`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function ready(page) {
  await page.goto(base, { waitUntil: "networkidle" });
  await page.waitForFunction(() => document.querySelectorAll("#partButtons button").length > 0);
}
async function scrollAll(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 90));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(400);
}

let browser;
try {
  browser = await chromium.launch({ channel: "chrome" }).catch(() => chromium.launch());
  // First screens, motion finished
  let ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  let page = await ctx.newPage();
  await ready(page);
  await page.waitForTimeout(1700);
  await page.screenshot({ path: path.join(here, "desktop-first.png") });
  // Motion frames, fresh load
  await page.goto(base, { waitUntil: "commit" });
  await page.waitForTimeout(260);
  await page.screenshot({ path: path.join(here, "motion-1.png") });
  await page.waitForTimeout(320);
  await page.screenshot({ path: path.join(here, "motion-2.png") });
  await page.waitForTimeout(450);
  await page.screenshot({ path: path.join(here, "motion-3.png") });
  await ctx.close();

  ctx = await browser.newContext({ viewport: { width: 750, height: 900 } });
  page = await ctx.newPage();
  await ready(page);
  await page.waitForTimeout(1700);
  await page.screenshot({ path: path.join(here, "tablet-first.png") });
  await ctx.close();

  ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  page = await ctx.newPage();
  await ready(page);
  await page.waitForTimeout(1700);
  await page.screenshot({ path: path.join(here, "mobile-first.png") });
  await ctx.close();

  // Full pages with reduced motion
  ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  page = await ctx.newPage();
  await ready(page);
  await scrollAll(page);
  await page.screenshot({ path: path.join(here, "desktop-full.png"), fullPage: true });
  await ctx.close();

  ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce", isMobile: true, hasTouch: true });
  page = await ctx.newPage();
  await ready(page);
  await scrollAll(page);
  await page.screenshot({ path: path.join(here, "mobile-full.png"), fullPage: true });
  await ctx.close();

  console.log("screenshots done");
} finally {
  if (browser) await browser.close();
  server.kill();
}
