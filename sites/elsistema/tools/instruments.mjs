// Draws the four string instruments ESC students choose from, at true relative
// size (units are centimeters), into src/drawings/. From Opus's concept
// ("Bigger Than They Are"). The stage is black, as the shirt is, so what is
// black in ESC's logo turns white, the way ESC prints it on the shirts: the neck, pegs, and
// scroll, and a line around each body. Every body keeps its color from the logo.
//   node tools/instruments.mjs
import fs from 'node:fs';
const OUT = new URL('../src/drawings/', import.meta.url);
// Approximate full-size dimensions in cm (body length, bout widths,
// neck from body to nut, pegbox and scroll, endpin showing).
const instruments = {
  violin: { body: 35.5, ub: 16.8, cb: 11.0, lb: 20.6, neck: 13, head: 10.5, end: 0, fill: 'c', shoulder: 0 },
  viola:  { body: 40.6, ub: 19.2, cb: 13.0, lb: 23.6, neck: 15, head: 11.5, end: 0, fill: 'g', shoulder: 0 },
  cello:  { body: 75.5, ub: 34.5, cb: 23.5, lb: 44.0, neck: 28, head: 20, end: 9, fill: 't', shoulder: 0 },
  bass:   { body: 106,  ub: 49,   cb: 36,   lb: 64,   neck: 42, head: 25, end: 12, fill: 'i', shoulder: 1 },
};

const f = (n) => +n.toFixed(2);
function bodyPath({ body: L, ub, cb, lb, shoulder }) {
  const u = ub / 2, c = cb / 2, w = lb / 2;
  // Right half, top to bottom, as cubic segments [c1, c2, end].
  const segs = [];
  if (shoulder) {
    segs.push([[0.28 * u, 0], [0.8 * u, 0.07 * L], [u, 0.27 * L]]);
    segs.push([[1.02 * u, 0.32 * L], [0.97 * u, 0.36 * L], [0.94 * u, 0.385 * L]]);
  } else {
    segs.push([[0.55 * u, 0], [u, 0.04 * L], [u, 0.2 * L]]);
    segs.push([[u, 0.29 * L], [0.98 * u, 0.345 * L], [0.95 * u, 0.375 * L]]);
  }
  segs.push([[1.06 * c, 0.39 * L], [c, 0.425 * L], [c, 0.49 * L]]);
  segs.push([[c, 0.555 * L], [1.05 * c, 0.59 * L], [0.93 * w, 0.605 * L]]);
  segs.push([[0.995 * w, 0.635 * L], [w, 0.69 * L], [w, 0.78 * L]]);
  segs.push([[w, 0.93 * L], [0.55 * w, L], [0, L]]);
  let d = 'M0 0';
  for (const [a, b, e] of segs) d += ` C${f(a[0])} ${f(a[1])} ${f(b[0])} ${f(b[1])} ${f(e[0])} ${f(e[1])}`;
  // Left half: mirror, reversed.
  const pts = [[0, 0], ...segs.map((s) => s[2])];
  for (let i = segs.length - 1; i >= 0; i--) {
    const [a, b] = segs[i];
    const start = pts[i];
    d += ` C${f(-b[0])} ${f(b[1])} ${f(-a[0])} ${f(a[1])} ${f(-start[0])} ${f(start[1])}`;
  }
  return d + 'Z';
}

function fHole(x, L, s, pale) {
  const y1 = 0.46 * L, y2 = 0.67 * L, dir = Math.sign(x);
  const d = `M${f(x - dir * 0.02 * L)} ${f(y1)} C${f(x + dir * 0.05 * L)} ${f(y1 + 0.06 * L)} ${f(x - dir * 0.05 * L)} ${f(y2 - 0.06 * L)} ${f(x + dir * 0.02 * L)} ${f(y2)}`;
  return `<path d="${d}" class="cut${pale}" stroke-width="${f(s)}" stroke-linecap="round"/>` +
    `<circle cx="${f(x - dir * 0.02 * L)}" cy="${f(y1)}" r="${f(s * 1.1)}" class="hole${pale}"/>` +
    `<circle cx="${f(x + dir * 0.02 * L)}" cy="${f(y2)}" r="${f(s * 1.1)}" class="hole${pale}"/>`;
}

for (const [name, p] of Object.entries(instruments)) {
  const L = p.body;
  const nut = 0.22 * p.ub;          // fingerboard width at the nut
  const fbEnd = 0.3 * p.ub;         // fingerboard width at its end
  const top = -(p.neck + p.head);
  const bottom = L + p.end;
  const half = p.lb / 2 + 1;
  const W = half * 2, H = bottom - top;
  const s = L * 0.012;              // detail stroke
  const parts = [];
  // Body
  parts.push(`<path d="${bodyPath(p)}" class="body ${p.fill}"/>`);
  // f-holes and bridge (cut out of the body)
  const pale = p.fill === 'i' ? ' pale' : ''; // black marks would be lost on indigo
  parts.push(fHole(0.21 * p.lb, L, s, pale), fHole(-0.21 * p.lb, L, s, pale));
  parts.push(`<rect x="${f(-0.2 * p.lb)}" y="${f(0.575 * L)}" width="${f(0.4 * p.lb)}" height="${f(s * 1.6)}" rx="${f(s * 0.6)}" class="hole${pale}"/>`);
  // Tailpiece
  const tpTop = 0.66 * L, tpBot = 0.94 * L;
  parts.push(`<path d="M${f(-0.075 * p.lb)} ${f(tpTop)} L${f(0.075 * p.lb)} ${f(tpTop)} L${f(0.045 * p.lb)} ${f(tpBot)} Q0 ${f(tpBot + 0.01 * L)} ${f(-0.045 * p.lb)} ${f(tpBot)} Z" class="neck"/>`);
  // Neck and fingerboard
  parts.push(`<path d="M${f(-nut / 2)} ${f(-p.neck)} L${f(nut / 2)} ${f(-p.neck)} L${f(fbEnd / 2)} ${f(0.45 * L)} L${f(-fbEnd / 2)} ${f(0.45 * L)} Z" class="neck"/>`);
  // Strings
  for (let i = 0; i < 4; i++) {
    const t = (i - 1.5) / 1.5;
    parts.push(`<line x1="${f(t * nut * 0.36)}" y1="${f(-p.neck)}" x2="${f(t * 0.05 * p.lb)}" y2="${f(tpTop)}" class="string" stroke-width="${f(s * 0.32)}"/>`);
  }
  // Pegbox, pegs, and scroll
  const pbTop = -p.neck - p.head * 0.62;
  parts.push(`<path d="M${f(-nut / 2)} ${f(-p.neck)} L${f(nut / 2)} ${f(-p.neck)} L${f(nut * 0.36)} ${f(pbTop)} L${f(-nut * 0.36)} ${f(pbTop)} Z" class="neck"/>`);
  const pegLen = nut * 0.95, knobW = nut * 0.42, knobH = p.head * 0.1;
  [0.18, 0.36, 0.54, 0.72].forEach((t, i) => {
    const y = -p.neck - p.head * 0.62 * (1 - t) - p.head * 0.02;
    const dir = i % 2 ? 1 : -1;
    const x2 = dir * pegLen;
    parts.push(`<line x1="0" y1="${f(y)}" x2="${f(x2)}" y2="${f(y)}" class="peg" stroke-width="${f(knobH * 0.42)}"/>`);
    parts.push(`<rect x="${f(dir > 0 ? x2 : x2 - knobW)}" y="${f(y - knobH / 2)}" width="${f(knobW)}" height="${f(knobH)}" rx="${f(knobH * 0.45)}" class="neck"/>`);
  });
  const sr = p.head * 0.2;
  parts.push(`<ellipse cx="0" cy="${f(top + sr * 1.05)}" rx="${f(Math.max(nut * 0.55, sr * 0.8))}" ry="${f(sr * 1.05)}" class="neck"/>`);
  parts.push(`<circle cx="${f(sr * 0.18)}" cy="${f(top + sr * 1.15)}" r="${f(sr * 0.2)}" class="hole"/>`);
  // Endpin
  if (p.end) {
    parts.push(`<rect x="${f(-0.012 * p.lb)}" y="${f(L - 0.5)}" width="${f(0.024 * p.lb)}" height="${f(p.end + 0.5)}" class="neck"/>`);
    parts.push(`<rect x="${f(-0.04 * p.lb)}" y="${f(L - 0.5)}" width="${f(0.08 * p.lb)}" height="${f(p.end * 0.25)}" rx="${f(p.end * 0.08)}" class="neck"/>`);
  }
  const svg = `<svg viewBox="${f(-half)} ${f(top)} ${f(W)} ${f(H)}" aria-hidden="true" focusable="false">${parts.join('')}</svg>\n`;
  fs.writeFileSync(new URL(`${name}.svg`, OUT), svg);
  console.log(name, 'width', f(W), 'height', f(H));
}
