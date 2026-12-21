// Turns a page's Markdown into its sections. Each "## Heading" starts one, with
// an id for links. A paragraph that is only a picture becomes one of its
// section's figures (the title is the caption: ![what it shows](/photos/x.webp "Caption")).
// The words themselves are text.ts's job.
import type { Token, Tokens } from 'marked';
import { picture, photo } from './photos';
import { reader, facts } from './text.ts';
export { line, facts, slug, plain } from './text.ts';

export interface Figure { src: string; html: string; ratio: number; width: number; caption?: string }
/** A "### Heading" inside a section, with the photo that follows it, if any. */
export interface Item { heading: string; html: string; figure?: Figure }
export interface Section { id?: string; heading?: string; html: string; figures: Figure[]; items: Item[] }

const onlyImage = (t: Token): Tokens.Image[] | null => {
  if (t.type !== 'paragraph') return null;
  const parts = ((t as Tokens.Paragraph).tokens ?? []).filter((x) => !(x.type === 'text' && !x.raw.trim()) && x.type !== 'br');
  return parts.length && parts.every((x) => x.type === 'image') ? (parts as Tokens.Image[]) : null;
};

export async function figure(src: string, alt: string, caption: string | undefined | null, where: string, sizes = '(min-width: 62rem) 45vw, 90vw'): Promise<Figure> {
  if (!alt?.trim()) throw new Error(`${where}: the picture ${src} needs a description.`);
  const img = photo(src, where);
  const { md } = reader(where);
  return { src, html: await picture({ src, alt, sizes, where, max: 1600, cap: true }), ratio: img.width / img.height, width: img.width, caption: caption ? (md.parseInline(caption) as string) : undefined };
}

// A link that is a whole line of its own, not a word in a sentence, gets room to be pressed.
const alone = (html: string): string => html.replace(/(<(?:p|li)>(?:<(?:strong|em)>)*)<a ([^>]*)>(?=(?:(?!<\/a>)[\s\S])*<\/a>(?:<\/(?:strong|em)>)*(?: \(PDF\))?\s*<\/(?:p|li)>)/g, (_, open, attrs) =>
  /class="/.test(attrs) ? (/\bbutton\b/.test(attrs) ? `${open}<a ${attrs}>` : `${open}<a ${attrs.replace('class="', 'class="alone ')}>`) : `${open}<a class="alone" ${attrs}>`);

/**
 * A page's Markdown, section by section. Each "## Heading" starts a section.
 * A picture at the top of a section is its lead photo (a six-and-five story
 * row); a picture right under a "### Heading" belongs to that item (a small
 * photo in a ruled row, at no more than its own size). Pictures go nowhere else.
 */
export async function sections(body: string, where: string): Promise<Section[]> {
  const { md, unique } = reader(where);
  type Raw = { heading?: string; id?: string; tokens: Token[]; figures: Figure[]; items: { heading: Token; tokens: Token[]; figure?: Figure }[] };
  const out: Raw[] = [{ tokens: [], figures: [], items: [] }];
  const tokens = md.lexer(facts(body ?? '', where));
  for (const t of tokens) {
    const now = out[out.length - 1];
    if (t.type === 'heading' && (t as Tokens.Heading).depth === 2) {
      const heading = md.parseInline((t as Tokens.Heading).text) as string;
      out.push({ heading, id: unique(heading), tokens: [], figures: [], items: [] });
      continue;
    }
    if (t.type === 'heading' && (t as Tokens.Heading).depth === 3) { now.items.push({ heading: t, tokens: [] }); continue; }
    const item = now.items.at(-1);
    const pics = onlyImage(t);
    if (pics) {
      if (item && !item.tokens.some((x) => x.type !== 'space') && !item.figure && pics.length === 1) { item.figure = await figure(pics[0].href, pics[0].text, pics[0].title, where, '(min-width: 900px) 18rem, 40vw'); continue; }
      if (!item && !now.tokens.some((x) => x.type !== 'space') && !now.figures.length && pics.length === 1) { now.figures.push(await figure(pics[0].href, pics[0].text, pics[0].title, where)); continue; }
      throw new Error(`${where}: a picture may stand only at the top of a section (its story photo) or right under a "###" heading (that item's photo). ${pics.map((p) => p.href).join(', ')} is elsewhere.`);
    }
    (item ? item.tokens : now.tokens).push(t);
  }
  const html = (list: Token[]) => alone(md.parser(Object.assign(list, { links: tokens.links }) as never) as string);
  return out
    .filter((s) => s.heading || s.figures.length || s.items.length || s.tokens.some((t) => t.type !== 'space'))
    .map((s) => {
      const photoItems = s.items.some((i) => i.figure);
      // Without item photos, the "###" items are part of the section's words, as written.
      if (!photoItems) return { id: s.id, heading: s.heading, figures: s.figures, items: [], html: html([...s.tokens, ...s.items.flatMap((i) => [i.heading, ...i.tokens])]) };
      return { id: s.id, heading: s.heading, figures: s.figures, html: html(s.tokens), items: s.items.map((i) => ({ heading: html([i.heading]), html: html(i.tokens), figure: i.figure })) };
    });
}
/** The words alone, for a description. */
export const words = (body: string): string => body.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/^#+ .*$/gm, ' ').replace(/[*_>]|^\s*-\s/gm, ' ').replace(/\s+/g, ' ').trim();
/** The first sentences that fit, for search results. */
export function brief(body: string, max = 158): string {
  const all = words(body);
  let out = '';
  // "720 E. Vine Drive" is one address, not the end of a sentence.
  const joined = all.replace(/\b([A-Z]|St|Dr|Mr|Ms|Ave|Ste|Rd|Blvd|Dec|vs|a\.m|p\.m)\.(?=\s)/g, '$1\u0001');
  for (const raw of joined.match(/[^.!?]+(?:[.!?]+(?!\s|$|[”"])[^.!?]+)*[.!?]*[”"]?(?=\s|$)/g) ?? [joined]) {
    const s = raw.replaceAll('\u0001', '.'); if ((out + s).trim().length > max) break; out += s; }
  if (out.trim().length > 40) return out.trim();
  return all.length <= max ? all : `${all.slice(0, max - 1).replace(/\s+\S*$/, '').replace(/[,;:]$/, '')}…`;
}
