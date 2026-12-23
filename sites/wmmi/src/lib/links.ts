// One rule for every link on the site. Editors can change links in the CMS, so
// each is checked when the site is built, before it renders: first a known shape
// (a page on this site, written the way Firespring wrote WMMI's addresses:
// /plan-your-visit/ or /plan-your-visit/exhibits.html, with an optional #anchor,
// and one that exists; one mailbox at wmmi.org; the museum's phone number; an
// address on a host listed in link-hosts.json; or site:<key>), then the field's own
// destination rule (security review S2 and S3):
//   - each setting in site.json's links matches its pin in link-hosts.json: the
//     one FareHarbor item (with only the listed query options) or the one exact
//     address for that action;
//   - page words reach FareHarbor and the mailing list only through site:<key>,
//     so each action has one destination and the mailing list one address;
//   - a wmmi.org page only from this site's page at the same path (a form links
//     to its own page), a wmmi.org file only from the Archives page, and neither
//     in a cutover build (INDEXABLE=1), where they would point at the new site or
//     at a departing host (S7).
// scripts/check-guards.mjs tests every rule here with hostile input, and
// scripts/check-links.mjs holds every anchor of every built page to them.
import { readFileSync } from 'node:fs';
import hosts from './link-hosts.json' with { type: 'json' };
import siteJson from '../content/settings/site.json' with { type: 'json' };

const open = hosts.open as Record<string, string[]>;
export const DONATE_PAGE = hosts.donatePage;
export const DONATE_ONLINE = hosts.donateOnline;
const WMMI_FILE = new RegExp(hosts.wmmiFiles);

/** A page on this site: / , /folder/ , /folder/page.html , each with an optional #anchor. */
export function localPath(href: unknown): boolean {
  if (typeof href !== 'string') return false;
  if (/^#[a-z0-9-]+$/.test(href)) return true;
  return /^\/(?:[a-z0-9-]+\/)*(?:[a-z0-9-]+\.html)?(?:#[a-z0-9-]+)?$/.test(href) && !href.includes('//');
}
/** True for any address the site refuses outright, wherever it would go. */
export function refusedHref(href: unknown): boolean {
  if (typeof href !== 'string') return true;
  const h = href.toLowerCase();
  if (/apikey=|api_key=|autologin|auto_login|sessionid=|session_id=|token=|[?&]sid=/i.test(h)) return true;
  return hosts.refused.some((r) => h.includes(r));
}
function plain(href: string): URL | null {
  // Written exactly: no space or control character a browser would quietly strip.
  if (/^[\s\u0000-\u001f]|[\s\u0000-\u001f]$/.test(href) || /[\t\n\r]/.test(href)) return null;
  try {
    const u = new URL(href);
    if (u.protocol !== 'https:' || u.username || u.password || u.port) return null;
    return u;
  } catch { return null; }
}
/** The FareHarbor item a booking link opens, or null: the item's page or its booking
 *  flow, with no query or only full-items=yes then flow=no or a flow number. */
export function fareharborItem(href: unknown): string | null {
  if (typeof href !== 'string') return null;
  const u = plain(href);
  if (!u || u.hostname !== 'fareharbor.com' || u.hash) return null;
  const m = /^\/(?:embeds\/book\/)?wmmi\/items\/(\d+)\/(?:calendar\/)?$/.exec(u.pathname);
  if (!m || !/^(?:\?full-items=yes(?:&flow=(?:no|\d+))?)?$/.test(u.search)) return null;
  return m[1];
}
/** A FareHarbor booking link: one of the listed items, never the storefront, never a script. */
export const fareharborOk = (href: string): boolean => { const i = fareharborItem(href); return !!i && hosts.fareharborItems.includes(i); };
type Pin = { fareharbor?: string; exact?: string; host?: string };
export const PINS = hosts.pins as Record<string, Pin>;
/** True when a site.json link matches its action's pin: the one item, the one address, or the one host. */
export function pinOk(key: string, href: unknown): boolean {
  const p = PINS[key];
  if (!p || typeof href !== 'string' || refusedHref(href)) return false;
  if (p.fareharbor) return fareharborItem(href) === p.fareharbor;
  if (p.exact) return href === p.exact;
  if (p.host) { const u = plain(href); return !!u && u.hostname === p.host && !u.hash; }
  return false;
}
/** An outside address on a listed host (any group by default). */
export function approvedUrl(href: unknown, groups: string[] = Object.keys(open)): boolean {
  if (typeof href !== 'string' || refusedHref(href)) return false;
  if (hosts.http.includes(href)) return groups.length === Object.keys(open).length;
  if (hosts.wmmiPages.includes(href) || WMMI_FILE.test(href)) return true;
  const u = plain(href);
  if (!u) return false;
  if (u.hostname === 'fareharbor.com') return groups.includes('booking') && fareharborOk(href);
  return groups.some((g) => (open[g] ?? []).includes(u.hostname));
}
/** One mailbox at wmmi.org, with nothing after it. */
export const mailOk = (h: unknown): boolean => typeof h === 'string' && /^mailto:[A-Za-z0-9._+-]+@wmmi\.org$/i.test(h);
/** The museum's phone number only. */
export const telOk = (h: unknown): boolean => h === 'tel:+17194880880';

/** Any link in a page's content, by its shape alone. */
export const pageLink = (h: unknown): boolean => !refusedHref(h) && (localPath(h) || mailOk(h) || telOk(h) || approvedUrl(h));

/** Every page this site builds, by its public address: the kept and new rows of docs/url-map.csv
 *  (read from the site's folder, where every build and check runs). */
const PAGES = new Set(readFileSync('docs/url-map.csv', 'utf8').trim().split('\n').slice(1).map((l) => l.split(',')).filter((c) => c[1] === 'kept' || c[1] === 'new').map((c) => c[2]));
export const sitePage = (h: string): boolean => PAGES.has(h.split('#')[0] || '/');
const WMMI_PAGE = /^https:\/\/wmmi\.org(\/[^?#]*)$/;
const BOOKED = new Set(['fareharbor.com', 'signup.e2ma.net']);
const cutover = () => process.env.INDEXABLE === '1';
/** Why a link in page words may not render on a page, or null when it may. The page is
 *  its public address; without one, a wmmi.org page is refused (only a page's own
 *  buttons and links may name one). */
export function contentWhy(href: unknown, page?: string): string | null {
  if (typeof href !== 'string' || !href) return 'it is missing';
  if (refusedHref(href)) return 'it is refused (a sign-in, key, or file address)';
  if (/^#[a-z0-9-]+$/.test(href)) return null;
  if (href.startsWith('/')) return !localPath(href) ? 'a page on this site is written /folder/ or /folder/page.html' : sitePage(href) ? null : 'there is no such page on this site';
  if (href.startsWith('mailto:')) return mailOk(href) ? null : 'an email link is one mailbox at wmmi.org';
  if (href.startsWith('tel:')) return telOk(href) ? null : "a phone link is the museum's number";
  if (!/^https?:\/\//.test(href)) return 'it is not a known kind of address';
  if (WMMI_FILE.test(href)) {
    if (page !== hosts.archivesPage) return 'a wmmi.org file is linked from the Archives page only';
    return cutover() ? 'a cutover build may not link a file on the departing wmmi.org host (HANDOFF.md, Cutover)' : null;
  }
  const own = WMMI_PAGE.exec(href);
  if (own) {
    if (!page || own[1] !== page) return `a wmmi.org page is linked only from this site's page at the same path (${own[1]})`;
    return cutover() ? 'a cutover build may not link a form to its own page (HANDOFF.md, Cutover)' : null;
  }
  const u = plain(href);
  if (u && BOOKED.has(u.hostname)) return 'page words reach FareHarbor and the mailing list through site:<key> (site:tickets), never by address';
  return approvedUrl(href) ? null : 'it is not on a host listed in src/lib/link-hosts.json';
}
const SITE = siteJson.links as Record<string, string>;
/** Every site.json link against its pin, when the site is built. */
for (const [k, v] of Object.entries(SITE)) if (!pinOk(k, v)) throw new Error(`site.json: links.${k} (${JSON.stringify(v)}) is not ${PINS[k] ? `its pinned destination in src/lib/link-hosts.json (${JSON.stringify(PINS[k])})` : 'a pinned action: add its pin to src/lib/link-hosts.json in a reviewed commit'}.`);
/** One link from page words, checked and filled in: site:<key> becomes the pinned setting. */
export function resolve(raw: unknown, where: string, page?: string): string {
  if (typeof raw === 'string' && raw.startsWith('site:')) {
    const key = raw.slice(5);
    if (!(key in SITE) || !pinOk(key, SITE[key])) throw new Error(`${where}: ${JSON.stringify(raw)} names no pinned link in site.json.`);
    return SITE[key];
  }
  const why = contentWhy(raw, page);
  if (why) throw new Error(`${where}: the link ${JSON.stringify(raw)} is not allowed: ${why}. A link is a page on this site (/plan-your-visit/ or /education/school-trips.html), one address at wmmi.org, the museum's phone, site:<key> for a booking or the mailing list, or an address on a host listed in src/lib/link-hosts.json. To allow a new host, add it there in a reviewed commit.`);
  return raw as string;
}
/** Stops the build with a plain message when a link in a line of words breaks its rule. */
export const to = (href: string, where: string, page?: string): string => resolve(href, where, page);
/** Why a finished page may not carry an outside address, or null when it may. */
export function refused(address: string, page: string): string | null {
  if (refusedHref(address)) return 'refused (a sign-in, key, or file address)';
  if (address === DONATE_ONLINE && page !== DONATE_PAGE) return 'the FareHarbor donation item, which belongs on the Donate page only';
  if (approvedUrl(address)) return null;
  return 'not listed in src/lib/link-hosts.json';
}
const decode = (s: string) => s.replace(/&amp;|&#38;|&#x26;/gi, '&');
/** Every outside link in one built page that does not belong there. */
export const strayLinks = (html: string, page: string): string[] =>
  [...html.matchAll(/\shref="((?:https?|file|javascript|data):[^"]*)"/gi)].map((m) => decode(m[1])).flatMap((a) => { const why = refused(a, page); return why ? [`${a} is ${why}`] : []; });
export const anchors = (html: string) => [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)].map((m) => ({
  href: decode(/\shref="([^"]*)"/i.exec(m[1])?.[1] ?? ''),
  words: m[2].replace(/<span class="sr">[\s\S]*?<\/span>/gi, '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim(),
}));
/** Every Donate link on a built page that goes anywhere but the Donate page, and a page with none. */
export function wrongDonate(html: string): string[] {
  const bad: string[] = [];
  const all = anchors(html);
  for (const a of all) if (/^donate( now)?$/i.test(a.words) && a.href !== DONATE_PAGE) bad.push(`"${a.words}" goes to ${a.href}, not ${DONATE_PAGE}`);
  if (!all.some((a) => a.words === 'Donate' && a.href === DONATE_PAGE)) bad.push('there is no Donate link to the Donate page');
  return bad;
}
/** A built page's main content, without the header, the menu, or the footer. */
export const mainOf = (html: string): string => /<main\b[\s\S]*?<\/main>/i.exec(html)?.[0] ?? '';
