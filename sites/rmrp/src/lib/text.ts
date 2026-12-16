// The rules for a page's words, apart from its pictures, so that
// scripts/check-guards.mjs can test them with hostile input. Every link must
// pass the page rule in links.ts, [words](address "button") makes a button,
// phone numbers become links, and raw HTML stops the build.
import { Marked, type Tokens } from 'marked';
import { rules, say, resolve } from './links.ts';
import site from '../content/settings/site.json' with { type: 'json' };

const esc = (s: string) => s.replace(/&(?!(?:[a-z]+|#\d+|#x[0-9a-f]+);)/gi, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const slug = (s: string) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, ' ').replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60).replace(/-$/, '') || 'section';
export const arrow = '<svg aria-hidden="true"><use href="#arrow"/></svg>';
// Facts kept in one place (Contact details, hours, and outside links in the editor).
// A page writes {{hotline}}, and every page follows when the fact changes.
const place = (a: { city: string; region: string; zip: string }) => `${a.city}, ${a.region} ${a.zip}`;
const FACTS: Record<string, string> = {
  hotline: site.hotline, office: site.office, hours: site.officeHours,
  'mailing street': site.mailing.street, 'mailing city': place(site.mailing), mailing: `${site.mailing.street}, ${place(site.mailing)}`,
  'physical street': site.physical.street, 'physical city': place(site.physical), physical: `${site.physical.street}, ${place(site.physical)}`,
  'mail note': site.physical.note, 'tax id': site.taxId,
  // The address is pinned in site.json (src/lib/link-hosts.json), so a page never spells it out.
  'donor portal button': `[LOGIN](${site.links.portal} "button")`,
};
export const facts = (text: string, where: string): string => text.replace(/\{\{\s*([^{}]*?)\s*\}\}/g, (m, k) => {
  if (!Object.prototype.hasOwnProperty.call(FACTS, k)) throw new Error(`${where}: ${m} is not a fact. Use one of ${Object.keys(FACTS).map((f) => `{{${f}}}`).join(', ')}.`);
  return FACTS[k];
});
const PHONE = /(?<![\d-])\(?(\d{3})\)?[ -](\d{3})-(\d{4})(?![\d-])/g;
const phones = (html: string) => html.replace(PHONE, (m, a, b, c) => `<a class="tel" href="tel:+1${a}${b}${c}">${m}</a>`);

// "18-205," "2009-2022," and "8/16/18" stay on one line.
export const whole = (html: string): string => html.replace(/<a class="tel"[^>]*>[^<]*<\/a>|<[^>]*>|&[^;\s]+;|[A-Za-z]*\$?\d[\d,.:]*(?:[-–/]\$?\d[\d,.:]*)+[A-Za-z]*/g, (m) => (/^[<&]/.test(m) ? m : `<span class="nb">${m}</span>`));
/** Plain words made safe to set as HTML, with their numbers whole. */
export const plain = (s: string): string => whole(esc(s));

export function reader(where: string) {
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
      link({ href, title, tokens }) {
        if (!rules.page(href)) throw new Error(`${where}: the link to ${JSON.stringify(href)} ${say('page')}.`);
        linked++; const words = this.parser.parseInline(tokens); linked--;
        const to = esc(resolve(href));
        return title === 'button' ? `<a class="button" href="${to}">${words}${arrow}</a>` : `<a href="${to}">${words}</a>`;
      },
      image({ href }) { throw new Error(`${where}: the picture ${href} must stand in a paragraph of its own.`); },
      heading({ tokens, depth }) {
        if (depth < 3) throw new Error(`${where}: "#" is the page's own heading. Start sections with "##".`);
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
