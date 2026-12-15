// Where a link set in the CMS, or written in a page's content file, may go.
// Every such link is parsed as a URL and checked here before a build can
// finish, so a content edit cannot send a visitor to an unrelated donation,
// sign-up, or payment page, or to a javascript: or data: address. The hosts
// and the exact addresses live in link-hosts.json.
// This file imports nothing from Astro, so the content schema, the settings
// loader, and the build scripts can all use it.
import hosts from './link-hosts.json' with { type: 'json' };
import newsletters from '../content/settings/newsletters.json' with { type: 'json' };

type Group = 'site' | 'social' | 'video' | 'shops' | 'public' | 'partners';
/** The two addresses that take money on every page: exact, not just the host. */
export const pinned = { giving: hosts.pinned.donate, coloradoGives: hosts.pinned.coloradoGives } as const;
type Pin = keyof typeof pinned;
const isPin = (rule: string): rule is Pin => rule in pinned;

/** One outside destination: its exact address, and the pages (or page#section) it belongs on. */
type Entry = { address: string; on: string[] };
/** Forms, wish lists, and single documents, each named for its one purpose. */
const kinds: Record<string, Record<string, Entry>> = { form: hosts.forms.named, wishlist: hosts.wishLists.named, doc: hosts.docs.named };
/** Event gift funds, each named for its event's file name. */
const funds: Record<string, Entry> = hosts.giftFunds.named;
const entries: Entry[] = [...Object.values(kinds), funds].flatMap((k) => Object.values(k));

const BASE = 'https://local.invalid';
const has = (o: object, k: string) => Object.prototype.hasOwnProperty.call(o, k);

/** A page on this site: /path, with an optional query or #anchor. */
export function localPath(href: unknown): boolean {
  if (typeof href !== 'string' || !/^\/(?![/\\])[^\s\\]*$/.test(href)) return false;
  try {
    const u = new URL(href, BASE);
    return u.origin === BASE && !/[\u0000-\u001f]/.test(href);
  } catch {
    return false;
  }
}

/** The address parsed once, if it is plain https written in its standard spelling. */
function plain(href: unknown): URL | null {
  if (typeof href !== 'string') return null;
  try {
    const u = new URL(href);
    const same = u.href === href || u.href === `${href}/`;
    return same && u.protocol === 'https:' && !u.username && !u.password && !u.port ? u : null;
  } catch {
    return null;
  }
}
/** An https address on one of the named groups of hosts. */
export function approvedUrl(href: unknown, groups: Group[]): boolean {
  const u = plain(href);
  return !!u && groups.some((g) => hosts[g].includes(u.hostname));
}
const OPEN: Group[] = ['site', 'social', 'video', 'shops', 'public', 'partners'];
/** The view page of one file on Google Drive, and nothing else at Google. */
const driveFile = (h: unknown) => !!plain(h) && /^https:\/\/drive\.google\.com\/file\/d\/[A-Za-z0-9_-]{20,100}\/view$/.test(String(h));
const mailOk = (h: string) => new RegExp(`^mailto:[A-Za-z0-9._%+-]+@(${hosts.mail.map((m) => m.replace(/\./g, '\\.')).join('|')})$`).test(h);
const telOk = (h: string) => /^tel:\+1[0-9]{10}$/.test(h);

/** "form:volunteer" to the address listed under that name, or null. */
function byName(href: unknown): string | null {
  const m = typeof href === 'string' && /^(form|wishlist|doc|newsletter):([a-z0-9-]+)$/.exec(href);
  if (!m) return null;
  if (m[1] === 'newsletter') return m[2] === 'latest' ? newsletters.issues[0]?.href ?? null : null;
  return has(kinds[m[1]], m[2]) ? kinds[m[1]][m[2]].address : null;
}
/** The address a link in the content goes to. A name becomes its one listed address. */
export const resolve = (href: string): string => byName(href) ?? href;

/** The gift fund of one event, by the event's file name. */
export function giftFund(event: string): string {
  if (!has(funds, event)) throw new Error(`The event "${event}" has words for a gift-fund link, but no gift fund is listed for it. Add one to giftFunds in src/lib/link-hosts.json in code review, or clear the words.`);
  return funds[event].address;
}

// The rule for each kind of link field.
export const rules = {
  /** The Donate button: La Puente's own Little Green Light form, exactly. */
  giving: (h: unknown) => h === pinned.giving,
  /** The Colorado Gives link: La Puente's own page there, exactly. */
  coloradoGives: (h: unknown) => h === pinned.coloradoGives,
  /** A newsletter issue: the view page of one file on Google Drive. */
  document: driveFile,
  /** Social profiles. */
  social: (h: unknown) => approvedUrl(h, ['social']),
  /** La Puente's own site. */
  site: (h: unknown) => approvedUrl(h, ['site']),
  /** Any link in a page's text: a page here, an address at lapuente.net, a plain
   *  phone number, a pinned address, a name from link-hosts.json, a Drive file, or
   *  one of the open hosts. A form, a gift fund, or a wish list is accepted by its
   *  name only, so the same address is never typed twice. */
  page: (h: unknown): boolean =>
    typeof h === 'string' && (localPath(h) || mailOk(h) || telOk(h) || h === pinned.giving || h === pinned.coloradoGives ||
      byName(h) !== null || driveFile(h) || approvedUrl(h, OPEN)),
};
export type Rule = keyof typeof rules;
const listOf = (groups: Group[]) => groups.flatMap((g) => hosts[g]).join(', ');
export const say = (rule: Rule) =>
  isPin(rule) ? `must be exactly ${pinned[rule]}`
    : rule === 'document' ? 'must be a Google Drive file link like https://drive.google.com/file/d/…/view'
    : rule === 'page' ? `must be a page on this site starting with /, a name from src/lib/link-hosts.json (form:volunteer, wishlist:vegi), a Google Drive file link, an email address at lapuente.net, a phone number, or a plain https address on ${listOf(OPEN)}`
    : `must be a plain https address on ${listOf([rule])}`;

/** Stops the build with a plain message when a link breaks its rule. */
export function mustBe(rule: Rule, href: unknown, where: string): void {
  if (typeof href !== 'string' || !rules[rule](href)) {
    const how = isPin(rule) ? 'That address is pinned. To change it, change its pinned value in src/lib/link-hosts.json in the same reviewed commit.' : 'To allow a new host or address, add it to src/lib/link-hosts.json in code review.';
    throw new Error(`${where} ${say(rule)}. It is ${JSON.stringify(href)}. ${how}`);
  }
}

/** Whether a finished page may carry an outside address in this spot: pinned, a
 *  Drive file, an open host, or a listed address on a page it is listed for.
 *  Returns the reason when it may not. Used on the built pages. */
export function refused(address: string, page: string, section = ''): string | null {
  if (address === pinned.giving || address === pinned.coloradoGives || driveFile(address) || approvedUrl(address, OPEN)) return null;
  const listed = entries.filter((e) => e.address === address);
  if (!listed.length) return 'not listed in src/lib/link-hosts.json';
  const spots = listed.flatMap((e) => e.on);
  if (spots.includes(page) || (section && spots.includes(`${page}#${section}`))) return null;
  return `listed for ${spots.join(' and ')} only`;
}

/** Every outside link in one built page that does not belong there. */
export function strayLinks(html: string, page: string): string[] {
  const out: string[] = [];
  let section = '';
  for (const m of html.matchAll(/<section\b[^>]*>|<\/section>|\shref="(https?:[^"]*)"/gi)) {
    if (m[1] === undefined) { section = m[0].startsWith('</') ? '' : /\sid="([^"]+)"/.exec(m[0])?.[1] ?? ''; continue; }
    const address = m[1].replace(/&amp;|&#38;|&#x26;/gi, '&');
    const why = refused(address, page, section);
    if (why) out.push(`${address} is ${why}`);
  }
  return out;
}

/** A YouTube video id, and nothing else. */
export const videoId = (id: unknown): id is string => typeof id === 'string' && /^[A-Za-z0-9_-]{11}$/.test(id);
