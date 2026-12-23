// The private volunteer page on wmmi.org (security review S1) lists booked school
// groups for WMMI's education volunteers, interns, and staff. The crawl keeps only
// its routing record: the page's address in the sitemap, an index record that says
// "Not kept" with no title, words, forms, or embeds, an empty link list, a short
// "Not kept" note in its Markdown and full-text files, links from other pages to
// the page's address itself, and shared images that also appear on public pages.
// Anything else about the page, or any address under it, is a problem.
//   privateProblems(files)   files: [[name, text], ...] from docs/crawl
export const PRIVATE = '/education/education-volunteer';
const under = (href) => { try { const p = new URL(href, 'https://wmmi.org').pathname; return p === `${PRIVATE}.html` || p.startsWith(`${PRIVATE}/`) || p.startsWith(`${PRIVATE}.html/`); } catch { return false; } };
const page = (href) => { try { return new URL(href, 'https://wmmi.org').pathname === `${PRIVATE}.html`; } catch { return false; } };
const named = (s) => typeof s === 'string' && s.includes('education-volunteer');

export function privateProblems(files) {
  const out = [];
  const json = (name, text) => { try { return JSON.parse(text); } catch { out.push(`${name}: not JSON`); return null; } };
  for (const [name, text] of files) {
    if (!named(text)) continue;
    const base = name.split('/').pop();
    if (/education-volunteer/.test(base)) {
      // Its own Markdown and full-text files: the "Not kept" note only.
      if (!/Not kept/.test(text) || text.length > 700) out.push(`${name}: keeps more than the "Not kept" note`);
      continue;
    }
    if (base === '_sitemap.json') {
      const d = json(name, text); if (!d) continue;
      const extra = JSON.stringify({ ...d, urls: (d.urls ?? []).filter((u) => !page(u.url)) });
      if ((d.urls ?? []).some((u) => under(u.url) && !page(u.url)) || named(extra)) out.push(`${name}: keeps an address under the private page`);
      continue;
    }
    if (base === '_index.json') {
      const d = json(name, text); if (!d) continue;
      for (const r of d) {
        if (!named(JSON.stringify(r))) continue;
        if (!page(r.url) || !page(r.finalUrl ?? r.url)) { out.push(`${name}: keeps a record for ${r.url ? new URL(r.url).pathname.slice(0, 40) : 'an address'} under the private page`); continue; }
        const routing = r.title === 'Not kept' && !r.h1 && !r.words && !(r.forms ?? []).length && !(r.embeds ?? []).length;
        const keys = Object.keys(r).filter((k) => !['url', 'finalUrl', 'status', 'file', 'title', 'h1', 'words', 'forms', 'embeds', 'lastmod', 'note'].includes(k));
        if (!routing || keys.length) out.push(`${name}: the private page's record keeps more than its routing record`);
      }
      continue;
    }
    if (base === '_links.json') {
      const d = json(name, text); if (!d) continue;
      for (const [from, list] of Object.entries(d)) {
        if (under(from)) { if (!page(from) || (list ?? []).length) out.push(`${name}: keeps ${(list ?? []).length} link(s) from the private page or under it`); continue; }
        for (const l of list ?? []) if (under(l.href ?? l) && !page(l.href ?? l)) out.push(`${name}: a link from ${new URL(from).pathname} goes under the private page`);
      }
      continue;
    }
    if (base === '_images.json') {
      const d = json(name, text); if (!d) continue;
      for (const im of d) {
        const pages = im.pages ?? [];
        if (!named(JSON.stringify(im))) continue;
        const rest = { ...im, pages: pages.filter((p) => !page(p)) };
        if (pages.some((p) => under(p) && !page(p)) || named(JSON.stringify(rest)) || !rest.pages.length) out.push(`${name}: keeps an image that only the private page shows, or one under it`);
      }
      continue;
    }
    out.push(`${name}: names the private page`);
  }
  return out;
}
