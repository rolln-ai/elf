// Sizes a big Marcellus SC heading the way Fable set its phrase heads: across the
// full grid, at the size where its longest word fills the grid. widths.json holds
// each character's advance in ems (scripts/measure-type.mjs measured them from the
// font file), so every word's width in ems is known at build time. The CSS sets
// font-size: min(cap, 100cqi / --w): the grid's width over that word, so the word
// never breaks across lines at any width (Day 12).
//
// Which cap a head gets depends on how it sets, not on its word count (design
// review D1 and D3):
//   - A head that sets in one or two lines at 1440 keeps the big cap (13rem).
//   - A head that would take three or more lines at 1440 steps down to the 7.5rem
//     cap, as do heads over working content (the admission table, Special
//     Considerations, Hours, event lists, and the price and membership lists).
//   - A page's title (h1) keeps the big cap only when it sets in one line, so its
//     bottom edge, its lede, and its first action share the first screen at 1440
//     by 900 and 1280 by 720. Every other title takes the 7.5rem cap, and the pages
//     of one kind (the four inquiry forms, the Get Involved pages) share one cap.
//   - From 700 px up a title also holds its line count (one line, or two), so it
//     never grows a line on a narrower laptop: --wl is the narrowest width, in ems,
//     that sets it in that many lines.
//   - A big head is a name or a short head, never a sentence: twelve words at most.
import widths from './marcellus-widths.json' with { type: 'json' };
const W = widths as Record<string, number>;
const em = (word: string) => [...word].reduce((a, c) => a + (W[c] ?? W['M']), 0);
const SPACE = W[' '];
const words = (text: string) => text.trim().split(/\s+/).filter(Boolean);
/** The grid's width at 1440 (1440 less two frame pads of 96 px), and the two caps in px. */
export const GRID = 1248, BIG = 208, MID = 120;
export const MAX_WORDS = 12;
/** The longest word's width in ems, with a little room for rounding and a scrollbar. */
export function fit(text: string): number {
  return Math.round(Math.max(...words(text).map(em)) * 1.05 * 100) / 100;
}
/** How many lines the words take, set greedily in a line `width` ems wide. */
export function wrap(text: string, width: number): number {
  let n = 1, x = 0;
  for (const w of words(text)) {
    const ww = em(w);
    if (x && x + SPACE + ww > width) { n++; x = ww; } else x = x ? x + SPACE + ww : ww;
  }
  return n;
}
/** How many lines the head takes at 1440 under a cap (px). */
export function linesAt(text: string, cap: number): number {
  const size = Math.min(cap, GRID / fit(text));
  return wrap(text, GRID / size);
}
/** The narrowest line, in ems, that sets the head in n lines or fewer (never under its longest word). */
export function lineFit(text: string, n: number): number {
  let w = fit(text);
  while (wrap(text, w / 1.05) > n) w += 0.05;
  return Math.round(w * 100) / 100;
}
export type Size = 'big' | 'mid';
/** A section head's cap: big when it sets in one or two lines at 1440, else mid. */
export const sectionSize = (text: string): Size => (linesAt(text, BIG) <= 2 ? 'big' : 'mid');
/** A page title's cap: big only when it sets in one line at 1440. */
export const titleSize = (text: string): Size => (linesAt(text, BIG) === 1 ? 'big' : 'mid');
/** The pages of one kind, which open at one size: if any title of a kind takes the mid cap, all do. */
export const KINDS: Record<string, string[]> = {
  forms: ['form-outreach', 'form-kit', 'form-tour', 'form-patch'],
  involved: ['involved', 'donations', 'membership', 'volunteer', 'legacy', 'mailinglist'],
};
/** The style for one big heading: --w (its longest word) and, for a title, --wl (its line count held). */
export function fitStyle(text: string, lines?: number): string {
  const w = fit(text);
  return lines ? `--w:${w};--wl:${lineFit(text, lines)}` : `--w:${w}`;
}
