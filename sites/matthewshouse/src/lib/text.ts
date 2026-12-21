// The rules for a page's words, apart from its pictures, so that
// scripts/check-guards.mjs can test them with hostile input. Every link must
// pass the page rule in links.ts, [words](address "button") makes a button,
// phone numbers become links, and raw HTML stops the build.
import { Marked, type Tokens } from 'marked';
import { rules, say, resolve } from './links.ts';
import site from '../content/settings/site.json' with { type: 'json' };

const esc = (s: string) => s.replace(/&(?!(?:[a-z]+|#\d+|#x[0-9a-f]+);)/gi, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const slug = (s: string) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, ' ').replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60).replace(/-$/, '') || 'section';
// Facts kept in one place (Contacts in the editor). A page writes
// {{shelterPhone}}, and every page follows when the number changes.
const FACTS: Record<string, string> = {
  shelterPhone: site.shelter.phone, officePhone: site.office.phone, email: `[${site.email}](mailto:${site.email})`,
};
export const facts = (text: string, where: string): string => text.replace(/\{\{\s*([^{}]*?)\s*\}\}/g, (m, k) => {
  if (!Object.prototype.hasOwnProperty.call(FACTS, k)) throw new Error(`${where}: ${m} is not a fact. Use one of ${Object.keys(FACTS).map((f) => `{{${f}}}`).join(', ')}.`);
  return FACTS[k];
});
const PHONE = /(?<![\d.-])\(?(\d{3})\)?[ .-](\d{3})[-.](\d{4})(?![\d-])/g;
const phones = (html: string) => html.replace(PHONE, (m, a, b, c) => `<a class="tel" href="tel:+1${a}${b}${c}">${m}</a>`).replace(/\b(call )911\b/gi, '$1<a class="tel" href="tel:911">911</a>');

// "18-205," "2009-2022," and "8/16/18" stay on one line.
export const whole = (html: string): string => html.replace(/<a class="tel"[^>]*>[^<]*<\/a>|<[^>]*>|&[^;\s]+;|(?:https?:\/\/|www\.)[^\s<]+|[A-Za-z]*\$?\d[\d,.:]*(?:[-–/]\$?\d[\d,.:]*)+[A-Za-z]*/g, (m) => (/^([<&]|https?:|www\.)/.test(m) ? m : `<span class="nb">${m}</span>`));
/** Plain words made safe to set as HTML, with their numbers whole. */
export const plain = (s: string): string => whole(esc(s));

export function reader(where: string, bare = false) {
  let linked = 0;
  const ids = new Map<string, number>();
  const unique = (text: string) => { const s = slug(text); const n = (ids.get(s) ?? 0) + 1; ids.set(s, n); return n > 1 ? `${s}-${n}` : s; };
  const md = new Marked({ gfm: true });
  md.use({
    renderer: {
      html({ text }) { throw new Error(`${where}: raw HTML is not allowed in a page: ${text.slice(0, 80)}`); },
      text(token) {
        const t = token as Tokens.Text;
        if (t.tokens) return this.parser.parseInline(t.tokens);
        const safe = esc(t.text);
        return whole(linked ? safe : phones(safe));
      },
      link({ href, title, tokens, raw }) {
        // In a transcript, an address printed in the newsletter stays plain text.
        if (bare && !raw.startsWith('[')) return this.parser.parseInline(tokens);
        // A site address printed in the words ("visit www.thematthewshouse.org")
        // stays text: it names this site, and the reader is already on it.
        if (!raw.startsWith('[') && /^(https?:\/\/)?(www\.)?thematthewshouse\.org\/?$/i.test(href)) return esc(raw);
        // Marked links a bare "www.host" as http; the site links only https.
        if (!raw.startsWith('[') && /^http:\/\/www\./.test(href)) href = `https://${href.slice(7)}`;
        if (!rules.page(href)) throw new Error(`${where}: the link to ${JSON.stringify(href)} ${say('page')}.`);
        linked++; const words = this.parser.parseInline(tokens); linked--;
        const to = esc(resolve(href));
        // A button that leaves the site carries the concept's arrow, as in a page head (design review D15).
        return title === 'button' ? `<a class="button" href="${to}">${words}${/^https:/.test(to) ? ' <svg aria-hidden="true"><use href="#out" /></svg>' : ''}</a>` : `<a href="${to}">${words}</a>`;
      },
      // A link alone on its line is a target, not a word in a sentence: it gets the full 48px.
      paragraph({ tokens }) {
        const words = this.parser.parseInline(tokens);
        const real = tokens.filter((t) => !(t.type === 'text' && !t.raw.trim()));
        const alone = real.length === 1 && (real[0].type === 'link' || (real[0].type === 'strong' && (real[0] as Tokens.Strong).tokens.length === 1 && (real[0] as Tokens.Strong).tokens[0].type === 'link'));
        // A line that is a lead-in and one link ("Phone: (719) 207-2209")
        // is that link's own line, so the link gets the full 48px (design review D12).
        const lines = alone ? words : words.split(/(<br\s*\/?>)/).map((seg) => seg.replace(/^(\s*[^<:]{1,24}:\s*)<a (?:class="([^"]*)" )?(?=[^>]*>[^<]*<\/a>[\s.]*$)/, (_m, lead, cls) => `${lead}<a class="${cls ? `${cls} ` : ''}line" `)).join('');
        return `<p${alone && words.includes('<a ') ? ' class="alone"' : ''}>${lines}</p>\n`;
      },
      image({ href }) { throw new Error(`${where}: the picture ${href} must stand in a paragraph of its own.`); },
      heading({ tokens, depth }) {
        if (depth < 2) throw new Error(`${where}: "#" is the page's own heading. Start sections with "##".`);
        const words = this.parser.parseInline(tokens);
        return `<h${Math.min(depth, 4)} id="${unique(words)}">${words}</h${Math.min(depth, 4)}>\n`;
      },
      // A long roll of names or short lines reads in columns.
      list(token) {
        const roll = token.items.length >= 20 && token.items.every((i) => i.text.length < 70 && !/\n/.test(i.text));
        // A list of short points sets in two columns on a wide screen.
        const bare = token.items.map((i) => i.text.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1'));
        const pair = !roll && !token.ordered && bare.every((s) => !/\n/.test(s)) && ((bare.length >= 8 && bare.every((s) => s.length < 90)) || (bare.length >= 4 && bare.every((s) => s.length < 45)));
        const tag = token.ordered ? 'ol' : 'ul';
        return `<${tag}${roll ? ' class="names"' : pair ? ' class="two"' : ''}${token.ordered && token.start !== 1 && token.start !== '' ? ` start="${token.start}"` : ''}>${token.items.map((i) => this.listitem(i)).join('')}</${tag}>\n`;
      },
      table(token) {
        // A year or an amount alone in its cell is marked, so it never breaks across lines.
        const num = (c: Tokens.TableCell) => (/^\$?\d[\d,.%+]*$/.test(c.text.trim()) ? ' class="num"' : '');
        const row = (cells: Tokens.TableCell[], tag: string) => `<tr>${cells.map((c, i) => { const t = tag === 'td' && i === 0 ? 'th scope="row"' : tag === 'th' ? 'th scope="col"' : 'td'; return `<${t}${num(c)}>${this.parser.parseInline(c.tokens)}</${t.split(' ')[0]}>`; }).join('')}</tr>`;
        return `<table><thead>${row(token.header, 'th')}</thead><tbody>${token.rows.map((r) => row(r, 'td')).join('')}</tbody></table>`;
      },
    },
  });
  return { md, unique };
}

/** One line of text: bold, links, and phone numbers. */
export const line = (text: string, where: string): string => reader(where).md.parseInline(facts(text, where)) as string;

/** Several paragraphs or a list, with the same rules. */
export const block = (text: string, where: string): string => reader(where).md.parse(facts(text, where)) as string;

/** A newsletter transcript: the same rules, but printed addresses stay text. */
export const transcriptHtml = (text: string, where: string): string => reader(where, true).md.parse(facts(text, where)) as string;
