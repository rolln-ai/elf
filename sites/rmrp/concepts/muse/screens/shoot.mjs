// Run from the repo root: node sites/rmrp/concepts/muse/screens/shoot.mjs
import { chromium } from "playwright";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const out = new URL(".", import.meta.url).pathname;
const types = {
  ".html": "text/html", ".css": "text/css", ".js": "text/javascript",
  ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg",
};

const server = createServer(async (req, res) => {
  try {
    const path = req.url === "/" ? "/index.html" : decodeURIComponent(req.url.split("?")[0]);
    const body = await readFile(join(root, path));
    res.writeHead(200, { "content-type": types[extname(path)] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end("not found");
  }
});

await new Promise((resolve) => server.listen(4416, resolve));
const url = "http://127.0.0.1:4416/";
const browser = await chromium.launch();

async function shoot({ name, width, height, dsf, fullPage, reduced }) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: dsf || 1,
    reducedMotion: reduced ? "reduce" : "no-preference",
  });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: "networkidle" });
  // Scroll top to bottom so lazy images load, then return to the top.
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.8);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 300));
  });
  await page.screenshot({ path: join(out, name), fullPage });
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth
  );
  console.log(name, "no-horizontal-scroll:", overflow);
  await context.close();
}

await shoot({ name: "desktop-first.png", width: 1440, height: 900, fullPage: false });
await shoot({ name: "desktop-full.png", width: 1440, height: 900, fullPage: true, reduced: true });
await shoot({ name: "mobile-first.png", width: 390, height: 844, dsf: 2, fullPage: false });
await shoot({ name: "mobile-full.png", width: 390, height: 844, dsf: 2, fullPage: true, reduced: true });

await browser.close();
server.close();
