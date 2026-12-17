// Draws the hand-painted strokes from the ESC T-shirt as inline SVG, into
// src/drawings/. From Fable's concept ("Three Hundred Strokes"), with the same
// seed, so the drawings are the same ones.
//   node tools/strokes.mjs          write the drawings
//   node tools/strokes.mjs --check  stop if the saved ones differ (pnpm build)
// It throws unless each drawing of the 300 has exactly 300 strokes.
import fs from 'node:fs';
const OUT = new URL('../src/drawings/', import.meta.url);
let seed = 17;
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const j = (n) => (rnd() - 0.5) * 2 * n;
let near = Infinity; // the closest any stroke of the last drawing comes to its center
let dp = 1; // decimals kept in the paths: none for the big drawings
const f = (n) => Number(n.toFixed(dp));

// One dab of paint: a soft, uneven shape a little heavier at the outer end, like the shirt print.
function dab(x, y, a, len, wid) {
  const c = Math.cos(a), s = Math.sin(a), h = len / 2, w = wid / 2;
  const pts = [[-h, -w * 0.5], [-h * 0.1, -w * 1.05], [h * 0.95, -w * 1.05], [h * 1.12, w * 0.15], [h * 0.8, w * 1.1], [-h * 0.2, w * 1.0], [-h * 1.08, w * 0.6]]
    .map(([u, v]) => [u + j(len * 0.07), v + j(wid * 0.13)])
    .map(([u, v]) => [x + u * c - v * s, y + u * s + v * c]);
  for (const p of pts) near = Math.min(near, Math.hypot(p[0] - 600, p[1] - 600));
  const mid = (p, q) => [f((p[0] + q[0]) / 2), f((p[1] + q[1]) / 2)], n = pts.length;
  const rel = (p, o) => `${f(p[0] - o[0])} ${f(p[1] - o[1])}`;
  let at = mid(pts[n - 1], pts[0]), d = `M${at[0]} ${at[1]}`;
  pts.forEach((p, i) => { const to = mid(p, pts[(i + 1) % n]); d += `q${rel(p, at)} ${rel(to, at)}`; at = to; });
  return d.replace(/ -/g, '-') + 'z';
}
// A ring of n dabs on an ellipse, pointing away from the center.
function ring({ cx, cy, rx, ry, n, len, wid, keep = () => true, phase = 0 }) {
  const per = [], N = 2000; let L = 0;
  for (let i = 0; i <= N; i++) { const t = (i / N) * 2 * Math.PI; if (i) L += Math.hypot(rx * (Math.cos(t) - Math.cos(t - 2 * Math.PI / N)), ry * (Math.sin(t) - Math.sin(t - 2 * Math.PI / N))); per.push([t, L]); }
  const out = [];
  for (let k = 0; k < n; k++) {
    const target = (((k + phase + j(0.14)) / n + 1) % 1) * L;
    const t = per.find((p) => p[1] >= target)[0];
    const x = cx + rx * Math.cos(t) + j(len * 0.12), y = cy + ry * Math.sin(t) + j(len * 0.12);
    if (!keep(x, y)) continue;
    const a = Math.atan2(Math.sin(t) / ry, Math.cos(t) / rx) + j(0.12);
    out.push(dab(x, y, a, len * (0.82 + rnd() * 0.36), wid * (0.8 + rnd() * 0.4)));
  }
  return out;
}

// 1. Hero: rings that leave the kids' shirts. Units: the kids' photo is 1000 wide.
// Fable's first-screen burst is still drawn so the random strokes after it stay the same, but it is no longer written: the home page opens on the violinist and her own burst (4, below).
let hero = ''; dp = 0;
for (let k = 0; k < 15; k++) {
  const r = 372 + k * 62, n = Math.round((2 * Math.PI * r) / 40);
  const color = k < 2 ? 't' : k < 6 ? 'g' : k < 11 ? 'c' : 'i';
  const d = ring({ cx: 500, cy: 470, rx: r, ry: r, n, len: 46, wid: 21, phase: k * 0.5, keep: (x, y) => y < 585 - Math.max(0, k - 1) * 4 && x > -800 && x < 1800 && y > -420 && !(x > -22 && x < 1022 && y > 330) });
  hero += `<path class="${color}" d="${d.join('')}"/>`;
}
hero = `<svg viewBox="-700 0 2400 600" aria-hidden="true" focusable="false">${hero}</svg>`;

// 2. Exactly 300 strokes, for "over 300 students". Two drawings: wide, and round like the shirt.
function three(name, vb, spec, total, len, wid) {
  const c = spec.map(([rx, ry]) => Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry))));
  const sum = c.reduce((a, b) => a + b, 0); const n = c.map((x) => Math.round((x / sum) * total)); n[n.length - 1] += total - n.reduce((a, b) => a + b, 0);
  let i = 0, lit = '';
  spec.forEach(([rx, ry, col], k) => {
    const d = ring({ cx: 0, cy: 0, rx, ry, n: n[k], len, wid, phase: k * 0.5 });
    // inside a ring the strokes light in a scattered order, so it fills like seats, not like a dial
    const order = d.map((_, q) => q).sort(() => rnd() - 0.5);
    d.forEach((p, q) => { lit += `<path class="${col}" style="--i:${i + order[q]}" d="${p}"/>`; });
    i += d.length;
  });
  if (i !== total) throw new Error(name + ' ' + i);
  return `<svg class="${name}" viewBox="${vb}" aria-hidden="true" focusable="false"><g class="lit">${lit}</g></svg>`;
}
dp = 0;
// The wide ring is still drawn so the strokes after it stay the same, but it is no longer written: the home page shows the 300 as seating (5, below), and the round one is the 404 page's.
three('wide', '-720 -490 1440 980', [[424, 212, 't'], [476, 260, 't'], [528, 308, 'g'], [580, 356, 'g'], [632, 404, 'c'], [684, 452, 'c']], 300, 42, 23);
dp = 1;
const round = three('round', '-180 -180 360 360', [[70, 70, 't'], [87, 87, 't'], [104, 104, 'g'], [121, 121, 'g'], [138, 138, 'c'], [155, 155, 'c'], [171, 171, 'c']], 300, 14, 7.4);

// 3. Early childhood: a small first burst around the paper-violin photo. The photo
// is 504 by 630 in these units, with corners rounded to 91, and no stroke may
// touch it (.girl in global.css sets the same sizes).
const PHOTO = { w: 504, h: 630, r: 91 };
const corner = Math.hypot(PHOTO.w / 2 - PHOTO.r, PHOTO.h / 2 - PHOTO.r) + PHOTO.r;
let first = ''; dp = 0; near = Infinity;
for (let k = 0; k < 4; k++) { const r = 407 + k * 51; first += `<path class="${k < 2 ? 'w' : k < 3 ? 'g' : 'c'}" d="${ring({ cx: 600, cy: 600, rx: r, ry: r, n: Math.round((2 * Math.PI * r) / 42), len: 45, wid: 22, phase: k * 0.5 }).join('')}"/>`; }
if (near < corner + 4) throw new Error(`burst-first: a stroke comes within ${near.toFixed(1)} of the center, and the photo's corners reach ${corner.toFixed(1)}`);
first = `<svg viewBox="0 0 1200 1200" aria-hidden="true" focusable="false">${first}</svg>`;

// 4. The first screen: the shirt's burst behind the young violinist, ring on ring
// from teal to gold to crimson, as in GPT's concept, in the shirt's own dabs. It
// is drawn last, so the drawings before it keep their strokes.
let player = ''; dp = 0;
for (let k = 0; k < 9; k++) { const r = 150 + k * 54; player += `<path class="${k < 3 ? 't' : k < 6 ? 'g' : 'c'}" d="${ring({ cx: 600, cy: 600, rx: r, ry: r, n: Math.round((2 * Math.PI * r) / 46), len: 48, wid: 23, phase: k * 0.5 }).join('')}"/>`; }
player = `<svg viewBox="0 0 1200 1200" aria-hidden="true" focusable="false">${player}</svg>`;

// 5. The 300 again, for the home page: rows of orchestra seating, a half circle that
// opens downward over the real orchestra. Wide screens show one and phones the
// other, and each has exactly 300. Drawn after the rest, for the same reason.
function seats(name, vb, rows, len, wid) {
  const sum = rows.reduce((a, [rx, ry]) => a + rx + ry, 0), n = rows.map(([rx, ry]) => Math.round(((rx + ry) / sum) * 300));
  n[n.length - 1] += 300 - n.reduce((a, b) => a + b, 0);
  let i = 0, lit = '';
  rows.forEach(([rx, ry, col], k) => {
    const per = [0], N = 1000, at = (q) => [rx * Math.cos(Math.PI * (1 + q / N)), ry * Math.sin(Math.PI * (1 + q / N))];
    for (let q = 1; q <= N; q++) { const [a, b] = [at(q - 1), at(q)]; per.push(per[q - 1] + Math.hypot(a[0] - b[0], a[1] - b[1])); }
    const d = Array.from({ length: n[k] }, (_, s) => {
      const want = ((s + 0.5 + j(0.1)) / n[k]) * per[N], q = per.findIndex((x) => x >= want), [x, y] = at(q), t = Math.PI * (1 + q / N);
      return dab(x + j(len * 0.08), y + j(len * 0.08), Math.atan2(Math.sin(t) / ry, Math.cos(t) / rx) + j(0.1), len * (0.84 + rnd() * 0.32), wid * (0.82 + rnd() * 0.36));
    });
    const order = d.map((_, q) => q).sort(() => rnd() - 0.5);
    d.forEach((p, q) => { lit += `<path class="${col}" style="--i:${i + order[q]}" d="${p}"/>`; });
    i += d.length;
  });
  if (i !== 300) throw new Error(`${name} ${i}`);
  return `<svg class="${name}" viewBox="${vb}" aria-hidden="true" focusable="false"><g class="lit">${lit}</g></svg>`;
}
const COLORS = ['t', 't', 'g', 'g', 'c', 'c', 'c'];
dp = 0;
seats('wide', '-720 -612 1440 630', COLORS.map((c, k) => [400 + k * 48, 296 + k * 48, c]), 38, 20);
dp = 1;
seats('tall', '-180 -180 360 186', COLORS.map((c, k) => [72 + k * 16.2, 72 + k * 16.2, c]), 11.4, 5.6);

// 6. The 300 as the seats of a concert hall, for the home page: shallow rows with two
// aisles. Every row mixes the shirt's colors the way seats fill, and no three
// neighbors match, so it never draws the first screen's rings (or a rainbow). The
// half circles above are still drawn, so the strokes here stay the same, but they
// are no longer written. Each drawing has exactly 300.
function hall(name, vb, { first, step, rows, cy, half, aisle, gap, len, wid }) {
  const r = Array.from({ length: rows }, (_, k) => first + k * step), sum = r.reduce((a, b) => a + b, 0), n = r.map((x) => Math.round((x / sum) * 300));
  n[rows - 1] += 300 - n.reduce((a, b) => a + b, 0);
  let i = 0, lit = '';
  r.forEach((R, k) => {
    const g = gap / 2 / R, blocks = [[-half, -aisle - g], [-aisle + g, aisle - g], [aisle + g, half]], sides = Math.round((n[k] * (blocks[0][1] - blocks[0][0])) / (2 * (half - aisle - g) + 2 * (aisle - g)));
    const d = [], color = [];
    blocks.forEach(([from, to], b) => {
      const m = b === 1 ? n[k] - 2 * sides : sides;
      for (let s = 0; s < m; s++) {
        const t = from + ((to - from) * (s + 0.5 + j(0.1))) / m, x = R * Math.sin(t), y = cy - R * Math.cos(t);
        d.push(dab(x + j(len * 0.07), y + j(len * 0.07), Math.atan2(y - cy, x) + j(0.1), len * (0.84 + rnd() * 0.32), wid * (0.82 + rnd() * 0.36)));
        let c; do { const q = rnd(); c = q < 0.5 ? 'c' : q < 0.79 ? 'g' : 't'; } while (c === color.at(-1) && c === color.at(-2));
        color.push(c);
      }
    });
    const order = d.map((_, q) => q).sort(() => rnd() - 0.5);
    d.forEach((p, q) => { lit += `<path class="${color[q]}" style="--i:${i + order[q]}" d="${p}"/>`; });
    i += d.length;
  });
  if (i !== 300) throw new Error(`${name} ${i}`);
  return `<svg class="${name}" viewBox="${vb}" aria-hidden="true" focusable="false"><g class="lit">${lit}</g></svg>`;
}
dp = 0;
const hallWide = hall('wide', '-700 0 1400 486', { first: 860, step: 50, rows: 7, cy: 1182, half: 0.62, aisle: 0.205, gap: 58, len: 36, wid: 20 });
dp = 1;
const hallTall = hall('tall', '-180 0 360 212', { first: 330, step: 15.5, rows: 12, cy: 509, half: 0.355, aisle: 0.12, gap: 19, len: 11.4, wid: 6 });

// The two still bursts are picture files of their own, so a browser can keep them, with their colors inside.
const still = (svg) => svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace(' aria-hidden="true" focusable="false">', '><style>.t{fill:#86bbb3}.g{fill:#dfa837}.c{fill:#bf2a3e}.i{fill:#3e4989}.w{fill:#fff}</style>');
const files = { 'hall-wide': hallWide, 'hall-tall': hallTall, 'three-round': round, 'burst-first': still(first), 'burst-player': still(player) };
const check = process.argv.includes('--check');
for (const [name, svg] of Object.entries(files)) {
  const file = new URL(`${name}.svg`, OUT), text = svg + '\n';
  if (check) { if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== text) { console.error(`strokes: src/drawings/${name}.svg is not the drawing this script makes. Run node tools/strokes.mjs.`); process.exit(1); } }
  else fs.writeFileSync(file, text);
}
for (const [name, svg] of [['hall-wide', hallWide], ['hall-tall', hallTall], ['three-round', round]]) if (svg.match(/<path/g).length !== 300) throw new Error(`${name}: not 300 strokes`);
console.log(`strokes: 300 in each of the three drawings of the 300${check ? ', as saved' : ', written'}`);
