// One-time migration: crawled WordPress HTML (.crawl/html) -> Markdown content.
// Posts go to src/content/posts/<slug>.md, pages to src/content/pages/<id>.md.
// Images on ensightskills.org keep their /wp-content/uploads/ path (mirrored into
// public/ by scripts/migrate/mirror-uploads.mjs). Images pasted from Google Docs
// (googleusercontent.com) are downloaded to public/media/legacy/.
// usage: node scripts/migrate/wp-to-md.mjs
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { parseHTML } from 'linkedom';
import TurndownService from 'turndown';

const ROOT = new URL('../../', import.meta.url).pathname;
const HTML = ROOT + '.crawl/html/';
const dead = new Set(
  readFileSync(ROOT + '.crawl/dl.log', 'utf8').split('\n').filter((l) => l.startsWith('404')).map((l) => l.split(' ')[2]),
);
const live = new Set(
  readFileSync(ROOT + '.crawl/dl.log', 'utf8').split('\n').filter((l) => l.startsWith('200')).map((l) => l.split(' ')[2]),
);
const ytTitles = {
  kIJGt8sCRfI: 'Simon Wheatcroft: The Blind Ultramarathon Runner who Refuses to Quit (WIRED)',
  mnu2FkuPdCU: 'Ensight Skills Center and Curtis Strong Center Video',
  'cQ8j7hMK-40': 'Denny Overcoming Obstacles',
  bX4vNaJx8rE: 'When You Can’t Believe Your Eyes: Self-Advocacy and Low Vision (APH)',
  _Z5lq9ThO4Q: 'Interacting with the Public when you Have Low Vision',
  KHlyvxaJygA: 'Vision Loss: coping with emotions and learning to thrive with Penn Street',
  '2Vsh2pfuOsw': 'Coping with Your Feelings About Losing Vision: How to find Help and Support (APH)',
  WtP2t6aNnOc: 'A Vision Of The Future (BBC Click)',
  ND1GyRvtmyY: 'Eccentric Viewing (Macular Disease Society)',
};

const legacyDir = ROOT + 'public/media/legacy/';
mkdirSync(legacyDir, { recursive: true });
const toFetch = [];

const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', emDelimiter: '*', codeBlockStyle: 'fenced' });
td.keep(['figure', 'figcaption']);
td.addRule('video', {
  filter: (n) => n.nodeName === 'P' && n.classList?.contains('yt-placeholder'),
  replacement: (_c, n) => `\n\n${n.outerHTML}\n\n`,
});
td.addRule('figure', {
  filter: 'figure',
  replacement: (_c, n) => {
    const img = n.querySelector('img');
    if (!img) return _c;
    const cap = n.querySelector('figcaption');
    const alt = (img.getAttribute('alt') || '').replace(/"/g, '&quot;');
    const w = img.getAttribute('width'), h = img.getAttribute('height');
    const dims = w && h ? ` width="${w}" height="${h}"` : '';
    return `\n\n<figure><img src="${img.getAttribute('src')}" alt="${alt}"${dims} loading="lazy" decoding="async">${cap ? `<figcaption>${cap.textContent.trim()}</figcaption>` : ''}</figure>\n\n`;
  },
});

const abs = (u) => (u || '').replace(/^https?:\/\/(www\.)?ensightskills\.org/i, '');

function cleanContent(el, doc) {
  // Drop scripts, forms, WP chrome, empty placeholders.
  el.querySelectorAll('script, style, form, noscript, .sharedaddy, .wp-block-spacer, .sfsi_widget, .sfsiaftrpstwpr').forEach((n) => n.remove());
  // Images: rewrite src, drop dead ones, drop srcset.
  el.querySelectorAll('img').forEach((img) => {
    let src = img.getAttribute('data-src') || img.getAttribute('src') || '';
    img.removeAttribute('srcset');
    img.removeAttribute('sizes');
    img.removeAttribute('data-src');
    img.removeAttribute('class');
    img.removeAttribute('style');
    if (/googleusercontent\.com/.test(src)) {
      const name = createHash('sha1').update(src).digest('hex').slice(0, 16) + '.jpg';
      toFetch.push([src, legacyDir + name]);
      img.setAttribute('src', '/media/legacy/' + name);
      return;
    }
    const p = abs(src).split('?')[0];
    if (p.startsWith('/wp-content/plugins/') || /pixel\.gif|aws-badge|blindness\.org/.test(src)) return img.remove();
    if (p.startsWith('/wp-content/uploads/')) {
      if (dead.has(p) || !live.has(p)) {
        // Try the full-size original if the resized variant was not fetched.
        if (dead.has(p)) return (img.closest('figure') || img).remove();
      }
      img.setAttribute('src', p);
      return;
    }
    (img.closest('figure') || img).remove();
  });
  // YouTube iframes -> click-to-load placeholder (site.js upgrades it).
  el.querySelectorAll('iframe').forEach((f) => {
    const src = f.getAttribute('src') || '';
    const m = src.match(/youtube(?:-nocookie)?\.com\/embed\/([A-Za-z0-9_-]{11})/);
    const wrap = f.closest('figure') || f;
    if (m) {
      const p = doc.createElement('p');
      p.className = 'yt-placeholder';
      p.innerHTML = `<a class="yt" data-yt="${m[1]}" href="https://www.youtube.com/watch?v=${m[1]}">Play video: ${ytTitles[m[1]] || 'video on YouTube'}</a>`;
      wrap.replaceWith(p);
    } else if (/open\.spotify\.com\/embed\/episode\/([A-Za-z0-9]+)/.test(src)) {
      const id = src.match(/episode\/([A-Za-z0-9]+)/)[1];
      const p = doc.createElement('p');
      p.innerHTML = `<a href="https://open.spotify.com/episode/${id}">Listen on Spotify: ${f.getAttribute('title')?.replace(/^Spotify Embed: /, '') || 'podcast episode'}</a>`;
      wrap.replaceWith(p);
    } else {
      wrap.remove();
    }
  });
  // WordPress oEmbed blockquotes: keep the link, drop the hidden wrapper.
  el.querySelectorAll('blockquote.wp-embedded-content').forEach((b) => {
    const a = b.querySelector('a');
    const p = doc.createElement('p');
    if (a) p.innerHTML = `<a href="${a.getAttribute('href')}">${a.textContent}</a>`;
    b.replaceWith(p);
  });
  // Links: make on-site links relative.
  el.querySelectorAll('a[href]').forEach((a) => {
    const h = a.getAttribute('href');
    if (/^https?:\/\/(www\.)?ensightskills\.org/i.test(h)) a.setAttribute('href', abs(h) || '/');
    a.removeAttribute('target');
    a.removeAttribute('rel');
    a.removeAttribute('data-type');
    a.removeAttribute('data-id');
  });
}

function toMarkdown(el) {
  let md = td.turndown(el.innerHTML);
  md = md
    .replace(/\[googlesitekit-end-of-content\]/g, '')
    // Leftover Visual Composer and slideshow shortcodes (escaped by turndown).
    .replace(/\\\[\/?vc\\?_[^\]]*?\\\]/g, "")
    .replace(/\\\[slideshow\\\\?_deploy[^\]]*?\\\]/g, '')
    .replace(/ /g, ' ')
    .replace(/\[\]\([^)]*\)/g, "")
    .replace(/\n{3,}/g, '\n\n')
    .replace(/^\s*\*\*\s*\*\*\s*$/gm, '')
    .trim();
  return md + '\n';
}

const yaml = (v) => JSON.stringify(v ?? '');
const files = readdirSync(HTML).filter((f) => f.endsWith('.html'));
const taxonomy = { categories: {}, tags: {}, authors: {} };
const outPosts = ROOT + 'src/content/posts/';
const outPages = ROOT + 'src/content/pages/';
mkdirSync(outPosts, { recursive: true });
mkdirSync(outPages, { recursive: true });
let nPosts = 0, nPages = 0;

for (const f of files) {
  const html = readFileSync(HTML + f, 'utf8');
  const { document: doc } = parseHTML(html);
  const canonical = doc.querySelector('link[rel="canonical"]')?.getAttribute('href') || '';
  const path = abs(canonical) || '/';
  const isPost = doc.body.classList.contains('single-post');
  const title = doc.querySelector('h1.entry-title')?.textContent.trim() || doc.querySelector('h1')?.textContent.trim() || '';
  const desc = doc.querySelector('meta[name="description"]')?.getAttribute('content') || '';
  const published = doc.querySelector('meta[property="article:published_time"]')?.getAttribute('content') || '';
  const modified = doc.querySelector('meta[property="article:modified_time"]')?.getAttribute('content') || '';
  const content = doc.querySelector('.entry-content');
  if (!content) { console.warn('no content', f); continue; }
  cleanContent(content, doc);
  const body = toMarkdown(content);
  const slug = path.replace(/^\/|\/$/g, '').replace(/\//g, '--') || 'home';

  if (isPost) {
    const cats = [...doc.querySelectorAll('.cat-links a')].map((a) => {
      const s = abs(a.getAttribute('href')).replace(/^\/category\/|\/$/g, '');
      taxonomy.categories[s] = a.textContent.trim();
      return s;
    });
    const tags = [...doc.querySelectorAll('.tags-links a')].map((a) => {
      const s = abs(a.getAttribute('href')).replace(/^\/tag\/|\/$/g, '');
      taxonomy.tags[s] = a.textContent.trim();
      return s;
    });
    const au = doc.querySelector('.byline a');
    const authorSlug = au ? abs(au.getAttribute('href')).replace(/^\/author\/|\/$/g, '') : '';
    if (authorSlug) taxonomy.authors[authorSlug] = au.textContent.trim();
    const thumb = doc.querySelector('.post-thumbnail img');
    let image = '', imageAlt = '';
    if (thumb) {
      const p = abs(thumb.getAttribute('src')).split('?')[0];
      if (live.has(p)) { image = p; imageAlt = thumb.getAttribute('alt') || ''; }
    }
    const fm = [
      '---',
      `title: ${yaml(title)}`,
      `date: ${yaml(published)}`,
      modified ? `updated: ${yaml(modified)}` : null,
      `author: ${yaml(authorSlug)}`,
      `categories: ${JSON.stringify(cats)}`,
      `tags: ${JSON.stringify(tags)}`,
      `description: ${yaml(desc)}`,
      image ? `image: ${yaml(image)}` : null,
      image ? `imageAlt: ${yaml(imageAlt)}` : null,
      `oldPath: ${yaml(path)}`,
      '---',
      '',
    ].filter((x) => x !== null).join('\n');
    // Post slugs are the old path's last segment (posts live at the root).
    writeFileSync(outPosts + slug + '.md', fm + body);
    nPosts++;
  } else {
    const fm = ['---', `title: ${yaml(title)}`, `path: ${yaml(path)}`, `description: ${yaml(desc)}`, published ? `date: ${yaml(published)}` : null, modified ? `updated: ${yaml(modified)}` : null, '---', ''].filter((x) => x !== null).join('\n');
    writeFileSync(outPages + slug + '.md', fm + body);
    nPages++;
  }
}

// Category parents come from the sitemap's nested paths.
const catUrls = readFileSync(ROOT + '.crawl/category.urls', 'utf8').split('\n').filter(Boolean);
const catTree = {};
for (const u of catUrls) {
  const parts = abs(u).replace(/^\/category\/|\/$/g, '').split('/');
  const slug = parts.at(-1);
  catTree[slug] = { path: parts.join('/'), parent: parts.length > 1 ? parts.at(-2) : null, name: null };
}
for (const [k, v] of Object.entries(taxonomy.categories)) {
  const leaf = k.split('/').at(-1);
  if (catTree[leaf]) catTree[leaf].name = v;
}
taxonomy.categoryTree = catTree;
writeFileSync(ROOT + 'src/content/settings/taxonomy.json', JSON.stringify(taxonomy, null, 2) + '\n');

// Fetch Google-hosted images once.
let ok = 0;
for (const [src, out] of toFetch) {
  if (existsSync(out)) { ok++; continue; }
  try {
    const r = await fetch(src);
    if (r.ok) { writeFileSync(out, Buffer.from(await r.arrayBuffer())); ok++; }
    else console.warn('legacy image', r.status, src.slice(0, 80));
  } catch (e) { console.warn('legacy image failed', src.slice(0, 80)); }
}
console.log({ nPosts, nPages, legacyImages: `${ok}/${toFetch.length}` });
