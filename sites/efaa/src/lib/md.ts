import { marked } from 'marked';

// Markdown from the CMS and the migrated WordPress content. Raw HTML is not
// expected; anything left over is escaped rather than rendered.
const renderer = new marked.Renderer();
renderer.html = ({ text }) => text.replace(/</g, '&lt;').replace(/>/g, '&gt;');
renderer.link = ({ href, title, tokens }) => {
  const text = marked.Parser.parseInline(tokens, { renderer });
  const external = /^https?:\/\//.test(href) && !/^https?:\/\/(www\.)?efaa\.org/.test(href);
  return `<a href="${href}"${title ? ` title="${title}"` : ''}${external ? ' rel="noopener"' : ''}>${text}</a>`;
};
renderer.image = ({ href, text }) => `<img src="${href}" alt="${text.replace(/"/g, '&quot;')}" loading="lazy" decoding="async">`;

export const md = (s: string) => marked.parse(s ?? '', { renderer, async: false }) as string;
export const mdInline = (s: string) => marked.parseInline(s ?? '', { renderer, async: false }) as string;
