import { marked } from 'marked';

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
  return `<img src="${attr(safe)}" alt="${attr(text)}"${title ? ` title="${attr(title)}"` : ''} loading="lazy" decoding="async">`;
};

export const md = (s: string) => marked.parse(s ?? '', { renderer, async: false }) as string;
export const mdInline = (s: string) => marked.parseInline(s ?? '', { renderer, async: false }) as string;
