import { marked } from 'marked';
import dims from './media-dims.json' with { type: 'json' };

// Markdown from the CMS and the migrated WordPress content (security review,
// finding 1). Every attribute is escaped; links may only be https, http,
// mailto, tel, a site path or an in-page anchor; images only a site path or
// https. Anything else renders as plain text. Raw HTML is escaped, never
// rendered. External links get rel="noopener noreferrer". Tests:
// scripts/tests/md.test.mts (`pnpm test`).

export const attr = (s: string) =>
  String(s ?? '').replace(/[&"'<>]/g, (c) => ({ '&': '&amp;', '"': '&quot;', "'": '&#39;', '<': '&lt;', '>': '&gt;' })[c] as string);

const SITE = /^\/(?!\/)/; // "/path", never "//host"
export function safeHref(href: string): string | null {
  const h = String(href ?? '').trim();
  if (!h) return null;
  if (h.startsWith('#') || SITE.test(h)) return h;
  if (/^(mailto|tel):[^\s]+$/i.test(h)) return h;
  try {
    const u = new URL(h);
    return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : null;
  } catch {
    return null;
  }
}
export function safeSrc(src: string): string | null {
  const s = String(src ?? '').trim();
  if (SITE.test(s)) return s;
  try {
    return new URL(s).protocol === 'https:' ? s : null;
  } catch {
    return null;
  }
}
export const isExternal = (href: string) => /^https?:\/\//i.test(href) && !/^https?:\/\/(www\.)?efaa\.org(\/|$)/i.test(href);
export const relFor = (href: string) => (isExternal(href) ? 'noopener noreferrer' : undefined);

const renderer = new marked.Renderer();
renderer.html = ({ text }) => attr(text);
renderer.link = function ({ href, title, tokens }) {
  const text = this.parser.parseInline(tokens);
  const safe = safeHref(href);
  if (!safe) return text;
  const rel = relFor(safe);
  return `<a href="${attr(safe)}"${title ? ` title="${attr(title)}"` : ''}${rel ? ` rel="${rel}"` : ''}>${text}</a>`;
};
renderer.image = ({ href, text, title }) => {
  const safe = safeSrc(href);
  if (!safe) return attr(text);
  const d = (dims as Record<string, [number, number]>)[safe];
  const wh = d ? ` width="${d[0]}" height="${d[1]}"` : '';
  return `<img src="${attr(safe)}" alt="${attr(text)}"${title ? ` title="${attr(title)}"` : ''}${wh} loading="lazy" decoding="async">`;
};

export interface MdOptions {
  /** 'all' (posts), 'info' (pages: only EFAA's informational graphics), 'none'. */
  images?: 'all' | 'info' | 'none';
  /** Demote headings so the body's top level is h2 (the page owns the h1). */
  shiftHeadings?: boolean;
}
// Pages keep EFAA's lists and scorecards that carry information found nowhere
// else on the page; tile photos, flyers and stock images are dropped
// (design review 1, 2).
const INFO = /wish-list|shopping-list|donation-list|scorecard|dashboard|community-dasboard/i;

function prepare(src: string, o: MdOptions) {
  let s = src ?? '';
  if (o.images && o.images !== 'all') {
    s = s.replace(/\[!\[[^\]]*\]\([^)]*\)\]\([^)]*\)/g, '').replace(/!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g, (all, alt, url) => (o.images === 'info' && INFO.test(url) ? `![${alt || 'Image from EFAA: ' + url.split('/').pop().replace(/[-_]/g, ' ').replace(/\.\w+$/, '')}](${url})` : ''));
  }
  // A photo followed by an italic line is EFAA's caption: use it as alt text too.
  s = s.replace(/!\[\]\(([^)\s]+)\)\s*\n\*([^*\n]{3,200})\*/g, (_, url, cap) => `![${cap.trim()}](${url})\n\n*${cap.trim()}*`);
  // "Learn More" links name the section they belong to (link text that makes sense alone).
  if (o.images !== 'all') {
    let last = '';
    s = s
      .split('\n')
      .map((line) => {
        const h = line.match(/^#{1,6} (.+)$/);
        if (h) last = h[1].replace(/[*_]/g, '').trim();
        return last ? line.replace(/\[(Learn More|Learn more|Aprenda Más|Aprenda más)\]\(/g, (_, t) => `[${t.replace('More', 'more').replace('Más', 'más')}: ${last}](`) : line;
      })
      .join('\n');
  }
  if (o.shiftHeadings) {
    const levels = [...s.matchAll(/^(#{1,6}) /gm)].map((m) => m[1].length);
    const min = levels.length ? Math.min(...levels) : 2;
    if (min !== 2) s = s.replace(/^(#{1,6}) /gm, (_, h) => '#'.repeat(Math.min(6, Math.max(2, h.length - min + 2))) + ' ');
    // Never skip a level (v2 review 14): /about/who-we-are/ opens with h3s
    // before its first h2. A heading is at most one level below the one before it.
    let prev = 1;
    s = s.replace(/^(#{1,6}) /gm, (_, h) => {
      const level = Math.min(h.length, prev + 1);
      prev = level;
      return '#'.repeat(level) + ' ';
    });
  }
  return s;
}
// <p><img></p><p><em>caption</em></p> -> <figure> with <figcaption>
const figures = (html: string) =>
  html.replace(/<p>(<img [^>]+>)<\/p>\s*<p><em>([^<]{3,200})<\/em><\/p>/g, '<figure class="figure">$1<figcaption class="caption">$2</figcaption></figure>');

export const md = (s: string, o: MdOptions = { images: 'all' }) => figures(marked.parse(prepare(s, o), { renderer, async: false }) as string);
export const mdInline = (s: string) => marked.parseInline(s ?? '', { renderer, async: false }) as string;
