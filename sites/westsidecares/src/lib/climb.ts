// The climb (docs/climb/art-direction.md): two walkers go up the logo's
// ridgeline to the hours. One flag turns it off; one turns the motion off.
export const climb = {
  /** false removes the whole layer from the home page (the band returns to its old spacing). */
  enabled: true,
  /** false keeps the trail, the signs and the walkers, parked at the top, and loads no script. */
  motion: true,
};

/** The logo's ridgeline, as traced for the band's mask in MountainBand.astro (viewBox 0 0 1000 200). */
export const RIDGE: [number, number][] = [
  [0, 111], [23, 81], [47, 62], [70, 51], [93, 42], [116, 36], [140, 40], [163, 55], [186, 55], [209, 42], [233, 35],
  [256, 33], [279, 32], [302, 23], [326, 16], [349, 11], [372, 10], [395, 14], [419, 20], [442, 29], [465, 37],
  [488, 43], [512, 48], [535, 54], [558, 60], [581, 73], [605, 81], [628, 85], [651, 88], [674, 93], [698, 105],
  [721, 120], [744, 124], [767, 126], [791, 128], [814, 130], [837, 133], [860, 140], [884, 150], [907, 158],
  [930, 161], [953, 165], [977, 168], [1000, 170],
];

/** The summit: the trail's top, where the cairn stands. */
export const SUMMIT = 372;

/** Height of the ridge (0 to 200) at x (0 to 1000). */
export function ridgeY(x: number): number {
  for (let i = 1; i < RIDGE.length; i++) {
    const [x0, y0] = RIDGE[i - 1];
    const [x1, y1] = RIDGE[i];
    if (x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  }
  return RIDGE[RIDGE.length - 1][1];
}

/** The trail: the ridge from the summit down to the right-hand foot. */
export const TRAIL = RIDGE.filter(([x]) => x >= SUMMIT);
export const trailPath = 'M' + TRAIL.map(([x, y]) => `${x} ${y}`).join(' L');
