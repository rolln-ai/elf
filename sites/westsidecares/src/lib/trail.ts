// The trail (docs/climb/art-direction.md, v3): one line that goes down the
// whole home page with the reader and ends on the logo's summit above the
// footer. Pure CSS; these are the shapes it is drawn from.
export const trail = {
  /** false removes the trail and the summit from the home page. */
  enabled: true,
};

/** The logo's ridgeline, as traced for the band's mask in MountainBand.astro (viewBox 0 0 1000 200). */
export const RIDGE: [number, number][] = [
  [0, 111], [23, 81], [47, 62], [70, 51], [93, 42], [116, 36], [140, 40], [163, 55], [186, 55], [209, 42], [233, 35],
  [256, 33], [279, 32], [302, 23], [326, 16], [349, 11], [372, 10], [395, 14], [419, 20], [442, 29], [465, 37],
  [488, 43], [512, 48], [535, 54], [558, 60], [581, 73], [605, 81], [628, 85], [651, 88], [674, 93], [698, 105],
  [721, 120], [744, 124], [767, 126], [791, 128], [814, 130], [837, 133], [860, 140], [884, 150], [907, 158],
  [930, 161], [953, 165], [977, 168], [1000, 170],
];
export const SUMMIT = 372;
export const ridgePath = 'M' + RIDGE.map(([x, y]) => `${x} ${y}`).join(' L');
/** The last stretch of the trail: up the ridge from its right-hand foot to the summit. */
export const CLIMB = RIDGE.filter(([x]) => x >= SUMMIT).reverse();
export const climbPath = 'M' + CLIMB.map(([x, y]) => `${x} ${y}`).join(' L');

/** A hillside between two sections, from the top corner on one side to the bottom corner on the other (0 to 100 both ways). It only ever goes down, so the marker can ride it at scroll position. */
export const SLOPE: [number, number][] = [
  [0, 0], [1.5, 14], [8, 19], [18, 22], [27, 29], [36, 33], [45, 41], [54, 45], [62, 52], [70, 57], [77, 65], [85, 69],
  [92, 76], [98.5, 81], [100, 100],
];
export const slopePath = 'M' + SLOPE.map(([x, y]) => `${x} ${y}`).join(' L');
/** Height of the slope (0 to 100) at x. */
export function slopeY(x: number): number {
  for (let i = 1; i < SLOPE.length; i++) {
    const [x0, y0] = SLOPE[i - 1];
    const [x1, y1] = SLOPE[i];
    if (x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  }
  return 100;
}

// Keyframes that keep each marker on its line. They are generated from the
// same points as the paths, so the two cannot drift apart.
const f = (n: number) => +n.toFixed(2);
const span = 1000 - SUMMIT;
export const trailKeyframes = [
  // Across a hillside: the marker's height is the scroll position itself (it is sticky); this is its x.
  '@keyframes trail-cross{' + SLOPE.map(([x, y]) => `${y}%{transform:translateX(${x}%)}`).join('') + '}',
  // Up the summit ridge, right to left.
  '@keyframes trail-climb{' + CLIMB.map(([x, y]) => `${f(((1000 - x) / span) * 100)}%{transform:translate(${f(x / 10)}%,${f(y / 2)}%)}`).join('') + '}',
  // The walked line on the ridge: a window that opens from the right-hand foot to the marker.
  '@keyframes trail-climb-open{' + CLIMB.map(([x]) => `${f(((1000 - x) / span) * 100)}%{transform:translateX(${f(x / 10)}%)}`).join('') + '}',
  '@keyframes trail-climb-hold{' + CLIMB.map(([x]) => `${f(((1000 - x) / span) * 100)}%{transform:translateX(calc(${f(-x / 10)}% - ${f(x / 250)}px))}`).join('') + '}',
].join('');
