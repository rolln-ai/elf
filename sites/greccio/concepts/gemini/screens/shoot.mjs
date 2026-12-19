import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const conceptDir = path.resolve(__dirname, "..");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2"
};

function startServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer(async (req, res) => {
      try {
        const cleanUrl = (req.url || "/").split("?")[0];
        const rel = cleanUrl === "/" ? "/index.html" : cleanUrl;
        const filePath = path.join(rootDir, decodeURIComponent(rel));
        if (!filePath.startsWith(rootDir)) {
          res.writeHead(403);
          res.end("Forbidden");
          return;
        }
        const data = await fs.readFile(filePath);
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
        res.end(data);
      } catch {
        res.writeHead(404);
        res.end("Not found");
      }
    });
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      resolve({ server, url: `http://127.0.0.1:${port}/` });
    });
  });
}

async function scrollAndLoad(page) {
  await page.evaluate(async () => {
    const step = 400;
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 150));
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 150));
  });
  await page.evaluate(async () => {
    await document.fonts.ready;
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

async function main() {
  const { server, url } = await startServer(conceptDir);
  const browser = await chromium.launch();

  try {
    // 1. Desktop First Screen (1440x900)
    const desktopCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1
    });
    const desktopPage = await desktopCtx.newPage();
    await desktopPage.goto(url, { waitUntil: "networkidle" });
    await desktopPage.evaluate(() => document.fonts.ready);
    await desktopPage.screenshot({ path: path.join(__dirname, "desktop-first.png") });

    // Audit checks on desktop 1440 + word count + alignment
    const audit1440 = await desktopPage.evaluate(() => {
      const headerAndMain = [
        document.querySelector(".utility-bar")?.innerText || "",
        document.querySelector(".site-header")?.innerText || "",
        document.querySelector("main")?.innerText || ""
      ]
        .join(" ")
        .trim();
      const words = headerAndMain.split(/\s+/).filter(Boolean).length;
      const mainWords = (document.querySelector("main")?.innerText || "")
        .trim()
        .split(/\s+/)
        .filter(Boolean).length;
      const shells = Array.from(document.querySelectorAll("main .grid-shell")).map((el) => {
        const r = el.getBoundingClientRect();
        return { left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width) };
      });
      return {
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        totalHeaderMainWords: words,
        mainWords,
        shells
      };
    });
    console.log("Audit 1440:", JSON.stringify(audit1440));

    // Verify CSS-only scroll-driven animation responds to scroll
    const motionCheck = await desktopPage.evaluate(async () => {
      const bar = document.querySelector(".proportion-fill");
      const getScaleX = () => {
        const m = getComputedStyle(bar).transform;
        if (!m || m === "none") return 1;
        const parts = m.match(/matrix\(([^,]+)/);
        return parts ? Number(parseFloat(parts[1]).toFixed(3)) : 1;
      };
      const atTop = getScaleX();
      const rect = bar.getBoundingClientRect();
      window.scrollTo(0, rect.top + window.scrollY - window.innerHeight * 0.72);
      await new Promise((r) => setTimeout(r, 120));
      const atMid = getScaleX();
      window.scrollTo(0, rect.top + window.scrollY - window.innerHeight * 0.45);
      await new Promise((r) => setTimeout(r, 120));
      const atSettled = getScaleX();
      return {
        timeline: getComputedStyle(bar).animationTimeline,
        atTop,
        atMid,
        atSettled
      };
    });
    console.log("Motion check:", JSON.stringify(motionCheck));
    await desktopCtx.close();

    // 2. Desktop Full Page (1440 wide, reducedMotion: reduce)
    const desktopFullCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
      reducedMotion: "reduce"
    });
    const desktopFullPage = await desktopFullCtx.newPage();
    await desktopFullPage.goto(url, { waitUntil: "networkidle" });
    await scrollAndLoad(desktopFullPage);
    const brokenDesktop = await desktopFullPage.evaluate(() =>
      Array.from(document.images)
        .filter((i) => i.naturalWidth === 0)
        .map((i) => i.src)
    );
    console.log("Broken images (desktop):", brokenDesktop);
    await desktopFullPage.screenshot({
      path: path.join(__dirname, "desktop-full.png"),
      fullPage: true
    });
    await desktopFullCtx.close();

    // 3. Responsive overflow & alignment checks at 1024 and 768
    for (const width of [1024, 768]) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 } });
      const p = await ctx.newPage();
      await p.goto(url, { waitUntil: "networkidle" });
      await p.evaluate(() => document.fonts.ready);
      const res = await p.evaluate(() => ({
        width: window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        overflow: document.documentElement.scrollWidth > window.innerWidth
      }));
      console.log(`Audit ${width}:`, JSON.stringify(res));
      await ctx.close();
    }

    // 4. Mobile First Screen (390x844, deviceScaleFactor 2)
    const mobileCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      hasTouch: true,
      isMobile: true
    });
    const mobilePage = await mobileCtx.newPage();
    await mobilePage.goto(url, { waitUntil: "networkidle" });
    await mobilePage.evaluate(() => document.fonts.ready);
    const audit390 = await mobilePage.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll(".btn, .mobile-menu-toggle, .action-donate-link"))
        .filter((el) => el.getBoundingClientRect().height > 0)
        .map((el) => ({
          text: el.textContent.trim(),
          height: Math.round(el.getBoundingClientRect().height)
        }));
      return {
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        buttons
      };
    });
    console.log("Audit 390:", JSON.stringify(audit390));
    await mobilePage.screenshot({ path: path.join(__dirname, "mobile-first.png") });
    await mobileCtx.close();

    // 5. Mobile Full Page (390 wide, reducedMotion: reduce)
    const mobileFullCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 1,
      hasTouch: true,
      isMobile: true,
      reducedMotion: "reduce"
    });
    const mobileFullPage = await mobileFullCtx.newPage();
    await mobileFullPage.goto(url, { waitUntil: "networkidle" });
    await scrollAndLoad(mobileFullPage);
    await mobileFullPage.screenshot({
      path: path.join(__dirname, "mobile-full.png"),
      fullPage: true
    });
    await mobileFullCtx.close();
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
