// Screenshots for the "Set in Grout" concept (key: muse).
// Run from the repo root:  node sites/concretecouch/concepts/muse/screens/shoot.mjs
// Uses Playwright from the root node_modules and its own static server.
import { chromium } from "playwright";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const conceptDir = fileURLToPath(new URL("../", import.meta.url));
const screensDir = fileURLToPath(new URL("./", import.meta.url));
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".json": "application/json",
};

const server = createServer(async (req, res) => {
  try {
    let path = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (path === "/") path = "/index.html";
    const file = join(conceptDir, normalize(path).replace(/^(\.\.[/\\])+/, ""));
    const body = await readFile(file);
    res.writeHead(200, { "content-type": types[extname(file)] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404).end("not found");
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}/`;

async function settleAndShoot(page, name) {
  await page.goto(base, { waitUntil: "networkidle", timeout: 60000 });
  await page.evaluate(() => document.fonts && document.fonts.ready);
  await page.waitForTimeout(600);
  await page.screenshot({ path: join(screensDir, name + "-first.png") });
  // Scroll top to bottom so scroll-driven tiles settle, then back to top.
  await page.evaluate(async () => {
    const step = Math.round(innerHeight * 0.7);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 250));
    scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 250));
  });
  // Unstick fixed chrome so it does not stamp across the stitched page.
  await page.addStyleTag({ content: ".site-head{position:static}.trowel{display:none}" });
  await page.screenshot({ path: join(screensDir, name + "-full.png"), fullPage: true });
  const checks = await page.evaluate(() => {
    const visible = (document.body.innerText || "").trim();
    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth,
      words: visible.split(/\s+/).filter(Boolean).length,
      h1: document.querySelectorAll("h1").length,
      imagesMissingAlt: [...document.images].filter((i) => !i.hasAttribute("alt")).length,
      imagesBroken: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute("src")),
    };
  });
  console.log(name, JSON.stringify(checks));
}

const browser = await chromium.launch();
try {
  const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await settleAndShoot(desktop, "desktop");
  const mobile = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  await settleAndShoot(mobile, "mobile");
} finally {
  await browser.close();
  server.close();
}
console.log("done:", screensDir);
