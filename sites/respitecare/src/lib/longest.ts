// How wide a heading's longest word is, in ems of Montserrat ExtraBold capitals,
// so CSS can cap the heading's size until that word fits its column
// (font-size: min(step, 100cqi / --longest)). Widths are the font's own
// advances for each capital, rounded up, plus the heading's letter spacing.
const W: Record<string, number> = {
  A: 0.78, B: 0.76, C: 0.74, D: 0.8, E: 0.68, F: 0.65, G: 0.78, H: 0.82, I: 0.33, J: 0.58, K: 0.76, L: 0.62, M: 0.96,
  N: 0.82, O: 0.84, P: 0.73, Q: 0.84, R: 0.75, S: 0.68, T: 0.66, U: 0.8, V: 0.77, W: 1.14, X: 0.75, Y: 0.72, Z: 0.68,
  '0': 0.7, '1': 0.45, '2': 0.66, '3': 0.67, '4': 0.72, '5': 0.67, '6': 0.7, '7': 0.65, '8': 0.7, '9': 0.7,
  '-': 0.42, '?': 0.6, '!': 0.32, ',': 0.28, '.': 0.28, ':': 0.28, '’': 0.28, "'": 0.28, '$': 0.7, '&': 0.8, '+': 0.62,
};
export const longest = (text: string): number => {
  const words = text.toUpperCase().split(/\s+/).filter(Boolean);
  const em = (w: string) => [...w].reduce((n, c) => n + (W[c] ?? 0.8) - 0.015, 0);
  return Math.round(Math.max(4, ...words.map(em)) * 100) / 100;
};

// A heading's words, with each hyphenated word kept on one line, so
// "sign-up" never breaks at its hyphen.
export const keepWhole = (text: string): { text: string; whole: boolean }[] =>
  text.split(/(\s+)/).filter(Boolean).map((t) => ({ text: t, whole: /\S-\S/.test(t) }));
