// The rules for a line of WMMI's words, apart from their pictures, so that
// scripts/check-guards.mjs can test them with hostile input. Every editor's string
// is escaped before anything else happens to it: anything that looks like HTML or
// an entity is set as text, never as markup.
//   line()   a sentence that may hold links, written [words](address); each must pass
//            the rule in links.ts. Addresses at wmmi.org become mailto links.
//   plain()  words with no links: a date row, a price, a notice.
// Both fill {phone} from the one phone setting (site.json, which src/lib/site.ts
// holds to the footer's legal text) as a tel: link in tabular numerals. The
// museum's number written out by hand stops the build, so no copy can disagree
// with the setting (security review S8); the bequest language on Legacy Gifts is
// set from src/lib/legal.ts word for word and never passes through here. A phone
// number that is not the museum's stays text, never a link nobody checked.
import { to } from './links.ts';
import { PHONE } from './legal.ts';
import site from '../content/settings/site.json' with { type: 'json' };

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const PHONE_RE = /(?<![\d.-])\(?(\d{3})\)?[ .-](\d{3})[-.](\d{4})(?![\d-])/g;
const DIGITS = PHONE.replace(/\D/g, '');
const MAIL_RE = /(?<![\w.@-])([A-Za-z0-9._+-]+@wmmi\.org)(?!\.?[\w-])/gi;
/** The museum's phone number as a tel: link; any other number stays text. */
// data-call="copy" marks a call placed in the museum's words, so
// scripts/check-calls.mjs can count each one against the words it came from.
export const phoneLink = (shown: string) => shown.replace(/\D/g, '') === DIGITS ? `<a class="tel" data-call="copy" href="tel:+1${DIGITS}">${shown}</a>` : `<span class="num">${shown}</span>`;
const phones = (html: string, where = 'content') => html.replace(PHONE_RE, (m) => {
  if (m.replace(/\D/g, '') === DIGITS) throw new Error(`${where}: the museum's phone is written out as "${m}". Write {phone} instead; it fills in from the phone setting.`);
  return phoneLink(m);
}).replace(/\{phone\}/g, () => phoneLink(site.phone));
const mails = (html: string) => html.replace(MAIL_RE, (m) => `<a class="mail" href="mailto:${m}">${m}</a>`);
const fill = (raw: unknown, where: string): string => {
  if (typeof raw !== 'string') throw new Error(`${where}: expected words, got ${JSON.stringify(raw)}`);
  return raw;
};
/** One line of words, with [words](address) links checked by the page rule. */
export function line(raw: string, where = 'content'): string {
  const text = fill(raw, where);
  let out = '', last = 0;
  for (const m of text.matchAll(/\[([^\[\]]+)\]\(([^()\s]+)\)/g)) {
    out += mails(phones(esc(text.slice(last, m.index)), where));
    const href = to(m[2], where);
    out += `<a href="${esc(href)}">${esc(m[1])}</a>`;
    last = (m.index ?? 0) + m[0].length;
  }
  out += mails(phones(esc(text.slice(last)), where));
  return own(out);
}
/** A link that ends its line after a comma or colon is the line's only action
 *  ("…for the museum, WMMI Museum Tickets."): it goes on its own line with a 48 px
 *  tap area, keeping its closing stop (design review D18). */
const own = (html: string) => {
  const m = /^([\s\S]*[,:]) (<a href="[^"]*">[^<]*<\/a>)([.!]?)$/.exec(html);
  return m && !m[1].includes('<a ') ? `${m[1]} <span class="own">${m[2]}${m[3]}</span>` : html;
};
/** Words with no links, escaped first, with the phone in tabular numerals. */
export const plain = (raw: string, where = 'content'): string => phones(esc(fill(raw, where)), where);
/** A slug for an id. */
export const slug = (s: string) => s.toLowerCase().replace(/[’']/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60).replace(/-$/, '') || 'section';
