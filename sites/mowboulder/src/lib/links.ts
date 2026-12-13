// Where a link set in the CMS may go. Every editable link is parsed as a URL
// and checked here before a build can finish, so a content edit cannot send a
// visitor to an unrelated donation, sign-up, or job page, or to a javascript:
// or data: address. The hosts live in link-hosts.json.
// This file imports nothing from Astro, so the content schema, the settings
// loader, and the build scripts can all use it.
import hosts from './link-hosts.json' with { type: 'json' };

type Group = 'site' | 'giving' | 'volunteer' | 'maps' | 'social' | 'partners';
/** The two addresses that take money or an application: exact, not just the host. */
export const pinned = { giving: hosts.pinned.donate, volunteer: hosts.pinned.volunteerApplication } as const;
const exactly = (href: unknown, want: string) => typeof href === 'string' && href.trim() === want && approvedUrl(want, ['giving', 'volunteer']);
const list = (groups: Group[]) => groups.flatMap((g) => hosts[g]);
const BASE = 'https://local.invalid';

/** A page on this site: /path/, with an optional query or #anchor. */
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

// The rule for each kind of link field.
export const rules = {
  /** The Donate button: Meals on Wheels of Boulder's own Qgiv form, exactly. */
  giving: (h: string) => exactly(h, pinned.giving),
  /** The volunteer application: Meals on Wheels of Boulder's own Volgistics form, exactly. */
  volunteer: (h: string) => exactly(h, pinned.volunteer),
  /** An event's link: a page here, the organization's own site, its Qgiv forms, or a named partner. */
  register: (h: string) => localPath(h) || approvedUrl(h, ['site', 'giving', 'partners']),
  /** Other Qgiv forms (recurring gifts, sponsorships). */
  qgiv: (h: string) => approvedUrl(h, ['giving']),
  /** Other Volgistics pages (volunteer login, court-ordered service form). */
  volgistics: (h: string) => approvedUrl(h, ['volunteer']),
  /** Map links. */
  map: (h: string) => approvedUrl(h, ['maps']),
  /** Social profiles. */
  social: (h: string) => approvedUrl(h, ['social']),
  /** Named partner pages. */
  partner: (h: string) => approvedUrl(h, ['partners']),
  /** Where documents (PDFs) are served from. */
  site: (h: string) => approvedUrl(h, ['site']),
};
const hostsFor: Record<keyof typeof rules, Group[]> = {
  giving: ['giving'], volunteer: ['volunteer'], register: ['site', 'giving', 'partners'], qgiv: ['giving'], volgistics: ['volunteer'],
  map: ['maps'], social: ['social'], partner: ['partners'], site: ['site'],
};
export type Rule = keyof typeof rules;
export const say = (rule: Rule) =>
  rule === 'giving' || rule === 'volunteer' ? `must be exactly ${pinned[rule]}` :
  `must be an https address on ${list(hostsFor[rule]).join(', ')}${rule === 'register' ? ', or a page on this site starting with /' : ''}`;

/** Stops the build with a plain message when a link breaks its rule. */
export function mustBe(rule: Rule, href: unknown, where: string): void {
  if (typeof href !== 'string' || !rules[rule](href)) {
    const how = rule === 'giving' || rule === 'volunteer' ? 'That address is pinned. To change it, change "pinned" in src/lib/link-hosts.json in the same reviewed commit.' : 'To allow a new host, add it to src/lib/link-hosts.json.';
    throw new Error(`${where} ${say(rule)}. It is ${JSON.stringify(href)}. ${how}`);
  }
}
