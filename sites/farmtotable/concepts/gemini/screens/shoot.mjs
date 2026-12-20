import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const conceptDir = path.resolve(__dirname, "..");
const outDir = __dirname;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};

function startServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqUrl = (req.url || "/").split("?")[0];
      let rel = reqUrl === "/" ? "/index.html" : reqUrl;
      rel = path.normalize(rel).replace(/^(\.\.[/\\])+/, "");
      const filePath = path.join(rootDir, rel);
      if (!filePath.startsWith(rootDir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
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
      resolve({ server, url: `http://127.0.0.1:${port}/` });
    });
  });
}

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = Math.max(300, Math.floor(window.innerHeight * 0.6));
    const maxY = document.documentElement.scrollHeight;
    for (let y = 0; y <= maxY; y += step) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 80));
    }
    window.scrollTo({ top: maxY, behavior: "instant" });
    await new Promise((r) => setTimeout(r, 150));
    window.scrollTo({ top: 0, behavior: "instant" });
    await new Promise((r) => setTimeout(r, 150));
  });
  await page.evaluate(async () => {
    const imgs = Array.from(document.images);
    await Promise.all(
      imgs.map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise((r) => {
              img.addEventListener("load", r, { once: true });
              img.addEventListener("error", r, { once: true });
            })
      )
    );
  });
}

async function run() {
  const { server, url } = await startServer(conceptDir);
  let browser;
  try {
    browser = await chromium.launch();

    // 1. Desktop first screen (1440x900, normal motion)
    {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
      const page = await ctx.newPage();
      await page.goto(url, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: path.join(outDir, "desktop-first.png"), fullPage: false });

      const audit = await page.evaluate(() => {
        const mainText = (document.querySelector("main")?.innerText || "").trim();
        const words = mainText.split(/\s+/).filter(Boolean).length;
        const bodyText = document.body.innerText || "";
        const hasEmDash = bodyText.includes("\u2014") || bodyText.includes(" \u2013 ");
        const h1Count = document.querySelectorAll("h1").length;
        const brokenImgs = Array.from(document.images)
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.getAttribute("src"));
        const shells = Array.from(document.querySelectorAll(".grid-shell")).map((el) => {
          const r = el.getBoundingClientRect();
          return { left: Math.round(r.left), right: Math.round(r.right) };
        });
        return {
          overflow1440: document.documentElement.scrollWidth > window.innerWidth,
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          mainWords: words,
          hasEmDash,
          h1Count,
          brokenImgs,
          shellsAligned: shells.every((s) => s.left === shells[0].left && s.right === shells[0].right),
          shellBounds: shells[0],
        };
      });
      console.log("Audit 1440:", JSON.stringify(audit));
      await ctx.close();
    }

    // 2. Desktop full page (1440, reducedMotion: reduce, scroll first)
    {
      const ctx = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        deviceScaleFactor: 1,
        reducedMotion: "reduce",
      });
      const page = await ctx.newPage();
      await page.goto(url, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      await scrollThrough(page);
      const brokenAfterScroll = await page.evaluate(() =>
        Array.from(document.images)
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.getAttribute("src"))
      );
      console.log("Broken images after desktop scroll:", JSON.stringify(brokenAfterScroll));
      await page.screenshot({ path: path.join(outDir, "desktop-full.png"), fullPage: true });
      await ctx.close();
    }

    // 3. Intermediate widths check (1024 and 768)
    for (const width of [1024, 768]) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
      const page = await ctx.newPage();
      await page.goto(url, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      const check = await page.evaluate(() => {
        const shells = Array.from(document.querySelectorAll(".grid-shell")).map((el) => {
          const r = el.getBoundingClientRect();
          return { left: Math.round(r.left), right: Math.round(r.right) };
        });
        return {
          overflow: document.documentElement.scrollWidth > window.innerWidth,
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          shellsAligned: shells.every((s) => s.left === shells[0].left && s.right === shells[0].right),
          shellBounds: shells[0],
        };
      });
      console.log(`Audit ${width}:`, JSON.stringify(check));
      await ctx.close();
    }

    // 4. Mobile first screen (390x844, deviceScaleFactor: 2)
    {
      const ctx = await browser.newContext({
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true,
      });
      const page = await ctx.newPage();
      await page.goto(url, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: path.join(outDir, "mobile-first.png"), fullPage: false });
      const check390 = await page.evaluate(() => {
        const shells = Array.from(document.querySelectorAll(".grid-shell")).map((el) => {
          const r = el.getBoundingClientRect();
          return { left: Math.round(r.left), right: Math.round(r.right) };
        });
        const heroBottom = Math.round(document.querySelector(".hero-copy-slab")?.getBoundingClientRect().bottom || 0);
        return {
          overflow390: document.documentElement.scrollWidth > window.innerWidth,
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          shellsAligned: shells.every((s) => s.left === shells[0].left && s.right === shells[0].right),
          heroBottom,
        };
      });
      console.log("Audit 390:", JSON.stringify(check390));
      await ctx.close();
    }

    // 5. Mobile full page (390, deviceScaleFactor: 2, reducedMotion: reduce, scroll first)
    {
      const ctx = await browser.newContext({
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true,
        reducedMotion: "reduce",
      });
      const page = await ctx.newPage();
      await page.goto(url, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      await scrollThrough(page);
      await page.screenshot({ path: path.join(outDir, "mobile-full.png"), fullPage: true });
      await ctx.close();
    }

    console.log("Screenshots saved to", outDir);
  } finally {
    if (browser) await browser.close();
    server.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
