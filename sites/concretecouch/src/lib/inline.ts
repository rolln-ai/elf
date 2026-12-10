// Text that comes from the CMS (front matter and settings) is shown as text.
// The only markup it may carry is a link, written either as Markdown
// ([label](/path/)) or as a plain <a href="...">; anything else is escaped, and
// a link only survives if it goes somewhere safe.
export const safeHref = (href: string): boolean => /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(href.trim());

const esc = (s: string): string =>
  s.replace(/&(?!(?:[a-z][a-z0-9]*|#\d+|#x[0-9a-f]+);)/gi, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function inline(text: string): string {
  const link = /<a href="([^"]*)">([^<]*)<\/a>|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let out = '';
  let last = 0;
  for (const m of text.matchAll(link)) {
    out += esc(text.slice(last, m.index));
    const href = m[1] ?? m[4];
    const label = m[2] ?? m[3];
    out += safeHref(href) ? `<a href="${esc(href)}">${esc(label)}</a>` : esc(label);
    last = m.index + m[0].length;
  }
  return out + esc(text.slice(last));
}
