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
