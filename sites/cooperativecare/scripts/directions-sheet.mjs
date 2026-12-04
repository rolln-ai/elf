// Historical: this made docs/directions/contact-sheet.jpg from the three theme
// builds at commit b8f5714. The themes are gone now that Union Avenue is the base.
// Contact sheet for the Day 4 directions: the live site beside the three
// directions. Reads the captures made by directions-shots.mjs and adds an
// impact-section crop per build.
//   node scripts/directions-sheet.mjs live=<base> bessemer=<base> union-avenue=<base> mirasol=<base>
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { writeFileSync, mkdirSync } from 'node:fs';
import sharp from 'sharp';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const dir = resolve(import.meta.dirname, '../docs/directions');
const builds = process.argv.slice(2).map((a) => a.split('='));
const titles = { live: ['Live today', 'Cream, navy, aqua. Besley + Figtree'], bessemer: ['1. Bessemer', 'Galvanized gray, mill black, molten. Archivo + IBM Plex Mono'], 'union-avenue': ['2. Union Avenue', 'Brick, limewash, sign gold. Instrument Serif + Ysabeau Office'], mirasol: ['3. Mirasol', 'Marigold, papel, turquoise, chile. Alegreya + Alegreya Sans'] };
const b = await chromium.launch();
for (const [name, base] of builds) {
  mkdirSync(resolve(dir, name), { recursive: true });
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  await p.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 50)); } scrollTo(0, 0); await document.fonts.ready; });
  await p.addStyleTag({ content: '.hd{position:static!important}' });
  await sharp(await p.locator('#impact').screenshot()).jpeg({ quality: 82, mozjpeg: true }).toFile(resolve(dir, name, `${name}-impact-1440.jpg`));
  await ctx.close();
}
const img = (name, file) => `file://${resolve(dir, name, `${name}-${file}.jpg`)}`;
const row = (label, file, cls = '') => `<h2>${label}</h2><div class="row ${cls}">${builds.map(([n]) => `<figure><img src="${img(n, file)}"></figure>`).join('')}</div>`;
const html = `<!doctype html><meta charset="utf-8"><style>
body{margin:0;padding:40px;background:#1b1b1d;color:#f2f2f2;font:16px/1.4 -apple-system,Helvetica,Arial,sans-serif;width:${builds.length * 740 + 80 - 20}px;box-sizing:border-box}
h1{font-size:30px;margin:0 0 6px}p{margin:0 0 28px;color:#b9b9bf}
h2{font-size:14px;letter-spacing:.08em;text-transform:uppercase;color:#b9b9bf;margin:36px 0 12px}
.row{display:grid;grid-template-columns:repeat(${builds.length},720px);gap:20px;align-items:start}
.head figure{background:none}.head b{display:block;font-size:22px}.head span{color:#b9b9bf;font-size:14px}
figure{margin:0;background:#000}img{display:block;width:100%}
.phones figure{display:grid;grid-template-columns:1fr 1fr;gap:10px;background:none}
</style><h1>Pueblo Cooperative Care Center: three directions</h1><p>Elf Day 4, Dec 4 2026. Same pages, same PCCC photos and words. Captured from local builds of branch t3/day-04-ccc-directions.</p>
<div class="row head">${builds.map(([n]) => `<figure><b>${titles[n][0]}</b><span>${titles[n][1]}</span></figure>`).join('')}</div>
${row('Home, 1440, first screen', 'home-1440-first')}
${row('Home, 1440, impact section', 'impact-1440')}
${row('Give, 1440, first screen', 'give-1440-first')}
<h2>Home and Give, 390, first screen</h2><div class="row phones">${builds.map(([n]) => `<figure><img src="${img(n, 'home-390-first')}"><img src="${img(n, 'give-390-first')}"></figure>`).join('')}</div>`;
const tmp = resolve(dir, '.sheet.html'); writeFileSync(tmp, html);
const p = await b.newPage({ viewport: { width: builds.length * 740 + 60, height: 1000 } });
await p.goto('file://' + tmp); await p.waitForLoadState('networkidle');
await sharp(await p.screenshot({ fullPage: true })).jpeg({ quality: 84, mozjpeg: true }).toFile(resolve(dir, 'contact-sheet.jpg'));
await b.close();
(await import('node:fs')).unlinkSync(tmp);
console.log('wrote docs/directions/contact-sheet.jpg');
