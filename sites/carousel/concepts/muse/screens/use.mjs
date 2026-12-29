// Visitor test for the muse concept. Run from the repo root:
//   node sites/carousel/concepts/muse/screens/use.mjs
// Drives Chromium (Chrome) and WebKit at 1440, 750, and 390, by mouse and keyboard.
import { chromium, webkit } from "playwright";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const PORT = 8473;
const server = spawn("python3", ["-m", "http.server", String(PORT), "--bind", "127.0.0.1"], { cwd: root, stdio: "ignore" });
const base = `http://127.0.0.1:${PORT}/index.html`;
let failures = 0;
function check(name, ok, detail) {
  console.log((ok ? "PASS " : "FAIL ") + name + (detail ? " :: " + detail : ""));
  if (!ok) failures++;
}

async function paintedPixels(page) {
  return page.evaluate(() => {
    const c = document.getElementById("fillCanvas");
    const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data;
    let n = 0;
    for (let i = 3; i < d.length; i += 40) if (d[i] > 0) n++;
    return n;
  });
}

async function run(browser, label, width, height) {
  const ctx = await browser.newContext({ viewport: { width, height } });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  page.on("pageerror", (e) => errors.push(e.message));
  const tag = label + " " + width;
  await page.goto(base, { waitUntil: "networkidle" });
  await page.waitForFunction(() => document.querySelectorAll("#partButtons button").length > 0);

  // First screen job: what it is, open today, plain line, no sideways scroll
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  check(tag + " no horizontal overflow", overflow <= 1, "overflow " + overflow);
  const today = await page.textContent("#todayLine");
  check(tag + " today line set by JS", /\$3/.test(today) && /(Open|Closed)/.test(today), today.trim());
  check(tag + " plain line present", (await page.textContent(".plain")).includes("nonprofit carousel of hand-carved animals in Nederland, Colorado. Rides are $3."));

  // Menu reaches every section, then Back returns
  for (const id of ["visit", "animals", "volunteer", "donate"]) {
    await page.click('.topbar nav a[href="#' + id + '"]');
    await page.waitForFunction((i) => {
      const r = document.getElementById(i).getBoundingClientRect();
      return location.hash === "#" + i && r.top < window.innerHeight * 0.6 && r.bottom > 0;
    }, id, { timeout: 4000 }).catch(() => {});
    const inView = await page.evaluate((i) => {
      const r = document.getElementById(i).getBoundingClientRect();
      return location.hash === "#" + i && r.top < window.innerHeight * 0.6 && r.bottom > 0;
    }, id);
    check(tag + " menu to #" + id, inView);
    await page.goBack();
    await page.waitForTimeout(250);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(200);

  // Paint by mouse: pick a pot, press the drawing, press a part button
  await page.click('.pot[data-color="#1D6FB8"]');
  await page.locator("#paintStage").scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  const box = await page.locator("#paintStage").boundingBox();
  await page.mouse.click(box.x + box.width * 0.6, box.y + box.height * 0.55);
  await page.waitForTimeout(250);
  check(tag + " canvas click paints", (await paintedPixels(page)) > 100);
  await page.click("#startOver");
  check(tag + " start over clears", (await paintedPixels(page)) === 0);

  // Same path by keyboard: focus a part button and press Enter
  await page.locator("#partButtons button").first().focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(250);
  check(tag + " keyboard part button paints", (await paintedPixels(page)) > 100);
  const status = await page.textContent("#paintStatus");
  check(tag + " paint status announced", /Painted/.test(status), status.trim());

  // Switch animal and see Scott's painted version
  await page.click('[data-animal="alpaca"]');
  await page.waitForFunction(() => document.querySelectorAll("#partButtons button").length >= 6);
  check(tag + " alpaca parts load", true);
  await page.click("#showPainted");
  check(tag + " painted photo shows", await page.isVisible("#paintedImg"));
  await page.click("#showPainted");
  check(tag + " back to painting", await page.isVisible("#lineArt"));

  // Animals: open, next, close with Escape, focus returns
  await page.locator("#animalGrid button").first().scrollIntoViewIfNeeded();
  await page.locator("#animalGrid button").first().click();
  await page.waitForTimeout(300);
  check(tag + " animal dialog opens", await page.evaluate(() => document.getElementById("animalDialog").open));
  check(tag + " first animal is Pig", (await page.textContent("#dialogNameSr")) === "Pig");
  await page.click("#dlgNext");
  await page.waitForTimeout(200);
  check(tag + " next animal steps", (await page.textContent("#dialogNameSr")) === "Zparkler the Alpaca");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(200);
  check(tag + " dialog closes on Escape", await page.evaluate(() => !document.getElementById("animalDialog").open));

  // Giraffe before and after
  await page.locator("#giraffeToggle").scrollIntoViewIfNeeded();
  await page.click("#giraffeToggle");
  check(tag + " giraffe painted swaps in", (await page.getAttribute("#giraffeImg", "src")).includes("painted"));

  // The links people came for
  const hrefs = await page.evaluate(() => {
    const get = (sel) => { const a = document.querySelector(sel); return a ? a.href : ""; };
    return {
      dir: get('a[href*="google.com/maps"]'),
      vol: get('#volunteer a[href*="volunteer"]'),
      don: get('#donate a[href*="once-donate"]')
    };
  });
  check(tag + " directions link", hrefs.dir.includes("destination=Carousel"));
  check(tag + " volunteer link", hrefs.vol.includes("carouselofhappiness.org/volunteer"));
  check(tag + " donate link", hrefs.don.includes("carouselofhappiness.org/once-donate"));

  // Buttons and menu links are at least 44px tall
  const small = await page.evaluate(() => {
    const bad = [];
    document.querySelectorAll("button, .topbar nav a, .btn-solid, .btn-line").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0 && r.height < 43) bad.push(el.textContent.trim().slice(0, 24) + " " + Math.round(r.height));
    });
    return bad;
  });
  check(tag + " targets at least 44px", small.length === 0, small.join("; "));
  check(tag + " no console errors", errors.length === 0, errors.join("; "));
  await ctx.close();
}

let chrome, wk;
try {
  chrome = await chromium.launch({ channel: "chrome" }).catch(() => chromium.launch());
  wk = await webkit.launch();
  for (const [w, h] of [[1440, 900], [750, 900], [390, 844]]) {
    await run(chrome, "Chromium", w, h);
    await run(wk, "WebKit", w, h);
  }
  // Overflow sweep at the remaining required widths
  const ctx = await chrome.newContext();
  const page = await ctx.newPage();
  for (const w of [1280, 1024, 768, 320]) {
    await page.setViewportSize({ width: w, height: 800 });
    await page.goto(base, { waitUntil: "networkidle" });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    check("Chromium " + w + " no horizontal overflow", overflow <= 1, "overflow " + overflow);
  }
  await ctx.close();
} finally {
  if (chrome) await chrome.close();
  if (wk) await wk.close();
  server.kill();
}
console.log(failures === 0 ? "ALL PASS" : failures + " FAILURES");
process.exit(failures ? 1 : 0);
