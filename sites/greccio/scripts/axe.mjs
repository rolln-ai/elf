// axe-core over a list of pages at phone and desktop widths.
//   node scripts/axe.mjs [base-url] [paths.txt | /path/ ...] [--widths 390,1440]
// Exits 1 on any violation at any impact.
import { readFileSync } from 'node:fs';
import { each, input, MISSING } from './lib/browser.mjs';
const run = input([390, 1440]);
run.paths = [...new Set([...run.paths, MISSING])];
const axe = readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
const bad = await each(run, { bypassCSP: true, reducedMotion: 'reduce' }, async (page) => {
  await page.evaluate(axe);
  const r = await page.evaluate(() => window.axe.run(document, { resultTypes: ['violations'] }));
  return r.violations.map((x) => `${x.id} (${x.impact}): ${x.help}: ${x.nodes.map((n) => n.target.join(' ')).slice(0, 4).join(' | ')}`);
});
console.log(bad ? `axe: ${bad} violation(s)` : `axe: no violations on ${run.paths.length} page(s) at ${run.widths.join(' and ')}`);
process.exit(bad ? 1 : 0);
