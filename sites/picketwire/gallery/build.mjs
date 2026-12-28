#!/usr/bin/env node
// Builds the Day 28 Picketwire Players concept gallery into ./dist:
//   dist/index.html                  gallery page (noindex)
//   dist/concepts/<key>/...          each concept's static prototype
//   dist/shots/<key>-<frame>.webp    its screenshots, converted from PNG
//   dist/shots/before-*.webp         the live site's before captures
// Run from anywhere: node sites/picketwire/gallery/build.mjs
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
const BRANCH = process.env.DAY_BRANCH || 'main';

const ROSTER = [
  { key: 'astra-3', model: 'GPT-6.3 Astra', round: 3 },
  { key: 'opus-3', model: 'Claude Opus 5.6', round: 3 },
  { key: 'astra-2', model: 'GPT-6.3 Astra', round: 2 },
  { key: 'opus-2', model: 'Claude Opus 5.6', round: 2 },
  { key: 'opus', model: 'Claude Opus 5.6' },
  { key: 'fable', model: 'Claude Fable 5.2' },
  { key: 'gpt', model: 'GPT-6.3 Astra' },
  { key: 'gemini', model: 'Gemini 4 Neon' },
  { key: 'muse', model: 'Muse Wonder Full 1.0' },
];
const NOTES = existsSync(join(HERE, 'notes.json')) ? JSON.parse(await readFile(join(HERE, 'notes.json'), 'utf8')) : {};
const MISSING = existsSync(join(HERE, 'missing.json')) ? JSON.parse(await readFile(join(HERE, 'missing.json'), 'utf8')) : {};

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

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
for (const { key, model, round = 1 } of ROSTER) {
  const dir = join(SITE, 'concepts', key);
  const metaPath = join(dir, 'concept.json');
  if (!existsSync(join(dir, 'index.html')) || !existsSync(metaPath)) {
    cards.push({ key, model, round, missing: MISSING[key] || 'No concept arrived.' });
    continue;
  }
  const meta = JSON.parse(await readFile(metaPath, 'utf8'));
  await cp(dir, join(OUT, 'concepts', key), {
    recursive: true,
    filter: (p) => !p.includes(`${key}/screens`) && !p.endsWith('.mjs') && !p.endsWith('.md'),
  });
  const shots = {};
  for (const [frame, width] of [
    ['desktop-first', 1440],
    ['mobile-first', 780],
    ['desktop-full', 1440],
    ['mobile-full', 390],
  ]) {
    const src = join(dir, 'screens', `${frame}.png`);
    if (existsSync(src)) {
      await webp(src, join(OUT, 'shots', `${key}-${frame}.webp`), width);
      shots[frame] = `shots/${key}-${frame}.webp`;
    }
  }
  const states = [];
  if (existsSync(join(dir, 'screens'))) {
    for (const f of (await readdir(join(dir, 'screens'))).filter((f) => /^state-.*\.png$/.test(f)).sort()) {
      const name = `${key}-${f.replace('.png', '.webp')}`;
      await webp(join(dir, 'screens', f), join(OUT, 'shots', name), 1440);
      states.push(`shots/${name}`);
    }
  }
  cards.push({ key, round, states, model: meta.model || model, title: meta.title, idea: meta.idea, shots });
}

const CAP = join(ROOT, 'src/content/days/picketwire/captures');
for (const f of ['before-desktop-first', 'before-mobile-first']) {
  if (existsSync(join(CAP, `${f}.webp`))) await cp(join(CAP, `${f}.webp`), join(OUT, 'shots', `${f}.webp`));
}

const repo = (key) => `https://github.com/rolln-ai/elf/tree/${BRANCH}/sites/picketwire/concepts/${key}`;

const card = (c) =>
  c.missing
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
      ${c.states.length ? `<div class="states">${c.states.map((s, i) => `<img src="${s}" width="1440" height="900" loading="lazy" alt="${esc(c.title)}, further into the page, view ${i + 1}">`).join('')}</div>` : ''}
    </article>`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Picketwire Players concepts, Elf Days Day 28</title>
<meta name="description" content="Homepage concepts for the Picketwire Players, each designed by a different AI model. A review page, not indexed.">
<style>
  :root { --ink:#141213; --paper:#FFFFFF; --line:#DCD6CF; --brand:#840000; --muted:#3B393C; }
  * { box-sizing: border-box; }
  body { margin:0; background:var(--paper); color:var(--ink); font: 16px/1.5 ui-sans-serif, "Helvetica Neue", Arial, sans-serif; }
  a { color: var(--brand); }
  a:focus-visible { outline: 3px solid var(--brand); outline-offset: 3px; }
  header, main, footer { max-width: 1240px; margin: 0 auto; padding: 0 24px; }
  header { padding-top: 56px; padding-bottom: 32px; border-bottom: 1px solid var(--line); }
  .kicker { font: 600 14px/1.2 ui-monospace, "SF Mono", Menlo, monospace; color: var(--muted); margin: 0 0 12px; }
  h1 { font-size: clamp(32px, 5vw, 56px); line-height: 1.05; margin: 0 0 16px; font-weight: 600; letter-spacing: -0.01em; }
  header p { max-width: 62ch; margin: 0 0 8px; color: var(--muted); }
  .before { display:flex; gap:16px; align-items:flex-end; margin-top: 24px; flex-wrap: wrap; }
  .before img { border:1px solid var(--line); border-radius: 6px; height: auto; display:block; }
  .before .d { width: min(420px, 100%); } .before .m { width: 110px; }
  .card { display:grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr); gap: 24px; padding: 40px 0; border-bottom: 1px solid var(--line); }
  .model { font: 600 13px/1.2 ui-monospace, Menlo, monospace; color: var(--brand); margin: 0 0 8px; }
  h2 { font-size: 30px; line-height: 1.1; margin: 0 0 12px; font-weight: 600; }
  .idea { margin: 0 0 20px; max-width: 46ch; }
  .links { display:flex; flex-direction: column; gap: 8px; margin: 0; font-size: 15px; }
  .links .open { display:inline-block; align-self: flex-start; background: var(--brand); color: #fff; text-decoration: none; padding: 10px 16px; border-radius: 999px; font-weight: 600; }
  .shots { display:flex; gap: 16px; align-items: flex-start; text-decoration: none; }
  .shots img { display:block; height:auto; border: 1px solid var(--line); border-radius: 6px; background: #fff; box-shadow: 0 1px 0 var(--line); }
  .shots .d { width: 76%; } .shots .m { width: 20%; }
  .round { font-size: 22px; margin: 48px 0 0; }
  .states { grid-column: 1 / -1; display:grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
  .states img { width:100%; height:auto; display:block; border:1px solid var(--line); border-radius: 6px; }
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
  <p class="kicker">Elf Days, Day 28, December 28, 2026</p>
  <h1>Picketwire Players: homepage concepts</h1>
  <p>Round 1's concepts shared one skeleton, so they felt alike. Round 2 banned that skeleton and was different but hard to use, so it was reworked. Round 3 starts over with two pages meant to be different, easy, and inviting from the start. Haydn picked <a href="#opus-3">Curtain call</a>, and the finished site is at <a href="https://picketwire.elf.rolln.ai/">picketwire.elf.rolln.ai</a>. All of them are working prototypes of the homepage only, built from Picketwire's own facts and photos, and each has to make it plain how to see a show, get on stage or behind it, and become a Patron.</p>
  ${(NOTES.intro || []).map((p) => `<p>${p}</p>`).join('\n  ')}
  <p>Live site today: <a href="https://www.picketwireplayers.org/">picketwireplayers.org</a>. Brief: <a href="https://github.com/rolln-ai/elf/blob/${BRANCH}/sites/picketwire/docs/brief.md">sites/picketwire/docs/brief.md</a>.</p>
  <div class="before">
    <img class="d" src="shots/before-desktop-first.webp" width="1440" height="900" alt="The current picketwireplayers.org homepage at desktop width: a gray menu bar, a line drawing of the building lettered Picketwire Center, From the Board, then the heading Final Chance! in gray on charcoal.">
    <img class="m" src="shots/before-mobile-first.webp" width="390" height="844" alt="The current picketwireplayers.org homepage on a phone: a small logo and a menu icon, a strip of overlapping post banners, then Annual Meeting &amp; Mickie Awards in gray on charcoal.">
  </div>
</header>
<main>
<h2 class="round">Round 3: different, easy, and inviting</h2>
${cards.filter((c) => c.round === 3).map(card).join('\n')}
<h2 class="round">Round 2: a different kind of page</h2>
${cards.filter((c) => c.round === 2).map(card).join('\n')}
<h2 class="round">Round 1: this morning's four</h2>
${cards.filter((c) => c.round === 1).map(card).join('\n')}
</main>
<footer>
  <p>A review page for Haydn. Not indexed. The prototypes are not affiliated with or endorsed by the Picketwire Players.</p>
</footer>
</body>
</html>
`;

await writeFile(join(OUT, 'index.html'), html);

// Allow each concept's inline scripts by hash instead of loosening script-src.
const { createHash } = await import('node:crypto');
const hashes = new Set();
const walk = async (d) => {
  for (const e of await readdir(d, { withFileTypes: true })) {
    const p = join(d, e.name);
    if (e.isDirectory()) await walk(p);
    else if (p.endsWith('.html')) {
      const h = await readFile(p, 'utf8');
      for (const m of h.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)) {
        if (m[1].trim()) hashes.add(`'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`);
      }
    }
  }
};
await walk(OUT);
const vjPath = join(HERE, 'vercel.json');
const vj = JSON.parse(await readFile(vjPath, 'utf8'));
const csp = vj.headers[0].headers.find((h) => h.key === 'Content-Security-Policy');
csp.value = csp.value.replace(/script-src [^;]*;/, `script-src 'self'${[...hashes].sort().map((x) => ' ' + x).join('')};`);
await writeFile(vjPath, JSON.stringify(vj, null, 2) + '\n');
await writeFile(join(OUT, 'robots.txt'), 'User-agent: *\nAllow: /\n');
const size = async (d) => {
  let t = 0;
  for (const e of await readdir(d, { withFileTypes: true })) {
    t += e.isDirectory() ? await size(join(d, e.name)) : (await stat(join(d, e.name))).size;
  }
  return t;
};
console.log(`gallery: ${cards.filter((c) => !c.missing).length} concepts, ${(await size(OUT) / 1e6).toFixed(1)} MB in ${OUT}`);
