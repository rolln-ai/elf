// One rule for every link on the site. Editors can change links in the CMS, so
// each is checked when the site is built: a page on this site (written the way
// Firespring wrote WMMI's addresses: /plan-your-visit/ or /plan-your-visit/exhibits.html,
// with an optional #anchor), one mailbox at wmmi.org, the museum's phone number,
// or an address on a host listed in link-hosts.json. scripts/check-guards.mjs
// tests every rule here with hostile input, and scripts/check-links.mjs holds
// every built page to them.
import hosts from './link-hosts.json' with { type: 'json' };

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
  try {
    const u = new URL(href);
    if (u.protocol !== 'https:' || u.username || u.password || u.port) return null;
    return u;
  } catch { return null; }
}
/** A FareHarbor booking link: one of the listed items, never the storefront, never a script. */
export function fareharborOk(href: string): boolean {
  const u = plain(href);
  if (!u || u.hostname !== 'fareharbor.com') return false;
  const m = /^\/(?:embeds\/book\/)?wmmi\/items\/(\d+)\/(?:calendar\/)?$/.exec(u.pathname);
  return !!m && hosts.fareharborItems.includes(m[1]);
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

/** Any link in a page's content. */
export const pageLink = (h: unknown): boolean => !refusedHref(h) && (localPath(h) || mailOk(h) || telOk(h) || approvedUrl(h));

/** Stops the build with a plain message when a link breaks its rule. */
export function to(href: string, where: string): string {
  if (!pageLink(href)) throw new Error(`${where}: the link ${JSON.stringify(href)} is not allowed. It must be a page on this site (/plan-your-visit/ or /education/school-trips.html), one address at wmmi.org, the museum's phone, or an address on a host listed in src/lib/link-hosts.json. To allow a new host, add it there in a reviewed commit.`);
  return href;
}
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
