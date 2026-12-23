// SVGO, which Astro uses to optimize SVG, still matches CSS selectors after
// pnpm-workspace.yaml moves it to css-select 7 on domutils 4 (security review S6).
// Each case optimizes a small made-up SVG with a plugin that selects by CSS: it
// fails if a selector matches nothing it should, or something it should not.
//   node scripts/check-svgo.mjs
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import path from 'node:path';
const req = createRequire(import.meta.url);
const astro = path.dirname(req.resolve('astro'));
const { optimize } = await import(req.resolve('svgo', { paths: [astro] }));
const svg = '<svg xmlns="http://www.w3.org/2000/svg"><g class="keep"><rect id="a" class="x" fill="red" width="1" height="1"/></g><circle class="y" fill="blue" r="1"/><path d="M0 0" fill="green"/></svg>';
const by = (selector) => optimize(svg, { plugins: [{ name: 'removeAttributesBySelector', params: { selector, attributes: ['fill'] } }] }).data;
let n = 0;
const out1 = by('g.keep > rect.x'); assert.ok(!/fill="red"/.test(out1) && /fill="blue"/.test(out1) && /fill="green"/.test(out1), 'a child selector'); n++;
const out2 = by('[fill="blue"], path'); assert.ok(/fill="red"/.test(out2) && !/fill="blue"/.test(out2) && !/fill="green"/.test(out2), 'a selector list with an attribute'); n++;
const out3 = by('circle:not(.y)'); assert.ok(/fill="blue"/.test(out3), ':not leaves the circle alone'); n++;
const styled = optimize('<svg xmlns="http://www.w3.org/2000/svg"><style>.x{fill:red}</style><rect class="x" width="1" height="1"/></svg>', { plugins: ['inlineStyles'] }).data;
assert.ok(/fill:red|fill="red"/.test(styled) && /<rect[^>]*(style|fill)/.test(styled), 'inlineStyles moves a class rule onto its element'); n++;
const { version } = req(path.join(path.dirname(req.resolve('css-select', { paths: [path.dirname(req.resolve('svgo', { paths: [astro] }))] })), '..', 'package.json'));
console.log(`check-svgo: ${n} selector cases pass with css-select ${version}`);
