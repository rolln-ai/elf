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
/** The ridge as a closed shape, down to the ground. */
export const hillPath = ridgePath + ' L1000 200 L0 200Z';
/** The last stretch of the trail: up the ridge from its right-hand foot to the summit. */
export const CLIMB = RIDGE.filter(([x]) => x >= SUMMIT).reverse();
export const climbPath = 'M' + CLIMB.map(([x, y]) => `${x} ${y}`).join(' L');

/**
 * A hillside between two sections (0 to 100 both ways). The trail comes down
 * one margin to its bottom corner, climbs it to the opposite top corner, and
 * goes on down the other margin: the line rises in the direction of travel.
 */
export const RISE: [number, number][] = [
  [0, 100], [1.5, 86], [8, 81], [18, 78], [27, 71], [36, 67], [45, 59], [54, 55], [62, 48], [70, 43], [77, 35], [85, 31],
  [92, 24], [98.5, 19], [100, 0],
];
export const risePath = 'M' + RISE.map(([x, y]) => `${x} ${y}`).join(' L');
/** Height of the hillside (0 at the top, 100 at the bottom) at x. */
export function riseY(x: number): number {
  for (let i = 1; i < RISE.length; i++) {
    const [x0, y0] = RISE[i - 1];
    const [x1, y1] = RISE[i];
    if (x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  }
  return 0;
}

// Keyframes that keep each marker on its line. They are generated from the
// same points as the paths, so the two cannot drift apart.
const f = (n: number) => +n.toFixed(2);
const span = 1000 - SUMMIT;
const at = (x: number) => f(((1000 - x) / span) * 100);
export const trailKeyframes = [
  // Up a hillside: evenly across, and up by the line's own points.
  '@keyframes trail-cross{' + RISE.map(([x, y]) => `${x}%{transform:translate(${x}%,${y}%)}`).join('') + '}',
  // Up the summit ridge, right to left.
  '@keyframes trail-climb{' + CLIMB.map(([x, y]) => `${at(x)}%{transform:translate(${f(x / 10)}%,${f(y / 2)}%)}`).join('') + '}',
  // The walked route on the ridge: a window that opens from the right-hand foot to the marker.
  '@keyframes trail-climb-open{' + CLIMB.map(([x]) => `${at(x)}%{transform:translateX(${f(x / 10)}%)}`).join('') + '}',
  '@keyframes trail-climb-hold{' + CLIMB.map(([x]) => `${at(x)}%{transform:translateX(${f(-x / 10)}%)}`).join('') + '}',
].join('');
