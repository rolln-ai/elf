// Width in em of the longest word of an all-caps Unbounded 900 title, measured in
// Chrome (most caps 0.78 to 0.95em, M and W about 1.28em, I about 0.38em), rounded up.
// Card titles use it with a container query so the longest word always fits.
const w = (c: string) => (/[MW]/.test(c) ? 1.3 : /[I1]/.test(c) ? 0.42 : /[A-Z0-9&]/.test(c) ? 0.96 : 0.42);
export const longestEm = (t: string) => Math.max(...t.toUpperCase().split(/\s+/).map((word) => [...word].reduce((s, c) => s + w(c), 0)));
// Ties the last two words with a no-break space when the pair is at most 1.4 times
// the longest word. The card sizes its title to the tied pair (see titleEm), so the
// tie can never force a break inside a word.
const pairEm = (t: string) => { const w = t.split(/\s+/); return w.length < 3 ? 0 : longestEm(w.slice(-2).join('')) + 0.3; };
const ties = (t: string) => { const p = pairEm(t); return p > 0 && p <= longestEm(t) * 1.4; };
export const tieIfFits = (t: string) => (ties(t) ? t.replace(/ (\S+)$/, '\u00a0$1') : t);
export const titleEm = (t: string) => Math.max(longestEm(t), ties(t) ? pairEm(t) : 0);

// Measured advance widths of Unbounded 900 at letter-spacing -0.01em, in em (see
// docs/design-review.md, round 3). Display headings size from these, plus 3%.
const CAPS: Record<string, number> = { '0': 0.936, '1': 0.542, '2': 0.855, '3': 0.852, '4': 0.889, '5': 0.818, '6': 0.868, '7': 0.775, '8': 0.908, '9': 0.868, A: 0.986, B: 0.897, C: 0.939, D: 0.936, E: 0.802, F: 0.781, G: 0.966, H: 0.946, I: 0.368, J: 0.814, K: 0.885, L: 0.771, M: 1.265, N: 0.985, O: 0.966, P: 0.827, Q: 0.967, R: 0.866, S: 0.86, T: 0.83, U: 0.879, V: 0.958, W: 1.38, X: 0.916, Y: 0.947, Z: 0.82, '&': 0.972, '.': 0.318, ',': 0.32, '?': 0.741, '!': 0.342, '/': 0.308, ':': 0.34, "'": 0.296, '’': 0.296, '-': 0.374 };
const LOWER: Record<string, number> = { a: 0.836, b: 0.824, c: 0.777, d: 0.841, e: 0.74, f: 0.613, g: 0.826, h: 0.797, i: 0.34, j: 0.34, k: 0.772, l: 0.34, m: 1.23, n: 0.806, o: 0.8, p: 0.824, q: 0.824, r: 0.575, s: 0.777, t: 0.621, u: 0.793, v: 0.796, w: 1.158, x: 0.77, y: 0.808, z: 0.713 };
const glyph = (c: string, lower: boolean) => (lower && LOWER[c]) || CAPS[c.toUpperCase()] || CAPS[c] || 0.95;
/** Width in em of one word (a tied pair counts as one word plus its space). */
export const wordEm = (word: string, lower = false) => {
  const parts = word.split(' ');
  const em = parts.reduce((s, p) => s + [...(lower ? p : p.toUpperCase())].reduce((a, c) => a + glyph(c, lower), 0), 0) + (parts.length - 1) * 0.3;
  return em * 1.03;
};
/** Widest word of a heading in caps, and in sentence case at weight 700 with -0.025em tracking. */
export const capsEm = (t: string) => Math.max(...t.split(/ +/).map((w) => wordEm(w)));
export const lowerEm = (t: string) => Math.max(...t.split(/ +/).map((w) => wordEm(w, true) * 0.958 - [...w].length * 0.015));
