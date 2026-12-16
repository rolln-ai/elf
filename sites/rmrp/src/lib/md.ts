// Turns a page's Markdown into its sections. Each "## Heading" starts one, with
// an id for links. A paragraph that is only a picture becomes one of its
// section's figures (the title is the caption: ![what it shows](/photos/x.webp "Caption")).
// Every link must pass the page rule in links.ts, [words](address "button")
// makes a button, RMRP's phone numbers and email addresses become links, and
// raw HTML stops the build.
import { Marked, type Token, type Tokens } from 'marked';
import { rules, say, resolve } from './links';
import { picture, photo } from './photos';

export interface Figure { html: string; ratio: number; width: number; caption?: string }
export interface Section { id?: string; heading?: string; html: string; figures: Figure[] }

const esc = (s: string) => s.replace(/&(?!(?:[a-z]+|#\d+|#x[0-9a-f]+);)/gi, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const slug = (s: string) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, ' ').replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60).replace(/-$/, '') || 'section';
export const arrow = '<svg aria-hidden="true"><use href="#arrow"/></svg>';
const PHONE = /(?<![\d-])\(?(\d{3})\)?[ -](\d{3})-(\d{4})(?![\d-])/g;
const phones = (html: string) => html.replace(PHONE, (m, a, b, c) => `<a class="tel" href="tel:+1${a}${b}${c}">${m}</a>`);

function reader(where: string) {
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
        return linked ? safe : phones(safe);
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
        const tag = token.ordered ? 'ol' : 'ul';
        return `<${tag}${roll ? ' class="names"' : ''}${token.ordered && token.start !== 1 && token.start !== '' ? ` start="${token.start}"` : ''}>${token.items.map((i) => this.listitem(i)).join('')}</${tag}>\n`;
      },
      table(token) {
        const row = (cells: Tokens.TableCell[], tag: string) => `<tr>${cells.map((c, i) => { const t = tag === 'td' && i === 0 ? 'th scope="row"' : tag === 'th' ? 'th scope="col"' : 'td'; return `<${t}>${this.parser.parseInline(c.tokens)}</${t.split(' ')[0]}>`; }).join('')}</tr>`;
        return `<table><thead>${row(token.header, 'th')}</thead><tbody>${token.rows.map((r) => row(r, 'td')).join('')}</tbody></table>`;
      },
    },
  });
  return { md, unique };
}

const onlyImage = (t: Token): Tokens.Image[] | null => {
  if (t.type !== 'paragraph') return null;
  const parts = ((t as Tokens.Paragraph).tokens ?? []).filter((x) => !(x.type === 'text' && !x.raw.trim()) && x.type !== 'br');
  return parts.length && parts.every((x) => x.type === 'image') ? (parts as Tokens.Image[]) : null;
};

export async function figure(src: string, alt: string, caption: string | undefined | null, where: string, sizes = '(min-width: 1001px) 32vw, 88vw'): Promise<Figure> {
  if (!alt?.trim()) throw new Error(`${where}: the picture ${src} needs a description.`);
  const img = photo(src, where);
  const { md } = reader(where);
  return { html: await picture({ src, alt, sizes, where, max: 1600 }), ratio: img.width / img.height, width: img.width, caption: caption ? (md.parseInline(caption) as string) : undefined };
}

export async function sections(body: string, where: string): Promise<Section[]> {
  const { md, unique } = reader(where);
  const out: { heading?: string; id?: string; tokens: Token[]; figures: Figure[] }[] = [{ tokens: [], figures: [] }];
  const tokens = md.lexer(body ?? '');
  for (const t of tokens) {
    if (t.type === 'heading' && (t as Tokens.Heading).depth === 2) {
      const heading = md.parseInline((t as Tokens.Heading).text) as string;
      out.push({ heading, id: unique(heading), tokens: [], figures: [] });
      continue;
    }
    const now = out[out.length - 1];
    const pics = onlyImage(t);
    if (pics) { for (const p of pics) now.figures.push(await figure(p.href, p.text, p.title, where)); continue; }
    now.tokens.push(t);
  }
  return out
    .filter((s) => s.heading || s.figures.length || s.tokens.some((t) => t.type !== 'space'))
    .map((s) => ({ id: s.id, heading: s.heading, figures: s.figures, html: md.parser(Object.assign(s.tokens, { links: tokens.links }) as never) }));
}
/** One line of text: bold, links, and phone numbers. */
export const line = (text: string, where: string): string => reader(where).md.parseInline(text) as string;
/** The words alone, for a description. */
export const words = (body: string): string => body.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/^#+ .*$/gm, ' ').replace(/[*_>]|^\s*-\s/gm, ' ').replace(/\s+/g, ' ').trim();
/** The first sentences that fit, for search results. */
export function brief(body: string, max = 158): string {
  const all = words(body);
  let out = '';
  for (const s of all.match(/[^.!?]+[.!?]+[”"]?(?=\s|$)|[^.!?]+$/g) ?? [all]) { if ((out + s).trim().length > max) break; out += s; }
  if (out.trim().length > 40) return out.trim();
  return all.length <= max ? all : `${all.slice(0, max - 1).replace(/\s+\S*$/, '').replace(/[,;:]$/, '')}…`;
}
