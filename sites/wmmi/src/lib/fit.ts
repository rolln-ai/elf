// Sizes a big Marcellus SC heading the way Fable set its phrase heads: across the
// full grid, at the size where its longest word fills the grid. widths.json holds
// each character's advance in ems (scripts/measure-type.mjs measured them from the
// font file), so the longest word's width in ems is known at build time. The CSS
// sets font-size: min(cap, 100cqi / --w): the grid's width over that word, so the
// word never breaks across lines at any width (Day 12).
import widths from './marcellus-widths.json' with { type: 'json' };
const W = widths as Record<string, number>;
const em = (word: string) => [...word].reduce((a, c) => a + (W[c] ?? W['M']), 0);
/** The longest word's width in ems, with a little room for rounding and a scrollbar. */
export function fit(text: string): number {
  const longest = Math.max(...text.split(/\s+/).filter(Boolean).map(em));
  return Math.round(longest * 1.05 * 100) / 100;
}
/** The style attribute for one big heading. */
export const fitStyle = (text: string) => `--w:${fit(text)}`;
