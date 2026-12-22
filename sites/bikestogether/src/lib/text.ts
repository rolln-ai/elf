// The rules for a line of Bikes Together's words, apart from its pictures, so
// that scripts/check-guards.mjs can test them with hostile input. Every editor's
// string is escaped before anything else happens to it (security review S1):
// anything that looks like HTML or an entity is set as text, never as markup.
//   line()   a sentence that may hold links, written [words](address); each must
//            pass the page rule in links.ts.
//   plain()  words with no links: a date row, a notice, the campaign's lines.
//   head()   a heading, with each " +" set as the pink plus.
// All three write in the facts kept once ({phone}, {reopens}: src/lib/facts.ts),
// turn the shop's phone number into a tel: link in tabular numerals, and keep
// numbers and ranges on one line. A phone number that is not the shop's stops
// the build: the formatter never dials a number nobody checked (S4).
import { to } from './links.ts';
import { fill } from './facts.ts';
import { PHONE } from './legal.ts';

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const PHONE_RE = /(?<![\d.-])\(?(\d{3})\)?[ .-](\d{3})[-.](\d{4})(?![\d-])/g;
const DIGITS = PHONE.replace(/\D/g, '');
/** A phone number, as a tel: link that keeps its digits in one line. Only the shop's number is ever dialed. */
export const phoneLink = (shown: string, where = 'content') => {
  if (shown.replace(/\D/g, '') !== DIGITS) throw new Error(`${where}: ${shown} is not the shop's phone number. Write {phone} for ${PHONE}; a different number needs a reviewed change to src/lib/legal.ts.`);
  return `<a class="tel" href="tel:+1${DIGITS}">${esc(shown)}</a>`;
};
// "1-4pm," "12/10," "$1,000+," and "2,600" stay on one line. This one takes HTML
// the code has already escaped or written itself, so it is not exported: every
// template goes through line(), plain(), or head().
const whole = (html: string): string => html.replace(/<a class="tel"[^>]*>[^<]*<\/a>|<[^>]*>|&[^;\s]+;|[A-Za-z]*\$?\d[\d,.:]*(?:[-–/]\$?\d[\d,.:]*)+[A-Za-z+]*/g, (m) => (/^[<&]/.test(m) ? m : `<span class="nb">${m}</span>`));
const phones = (html: string, where: string) => html.replace(PHONE_RE, (m) => phoneLink(m, where));

/** One line of words, with [words](address) links checked by the page rule. */
export function line(raw: string, where: string): string {
  const text = fill(raw, where);
  let out = '', last = 0;
  for (const m of text.matchAll(/\[([^\[\]]+)\]\(([^()\s]+)\)/g)) {
    out += whole(phones(esc(text.slice(last, m.index)), where));
    const href = to(m[2], where);
    const outside = /^https?:/.test(href);
    out += `<a href="${esc(href)}"${href.endsWith('.pdf') ? ' data-doc' : ''}>${esc(m[1])}</a>${href.endsWith('.pdf') ? ' (PDF)' : ''}`;
    if (outside && /\]\(/.test(m[1])) throw new Error(`${where}: a link inside a link`);
    last = (m.index ?? 0) + m[0].length;
  }
  return out + whole(phones(esc(text.slice(last)), where));
}
/** Words with no links (a date row, a notice, a campaign line), escaped first. */
export const plain = (raw: string, where = 'content'): string => whole(phones(esc(fill(raw, where)), where));
/** A heading: its words as text, with each plus sign set as the pink plus. */
export const head = (text: string, where = 'heading'): string => esc(fill(text, where)).replace(/ \+(?= |$)/g, ' <span class="plus">+</span>');
/** A statement's first sentence and the rest, so only the first is set in display caps (design review D12). */
export const firstSentence = (s: string): [string, string] => { const m = /^(.+?[.!?])\s+(\S[\s\S]*)$/.exec(s); return m ? [m[1], m[2]] : [s, '']; };
/** A slug for an id. */
export const slug = (s: string) => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60).replace(/-$/, '') || 'section';
