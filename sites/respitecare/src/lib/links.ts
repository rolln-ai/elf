// Where a link set in the CMS may go. Every editable link is parsed as a URL
// and checked here before a build can finish, so a content edit cannot send a
// visitor to an unrelated donation, sign-up, or job page, or to a javascript:
// or data: address. The hosts live in link-hosts.json.
// This file imports nothing from Astro, so the content schema, the settings
// loader, and the build scripts can all use it.
import hosts from './link-hosts.json' with { type: 'json' };

type Group = 'site' | 'giving' | 'volunteer' | 'services' | 'forms' | 'tours' | 'maps' | 'social' | 'partners' | 'signing';
const { _about, ...pins } = hosts.pinned;
/** The addresses that take money, an application, or a sign-in: exact, not just the host. */
export const pinned = pins as Record<keyof typeof pins, string>;
export type Pin = keyof typeof pinned;
const isPin = (rule: string): rule is Pin => rule in pinned;
const allHosts: Group[] = ['site', 'giving', 'volunteer', 'services', 'forms', 'tours', 'maps', 'social', 'partners', 'signing'];
const exactly = (href: unknown, want: string) => typeof href === 'string' && href.trim() === want && approvedUrl(want, allHosts);
const list = (groups: Group[]) => groups.flatMap((g) => hosts[g] as string[]);
const BASE = 'https://local.invalid';

/** A page on this site: /path, with an optional query or #anchor. */
export function localPath(href: string): boolean {
  if (typeof href !== 'string' || !/^\/(?![/\\])[^\s\\]*$/.test(href)) return false;
  try {
    const u = new URL(href, BASE);
    return u.origin === BASE && !/[\u0000-\u001f]/.test(href);
  } catch {
    return false;
  }
}

/** An https address on one of the named groups of hosts, with no user name or odd port. */
export function approvedUrl(href: string, groups: Group[]): boolean {
  if (typeof href !== 'string' || !/^https:\/\//i.test(href.trim())) return false;
  try {
    const u = new URL(href.trim());
    return u.protocol === 'https:' && !u.username && !u.password && !u.port && list(groups).includes(u.hostname.toLowerCase());
  } catch {
    return false;
  }
}

const pinRules = Object.fromEntries(Object.entries(pinned).map(([k, url]) => [k, (h: string) => exactly(h, url)])) as Record<Pin, (h: string) => boolean>;

// The rule for each kind of link field.
export const rules = {
  ...pinRules,
  /** An event's or a notice's link: a page here, respitecareinc.org, a listed partner, or a pinned address. Never an unpinned sign-up, form, payment, or signing page. */
  register: (h: string) => localPath(h) || approvedUrl(h, ['site', 'partners']) || Object.values(pinned).includes(typeof h === 'string' ? h.trim() : ''),
  /** Map links. */
  map: (h: string) => approvedUrl(h, ['maps']),
  /** Social profiles. */
  social: (h: string) => approvedUrl(h, ['social']),
  /** Named partner pages. */
  partner: (h: string) => approvedUrl(h, ['partners']),
  /** Pages and documents on respitecareinc.org. */
  site: (h: string) => approvedUrl(h, ['site']),
};
const hostsFor: Record<string, Group[]> = {
  register: ['site', 'partners'], map: ['maps'], social: ['social'], partner: ['partners'], site: ['site'],
};
export type Rule = keyof typeof rules;
export const say = (rule: Rule) =>
  isPin(rule) ? `must be exactly ${pinned[rule]}` :
  `must be an https address on ${list(hostsFor[rule]).join(', ')}${rule === 'register' ? ', a page on this site starting with /, or one of the pinned addresses' : ''}`;

/** Stops the build with a plain message when a link breaks its rule. */
export function mustBe(rule: Rule, href: unknown, where: string): void {
  if (typeof href !== 'string' || !rules[rule](href)) {
    const how = isPin(rule) ? 'That address is pinned. To change it, change "pinned" in src/lib/link-hosts.json in the same reviewed commit.' : 'To allow a new host, add it to src/lib/link-hosts.json.';
    throw new Error(`${where} ${say(rule)}. It is ${JSON.stringify(href)}. ${how}`);
  }
}

/** The Venmo handle to print, read from the pinned Venmo address (https://venmo.com/u/Name becomes @Name), so the handle a donor types and the link they tap always name the same account. */
export function venmoHandle(url: string): string {
  const m = typeof url === 'string' ? url.match(/^https:\/\/venmo\.com\/u\/([A-Za-z0-9_-]{5,30})$/) : null;
  if (!m || url !== pinned.venmo) throw new Error(`The Venmo link must be exactly ${pinned.venmo}, the shape https://venmo.com/u/Name. It is ${JSON.stringify(url)}.`);
  return `@${m[1]}`;
}
