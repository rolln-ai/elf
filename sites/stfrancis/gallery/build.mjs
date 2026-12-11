#!/usr/bin/env node
// Builds the Day 11 concept gallery into ./dist:
//   dist/index.html                  gallery page (noindex)
//   dist/concepts/<key>/...          each concept's static prototype
//   dist/shots/<key>-<frame>.webp    its screenshots, converted from PNG
//   dist/shots/before-*.webp         the live site's before captures
// Run from anywhere: node sites/stfrancis/gallery/build.mjs
import { cp, mkdir, readdir, readFile, rm, writeFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { createRequire } from 'node:module';

const HERE = import.meta.dirname;
const SITE = resolve(HERE, '..');
const ROOT = resolve(SITE, '../..');
const require = createRequire(join(ROOT, 'package.json'));
const sharp = require('sharp');
const OUT = join(HERE, 'dist');
const BRANCH = process.env.DAY_BRANCH || 't3/day-11-stfrancis';

// Display order and the models asked for, including any that did not deliver.
const ROSTER = [
  // Haydn's pick after the first look: gpt-alt's header and hero with fable's content and doors.
  { key: 'blend', model: 'Blend of GPT-6.2 Sol and Claude Fable 5.2', optional: true },
  { key: 'opus', model: 'Claude Opus 5.5' },
  { key: 'fable', model: 'Claude Fable 5.2' },
  { key: 'gpt', model: 'GPT-6.2 Sol' },
  { key: 'gemini', model: 'Gemini 4 Neon' },
  { key: 'muse', model: 'Muse Wonder Full 1.0' },
  // Second concepts with assigned directions, asked for after four first-round concepts opened on the
  // same headline, photo, and split hero. Shown only if they arrived.
  { key: 'opus-alt', model: 'Claude Opus 5.5, second concept', optional: true },
  { key: 'gpt-alt', model: 'GPT-6.2 Sol, second concept', optional: true },
];
const MISSING = existsSync(join(HERE, 'missing.json')) ? JSON.parse(await readFile(join(HERE, 'missing.json'), 'utf8')) : {};

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

await rm(OUT, { recursive: true, force: true });
await mkdir(join(OUT, 'shots'), { recursive: true });

async function webp(src, dest, width) {
  let img = sharp(src, { limitInputPixels: false });
  const meta = await img.metadata();
  if (meta.height > 16000) img = img.extract({ left: 0, top: 0, width: meta.width, height: 16000 });
  if (width && meta.width > width) img = img.resize({ width });
  await img.webp({ quality: 80 }).toFile(dest);
}

const cards = [];
for (const { key, model, optional } of ROSTER) {
  const dir = join(SITE, 'concepts', key);
  const metaPath = join(dir, 'concept.json');
  if (!existsSync(join(dir, 'index.html')) || !existsSync(metaPath)) {
    if (optional && !MISSING[key]) continue;
    cards.push({ key, model, missing: MISSING[key] || 'No concept arrived.' });
    continue;
  }
  const meta = JSON.parse(await readFile(metaPath, 'utf8'));
  await cp(dir, join(OUT, 'concepts', key), {
    recursive: true,
    filter: (p) => !p.includes(`${key}/screens`) && !p.endsWith('.mjs') && !p.endsWith('.md'),
  });
  const shots = {};
  for (const [frame, width] of [['desktop-first', 1440], ['mobile-first', 780], ['desktop-full', 1440], ['mobile-full', 390]]) {
    const src = join(dir, 'screens', `${frame}.png`);
    if (existsSync(src)) {
      await webp(src, join(OUT, 'shots', `${key}-${frame}.webp`), width);
      shots[frame] = `shots/${key}-${frame}.webp`;
    }
  }
  cards.push({ key, model: meta.model || model, title: meta.title, idea: meta.idea, shots });
}

const CAP = join(ROOT, 'src/content/days/stfrancis/captures');
for (const f of ['before-desktop-first', 'before-mobile-first']) {
  if (existsSync(join(CAP, `${f}.webp`))) await cp(join(CAP, `${f}.webp`), join(OUT, 'shots', `${f}.webp`));
}

const repo = (key) => `https://github.com/rolln-ai/elf/tree/${BRANCH}/sites/stfrancis/concepts/${key}`;

const card = (c, i) => c.missing
  ? `<article class="card card--missing" id="${esc(c.key)}">
      <div class="meta"><p class="model">${esc(c.model)}</p><h2>No concept</h2><p class="idea">${esc(c.missing)}</p></div>
    </article>`
  : `<article class="card" id="${esc(c.key)}">
      <div class="meta">
        <p class="model">${esc(c.model)}</p>
        <h2>${esc(c.title)}</h2>
        <p class="idea">${esc(c.idea)}</p>
        <p class="links">
          <a class="open" href="concepts/${esc(c.key)}/">Open the prototype</a>
          ${c.shots['desktop-full'] ? `<a href="${c.shots['desktop-full']}">Full page, desktop</a>` : ''}
          ${c.shots['mobile-full'] ? `<a href="${c.shots['mobile-full']}">Full page, phone</a>` : ''}
          <a href="${repo(c.key)}">README and code</a>
        </p>
      </div>
      <a class="shots" href="concepts/${esc(c.key)}/" aria-label="Open the ${esc(c.title)} prototype">
        ${c.shots['desktop-first'] ? `<img class="d" src="${c.shots['desktop-first']}" width="1440" height="900" loading="lazy" alt="${esc(c.title)} at 1440 pixels wide, first screen">` : ''}
        ${c.shots['mobile-first'] ? `<img class="m" src="${c.shots['mobile-first']}" width="390" height="844" loading="lazy" alt="${esc(c.title)} at 390 pixels wide, first screen">` : ''}
      </a>
    </article>`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>St. Francis Center concepts · Elf Days Day 11</title>
<meta name="description" content="Homepage concepts for St. Francis Center, each designed by a different AI model. A private review page.">
<style>
  :root { --ink:#16211d; --paper:#f6f2ec; --line:#d9d0c4; --purple:#0f5f45; --muted:#5d5462; }
  * { box-sizing: border-box; }
  body { margin:0; background:var(--paper); color:var(--ink); font: 16px/1.5 ui-serif, "Iowan Old Style", Georgia, serif; }
  a { color: var(--purple); }
  a:focus-visible { outline: 3px solid var(--purple); outline-offset: 3px; }
  header, main, footer { max-width: 1240px; margin: 0 auto; padding: 0 24px; }
  header { padding-top: 56px; padding-bottom: 32px; border-bottom: 1px solid var(--line); }
  .kicker { font: 600 14px/1.2 ui-monospace, "SF Mono", Menlo, monospace; color: var(--muted); margin: 0 0 12px; }
  h1 { font-size: clamp(32px, 5vw, 56px); line-height: 1.05; margin: 0 0 16px; font-weight: 600; letter-spacing: -0.01em; }
  header p { max-width: 62ch; margin: 0 0 8px; color: var(--muted); }
  .before { display:flex; gap:16px; align-items:flex-end; margin-top: 24px; flex-wrap: wrap; }
  .before img { border:1px solid var(--line); border-radius: 6px; height: auto; display:block; }
  .before .d { width: min(420px, 100%); } .before .m { width: 110px; }
  .card { display:grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr); gap: 24px; padding: 40px 0; border-bottom: 1px solid var(--line); }
  .model { font: 600 13px/1.2 ui-monospace, Menlo, monospace; color: var(--purple); margin: 0 0 8px; }
  h2 { font-size: 30px; line-height: 1.1; margin: 0 0 12px; font-weight: 600; }
  .idea { margin: 0 0 20px; max-width: 46ch; }
  .links { display:flex; flex-direction: column; gap: 8px; margin: 0; font-size: 15px; }
  .links .open { display:inline-block; align-self: flex-start; background: var(--purple); color: #fff; text-decoration: none; padding: 10px 16px; border-radius: 999px; font-weight: 600; }
  .shots { display:flex; gap: 16px; align-items: flex-start; text-decoration: none; }
  .shots img { display:block; height:auto; border: 1px solid var(--line); border-radius: 6px; background: #fff; box-shadow: 0 1px 0 var(--line); }
  .shots .d { width: 76%; } .shots .m { width: 20%; }
  .card--missing .meta { grid-column: 1 / -1; color: var(--muted); }
  footer { padding: 32px 24px 64px; color: var(--muted); font-size: 14px; }
  @media (max-width: 900px) {
    .card { grid-template-columns: minmax(0, 1fr); gap: 16px; }
    .card--missing .meta { grid-column: auto; }
    .shots .d { width: 72%; } .shots .m { width: 24%; }
  }
</style>
</head>
<body>
<header>
  <p class="kicker">Elf Days, Day 11, December 11, 2026</p>
  <h1>St. Francis Center: homepage concepts</h1>
  <p>Each concept was designed by a different AI model from the same brief, using only St. Francis Center's own words, facts, and photos. They are working prototypes of the homepage only. Pick one and it becomes the full site.</p>
  <p>The first five all opened on the same awning portrait in a green split hero, so the last concepts on the page are second concepts with an assigned direction: a different photo, headline, and palette.</p>
  <p>The first concept on the page is a blend Haydn asked for after a first look: the header and hero of Dusk to morning on Curtis Street, with the content and doors of Through our doors.</p>
  <p>Live site today: <a href="https://www.sfcdenver.org/">sfcdenver.org</a>. Brief: <a href="https://github.com/rolln-ai/elf/blob/${BRANCH}/sites/stfrancis/docs/brief.md">sites/stfrancis/docs/brief.md</a>.</p>
  <div class="before">
    <img class="d" src="shots/before-desktop-first.webp" width="1440" height="900" alt="The current sfcdenver.org homepage at desktop width: a dark header with the tree seal and menu, then a full-width slider image of a hand holding a green key fob beside a framed photo labeled Housing Solutions, then four icon cards">
    <img class="m" src="shots/before-mobile-first.webp" width="390" height="844" alt="The current homepage on a phone: the seal and a menu icon, a cropped key fob banner, and stacked icon cards for Programs and Services and Need Help, with no headline or Donate button">
  </div>
</header>
<main>
${cards.map(card).join('\n')}
</main>
<footer>
  <p>A private review page for Haydn. Not indexed. The prototypes are not affiliated with or endorsed by St. Francis Center.</p>
</footer>
</body>
</html>
`;
await writeFile(join(OUT, 'index.html'), html);
await writeFile(join(OUT, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
const size = async (d) => { let t = 0; for (const e of await readdir(d, { withFileTypes: true })) t += e.isDirectory() ? await size(join(d, e.name)) : (await stat(join(d, e.name))).size; return t; };
console.log(`gallery: ${cards.filter((c) => !c.missing).length} concepts, ${(await size(OUT) / 1e6).toFixed(1)} MB in ${OUT}`);
