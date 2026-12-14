// From the repository root: node sites/mowboulder/concepts/gpt/screens/shoot.mjs
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { once } from "node:events";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";

const root = fileURLToPath(new URL("../", import.meta.url));
const mime = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript",
  ".woff2": "font/woff2", ".webp": "image/webp", ".svg": "image/svg+xml"
};
const server = createServer(async (req, res) => {
  const file = req.url === "/lunch/" ? "index.html" : req.url.slice("/lunch/".length);
  try {
    if (!req.url.startsWith("/lunch/") || !/^(assets\/)?[\w.-]+$/.test(file) || !mime[extname(file)]) throw Error();
    const content = await readFile(join(root, file));
    res.writeHead(200, { "Content-Type": mime[extname(file)] }).end(content);
  } catch {
    res.writeHead(404).end();
  }
});
server.listen(0, "127.0.0.1");
await once(server, "listening");
const base = `http://127.0.0.1:${server.address().port}/lunch/`;
let browser;
try {
  browser = await chromium.launch();
  for (const width of [1440, 1280, 1024, 768, 390, 320]) {
    const mobile = width <= 390;
    const height = mobile ? 844 : 900;
    const name = mobile ? "mobile" : "desktop";
    const capture = width === 1440 || width === 390;
    const page = await browser.newPage({
      viewport: { width, height }, isMobile: mobile, hasTouch: mobile,
      deviceScaleFactor: mobile ? 2 : 1, reducedMotion: "no-preference"
    });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("requestfailed", req => errors.push(req.url()));
    await page.route("**/*", route => route.request().url().startsWith(base) ? route.continue() : route.abort());
    await page.goto(base);
    await page.evaluate(() => document.fonts.ready);
    const shoot = async fullPage => {
      const path = join(root, "screens", name + (fullPage ? "-full.png" : "-first.png"));
      const png = await page.screenshot({ fullPage, scale: fullPage ? "css" : "device" });
      await sharp(png).png({ compressionLevel: 9, adaptiveFiltering: true }).toFile(path);
    };
    if (capture) await shoot(false);
    const layout = await page.evaluate(() => {
      const bounds = selector => {
        const { left, right } = document.querySelector(selector).getBoundingClientRect();
        return [Math.round(left), Math.round(right)];
      };
      return {
        viewport: innerWidth, scrollWidth: document.documentElement.scrollWidth,
        wrap: bounds(".bar"), title: bounds(".note"), details: bounds(".delivery .copy"),
        sacks: bounds(".sacks"), homecoming: bounds(".homecoming"), volunteer: bounds(".volunteer .copy"),
        cafe: bounds(".places img"), give: bounds(".giving .copy"),
        words: document.body.innerText.trim().split(/\s+/).length,
        small: [...document.querySelectorAll("a,button")].filter(el => {
          const r = el.getBoundingClientRect();
          return r.width && (r.height < 48 || r.width < 48);
        }).map(el => el.textContent.trim())
      };
    });
    console.log(width, JSON.stringify(layout));
    assert.equal(layout.viewport, width);
    assert.ok(layout.scrollWidth <= width);
    assert.deepEqual(layout.small, []);
    assert.deepEqual(layout.wrap, layout.homecoming);
    assert.deepEqual(layout.details, layout.give);
    assert.ok(layout.words <= 450);
    assert.equal(await page.locator("h1").count(), 1);
    assert.equal(await page.locator('meta[name="robots"]').getAttribute("content"), "noindex, nofollow");
    const hrefs = new Set(await page.locator("a").evaluateAll(links => links.map(a => a.href)));
    for (const path of [
      "meals-menus/meal-delivery", "meals-menus/enroll/enroll-general", "meals-menus/menus",
      "meals-menus/project-homecoming", "volunteer", "give", "about-us", "contact", "events",
      "eat-well-cafe-boulder-lunch", "boulder-corner-niche-market"
    ]) assert.ok(hrefs.has("https://mowboulder.org/" + path + "/"), path);
    assert.ok(hrefs.has("https://secure.qgiv.com/for/mealsonwheelsofboulder"));
    assert.ok(hrefs.has("tel:+17207803380"));
    const hero = await page.evaluate(() => {
      const rect = selector => document.querySelector(selector).getBoundingClientRect();
      const phone = rect(".note .phone");
      const heart = rect(".hearts");
      return {
        singleLine: rect(".actions").top < rect(".bar .brand").bottom,
        phoneClear: phone.right <= heart.left || phone.top >= heart.bottom,
        phoneVisible: phone.bottom <= innerHeight,
        headingVisible: rect("h1").bottom <= innerHeight
      };
    });
    assert.ok(Object.values(hero).every(Boolean), JSON.stringify(hero));
    assert.equal(await page.locator("img:not([alt])").count(), 0);
    if (capture) {
      const progress = [];
      for (const offset of [0, .2, .45]) {
        await page.evaluate(n => window.scrollBy(0, document.querySelector(".stamp").getBoundingClientRect().top - innerHeight * (1 - n)), offset);
        await page.waitForTimeout(80);
        progress.push(await page.locator(".stamp").evaluate(el => parseFloat(getComputedStyle(el).strokeDashoffset)));
      }
      console.log("Marker stroke", progress);
      assert.ok(progress[0] > progress[1] && progress[1] > progress[2]);
    }
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * .7) {
        scrollTo(0, y);
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      }
      await Promise.all([...document.images].map(i => i.decode()));
      scrollTo(0, 0);
    });
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
    if (capture) await shoot(true);
    await page.keyboard.press("Tab");
    assert.ok(await page.locator(".skip").evaluate(el =>
      el === document.activeElement && getComputedStyle(el).outlineStyle === "solid"
    ));
    if (width <= 1024) {
      const toggle = page.locator(".toggle");
      await toggle.focus();
      await page.keyboard.press("Enter");
      await page.keyboard.press("Tab");
      if (width <= 736) {
        assert.equal(await page.locator(":focus").innerText(), "Meal delivery");
        for (let i = 0; i < 3; i++) await page.keyboard.press("Tab");
      }
      assert.equal(await page.locator(":focus").innerText(), "(720) 780-3380");
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await page.keyboard.press("Escape");
      assert.equal(await toggle.getAttribute("aria-expanded"), "false");
      assert.ok(await toggle.evaluate(el => document.activeElement === el));
    }
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser?.close();
  server.close();
}
