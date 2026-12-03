// One-time migration of www.efaa.org (WordPress REST snapshot, Dec 3, 2026)
// into this site's content collections. Run from sites/efaa/:
//
//   node scripts/migrate/content.mjs            # writes Markdown + downloads images
//   node scripts/migrate/content.mjs --no-media # Markdown only
//
// Writes:
//   src/content/pages/<path>.md      every WordPress page (75), at its own path,
//                                    except the Spanish pages, which move under /es/
//   src/content/posts/<slug>.md      every blog post (93)
//   src/content/history/<slug>.md    the 11 "announcement" history entries
//   public/media/<yyyy>/<mm>/<name>.webp   images used in that content, max 1600 px
//   docs/crawl/media-map.json        old upload URL -> new /media/ path
//
// Stock images (iStock, Getty, Pexels and similar) are left out everywhere.
// WPBakery shortcodes are turned into headings or dropped; the embedded
// donation, ticket and map code (vc_raw_html) is recorded in docs/inventory.md
// and rendered by the page templates instead (frontmatter `form`).
//
// Don't re-run after launch: the CMS owns this content, and a re-run would
// overwrite staff edits. Kept as the record of where every line came from.
import fs from 'node:fs';
import path from 'node:path';
import TurndownService from 'turndown';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '../..');
const crawl = (f) => JSON.parse(fs.readFileSync(path.join(root, 'docs/crawl', f), 'utf8'));
const pages = crawl('pages.json');
const posts = crawl('posts.json');
const media = crawl('media.json');
const cats = crawl('categories.json');
const tags = crawl('tags.json');
const history = crawl('announcement.json');
const withMedia = !process.argv.includes('--no-media');

export const ORIGIN = 'https://www.efaa.org';
// Old Spanish page paths and their new home under /es/.
export const SPANISH = {
  '/inicio/': '/es/',
  '/recibir-ayuda/': '/es/recibir-ayuda/',
  '/recibir-ayuda/asistencia-financiera/': '/es/recibir-ayuda/asistencia-financiera/',
  '/recibir-ayuda/banco-de-comida/': '/es/recibir-ayuda/banco-de-comida/',
  '/recibir-ayuda/citas-horario-de-atencion/': '/es/recibir-ayuda/citas-horario-de-atencion/',
  '/recibir-ayuda/programa-de-ninos/': '/es/recibir-ayuda/programa-de-ninos/',
  '/recibir-ayuda/recursos/': '/es/recibir-ayuda/recursos/',
  '/recibir-ayuda/regalos-y-comida/': '/es/recibir-ayuda/regalos-y-comida/',
  '/recibir-ayuda/vivienda-para-familias/': '/es/recibir-ayuda/vivienda-para-familias/',
  '/donar/': '/es/donar/',
  '/ser-voluntario/': '/es/ser-voluntario/',
  '/horario-y-ubicacion/': '/es/horario-y-ubicacion/',
  '/acerca-de-efaa/': '/es/acerca-de-efaa/',
  '/declaraciones-politicas-de-privacidad/': '/es/declaraciones-politicas-de-privacidad/',
};
// Old paths that are empty on WordPress and only ever redirected or held a
// plugin (checked live, docs/inventory.md). They get a 301 in the URL map, not a page.
const SKIP_PAGES = new Set(['/fundraise/', '/wishlist/', '/get-help/family-housing-2/', '/volunteer/volunteer-opportunities/']);
const STOCK = /istock|getty|pexels|shutterstock|adobestock|unsplash|affection-children-dad|close-up-photo-of-baby|appetizer-bowl/i;

const decode = (s) =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ');
const pathOf = (u) => {
  const p = u.replace(/^https?:\/\/(www\.)?efaa\.org/i, '');
  return p || '/';
};

// ---------------------------------------------------------------- media
const mediaMap = {};
const byUrl = new Map();
for (const m of media) byUrl.set(m.source_url, m);
const baseOf = (u) => u.replace(/-\d+x\d+(?=\.\w+$)/, '').replace(/-scaled(?=\.\w+$)/, '');
const localFor = (u) => {
  const m = u.match(/\/wp-content\/uploads\/(\d{4})\/(\d{2})\/([^?#]+)$/);
  if (!m) return null;
  const name = baseOf(m[3]).replace(/\.\w+$/, '').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
  return `/media/${m[1]}/${m[2]}/${name}.webp`;
};
const wanted = new Map(); // local path -> list of candidate source URLs (largest first)
function useImage(u) {
  if (!u || STOCK.test(u) || !/\.(jpe?g|png|webp|gif)$/i.test(u)) return null;
  u = u.replace(/^http:/, 'https:').replace('://efaa.org', '://www.efaa.org');
  if (!u.startsWith(ORIGIN + '/wp-content/uploads/')) return null;
  const local = localFor(u);
  if (!local) return null;
  const b = baseOf(u);
  const ext = b.match(/\.\w+$/)[0];
  const cands = [b, b.replace(ext, '-scaled' + ext), u];
  wanted.set(local, [...new Set([...(wanted.get(local) || []), ...cands])]);
  mediaMap[u] = local;
  return local;
}

// ---------------------------------------------------------------- html -> md
const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', emDelimiter: '*' });
td.remove(['script', 'style', 'noscript', 'form', 'button', 'input', 'select', 'textarea']);
td.addRule('iframe', {
  filter: 'iframe',
  replacement: (_, node) => {
    const src = node.getAttribute('src') || '';
    if (/youtube|vimeo/.test(src)) return `\n\n[Watch the video](${src.replace('/embed/', '/watch?v=')})\n\n`;
    return '';
  },
});
td.addRule('img', {
  filter: 'img',
  replacement: (_, node) => {
    const src = node.getAttribute('src') || node.getAttribute('data-src') || '';
    const local = useImage(src);
    if (!local) return '';
    const alt = (node.getAttribute('alt') || '').replace(/[[\]]/g, '');
    return `![${alt}](${local})`;
  },
});

function cleanHtml(h) {
  return (
    h
      // WPBakery headings -> real headings
      .replace(/\[vc_custom_heading[^\]]*?text=[”"“]([^”"]*)[”"][^\]]*?tag:(h\d)[^\]]*\]/g, (_, t, tag) => `<${tag}>${t}</${tag}>`)
      .replace(/\[vc_custom_heading[^\]]*?text=[”"“]([^”"]*)[”"][^\]]*\]/g, (_, t) => `<h2>${t}</h2>`)
      // embedded code (forms, maps): rendered by the templates instead
      .replace(/\[vc_raw_html[^\]]*\][\s\S]*?\[\/vc_raw_html\]/g, '')
      // any other shortcode
      .replace(/\[\/?[a-z_-]+(?:\s[^\]]*)?\]/gi, '')
      // "En Español" / "English" switch links: the layout has its own language switch
      .replace(/<a[^>]*>\s*(?:En Español|In English|English)\s*<\/a>/gi, '')
  );
}

// Old links -> the new site's final paths (no redirect hops inside the site).
function fixLinks(md) {
  return md
    .replace(/\]\((?:https?:)?\/\/(?:www\.)?efaa\.org(\/[^)\s]*)?\)/gi, (_, p = '/') => `](${p})`)
    .replace(/\]\((\/[^)\s#?]*)([^)\s]*)\)/g, (all, p, rest) => {
      if (p.startsWith('/wp-content/uploads/')) {
        if (/\.pdf$/i.test(p)) return `](${p}${rest})`;
        const local = useImage(ORIGIN + p);
        return local ? `](${local})` : `](${ORIGIN}${p}${rest})`;
      }
      const slash = /\.[a-z0-9]+$/i.test(p) || p.endsWith('/') ? p : p + '/';
      return `](${SPANISH[slash] || slash}${rest})`;
    });
}

const toMd = (h, title = '') =>
  // WordPress link titles ("See Dates", "Learn More") are leftovers
  fixLinks(td.turndown(cleanHtml(h)).replace(/\]\(([^)\s]+) "[^"]*"\)/g, '](\$1)'))
    // the layout carries the English/Español switch
    .replace(/^\s*\[\**(?:En Español|In English|English|Ver en Español)\**\]\([^)]*\)\s*$/gim, '')
    // the template prints the title as the page's h1
    .replace(new RegExp('^#{1,2} ' + title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*\\n'), '')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/^\s*\\?-\s*$/gm, '')
    .trim();

const yaml = (o) =>
  '---\n' +
  Object.entries(o)
    .filter(([, v]) => v !== undefined && v !== null && !(Array.isArray(v) && !v.length))
    .map(([k, v]) => `${k}: ${JSON.stringify(v)}`)
    .join('\n') +
  '\n---\n';
const write = (rel, text) => {
  const f = path.join(root, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, text);
};

// The page templates render these WordPress embeds (see docs/inventory.md).
const BB_ENV = 'p-7R8tdifWHkKpxDhmjSF0DA';
const FORMS = {
  '/donate/give-now/': { kind: 'donor', id: '1e631ec3-15f2-4b21-a20f-d46bdd895117', svc: 'tcs' },
  '/donate/double-your-impact/': { kind: 'donor', id: '1e631ec3-15f2-4b21-a20f-d46bdd895117', svc: 'tcs' },
  '/donate/summer-match/': { kind: 'donor', id: '1e631ec3-15f2-4b21-a20f-d46bdd895117', svc: 'tcs' },
  '/donate/give-now-urgent-appeal/': { kind: 'donor', id: '1e631ec3-15f2-4b21-a20f-d46bdd895117', svc: 'tcs' },
  '/donate/healthy-food/': { kind: 'donor', id: '1e631ec3-15f2-4b21-a20f-d46bdd895117', svc: 'tcs' },
  '/donate/give-monthly/': { kind: 'donor', id: '20d49f37-473c-4343-81d9-edc4d19cbbae', svc: 'tcs' },
  '/donate/qr/': { kind: 'donor', id: 'b9d38c29-a501-4d82-b96f-666bbc8c42d9', svc: 'tcs' },
  '/donate/give-now-paypal/': { kind: 'donor', id: '46c2053c-518e-4b52-9d34-0dbd48209ebd', svc: 'tcs' },
  '/donate/give-now-event/': { kind: 'donor', id: 'deeffb2b-7e76-4a16-8bd3-dd4f65ba2244', svc: 'renxt' },
  '/donate/give-now-giving-tree/': { kind: 'donor', id: '9ccfb5b7-19de-4779-8a14-eabcc3652a13', svc: 'renxt' },
  '/donate/farm-to-table-tickets-2026/': { kind: 'registration', id: 'a79f8b19-fdd8-4e5c-9bd2-81afaa5c2540' },
  '/donate/farm-to-table-tickets/': { kind: 'registration', id: 'f45a497a-436f-43ff-ba8b-44f1a9fc4e76' },
  '/donate/friendfest-tickets/': { kind: 'registration', id: '1effa3ea-d1d6-4359-9dc0-053be69a17e4' },
};
const SECTION = (p) =>
  p.startsWith('/get-help') || p.startsWith('/es/recibir-ayuda') || /hours-location|horario/.test(p)
    ? 'help'
    : p.startsWith('/donate') || p.startsWith('/es/donar') || /farm-to-table|friendfest|fundraise/.test(p)
      ? 'give'
      : p.startsWith('/volunteer') || p.startsWith('/es/ser-voluntario')
        ? 'volunteer'
        : 'about';

// ---------------------------------------------------------------- pages
let pageCount = 0;
for (const p of pages) {
  const old = pathOf(p.link);
  if (old === '/' || old === '/blog/' || SKIP_PAGES.has(old)) continue; // home and blog index are templates
  const newPath = SPANISH[old] || old;
  const lang = SPANISH[old] ? 'es' : 'en';
  const title = decode(p.title.rendered) || decode(p.yoast_head_json?.title || '').replace(/\s*[-|–]\s*EFAA.*$/, '');
  const description = decode(p.yoast_head_json?.description || p.yoast_head_json?.og_description || '');
  const ogImage = p.yoast_head_json?.og_image?.[0]?.url;
  const fm = {
    title,
    description: description || undefined,
    path: newPath,
    lang,
    section: SECTION(newPath),
    image: ogImage && !/logo/i.test(ogImage) ? useImage(ogImage) || undefined : undefined,
    form: FORMS[old] ? { ...FORMS[old], env: BB_ENV } : undefined,
    wpId: p.id,
    wpModified: p.modified.slice(0, 10),
  };
  const file = newPath === '/es/' ? 'src/content/pages/es/index.md' : `src/content/pages${newPath.replace(/\/$/, '')}.md`;
  write(file, yaml(fm) + '\n' + toMd(p.content.rendered, title) + '\n');
  pageCount++;
}

// ---------------------------------------------------------------- posts
const catSlug = Object.fromEntries(cats.map((c) => [c.id, c.slug]));
const tagSlug = Object.fromEntries(tags.map((t) => [t.id, t.slug]));
const mediaById = new Map(media.map((m) => [m.id, m]));
// The posts WordPress listed under /blog/language/espanol/ (Dec 3, 2026), plus
// posts whose title is in Spanish.
const spanishListed = new Set(
  [...fs.readFileSync(path.join(root, 'docs/crawl/html/blog__language__espanol.html'), 'utf8').matchAll(/href="https:\/\/www\.efaa\.org\/blog\/([a-z0-9-]+)\/"/g)].map((m) => m[1]),
);
for (const p of posts) {
  const fmImg = mediaById.get(p.featured_media);
  const image = fmImg && !/logo/i.test(fmImg.source_url) ? useImage(fmImg.source_url) : undefined;
  const title = decode(p.title.rendered).trim();
  const excerpt = decode(p.excerpt.rendered.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').replace(/\[…\]|\[&hellip;\]|…$/g, '…').trim();
  const fm = {
    title,
    description: decode(p.yoast_head_json?.description || '') || excerpt.slice(0, 200) || undefined,
    date: p.date.slice(0, 10),
    updated: p.modified.slice(0, 10),
    categories: p.categories.map((c) => catSlug[c]).filter(Boolean),
    tags: p.tags.map((t) => tagSlug[t]).filter(Boolean),
    image: image || undefined,
    imageAlt: image ? decode(fmImg.alt_text || '') || undefined : undefined,
    spanish: spanishListed.has(p.slug) || undefined,
    wpId: p.id,
  };
  write(`src/content/posts/${p.slug}.md`, yaml(fm) + '\n' + toMd(p.content.rendered, title) + '\n');
}

// ---------------------------------------------------------------- history
for (const h of history) {
  const year = +(h.announcement_date || '').match(/(\d{4})$/)?.[1] || 0;
  const image = h.announcement_image && h.announcement_image.url ? useImage(h.announcement_image.url) : undefined;
  write(
    `src/content/history/${h.slug}.md`,
    yaml({ title: decode(h.title.rendered), year, image: image || undefined, wpId: h.id }) + '\n' + toMd(h.content.rendered) + '\n',
  );
}

// ---------------------------------------------------------------- download
fs.writeFileSync(path.join(root, 'docs/crawl/media-map.json'), JSON.stringify(mediaMap, null, 1));
console.log(`${pageCount} pages, ${posts.length} posts, ${history.length} history entries, ${wanted.size} images`);
if (withMedia) {
  let ok = 0;
  const missing = [];
  for (const [local, cands] of wanted) {
    const out = path.join(root, 'public', local);
    if (fs.existsSync(out)) { ok++; continue; }
    let done = false;
    for (const u of cands) {
      try {
        const res = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; elf-day-migrate/1.0)' } });
        if (!res.ok || !(res.headers.get('content-type') || '').startsWith('image/')) continue;
        const buf = Buffer.from(await res.arrayBuffer());
        fs.mkdirSync(path.dirname(out), { recursive: true });
        await sharp(buf, { failOn: 'none' }).rotate().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).webp({ quality: 74 }).toFile(out);
        done = true;
        ok++;
        break;
      } catch {}
    }
    if (!done) missing.push(local + ' <- ' + cands[0]);
    await new Promise((r) => setTimeout(r, 250));
  }
  fs.writeFileSync(path.join(root, 'docs/crawl/media-missing.txt'), missing.join('\n') + '\n');
  console.log(`images: ${ok} saved, ${missing.length} missing (docs/crawl/media-missing.txt)`);
}

// Images that were already broken on www.efaa.org (404 there on Dec 3, 2026,
// listed in docs/crawl/media-missing.txt) are dropped from the content rather
// than carried over as broken images.
{
  const dirs = ['src/content/pages', 'src/content/posts', 'src/content/history'];
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
  let dropped = 0;
  for (const d of dirs) {
    for (const f of walk(path.join(root, d))) {
      const s = fs.readFileSync(f, 'utf8');
      const out = s
        .replace(/!\[[^\]]*\]\((\/media\/[^)]+)\)/g, (all, p) => (fs.existsSync(path.join(root, 'public', p)) ? all : (dropped++, '')))
        .replace(/^image: "(\/media\/[^"]+)"\n/m, (all, p) => (fs.existsSync(path.join(root, 'public', p)) ? all : (dropped++, '')))
        .replace(/^imageAlt: .*\n(?![\s\S]*^image:)/m, (all) => all);
      if (out !== s) fs.writeFileSync(f, out);
    }
  }
  console.log(`dropped ${dropped} references to images missing on www.efaa.org`);
}
