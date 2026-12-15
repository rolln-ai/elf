// Screenshot script for the muse concept (La Puente, Day 15).
// Run from the repo root: node sites/lapuente/concepts/muse/screens/shoot.mjs
// Uses Playwright from the root node_modules and serves the concept folder
// on a local port, so relative URLs work at any sub-path.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const conceptDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(conceptDir, "screens");
const PORT = 4315;

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
};

const server = createServer(async (req, res) => {
  try {
    let path = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (path === "/") path = "/index.html";
    const file = join(conceptDir, path);
    const body = await readFile(file);
    res.writeHead(200, { "content-type": types[extname(file)] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end("not found");
  }
});
await new Promise((r) => server.listen(PORT, r));
const base = `http://127.0.0.1:${PORT}/`;

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.8);
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 250));
  });
}

async function shoot(browser, name, viewport, opts = {}) {
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: opts.dsf || 1,
    reducedMotion: opts.fullPage ? "reduce" : "no-preference",
    ...(opts.mobile ? { isMobile: true, hasTouch: true } : {}),
  });
  const page = await context.newPage();
  await page.goto(base, { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth
  );
  console.log(name, "horizontal overflow px:", overflow);
  if (opts.fullPage) await scrollThrough(page);
  await page.screenshot({ path: join(outDir, name), fullPage: !!opts.fullPage });
  await context.close();
}

const browser = await chromium.launch();
await shoot(browser, "desktop-first.png", { width: 1440, height: 900 });
await shoot(browser, "desktop-full.png", { width: 1440, height: 900 }, { fullPage: true });
await shoot(browser, "mobile-first.png", { width: 390, height: 844 }, { dsf: 2, mobile: true });
await shoot(browser, "mobile-full.png", { width: 390, height: 844 }, { fullPage: true, mobile: true });
await browser.close();
server.close();
console.log("done");
