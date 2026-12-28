import { getCollection } from 'astro:content';
import data from '../content/shows.json';
import site from '../content/site.json';
import routing from '../../routing.json';

export type Photo = { name: string; alt: string; w: number; h: number };
export type Show = { id: string; title: string; when: string; year: number | null; fact: string; page?: boolean; director?: string; about?: string[]; photos?: Photo[]; wall?: string; photoFirst?: boolean; cast?: [string, number, number, string][] };
export const shows = data as unknown as Show[];
/** Shows with their own page, newest first. */
export const past = shows.filter((s) => s.page).reverse();

export async function posts() {
  return (await getCollection('news')).sort((a, b) => b.data.date.localeCompare(a.data.date) || a.id.localeCompare(b.id));
}
const DAY = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
export const day = (iso: string) => DAY.format(new Date(`${iso.slice(0, 10)}T12:00:00Z`));
export const mail = (to: string, subject: string, body: string) => `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/** Where an old address lives now: itself, its new home, or nowhere. */
const moved = new Map(routing.redirects.map((r) => [r.source.replace('{/}?', ''), r.destination]));
const homeOf = (path: string) => {
  let p: string;
  try { p = decodeURIComponent(path.split(/[?#]/)[0]).replace(/\/$/, ''); } catch { return ''; }
  // Only plain addresses on this site. Anything stranger becomes plain text.
  if (!/^(\/[\w.~-]+)*$/.test(p) || routing.gone.includes(p)) return '';
  return moved.get(p) ?? (/\.[a-z0-9]+$/i.test(p) ? p : `${p}/`);
};
// Left out when the posts were copied: personal phone numbers, emails, and buttons that lead nowhere now.
const DEAD = /^(\[(phone|email) removed\]|Call in number is|Click here for Survey$|Download$|Download RSVP Form$|Sign Up Now$|Click here to get a full Character|Download, print, and fill out|Use the below file|Click to access |Watch the video to see a preview|Press the button to purchase|Purchase Season Tickets$|Purchase Special$|Purchase Tickets$|Purchase$)/;
// Buttons that still have somewhere to go.
const LIVE: Record<string, string> = { 'Donate Online': site.links.donate };

/** Picketwire’s words stay as they wrote them. Headings step down in order, and links to the old site go straight to their new home here. */
export function tidy(html: string): string {
  let last = 1;
  return html
    .replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/g, (_a, n, inner) => { last = Math.max(2, Math.min(Number(n), last + 1)); return `<h${last}>${inner}</h${last}>`; })
    .replace(/<img [^>]*>/g, '')
    .replace(/<a href="https?:\/\/(?:www\.)?picketwireplayers\.org\/?([^"]*)">([\s\S]*?)<\/a>/gi, (_a, rest, words) => { const to = homeOf(`/${rest}`); return to ? `<a href="${to}">${words}</a>` : words; })
    .replace(/<p>((?:(?!<\/p>)[\s\S])*)<\/p>/g, (whole, inner) => {
      const words = inner.replace(/<[^>]+>/g, '').trim();
      return LIVE[words] ? `<p><a href="${LIVE[words]}">${words}</a></p>` : DEAD.test(words) ? '' : whole;
    })
    .replace(/<h\d>Watch the video to see a preview![^<]*<\/h\d>/g, '')
    .replace(/Click this button if you’d like to purchase a Gift[^<]*/g, (words) => `<a href="/gift-certificates/">${words}</a>`)
    .replace(/ Click Here(?=<\/p>)| at \[phone removed\]/g, '')
    .replace(/\[email removed\], who is the chairperson/g, 'the chairperson')
    .replace(/href="http:\/\//g, 'href="https://')
    .replace(/<li>\s*<\/li>/g, '');
}
