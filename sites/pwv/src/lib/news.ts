import { getCollection } from 'astro:content';
import media from '../content/media.json';
import alts from '../content/news-alts.json';

type Pic = { name: string; w: number; h: number };
export const pics = media.news as Record<string, Pic>;
const altText = alts as Record<string, string>;

export const picFor = (path?: string): Pic | undefined => (path ? pics[path] : undefined);
export const altFor = (name: string, fallback = ''): string => altText[name] ?? fallback;

export async function allPosts() {
  const posts = await getCollection('news');
  return posts.sort((a, b) => b.data.date.localeCompare(a.data.date));
}

const DAY = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'America/Denver' });
export const longDate = (iso: string) => DAY.format(new Date(iso));

/** PWV's post, as rendered from Markdown, with its pictures served from this site. */
// Links that no longer lead where PWV's post says (checked December 27, 2026). The words stay; the link goes.
const DEAD = ['http://charity.gofundme.com/pwv-rebuild', 'https://fortcollins.oboztrailexperience.com/Welcome', 'http://www.rmbo.org/', 'http://wildflowersofcolorado.com/'];

/** Headings step down one level at a time from the page title, whatever sizes the old editor picked. */
function outline(html: string): string {
  let last = 1;
  return html.replace(/<h([1-6])\b([^>]*)>([\s\S]*?)<\/h\1>/g, (_all, n, attrs, inner) => {
    last = Math.max(2, Math.min(Number(n), last + 1));
    return `<h${last}${attrs}>${inner}</h${last}>`;
  });
}

export function postHtml(html: string): string {
  return outline(html)
    // A leftover show/hide control from the old site.
    .replace(/<p><a href="\/" title="Click to open!">[\s\S]*?<\/a><\/p>/g, '')
    .replace(/<a href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, (all, href, inner) => (DEAD.includes(href) ? inner : all))
    .replace(/href="https?:\/\/(?:www\.)?pwv\.org\/?"/g, 'href="/"')
    .replace(/href="http:\/\/www\.sfl\.org\/"/g, 'href="https://www.sfl.org/"')
    // A photo that opens larger opens this site's copy.
    .replace(/href="https:\/\/pwv\.org(\/images\/[^"]+\.(?:jpe?g|png|webp))"/gi, (all, src) => { const pic = pics[decodeURI(src)]; return pic ? `href="/news/${pic.name}.webp"` : all; })
    .replace(/<a [^>]*>\s*<img [^>]*register-online\.png[^>]*>\s*<\/a>/g, '')
    .replace(/<img ([^>]*)src="pwv-media:([^"]+)"([^>]*)>/g, (_all, before, src, after) => {
      const path = decodeURI(src);
      if (/media\/jce\/icons|register-online/.test(path)) return '';
      if (/trailnotes-lower-dadds-gulch/.test(path)) return `<img src="/posters/trailnotes-lower-dadds-gulch.webp" width="960" height="532" alt="${altFor('trailnotes-lower-dadds-gulch')}" loading="lazy">`;
      const pic = pics[path];
      if (!pic) throw new Error(`No picture for ${path}. Run scripts/import-media.mjs.`);
      const own = `${before} ${after}`.match(/alt="([^"]*)"/)?.[1] ?? '';
      return `<img src="/news/${pic.name}.webp" width="${pic.w}" height="${pic.h}" alt="${altFor(pic.name, own).replace(/"/g, '&quot;')}" loading="lazy"${pic.w < 480 ? ' class="small"' : ''}>`;
    })
    .replace(/<table>/g, '<div class="scroll" tabindex="0"><table>')
    .replace(/<\/table>/g, '</table></div>');
}
