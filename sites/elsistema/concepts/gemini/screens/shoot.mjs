import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const conceptDir = path.resolve("sites/elsistema/concepts/gemini");
const screensDir = path.join(conceptDir, "screens");
fs.mkdirSync(screensDir, { recursive: true });

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
  ".woff2": "font/woff2",
};

const SUBPATH = "/elsistema/gemini/";

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url || "/", "http://127.0.0.1");
  let rel = reqUrl.pathname;
  if (rel.startsWith(SUBPATH)) {
    rel = rel.slice(SUBPATH.length);
  } else {
    rel = rel.replace(/^\/+/, "");
  }
  if (!rel || rel.endsWith("/")) rel += "index.html";
  const filePath = path.resolve(conceptDir, rel);
  if (!filePath.startsWith(conceptDir) || !fs.existsSync(filePath)) {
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
const baseUrl = `http://127.0.0.1:${port}${SUBPATH}`;

const browser = await chromium.launch();

async function scrollAndWaitForImages(page) {
  await page.evaluate(async () => {
    const step = Math.max(300, Math.floor(window.innerHeight * 0.7));
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 80));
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
          : new Promise((resolve) => {
              img.addEventListener("load", resolve, { once: true });
              img.addEventListener("error", resolve, { once: true });
            })
      )
    );
  });
}

try {
  // 1. Desktop first screen (1440x900, normal motion)
  const desktopFirstCtx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  const p1 = await desktopFirstCtx.newPage();
  await p1.goto(baseUrl, { waitUntil: "networkidle" });
  await p1.evaluate(() => document.fonts.ready);
  await p1.screenshot({ path: path.join(screensDir, "desktop-first.png") });
  const motionCheck = await p1.evaluate(() => {
    const check = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const cs = getComputedStyle(el);
      const hiddenAncestors = [];
      let cur = el.parentElement;
      while (cur) {
        const ov = getComputedStyle(cur).overflow;
        if (ov.includes("hidden")) hiddenAncestors.push(cur.tagName + "." + cur.className);
        cur = cur.parentElement;
      }
      return {
        animationName: cs.animationName,
        animationTimeline: cs.animationTimeline,
        hiddenAncestors,
      };
    };
    return {
      seatingBar: check(".seating-bar-fill"),
      stageReveal: check(".stage-reveal"),
    };
  });
  await desktopFirstCtx.close();

  // 2. Desktop full page (1440 wide, reducedMotion: 'reduce')
  const desktopFullCtx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  const p2 = await desktopFullCtx.newPage();
  await p2.goto(baseUrl, { waitUntil: "networkidle" });
  await scrollAndWaitForImages(p2);
  await p2.screenshot({ path: path.join(screensDir, "desktop-full.png"), fullPage: true });

  // Run quality metrics on desktop full page
  const metrics = await p2.evaluate(() => {
    const mainText = (document.querySelector("main")?.innerText || "").trim();
    const bodyText = (document.body.innerText || "").trim();
    const mainWords = mainText.split(/\s+/).filter(Boolean).length;
    const bodyWords = bodyText.split(/\s+/).filter(Boolean).length;
    const hasEmDash = bodyText.includes("\u2014");
    const hasSpacedEnDash = bodyText.includes(" \u2013 ");
    const imgs = Array.from(document.images).map((img) => ({
      src: img.getAttribute("src"),
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
      alt: img.alt,
    }));
    const h1Count = document.querySelectorAll("h1").length;
    const tapTargets = Array.from(document.querySelectorAll("header a, .btn, .text-link, .hero-spanish-link")).map((el) => {
      const r = el.getBoundingClientRect();
      return { text: el.textContent?.trim(), h: Math.round(r.height), w: Math.round(r.width) };
    });
    const smallTargets = tapTargets.filter((t) => t.h < 48);
    return { mainWords, bodyWords, hasEmDash, hasSpacedEnDash, imgs, h1Count, smallTargets };
  });
  await desktopFullCtx.close();

  // 3. Mobile first screen (390x844, deviceScaleFactor 2)
  const mobileFirstCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  const p3 = await mobileFirstCtx.newPage();
  await p3.goto(baseUrl, { waitUntil: "networkidle" });
  await p3.evaluate(() => document.fonts.ready);
  await p3.screenshot({ path: path.join(screensDir, "mobile-first.png") });
  await mobileFirstCtx.close();

  // 4. Mobile full page (390 wide, reducedMotion: 'reduce')
  const mobileFullCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
    reducedMotion: "reduce",
  });
  const p4 = await mobileFullCtx.newPage();
  await p4.goto(baseUrl, { waitUntil: "networkidle" });
  await scrollAndWaitForImages(p4);
  await p4.screenshot({ path: path.join(screensDir, "mobile-full.png"), fullPage: true });
  await mobileFullCtx.close();

  // 5. Check horizontal scroll & container edge alignment across 1440, 1024, 768, 390
  const widthChecks = [];
  for (const w of [1440, 1024, 768, 390]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
    const p = await ctx.newPage();
    await p.goto(baseUrl, { waitUntil: "networkidle" });
    await p.evaluate(() => document.fonts.ready);
    const res = await p.evaluate(() => {
      const containers = Array.from(document.querySelectorAll(".container")).map((el) => {
        const r = el.getBoundingClientRect();
        return { left: Math.round(r.left), right: Math.round(r.right) };
      });
      const uniqueLefts = [...new Set(containers.map((c) => c.left))];
      const uniqueRights = [...new Set(containers.map((c) => c.right))];
      return {
        innerWidth: window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        uniqueLefts,
        uniqueRights,
      };
    });
    widthChecks.push({ width: w, ...res });
    await ctx.close();
  }

  // 6. Test future-date hiding (clock moved to 2027-09-01)
  const futureCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await futureCtx.addInitScript(() => {
    const RealDate = Date;
    class MockDate extends RealDate {
      constructor(...args) {
        if (args.length === 0) super("2027-09-01T12:00:00");
        else super(...args);
      }
      static now() {
        return new RealDate("2027-09-01T12:00:00").getTime();
      }
    }
    window.Date = MockDate;
  });
  const pFuture = await futureCtx.newPage();
  await pFuture.goto(baseUrl, { waitUntil: "networkidle" });
  const futureCheck = await pFuture.evaluate(() => {
    const visibleItems = Array.from(document.querySelectorAll("#events-list [data-expires]")).filter(
      (el) => getComputedStyle(el).display !== "none"
    ).length;
    const emptyVisible = getComputedStyle(document.getElementById("events-empty")).display !== "none";
    return { visibleItems, emptyVisible };
  });
  await futureCtx.close();

  console.log(JSON.stringify({ metrics, motionCheck, widthChecks, futureCheck }, null, 2));
} finally {
  await browser.close();
  server.close();
}
