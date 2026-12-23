// The words of every inner page, from src/content/settings/pages.json (editable in
// the CMS), with the shape each page and section takes.
import pages from '../content/settings/pages.json' with { type: 'json' };

export interface Link { label: string; href: string }
export interface Row { label: string; value: string }
export interface Block { heading?: string; text?: string[]; items?: string[]; rows?: Row[]; link?: Link; photo?: string; photoAlt?: string }
export interface Section {
  heading: string; id?: string; lead?: string; lede?: string[]; photo?: string; photoAlt?: string; pos?: string;
  items?: string[]; blocks?: Block[]; links?: (Link & { text?: string })[]; buttons?: Link[]; note?: string;
}
export interface Page {
  title: string; description: string; heading: string; lede?: string[]; photo?: string; photoAlt?: string; pos?: string;
  buttons?: Link[]; links?: Link[]; sections?: Section[];
}
const all = pages as unknown as Record<string, Page | string>;
export function page(key: string): Page {
  const p = all[key];
  if (!p || typeof p === 'string') throw new Error(`src/content/settings/pages.json has no page "${key}"`);
  return p;
}
/** The grounds a page's bays take after its black first bay, in turn. */
export const GROUNDS = ['cream', 'white', 'maroon', 'deep'] as const;
export type Ground = (typeof GROUNDS)[number] | 'black';
export const groundAt = (i: number): Ground => GROUNDS[i % GROUNDS.length];
