// Turns a page's Markdown into its sections. Each "## Heading" starts one, with
// an id for links. A paragraph that is only a picture becomes one of its
// section's figures (the title is the caption: ![what it shows](/photos/x.webp "Caption")).
// The words themselves are text.ts's job.
import type { Token, Tokens } from 'marked';
import { picture, photo } from './photos';
import { reader, facts } from './text.ts';
export { line, facts, slug, plain } from './text.ts';

export interface Figure { src: string; html: string; ratio: number; width: number; caption?: string }
export interface Section { id?: string; heading?: string; html: string; figures: Figure[] }

const onlyImage = (t: Token): Tokens.Image[] | null => {
  if (t.type !== 'paragraph') return null;
  const parts = ((t as Tokens.Paragraph).tokens ?? []).filter((x) => !(x.type === 'text' && !x.raw.trim()) && x.type !== 'br');
  return parts.length && parts.every((x) => x.type === 'image') ? (parts as Tokens.Image[]) : null;
};

export async function figure(src: string, alt: string, caption: string | undefined | null, where: string, sizes = '(min-width: 900px) 56vw, 90vw'): Promise<Figure> {
  if (!alt?.trim()) throw new Error(`${where}: the picture ${src} needs a description.`);
  const img = photo(src, where);
  const { md } = reader(where);
  return { src, html: await picture({ src, alt, sizes, where, max: 1600 }), ratio: img.width / img.height, width: img.width, caption: caption ? (md.parseInline(caption) as string) : undefined };
}

// A link that is a whole line of its own, not a word in a sentence, gets room to be pressed.
const alone = (html: string): string => html.replace(/(<(?:p|li)>(?:<(?:strong|em)>)*)<a ([^>]*)>(?=(?:(?!<\/a>)[\s\S])*<\/a>(?:<\/(?:strong|em)>)*(?: \(PDF\))?\s*<\/(?:p|li)>)/g, (_, open, attrs) =>
  /class="/.test(attrs) ? (/\bbutton\b/.test(attrs) ? `${open}<a ${attrs}>` : `${open}<a ${attrs.replace('class="', 'class="alone ')}>`) : `${open}<a class="alone" ${attrs}>`);

export async function sections(body: string, where: string): Promise<Section[]> {
  const { md, unique } = reader(where);
  const out: { heading?: string; id?: string; tokens: Token[]; figures: Figure[] }[] = [{ tokens: [], figures: [] }];
  const tokens = md.lexer(facts(body ?? '', where));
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
    // Three or more pictures share a row, so each needs a smaller file.
    .map((s) => ({ id: s.id, heading: s.heading, figures: s.figures.length > 2 ? s.figures.map((f) => ({ ...f, html: f.html.replace(/sizes="[^"]*"/g, 'sizes="(min-width: 900px) 24vw, (min-width: 721px) 32vw, 46vw"') })) : s.figures, html: alone(md.parser(Object.assign(s.tokens, { links: tokens.links }) as never) as string) }));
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
