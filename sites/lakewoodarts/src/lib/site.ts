import site from '../content/settings/site.json';
import home from '../content/settings/home.json';
import showsFile from '../content/settings/shows.json';
import classesFile from '../content/settings/classes.json';
import membership from '../content/settings/membership.json';
import prints from './prints.json';
import media from './media.json';

export { site, home, membership, prints };
export const shows = showsFile.shows;
export const openStudio = classesFile.openStudio;
export const classes = classesFile.classes;

// The demo host is noindexed. Set INDEXABLE=1 at cutover (HANDOFF.md).
export const indexable = process.env.INDEXABLE === '1';

export const buildTime = new Date();
export const upcoming = <T extends { end: string }>(items: T[]) => items.filter((i) => !i.end || new Date(i.end) > buildTime);

const tz = 'America/Denver';
export const fmtDay = (d: Date, year = true) =>
  d.toLocaleDateString('en-US', { timeZone: tz, weekday: 'long', month: 'long', day: 'numeric', ...(year ? { year: 'numeric' } : {}) });
export const fmtShort = (d: Date) => d.toLocaleDateString('en-US', { timeZone: tz, month: 'short', day: 'numeric', year: 'numeric' });
export const fmtTime = (d: Date) =>
  d.toLocaleTimeString('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit' }).replace(':00', '').replace(' AM', ' am').replace(' PM', ' pm');
export const dayKey = (d: Date) => d.toLocaleDateString('en-CA', { timeZone: tz });
export function fmtRange(start: Date, end: Date) {
  if (dayKey(start) === dayKey(end)) return `${fmtDay(start)}, ${fmtTime(start)} to ${fmtTime(end)}`;
  return `${fmtDay(start)} through ${fmtDay(end)}`;
}

type Media = { file: string; w: number; h: number };
const byFile = new Map((Object.values(media) as Media[]).map((m) => [`/media/${m.file}.webp`, m]));
// Width, height, and the 440px thumbnail for a migrated image path.
export function mediaInfo(src: string) {
  const m = byFile.get(src);
  if (!m) return { src, w: undefined, h: undefined, srcset: undefined };
  return { src, w: m.w, h: m.h, srcset: m.w > 440 ? `/media/${m.file}-440.webp 440w, ${src} ${m.w}w` : undefined };
}

// Old lakewoodarts.org paths that moved. Used to rewrite links inside migrated text.
export const moved: Record<string, string> = {
  '/event': '/shows',
  '/classes-workshops-1': '/classes',
  '/classes-workshop-copy': '/classes',
  '/membership-give': '/membership',
  '/donate-index-impact': '/donate',
  '/volunteer': '/get-involved',
  '/partners': '/artists',
  '/coop-member-pages': '/artists',
  '/about-use': '/about',
  '/2026-educational-articles': '/education#y2026',
  '/2025-educational-articles': '/education#y2025',
  '/2024-education-articles': '/education#y2024',
  '/2023-educational-articles': '/education#y2023',
  '/calls-for-art-1': '/calls-for-art',
  '/artist-choice-prospectus': '/artist-choice',
  '/home': '/',
};
// Form pages only work on the current Squarespace site.
const formPages = ['/website-form', '/website-form-2', '/website-form-3', '/show-form'];
export function fixHref(href: string) {
  if (!href) return href;
  let h = href.replace(/^https?:\/\/(www\.)?lakewoodarts\.org/i, '') || '/';
  if (!h.startsWith('/')) return href;
  const [path, hash = ''] = h.split('#');
  const p = path.replace(/\/$/, '') || '/';
  if (formPages.includes(p)) return site.liveSite + p;
  if (moved[p]) return moved[p].includes('#') || !hash ? moved[p] : `${moved[p]}#${hash}`;
  return hash ? `${p}#${hash}` : p;
}
export const fixHtml = (html: string) =>
  html
    .replace(/href="([^"]*)"/g, (_, h) => `href="${fixHref(h.replace(/&amp;/g, '&')).replace(/&/g, '&amp;')}"`)
    .replace(/<a href="(https?:[^"]*)"/g, '<a href="$1" rel="noopener"');

// Headings in migrated text follow the page's own h1: no skipped levels, and each gets an id.
export type HeadState = { last: number; ids: Set<string> };
export const headState = (): HeadState => ({ last: 1, ids: new Set() });
const strip = (h: string) => h.replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/gi, ' ').trim();
export const slugify = (t: string) => t.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
export function levelHeadings(html: string, state: HeadState = headState()) {
  return html.replace(/<h([1-6])\b([^>]*)>([\s\S]*?)<\/h\1>/g, (_, n, attrs: string, inner: string) => {
    if (!strip(inner)) return '';
    state.last = Math.max(2, Math.min(Number(n), state.last + 1));
    let id = /id="([^"]+)"/.exec(attrs)?.[1] ?? slugify(strip(inner));
    if (!id || state.ids.has(id)) id = '';
    if (id) state.ids.add(id);
    return `<h${state.last}${id ? ` id="${id}"` : ''}>${inner}</h${state.last}>`;
  });
}
// Pictograph emoji in LAC's headings are dropped. Everything else stays as written.
export const noEmoji = (s: string) => s.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]\s*/gu, '');
// Rendered markdown from a migrated entry: sized, lazy images, fixed links, level headings.
export function fixBody(html: string, opts: { dropFirstImage?: string } = {}) {
  let out = html;
  if (opts.dropFirstImage) {
    const esc = opts.dropFirstImage.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    out = out.replace(new RegExp(`<p>\\s*<img[^>]*src="${esc}"[^>]*>\\s*</p>`), '');
  }
  out = out.replace(/<img\b([^>]*?)\/?>/g, (_, attrs: string) => {
    const src = /src="([^"]*)"/.exec(attrs)?.[1] ?? '';
    const alt = /alt="([^"]*)"/.exec(attrs)?.[1] ?? '';
    const m = mediaInfo(src);
    return `<img src="${src}" alt="${alt}"${m.w ? ` width="${m.w}" height="${m.h}"` : ''}${m.srcset ? ` srcset="${m.srcset}" sizes="(max-width: 760px) 92vw, 720px"` : ''} loading="lazy" decoding="async">`;
  });
  return levelHeadings(fixHtml(out));
}

// An event page already prints its title, date, and place in the header. Drop
// the imported lines that only repeat them: a heading that restates the title,
// and a short paragraph that is only a date, a time, or the place.
const MONTH = /\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+\d/i;
const WEEKDAY = /^(mon|tues|wednes|thurs|fri|satur|sun)day\b/i;
const squash = (s: string) => s.toLowerCase().replace(/&[a-z#0-9]+;/gi, ' ').replace(/\b(19|20)\d\d\b/g, '').replace(/[^a-z0-9]+/g, '');
export function stripEventRepeats(html: string, title: string, place = '') {
  const t = squash(title);
  return html
    .replace(/<h[2-6]\b[^>]*>([\s\S]*?)<\/h[2-6]>/g, (m, inner: string) => {
      const s = squash(strip(inner));
      return s && (t.includes(s) || s.includes(t)) ? '' : m;
    })
    .replace(/<p>([\s\S]*?)<\/p>/g, (m, inner: string) => {
      const text = strip(inner).replace(/\s+/g, ' ');
      if (!text || text.length > 90) return m;
      const dateOnly = (WEEKDAY.test(text) || MONTH.test(text)) && !/[.!?]\s+\S/.test(text) && !/\$|register|tickets?|free\b/i.test(text) && !/^[^:]{2,30}:/.test(text);
      const placeOnly = place && squash(text) === squash(place);
      return dateOnly || placeOnly ? '' : m;
    });
}
