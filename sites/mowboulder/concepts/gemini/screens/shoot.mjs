import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const conceptDir = path.resolve("sites/mowboulder/concepts/gemini");
const outDir = path.join(conceptDir, "screens");
fs.mkdirSync(outDir, { recursive: true });

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml"
};

const PREFIX = "/preview/gemini";

const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];
  let rel = urlPath.startsWith(PREFIX) ? urlPath.slice(PREFIX.length) : urlPath;
  if (!rel || rel === "/") rel = "/index.html";
  const filePath = path.join(conceptDir, decodeURIComponent(rel));
  if (!filePath.startsWith(conceptDir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404);
    res.end("Not found");
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const { port } = server.address();
const baseUrl = `http://127.0.0.1:${port}${PREFIX}/`;

const browser = await chromium.launch();

async function scrollToLoad(page) {
  const totalHeight = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y <= totalHeight; y += 500) {
    await page.evaluate((pos) => window.scrollTo(0, pos), y);
    await page.waitForTimeout(120);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(250);
  await page.evaluate(async () => {
    const imgs = [...document.querySelectorAll("img")];
    await Promise.all(
      imgs.map((img) => (img.complete ? Promise.resolve() : new Promise((r) => { img.onload = r; img.onerror = r; })))
    );
  });
}

try {
  // 1. Desktop first screen (1440x900)
  const dFirstCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const dFirst = await dFirstCtx.newPage();
  await dFirst.goto(baseUrl, { waitUntil: "networkidle" });
  await dFirst.evaluate(() => document.fonts.ready);
  await dFirst.waitForTimeout(200);
  await dFirst.screenshot({ path: path.join(outDir, "desktop-first.png") });

  // Audit metrics and motion on desktop
  const audit = await dFirst.evaluate(() => {
    const words = (document.body.innerText || "").trim().split(/\s+/).filter(Boolean).length;
    const h1Count = document.querySelectorAll("h1").length;
    const brokenImgs = [...document.querySelectorAll("img")].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src);
    const missingAlt = [...document.querySelectorAll("img")].filter((i) => !i.getAttribute("alt")).map((i) => i.src);
    const overflow = document.documentElement.scrollWidth > window.innerWidth;
    const shells = [...document.querySelectorAll(".shell")].map((el) => {
      const r = el.getBoundingClientRect();
      return { cls: el.parentElement?.className || "", left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width) };
    });
    const fonts = [...document.fonts].filter((f) => f.status === "loaded").map((f) => `${f.family} ${f.weight}`);
    return { words, h1Count, brokenImgs, missingAlt, overflow, shells, fonts };
  });
  console.log("Desktop 1440 audit:", JSON.stringify(audit, null, 2));

  // Verify CSS scroll-driven view() animation advances on scroll
  const motionCheck = await dFirst.evaluate(async () => {
    const gauge = document.querySelector(".window-gauge-fill");
    const rule = document.querySelector(".check-rule");
    window.scrollTo(0, 0);
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    const gaugeTop = getComputedStyle(gauge).transform;
    const ruleTop = getComputedStyle(rule).transform;
    gauge.scrollIntoView({ block: "center" });
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    const gaugeMid = getComputedStyle(gauge).transform;
    rule.scrollIntoView({ block: "center" });
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    const ruleMid = getComputedStyle(rule).transform;
    return { gaugeTop, gaugeMid, gaugeChanged: gaugeTop !== gaugeMid, ruleTop, ruleMid, ruleChanged: ruleTop !== ruleMid };
  });
  console.log("Scroll-driven motion check:", JSON.stringify(motionCheck));
  await dFirstCtx.close();

  // 2. Desktop full page (1440 wide, reducedMotion: 'reduce')
  const dFullCtx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    reducedMotion: "reduce"
  });
  const dFull = await dFullCtx.newPage();
  await dFull.goto(baseUrl, { waitUntil: "networkidle" });
  await dFull.evaluate(() => document.fonts.ready);
  await scrollToLoad(dFull);
  await dFull.screenshot({ path: path.join(outDir, "desktop-full.png"), fullPage: true });

  const allImgsLoaded = await dFull.evaluate(() =>
    [...document.querySelectorAll("img")].every((i) => i.complete && i.naturalWidth > 0)
  );
  console.log("All lazy images loaded cleanly:", allImgsLoaded);
  await dFullCtx.close();

  // 3. Mobile first screen (390x844, deviceScaleFactor: 2)
  const mFirstCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true
  });
  const mFirst = await mFirstCtx.newPage();
  await mFirst.goto(baseUrl, { waitUntil: "networkidle" });
  await mFirst.evaluate(() => document.fonts.ready);
  await mFirst.waitForTimeout(200);
  await mFirst.screenshot({ path: path.join(outDir, "mobile-first.png") });
  await mFirstCtx.close();

  // 4. Mobile full page (390 wide, reducedMotion: 'reduce')
  const mFullCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
    reducedMotion: "reduce"
  });
  const mFull = await mFullCtx.newPage();
  await mFull.goto(baseUrl, { waitUntil: "networkidle" });
  await mFull.evaluate(() => document.fonts.ready);
  await scrollToLoad(mFull);
  await mFull.screenshot({ path: path.join(outDir, "mobile-full.png"), fullPage: true });
  await mFullCtx.close();

  // 5. Check horizontal overflow & column alignment at 1440, 1024, 768, 390
  for (const w of [1440, 1024, 768, 390]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
    const p = await ctx.newPage();
    await p.goto(baseUrl, { waitUntil: "networkidle" });
    await p.evaluate(() => document.fonts.ready);
    const check = await p.evaluate(() => {
      const sw = document.documentElement.scrollWidth;
      const iw = window.innerWidth;
      const tapShort = [...document.querySelectorAll("header a, main a")]
        .filter((a) => !a.classList.contains("inline-link") && !a.classList.contains("skip-link"))
        .map((a) => ({ text: a.textContent.trim().slice(0, 28), h: Math.round(a.getBoundingClientRect().height) }))
        .filter((x) => x.h > 0 && x.h < 48);
      return { scrollWidth: sw, innerWidth: iw, overflow: sw > iw, shortTapTargets: tapShort };
    });
    console.log(`Width ${w}:`, JSON.stringify(check));
    await ctx.close();
  }
} finally {
  await browser.close();
  server.close();
}
