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
/** The same ridge with ground below the trail's lowest point, for the close of the page. */
export const endPath = fill(RIDGE, 232);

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
 * The trail, up the face of the front ridge to its summit: a long traverse in,
 * from beyond the right-hand edge, two switchbacks, then the last pitch. Each
 * leg is straight and climbs; each turn is a round hairpin (the two legs
 * arrive already apart, so it never comes to a point). It keeps below the
 * crest and above the band's words at every width.
 */
const LEGS: [[number, number], [number, number]][] = [
  [[1000, 192], [505, 152]],
  [[512, 130], [560, 112]],
  [[552, 94], [450, 66]],
];
const TURN = 22;
function unit([ax, ay]: [number, number], [bx, by]: [number, number]): [number, number] {
  const l = Math.hypot(bx - ax, by - ay);
  return [(bx - ax) / l, (by - ay) / l];
}
type Pt = [number, number];
type Seg = Pt[]; // two points for a line, four for a cubic
function trailFrom(legs: typeof LEGS, [sx, sy]: Pt): Seg[] {
  const segs: Seg[] = [[legs[0][0], legs[0][1]]];
  for (let i = 1; i < legs.length; i++) {
    const [, q] = legs[i - 1];
    const [p, n] = legs[i];
    const din = unit(legs[i - 1][0], q);
    const dout = unit(p, n);
    segs.push([q, [f(q[0] + din[0] * TURN), f(q[1] + din[1] * TURN)], [f(p[0] - dout[0] * TURN), f(p[1] - dout[1] * TURN)], p]);
    segs.push([p, n]);
  }
  // The last pitch bends up to the summit.
  const [a, b] = legs[legs.length - 1];
  const dl = unit(a, b);
  segs.push([b, [f(b[0] + dl[0] * 35), f(b[1] + dl[1] * 35)], [sx + 5, sy + 22], [sx + 5, sy + 4]]);
  return segs;
}
const segs = trailFrom(LEGS, SUMMIT);
export const trailPath =
  `M${segs[0][0].join(' ')}` + segs.map((g) => (g.length === 2 ? ` L${g[1].join(' ')}` : ` C${g.slice(1).map((q) => q.join(' ')).join(' ')}`)).join('');

/**
 * The trail's length on screen, as CSS. The box is stretched to the page
 * width and the ridge height, and the line keeps a constant width
 * (non-scaling stroke), so browsers measure its dashes on screen, not in the
 * path's own units. This adds up the stretched pieces with hypot(): x in
 * container units (the box is a size container), y in --ridge-h.
 */
function samples(): Pt[] {
  const out: Pt[] = [segs[0][0]];
  for (const g of segs) {
    if (g.length === 2) out.push(g[1]);
    else {
      const [p0, c1, c2, p3] = g;
      for (let i = 1; i <= 10; i++) {
        const t = i / 10;
        const u = 1 - t;
        out.push([
          u * u * u * p0[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * p3[0],
          u * u * u * p0[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * p3[1],
        ]);
      }
    }
  }
  return out;
}
const pts = samples();
export const trailLength =
  'calc(1.02 * (' +
  pts
    .slice(1)
    .map(([x, y], i) => `hypot(${f(Math.abs(x - pts[i][0]) / 10)}cqw, calc(var(--ridge-h) * ${+(Math.abs(y - pts[i][1]) / 200).toFixed(4)}))`)
    .join(' + ') +
  '))';

/** The band's mask: the smooth front ridge as a data URI. */
export const ridgeMask =
  'url("data:image/svg+xml,' +
  encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1000 200' preserveAspectRatio='none'><path d='${frontPath}'/></svg>`) +
  '")';
