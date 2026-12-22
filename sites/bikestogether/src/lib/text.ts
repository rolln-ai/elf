// The rules for a line of Bikes Together's words, apart from its pictures, so
// that scripts/check-guards.mjs can test them with hostile input. A link is
// written [words](address) and must pass the page rule in links.ts; phone numbers
// become tel: links set in tabular numerals; numbers and ranges stay on one line;
// anything that looks like HTML is set as text, never as markup.
import { to } from './links.ts';

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const PHONE = /(?<![\d.-])\(?(\d{3})\)?[ .-](\d{3})[-.](\d{4})(?![\d-])/g;
/** A phone number, as a tel: link that keeps its digits in one line. */
export const phoneLink = (shown: string) => `<a class="tel" href="tel:+1${shown.replace(/\D/g, '')}">${esc(shown)}</a>`;
// "1-4pm," "12/10," "$1,000+," and "2,600" stay on one line.
export const whole = (html: string): string => html.replace(/<a class="tel"[^>]*>[^<]*<\/a>|<[^>]*>|&[^;\s]+;|[A-Za-z]*\$?\d[\d,.:]*(?:[-–/]\$?\d[\d,.:]*)+[A-Za-z+]*/g, (m) => (/^[<&]/.test(m) ? m : `<span class="nb">${m}</span>`));
const phones = (html: string) => html.replace(PHONE, (m) => phoneLink(m));

/** One line of words, with [words](address) links checked by the page rule. */
export function line(text: string, where: string): string {
  if (typeof text !== 'string') throw new Error(`${where}: expected words, got ${JSON.stringify(text)}`);
  let out = '', last = 0;
  for (const m of text.matchAll(/\[([^\[\]]+)\]\(([^()\s]+)\)/g)) {
    out += whole(phones(esc(text.slice(last, m.index))));
    const href = to(m[2], where);
    const outside = /^https?:/.test(href);
    out += `<a href="${esc(href)}"${href.endsWith('.pdf') ? ' data-doc' : ''}>${esc(m[1])}</a>${href.endsWith('.pdf') ? ' (PDF)' : ''}`;
    if (outside && /\]\(/.test(m[1])) throw new Error(`${where}: a link inside a link`);
    last = (m.index ?? 0) + m[0].length;
  }
  return out + whole(phones(esc(text.slice(last))));
}
/** A heading: its words as text, with each plus sign set as the pink plus. */
export const head = (text: string): string => esc(text).replace(/ \+(?= |$)/g, ' <span class="plus">+</span>');
/** A slug for an id. */
export const slug = (s: string) => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60).replace(/-$/, '') || 'section';
