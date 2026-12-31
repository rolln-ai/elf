#!/usr/bin/env node
// Builds the Day 31 Rio Grande Headwaters Restoration Project concept gallery into ./dist:
//   dist/index.html                  gallery page (noindex)
//   dist/concepts/<key>/...          each concept's static prototype
//   dist/shots/<key>-<frame>.webp    its screenshots, converted from PNG
//   dist/shots/before-*.webp         the live site's before captures
// Run from anywhere: node sites/riogrande/gallery/build.mjs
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
const BRANCH = process.env.DAY_BRANCH || 't3/day-31-riogrande';

const ROSTER = [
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
    for (const f of (await readdir(join(dir, 'screens'))).filter((f) => /^motion-.*\.png$/.test(f)).sort()) {
      const name = `${key}-${f.replace('.png', '.webp')}`;
      await webp(join(dir, 'screens', f), join(OUT, 'shots', name), 1440);
      states.push(`shots/${name}`);
    }
  }
  cards.push({ key, round, states, model: meta.model || model, title: meta.title, idea: meta.idea, reference: meta.reference, seeItMove: meta.seeItMove, shots });
}

const CAP = join(ROOT, 'src/content/days/riogrande/captures');
for (const f of ['before-desktop-first', 'before-mobile-first']) {
  if (existsSync(join(CAP, `${f}.webp`))) await cp(join(CAP, `${f}.webp`), join(OUT, 'shots', `${f}.webp`));
}

const repo = (key) => `https://github.com/rolln-ai/elf/tree/${BRANCH}/sites/riogrande/concepts/${key}`;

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
        ${c.seeItMove ? `<p class="idea"><strong>See it move:</strong> ${esc(c.seeItMove)}</p>` : ''}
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
      ${c.states.length ? `<div class="states">${c.states.map((s, i) => `<img src="${s}" width="1440" height="900" loading="lazy" alt="${esc(c.title)}, the signature motion, frame ${i + 1}">`).join('')}</div>` : ''}
    </article>`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Rio Grande Headwaters Restoration Project concepts, Elf Days Day 31</title>
<meta name="description" content="Homepage concepts for the Rio Grande Headwaters Restoration Project, each designed by a different AI model. A review page, not indexed.">
<style>
  :root { --ink:#141213; --paper:#FFFFFF; --line:#DCD6CF; --brand:#005496; --muted:#3B393C; }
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
  <p class="kicker">Elf Days, Day 31, December 31, 2026</p>
  <h1>Rio Grande Headwaters Restoration Project: homepage concepts</h1>
  <p>Each one is a different kind of page, by a different AI model, with its own lead photo, headline line, ground color, and one scroll-driven motion. They are working prototypes of the homepage only, built from the Rio Grande Headwaters Restoration Project's own words, facts, and photos.</p>
  ${(NOTES.intro || []).map((p) => `<p>${p}</p>`).join('\n  ')}
  <p>Live site today: <a href="https://riograndeheadwaters.org/">riograndeheadwaters.org</a>. Brief: <a href="https://github.com/rolln-ai/elf/blob/${BRANCH}/sites/riogrande/docs/brief.md">sites/riogrande/docs/brief.md</a>.</p>
  <div class="before">
    <img class="d" src="shots/before-desktop-first.webp" width="1440" height="900" alt="The current riograndeheadwaters.org homepage at desktop width: a blue title bar and uppercase menu, then the mission sentence beside the arched logo, and a black band with the flood recovery appeal and a small Donate Here button.">
    <img class="m" src="shots/before-mobile-first.webp" width="390" height="844" alt="The current riograndeheadwaters.org homepage on a phone: a blue title bar, a menu icon, the large arched logo, and the start of the mission sentence, with no Donate button and a chat bubble in the corner.">
  </div>
</header>
<main>
${cards.map(card).join('\n')}
</main>
<footer>
  <p>A review page for Haydn. Not indexed. The prototypes are not affiliated with or endorsed by the Rio Grande Headwaters Restoration Project.</p>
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
