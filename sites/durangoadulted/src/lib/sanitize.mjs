// Story (blog post) bodies are Markdown an editor writes in the CMS, and Markdown
// lets raw HTML through. Before a post reaches the page its rendered HTML is
// rebuilt here from an allowlist: the few elements a post needs, with only an
// href on links and an id on headings. Anything that could run, embed, or
// collect (script, iframe, form, input, button, img, svg, style, and the like)
// is dropped with everything inside it. Every other unknown tag is dropped and
// its text kept. Every link must pass the same destination rules as the links
// set in the CMS's other fields (src/lib/link-hosts.json); one that doesn't
// stops the build with a sentence that says where it is.
// Plain JavaScript with no dependencies, so the build scripts can use it too.
import hosts from './link-hosts.json' with { type: 'json' };

const KEEP = new Set(['p', 'br', 'hr', 'strong', 'b', 'em', 'i', 's', 'del', 'sup', 'sub', 'code', 'pre', 'blockquote', 'ul', 'ol', 'li', 'h2', 'h3', 'h4', 'h5', 'h6', 'a']);
const VOID = new Set(['br', 'hr']);
// Dropped with their contents.
const DROP = new Set(['script', 'style', 'iframe', 'frame', 'frameset', 'object', 'embed', 'applet', 'form', 'textarea', 'select', 'option', 'button', 'noscript', 'template', 'svg', 'math', 'title', 'head', 'video', 'audio', 'canvas', 'picture', 'map', 'dialog', 'portal', 'xmp', 'noembed', 'noframes', 'plaintext']);
// Void elements that are never kept (no closing tag to look for).
const DROP_VOID = new Set(['img', 'input', 'link', 'meta', 'base', 'source', 'track', 'area', 'param', 'wbr', 'col', 'keygen', 'image']);

const OPEN_HOSTS = [...['site', 'partners', 'social', 'maps'].flatMap((g) => hosts[g]), ...hosts.cited.hosts];
const MAIL = new RegExp(`^mailto:[A-Za-z0-9._%+-]+@(${hosts.mail.map((h) => h.replace(/\./g, '\\.')).join('|')})(\\?subject=[^"<>]*)?$`, 'i');
const PAID = new Set([...Object.entries(hosts.pinned).filter(([k]) => k !== '_about').map(([, v]) => v), ...hosts.paymentPages.allowed]);

/** May a post link here? The same rules as the CMS's own link fields. */
export function postHrefOk(href) {
  if (typeof href !== 'string') return false;
  const h = href.trim();
  if (/[\u0000-\u001f\s]/.test(h)) return false;
  if (/^#[A-Za-z0-9_-]+$/.test(h)) return true;
  if (/^\/(?![/\\])[^\s\\]*$/.test(h)) return true;
  if (MAIL.test(h)) return true;
  if (/^tel:\+1[0-9]{10}$/.test(h)) return true;
  let u;
  try { u = new URL(h); } catch { return false; }
  if (u.protocol !== 'https:' || u.username || u.password || u.port) return false;
  const host = u.hostname.toLowerCase();
  if (OPEN_HOSTS.includes(host)) return true;
  // Payment and sign-up pages: only the pinned addresses and reviewed ticket pages, exactly.
  return PAID.has(h);
}

const decode = (v) => v.replace(/&#x([0-9a-f]+);?/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&#([0-9]+);?/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const attr = (v) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const attrsOf = (s) => {
  const out = {};
  for (const m of s.matchAll(/([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g)) out[m[1].toLowerCase()] = decode(m[2] ?? m[3] ?? m[4] ?? '');
  return out;
};

/**
 * Rebuilds a rendered post body from the allowlist.
 * @param {string} html the HTML Astro rendered from the post's Markdown
 * @param {string} where the post, for the error message
 */
export function sanitizePost(html, where = 'a blog post') {
  let out = '';
  let i = 0;
  const open = [];
  const bad = [];
  const tag = /<(\/?)([A-Za-z][A-Za-z0-9-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/y;
  while (i < html.length) {
    const lt = html.indexOf('<', i);
    if (lt < 0) { out += html.slice(i).replace(/>/g, '&gt;'); break; }
    out += html.slice(i, lt).replace(/>/g, '&gt;');
    i = lt;
    if (html.startsWith('<!--', i)) { const end = html.indexOf('-->', i + 4); i = end < 0 ? html.length : end + 3; continue; }
    tag.lastIndex = i;
    const m = tag.exec(html);
    if (!m) { out += '&lt;'; i++; continue; }
    i = tag.lastIndex;
    const [, close, rawName, rest] = m;
    const name = rawName.toLowerCase();
    if (DROP.has(name)) {
      if (close || /\/\s*$/.test(rest)) continue;
      // skip to the matching close tag, counting nested ones of the same name
      const re = new RegExp(`<(/?)${name}\\b(?:[^>"']|"[^"]*"|'[^']*')*>`, 'gi');
      re.lastIndex = i;
      let depth = 1, n;
      while (depth && (n = re.exec(html))) depth += n[1] ? -1 : 1;
      i = depth ? html.length : re.lastIndex;
      continue;
    }
    if (DROP_VOID.has(name) || !KEEP.has(name)) continue;
    if (close) {
      const at = open.lastIndexOf(name);
      if (at < 0) continue;
      while (open.length > at) out += `</${open.pop()}>`;
      continue;
    }
    const a = attrsOf(rest);
    let keep = '';
    if (name === 'a') {
      // Markdown turns a bare www.durangoadulted.org into an http:// link. The center's own host is always https.
      if (typeof a.href === 'string') a.href = a.href.replace(new RegExp(`^http://(${hosts.site.map((h) => h.replace(/\./g, '\\.')).join('|')})(?=[/?#]|$)`, 'i'), 'https://$1');
      if (!postHrefOk(a.href ?? '')) { bad.push(a.href ?? '(no address)'); continue; }
      keep = ` href="${attr(a.href.trim())}"`;
    } else if (/^h[2-6]$/.test(name) && a.id && /^[a-z0-9-]+$/.test(a.id)) {
      keep = ` id="${a.id}"`;
    }
    out += `<${name}${keep}>`;
    if (!VOID.has(name)) open.push(name);
  }
  while (open.length) out += `</${open.pop()}>`;
  if (bad.length) {
    throw new Error(`${where} links to ${bad.map((b) => JSON.stringify(b)).join(', ')}. A post may link to a page on this site, an address at ${hosts.mail.join(' or ')}, or a host in src/lib/link-hosts.json (payment and sign-up pages only by their exact pinned or listed address). To allow a new source or partner, add its host there in code review.`);
  }
  // A paragraph that is one link and nothing else gets a full-size (48px) target.
  return out.replace(/<p>(\s*<a href="[^"]*">[^<]*<\/a>\s*)<\/p>/g, '<p class="line">$1</p>');
}
