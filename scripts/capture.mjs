#!/usr/bin/env node
// Before/after captures for a day on the hub.
//
//   pnpm capture <slug> before <live-url>      # as early as possible, from the org's live site
//   pnpm capture <slug> after  <preview-url>   # only once the rebuild's preview is final
//
// For each of desktop (1440×900) and mobile (390×844) it saves:
//   first  – the first screen, exactly the viewport, at 2x device pixels
//   full   – the whole scrolled page, at 1x device pixels (keeps tall pages
//            under WebP's 16,383 px limit and the files small)
//
// Files land in src/content/days/<slug>/captures/ as
//   <phase>-<device>-<frame>.webp     e.g. before-desktop-first.webp
// plus captures.json with the URL, time, viewport, DPR, size, and SHA-256 of
// each file. Re-running a phase overwrites that phase only.
//
// Browser: uses the local Google Chrome (channel "chrome") so no download is
// needed; set PLAYWRIGHT_CHROMIUM=1 to use Playwright's bundled Chromium instead.
import { chromium } from 'playwright';
import sharp from 'sharp';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';

const [slug, phase, url] = process.argv.slice(2);
if (!/^[a-z0-9-]+$/.test(slug ?? '') || !['before', 'after'].includes(phase) || !/^https:\/\//.test(url ?? '')) {
  console.error('usage: pnpm capture <slug> <before|after> <https-url>');
  process.exit(2);
}

const ROOT = resolve(import.meta.dirname, '..');
const OUT = join(ROOT, 'src/content/days', slug, 'captures');
await mkdir(OUT, { recursive: true });

const DEVICES = {
  desktop: { viewport: { width: 1440, height: 900 }, isMobile: false, hasTouch: false },
  mobile: {
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    userAgent:
      'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1',
  },
};
const WEBP = { quality: 82, effort: 6, smartSubsample: true };
const MAX_FULL_HEIGHT = 16000;

const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM ? {} : { channel: 'chrome' });
const manifestPath = join(OUT, 'captures.json');
const manifest = existsSync(manifestPath) ? JSON.parse(await readFile(manifestPath, 'utf8')) : { slug, files: {} };
const capturedAt = new Date().toISOString();

async function settle(page, walk) {
  // Smooth-scroll CSS would leave the page mid-scroll when the shot is taken.
  await page.addStyleTag({ content: 'html,body{scroll-behavior:auto!important}' });
  // For full-page shots, walk the page so lazy images and scroll-triggered
  // sections (counters, reveals) load, then return to the top. First-screen
  // shots are taken untouched, the way a visitor first sees the page.
  if (walk) await page.evaluate(async () => {
    const step = Math.max(200, Math.floor(innerHeight * 0.8));
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 180));
    }
    scrollTo(0, 0);
  });
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
  await page.evaluate(() => document.fonts?.ready);
  await page.waitForTimeout(1200);
}

async function save(name, png, meta) {
  let img = sharp(png);
  const { width, height } = await img.metadata();
  if (height > MAX_FULL_HEIGHT) img = img.extract({ left: 0, top: 0, width, height: MAX_FULL_HEIGHT });
  const webp = await img.webp(WEBP).toBuffer();
  const file = `${name}.webp`;
  await writeFile(join(OUT, file), webp);
  const out = await sharp(webp).metadata();
  manifest.files[file] = {
    ...meta,
    width: out.width,
    height: out.height,
    truncated: height > MAX_FULL_HEIGHT ? height : undefined,
    bytes: webp.length,
    sha256: createHash('sha256').update(webp).digest('hex'),
  };
  console.log(`  ${file}  ${out.width}×${out.height}  ${(webp.length / 1024).toFixed(0)} KB`);
}

try {
  for (const [device, opts] of Object.entries(DEVICES)) {
    for (const frame of ['first', 'full']) {
      const dpr = frame === 'first' ? 2 : 1;
      const context = await browser.newContext({ ...opts, deviceScaleFactor: dpr, colorScheme: 'light', locale: 'en-US', timezoneId: 'America/Denver' });
      const page = await context.newPage();
      console.log(`${phase} ${device} ${frame}: ${url}`);
      await page.goto(url, { waitUntil: 'load', timeout: 60_000 });
      await settle(page, frame === 'full');
      const png = await page.screenshot({ fullPage: frame === 'full', animations: 'disabled', caret: 'hide' });
      await save(`${phase}-${device}-${frame}`, png, {
        phase,
        device,
        frame,
        url,
        finalUrl: page.url(),
        title: await page.title(),
        viewport: opts.viewport,
        deviceScaleFactor: dpr,
        capturedAt,
      });
      await context.close();
    }
  }
} finally {
  await browser.close();
}

manifest.slug = slug;
manifest[phase] = { url, capturedAt };
await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
console.log(`wrote ${Object.keys(manifest.files).filter((f) => f.startsWith(phase)).length} ${phase} captures to ${OUT}`);
