// Cleans rendered Markdown before it goes on a page. Markdown lets an editor
// type raw HTML, so this keeps a short list of text elements and attributes and
// drops the rest. The Content-Security-Policy in vercel.json is the second
// guard; this is the first.
import { parseHTML } from 'linkedom';
import { safeHref } from './inline';

const KEEP = new Set(['p', 'a', 'strong', 'em', 'b', 'i', 'u', 's', 'del', 'ins', 'mark', 'small', 'sup', 'sub', 'br', 'hr', 'ul', 'ol', 'li', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote', 'code', 'pre', 'span', 'div', 'img', 'picture', 'source', 'figure', 'figcaption', 'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'caption', 'abbr', 'cite', 'q', 'dl', 'dt', 'dd', 'details', 'summary']);
// Removed with everything inside them. Any other unknown element is unwrapped: its text stays.
const DROP = new Set(['script', 'style', 'iframe', 'frame', 'frameset', 'object', 'embed', 'applet', 'form', 'input', 'button', 'select', 'textarea', 'link', 'meta', 'base', 'svg', 'math', 'template', 'noscript', 'audio', 'video', 'canvas', 'dialog', 'title', 'head']);
const ATTRS: Record<string, string[]> = {
  '*': ['id', 'lang', 'title'],
  a: ['href'],
  img: ['src', 'srcset', 'sizes', 'alt', 'width', 'height', 'loading', 'decoding'],
  source: ['srcset', 'sizes', 'type', 'media'],
  ol: ['start', 'reversed'],
  th: ['scope', 'colspan', 'rowspan', 'align'],
  td: ['colspan', 'rowspan', 'align'],
};
const safeSrc = (v: string) => /^(https:\/\/|\/(?!\/))/i.test(v.trim());

export function clean(html: string): string {
  const { document } = parseHTML(`<!doctype html><html><body><div id="__clean">${html}</div></body></html>`);
  const root = document.getElementById('__clean')!;
  for (const el of [...root.querySelectorAll('*')]) {
    if (!el.parentNode) continue;
    const tag = el.tagName.toLowerCase();
    if (DROP.has(tag)) { el.remove(); continue; }
    if (!KEEP.has(tag)) { el.replaceWith(...el.childNodes); continue; }
    const allowed = [...ATTRS['*'], ...(ATTRS[tag] ?? [])];
    for (const attr of [...el.attributes]) {
      const name = attr.name.toLowerCase();
      if (!allowed.includes(name)) { el.removeAttribute(attr.name); continue; }
      if (name === 'href' && !safeHref(attr.value)) el.removeAttribute(attr.name);
      if (name === 'src' && !safeSrc(attr.value)) el.removeAttribute(attr.name);
      if (name === 'srcset' && !attr.value.split(',').every((part) => safeSrc(part.trim().split(/\s+/)[0] ?? ''))) el.removeAttribute(attr.name);
    }
  }
  return root.innerHTML;
}
