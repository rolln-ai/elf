// The range (docs/climb/art-direction.md, v4): the logo's mountain as three
// layered ridges in the site's greens, with one fine trail drawn up the
// front one. Pure CSS motion; these are the shapes it is drawn from.
//
// Every shape is in one coordinate box, 1000 wide. The front ridge (the
// mountain band's top edge) runs from y 0 to 200; the ranges behind it rise
// into negative y. The box is stretched to the page width and to the band's
// ridge height, so the shapes line up with the band's mask at every width.
export const range = {
  /** false removes the back ridges, the trail and the closing ridge; the band keeps its own edge. */
  enabled: true,
};

/** The logo's ridgeline, traced from their icon file (viewBox 0 0 1000 200). */
export const RIDGE: [number, number][] = [
  [0, 111], [23, 81], [47, 62], [70, 51], [93, 42], [116, 36], [140, 40], [163, 55], [186, 55], [209, 42], [233, 35],
  [256, 33], [279, 32], [302, 23], [326, 16], [349, 11], [372, 10], [395, 14], [419, 20], [442, 29], [465, 37],
  [488, 43], [512, 48], [535, 54], [558, 60], [581, 73], [605, 81], [628, 85], [651, 88], [674, 93], [698, 105],
  [721, 120], [744, 124], [767, 126], [791, 128], [814, 130], [837, 133], [860, 140], [884, 150], [907, 158],
  [930, 161], [953, 165], [977, 168], [1000, 170],
];
export const SUMMIT: [number, number] = [372, 10];

const f = (n: number) => +n.toFixed(1);

/** Height of the logo's ridge at x (linear between traced points; clamped at the ends). */
export function ridgeY(x: number): number {
  if (x <= 0) return RIDGE[0][1];
  for (let i = 1; i < RIDGE.length; i++) {
    const [x0, y0] = RIDGE[i - 1];
    const [x1, y1] = RIDGE[i];
    if (x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  }
  return RIDGE[RIDGE.length - 1][1];
}

/**
 * A smooth curve through the points (Catmull-Rom as cubic Béziers), so the
 * traced polyline has no visible facets when it is stretched to 1440 px.
 */
export function smooth(pts: [number, number][]): string {
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

/** A ridge as a filled shape, closed down to the bottom of the box. */
const fill = (pts: [number, number][], bottom: number) => `${smooth(pts)} L1000 ${bottom} L0 ${bottom}Z`;

/** The front ridge: the band's own top edge. */
export const frontPath = fill(RIDGE, 200);

// The ranges behind are the same mountain, seen again further off: the
// middle one mirrored, its peak to the right of the band's; the far one wider
// and higher, its peak between the two, like the big mountain behind the
// foothills. Sampled every 20 units along x so each is smooth at any width.
const xs = Array.from({ length: 51 }, (_, i) => i * 20);
export const MID: [number, number][] = xs.map((x) => [x, ridgeY(1060 - x) * 0.85 - 24]);
export const FAR: [number, number][] = xs.map((x) => [x, ridgeY(SUMMIT[0] + (x - 520) / 1.3) - 92]);
export const midPath = fill(MID, 320);
export const farPath = fill(FAR, 320);

/**
 * The trail, up the face of the band to its summit. It is drawn in its own
 * box at true proportions (never stretched), anchored so it ends 6 px below
 * the summit, and sized from the width of the screen.
 *
 * Three legs that shorten as they climb (about 100%, 62% and 38% of the
 * box), each bowed a little, joined by round hairpins. It comes up from the
 * left, under the gentle shoulder, where the crest is shallow.
 *
 * It is shown from 1100 px, where the band's face is deep enough. Below that
 * the band's words sit 60 to 100 px under the summit, two hairpins of 10 px
 * or more leave the legs no room to climb, and the drawing became a ribbon,
 * so narrower screens have the ranges alone.
 * Units: the first leg is 420 long. x is measured from the summit, y down
 * from the trail's end.
 */
type Pt = [number, number];
type Leg = [number, number, number, number];
type Shape = { legs: Leg[]; r: number; sag: number[] };
const TRAIL: Shape = { legs: [[-320, 140, 100, 112], [100, 86, -160, 58], [-160, 32, 0, 0]], r: 13, sag: [-7, 7, 6] };

/** Cubic pieces: each leg bowed by `sag` (positive bows down), each turn a round hairpin of radius r. */
function pieces({ legs, r, sag }: Shape): Pt[][] {
  const bowed = legs.map(([x0, y0, x1, y1], i): Pt[] => {
    const dx = x1 - x0;
    const dy = y1 - y0;
    const len = Math.hypot(dx, dy);
    const [nx, ny] = [-dy / len, dx / len];
    const k = (ny > 0 ? 1 : -1) * sag[i] * (4 / 3);
    return [[x0, y0], [x0 + dx / 3 + nx * k, y0 + dy / 3 + ny * k], [x0 + (2 * dx) / 3 + nx * k, y0 + (2 * dy) / 3 + ny * k], [x1, y1]];
  });
  const unit = ([ax, ay]: Pt, [bx, by]: Pt): Pt => {
    const l = Math.hypot(bx - ax, by - ay);
    return [(bx - ax) / l, (by - ay) / l];
  };
  const out: Pt[][] = [];
  const h = (4 * r) / 3;
  bowed.forEach((g, i) => {
    out.push(g);
    const next = bowed[i + 1];
    if (!next) return;
    // The turn leaves along the leg's own end tangent and joins the next along its start tangent: no kinks.
    const din = unit(g[2], g[3]);
    const dout = unit(next[0], next[1]);
    const [a, b] = [g[3], next[0]];
    out.push([a, [a[0] + din[0] * h, a[1] + din[1] * h], [b[0] - dout[0] * h, b[1] - dout[1] * h], b]);
  });
  return out;
}
const at = (g: Pt[], t: number): Pt => {
  const u = 1 - t;
  return [0, 1].map((j) => u * u * u * g[0][j] + 3 * u * u * t * g[1][j] + 3 * u * t * t * g[2][j] + t * t * t * g[3][j]) as Pt;
};
export type Trail = { d: string; viewBox: string; /** box width and height, and the end point, per 420 units */ w: number; h: number; ex: number; ey: number; /** path length per 420 units */ len: number };
function trail(shape: Shape): Trail {
  const gs = pieces(shape);
  const pts = gs.flatMap((g) => Array.from({ length: 33 }, (_, i) => at(g, i / 32)));
  let len = 0;
  for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const pad = 4;
  const x0 = Math.min(...pts.map((p) => p[0])) - pad;
  const y0 = Math.min(...pts.map((p) => p[1])) - pad;
  const x1 = Math.max(...pts.map((p) => p[0])) + pad;
  const y1 = Math.max(...pts.map((p) => p[1])) + pad;
  const d = `M${gs[0][0].map(f).join(' ')}` + gs.map((g) => ` C${g.slice(1).map((q) => q.map(f).join(' ')).join(' ')}`).join('');
  return { d, viewBox: `${f(x0)} ${f(y0)} ${f(x1 - x0)} ${f(y1 - y0)}`, w: (x1 - x0) / 420, h: (y1 - y0) / 420, ex: -x0 / 420, ey: -y0 / 420, len: len / 420 };
}
export const trailShape = trail(TRAIL);

/** The band's mask: the smooth front ridge as a data URI. */
export const ridgeMask =
  'url("data:image/svg+xml,' +
  encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1000 200' preserveAspectRatio='none'><path d='${frontPath}'/></svg>`) +
  '")';
