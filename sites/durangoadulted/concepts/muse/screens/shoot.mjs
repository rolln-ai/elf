// Run from the repo root: node sites/durangoadulted/concepts/muse/screens/shoot.mjs
import { chromium } from "playwright";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".webp": "image/webp", ".svg": "image/svg+xml" };

const server = createServer(async (req, res) => {
  const path = req.url === "/" ? "/index.html" : req.url.split("?")[0];
  try {
    const data = await readFile(join(root, path));
    res.writeHead(200, { "content-type": types[extname(path)] || "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end("not found");
  }
});
await new Promise((r) => server.listen(0, r));
const base = `http://127.0.0.1:${server.address().port}/`;

const browser = await chromium.launch();

async function scrollPage(page) {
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

async function shoot({ name, width, height, dsf, fullPage, reduced }) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: dsf,
    reducedMotion: reduced ? "reduce" : "no-preference",
  });
  const page = await context.newPage();
  await page.goto(base, { waitUntil: "networkidle" });
  if (fullPage) await scrollPage(page);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  const words = await page.evaluate(() => document.querySelector("main").innerText.split(/\s+/).filter(Boolean).length);
  console.log(name, "noHorizontalScroll:", overflow, "mainWords:", words);
  await page.screenshot({ path: join(root, "screens", name), fullPage });
  await context.close();
}

await shoot({ name: "desktop-first.png", width: 1440, height: 900, dsf: 1, fullPage: false, reduced: false });
await shoot({ name: "desktop-full.png", width: 1440, height: 900, dsf: 1, fullPage: true, reduced: true });
await shoot({ name: "mobile-first.png", width: 390, height: 844, dsf: 2, fullPage: false, reduced: false });
await shoot({ name: "mobile-full.png", width: 390, height: 844, dsf: 1, fullPage: true, reduced: true });

await browser.close();
server.close();
console.log("done");
