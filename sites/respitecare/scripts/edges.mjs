// Draws the hand-painted brush edges and writes them to src/lib/edges.json.
//
// Every section of the site meets the next on one of these: a ragged dry-brush
// boundary with bristle hairs, broken drag streaks above it, and a few dry gaps
// in the paint (holes, through fill-rule evenodd). Each edge is drawn once from
// a seed, so no two are alike and any of them can be drawn again exactly.
//
// The nine edges of the home page are the approved concept's own paths
// (concepts/opus-alt/index.html), copied as they were. The script that drew
// them wasn't kept, so this one was written to draw more in the same hand.
//
//   node scripts/edges.mjs            write src/lib/edges.json
//   node scripts/edges.mjs --check    fail if the file is out of date
//
// An edge is 1440 x 120 in its own units and is stretched to the page width.
// The paint fills from the ragged line down to the bottom. An edge that points
// down into a photo is the same shape, flipped by the stylesheet. "lift" ranges
// (x from, x to, in 0..1440) make the brush lift off the paper there, so the
// paint thins to a sliver and never lands on a face.
import fs from 'node:fs';

const OUT = 'src/lib/edges.json';

// mulberry32: a small seeded random number generator
const rng = (seed) => () => {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const r1 = (n) => Math.round(n * 10) / 10;

/** One brush edge. reach: how far up the paint goes on average (0..1 of the
 *  height). The line is a plateau with two to four broad swells and dips, the
 *  way one loaded brush stroke rises and falls across the page. */
function draw({ seed, reach = 0.5, rough = 1, lift = [] }) {
  const rand = rng(seed);
  const between = (a, b) => a + (b - a) * rand();
  const H = 120;
  const base = H * (1 - reach);
  // the swells (up) and dips (down) of the stroke
  const shapes = Array.from({ length: Math.round(between(2, 4)) }, () => ({
    c: between(80, 1360), w: between(170, 420), h: between(14, 30) * rough * (rand() < 0.6 ? -1 : 1), skew: between(0.7, 1.4),
  }));
  const waves = Array.from({ length: 3 }, (_, i) => ({ amp: between(1.2, 3.2) * rough / (i + 1) ** 0.5, len: between(60, 200) / (i + 1) ** 0.6, ph: between(0, Math.PI * 2) }));
  const lifted = (x) => {
    let k = 0;
    for (const [a, b] of lift) {
      const ramp = 70;
      if (x > a - ramp && x < b + ramp) k = Math.max(k, x < a ? (x - (a - ramp)) / ramp : x > b ? ((b + ramp) - x) / ramp : 1);
    }
    return k * k * (3 - 2 * k);
  };
  const line = (x) => {
    let y = base;
    for (const s of shapes) {
      const d = (x - s.c) / (x < s.c ? s.w * s.skew : s.w / s.skew);
      if (Math.abs(d) < 1) y += s.h * 0.5 * (1 + Math.cos(Math.PI * d));
    }
    for (const w of waves) y += w.amp * Math.sin((x / w.len) * Math.PI * 2 + w.ph);
    y = Math.min(H - 14, Math.max(14, y));
    const k = lifted(x);
    return y + k * (H - 6 - y);
  };
  const pts = [];
  for (let x = -10; x <= 1450; ) {
    const k = lifted(x);
    const y = line(x) + between(-1.6, 1.6) * rough * (1 - k);
    pts.push([x, y]);
    // a bristle hair: a narrow spike of paint up from the edge
    if (k < 0.1 && rand() < 0.06) {
      pts.push([x + 1, y - between(4, 10) * rough], [x + between(2, 3.2), y - between(0, 1.5)]);
      x += 3;
    }
    x += Math.round(between(4, 7));
  }
  const body = `M-10,122L${pts.map(([x, y]) => `${r1(x)},${r1(y)}`).join('L')}L1450,122Z`;

  // a sliver of paint that follows the line at an offset: a drag streak above
  // the edge (off < 0) or a dry gap inside the paint (off > 0)
  const sliver = (x, len, off, thick) => {
    const n = Math.max(5, Math.round(len / 8));
    const top = [], bot = [];
    const wob = between(0, Math.PI * 2);
    for (let i = 0; i <= n; i++) {
      const t = i / n, xx = x + len * t;
      // tapered at both ends, a little heavier toward the start, like a dragging brush
      const w = Math.sin(Math.PI * t) ** 0.6 * (1.15 - 0.3 * t) * thick;
      const yy = line(xx) + off + Math.sin(t * 3 + wob) * 0.35;
      top.push(`${r1(xx)},${r1(yy - w / 2)}`);
      bot.unshift(`${r1(xx)},${r1(yy + w / 2)}`);
    }
    return `M${top.join('L')}L${bot.join('L')}Z`;
  };
  const clear = (x, len) => { for (let t = 0; t <= 1; t += 0.1) if (lifted(x + len * t) > 0) return false; return true; };
  const extra = [];
  // drag streaks: two to four groups, each a few strands laid one above another
  const groups = Math.round(between(2, 4));
  for (let g = 0, tries = 0; g < groups && tries < 40; tries++) {
    const x0 = between(0, 1250), len0 = between(160, 380);
    if (!clear(x0, len0)) continue;
    const strands = Math.round(between(1, 3.4));
    let off = -between(5, 9);
    let ok = true;
    for (let i = 0; i < strands; i++) {
      const x = x0 + between(-30, 40), len = len0 * between(0.55, 1);
      if (!clear(x, len)) { ok = false; break; }
      // a strand must stay inside the drawing
      let top = Infinity;
      for (let t = 0; t <= 1; t += 0.1) top = Math.min(top, line(x + len * t) + off);
      if (top < 5) break;
      extra.push(sliver(x, len, off, between(1.8, 4.2)));
      off -= between(5, 9);
    }
    if (ok) g++;
  }
  // dry gaps, where the brush ran out inside the paint
  for (let i = 0, tries = 0; i < Math.round(between(2, 4)) && tries < 40; tries++) {
    const x = between(30, 1250), len = between(50, 190), off = between(8, 16);
    if (!clear(x, len)) continue;
    let low = 0;
    for (let t = 0; t <= 1; t += 0.1) low = Math.max(low, line(x + len * t) + off);
    if (low > H - 6) continue;
    extra.push(sliver(x, len, off, between(1, 2)));
    i++;
  }
  return [body, ...extra].join('');
}

// The approved concept's own edges, by name, in page order.
const conceptNames = ['hero', 'care', 'horse', 'volunteer', 'wild', 'enrichment', 'tractor', 'donate', 'footer'];
const html = fs.readFileSync('concepts/opus-alt/index.html', 'utf8');
const conceptPaths = [...html.matchAll(/<path fill-rule="evenodd" d="([^"]+)"/g)].map((m) => m[1]);
if (conceptPaths.length !== conceptNames.length) throw new Error(`edges: expected ${conceptNames.length} paths in the concept, found ${conceptPaths.length}`);

const edges = {};
conceptNames.forEach((n, i) => { edges[`home-${n}`] = { from: 'concept', d: conceptPaths[i] }; });

// New edges for every other page. Seeds are fixed, so the file is the same on
// every run. "up" edges sit at the top of a color band; the stylesheet flips
// "down" edges to point into a photo below a band.
const SPECS = {
  // twelve general edges, used in turn down each page
  ...Object.fromEntries(Array.from({ length: 12 }, (_, i) => [`band-${i + 1}`, { seed: 1201 + i * 37, reach: 0.5 + (i % 4) * 0.04 }])),
  // eight edges that point down into a photo; a little lighter, so less of the photo is covered
  ...Object.fromEntries(Array.from({ length: 8 }, (_, i) => [`photo-${i + 1}`, { seed: 3301 + i * 53, reach: 0.42 + (i % 3) * 0.04, rough: 0.9 }])),
  // title photos, with the brush lifting where a face sits near the bottom of the frame
  'title-1': { seed: 5101, reach: 0.5 },
  'title-2': { seed: 5153, reach: 0.54 },
  'title-3': { seed: 5207, reach: 0.48 },
  'title-4': { seed: 5261, reach: 0.52 },
  'title-5': { seed: 5309, reach: 0.5 },
  'title-6': { seed: 5363, reach: 0.46 },
  // the footer's edge on every inner page
  footer: { seed: 7001, reach: 0.5 },
};
for (const [name, spec] of Object.entries(SPECS)) edges[name] = { from: 'seed', ...spec, d: draw(spec) };

const json = JSON.stringify({ _about: 'Brush edges, drawn by scripts/edges.mjs. Edit that file, then run it; do not edit this one.', edges }, null, 1) + '\n';
if (process.argv.includes('--check')) {
  const now = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
  if (now !== json) { console.error('edges: src/lib/edges.json is out of date. Run node scripts/edges.mjs.'); process.exit(1); }
  console.log(`edges: ${Object.keys(edges).length} edges, up to date`);
} else {
  fs.writeFileSync(OUT, json);
  console.log(`edges: wrote ${Object.keys(edges).length} edges to ${OUT} (${(json.length / 1024).toFixed(0)} KB)`);
}
