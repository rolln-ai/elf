// Where a link set in the CMS may go. Every editable link is parsed as a URL
// and checked here before a build can finish, so a content edit cannot send a
// visitor to an unrelated donation, sign-up, or payment page, or to a
// javascript: or data: address. The hosts live in link-hosts.json.
// This file imports nothing from Astro, so the content schema, the settings
// loader, and the build scripts can all use it.
import hosts from './link-hosts.json' with { type: 'json' };

type Group = 'site' | 'giving' | 'maps' | 'social' | 'partners' | 'forms' | 'video';
/** The addresses that take money, and the one form that takes volunteers' hours: exact, not just the host. */
export const pinned = { giving: hosts.pinned.donate, coloradoGives: hosts.pinned.coloradoGives, timeSheet: hosts.pinnedForms.tutorTimeSheet } as const;
type Pin = keyof typeof pinned;
const isPin = (rule: string): rule is Pin => rule in pinned;
const exactly = (href: unknown, want: string, group: Group = 'giving') => typeof href === 'string' && href.trim() === want && approvedUrl(want, [group]);
/** Carts an event or class may link to, each reviewed by its exact address. */
const eventPayments: string[] = hosts.paymentPages.allowed;
/** Sign-up forms an event or class may link to, each reviewed by its exact address. Never the time sheet. */
const eventForms: string[] = (hosts.eventForms.allowed as string[]).filter((h) => h !== pinned.timeSheet);
const listed = (h: unknown, all: string[], group: Group) => typeof h === 'string' && all.includes(h.trim()) && approvedUrl(h, [group]);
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
  /** The Donate button: the center's own PayPal hosted button, exactly. */
  giving: (h: string) => exactly(h, pinned.giving),
  /** The Colorado Gives link: the center's own page there, exactly. */
  coloradoGives: (h: string) => exactly(h, pinned.coloradoGives),
  /** An event's or class's link: a page here, the center's own site, a named partner, or a
   *  sign-up form or cart listed by its exact address. Never another form on the same host,
   *  never the volunteers' time sheet, and never the Donate address: a gift goes through
   *  the Donate page. */
  register: (h: string) => localPath(h) || approvedUrl(h, ['site', 'partners']) || listed(h, eventForms, 'forms') || listed(h, eventPayments, 'giving'),
  /** Map links. */
  map: (h: string) => approvedUrl(h, ['maps']),
  /** Social profiles. */
  social: (h: string) => approvedUrl(h, ['social']),
  /** Named partner pages. */
  partner: (h: string) => approvedUrl(h, ['partners']),
  /** The volunteers' time sheet: the center's own Microsoft form, exactly. */
  timeSheet: (h: string) => exactly(h, pinned.timeSheet, 'forms'),
  /** The center's own site: its documents and the pages that hold its forms. */
  site: (h: string) => approvedUrl(h, ['site']),
};
const hostsFor: Record<keyof typeof rules, Group[]> = {
  giving: ['giving'], coloradoGives: ['giving'], register: ['site', 'partners'],
  map: ['maps'], social: ['social'], partner: ['partners'], timeSheet: ['forms'], site: ['site'],
};
export type Rule = keyof typeof rules;
export const say = (rule: Rule) =>
  isPin(rule) ? `must be exactly ${pinned[rule]}` :
  `must be an https address on ${list(hostsFor[rule]).join(', ')}${rule === 'register' ? ', a page on this site starting with /, or a sign-up form or cart listed by its exact address in eventForms or paymentPages in src/lib/link-hosts.json' : ''}`;

/** Stops the build with a plain message when a link breaks its rule. */
export function mustBe(rule: Rule, href: unknown, where: string): void {
  if (typeof href !== 'string' || !rules[rule](href)) {
    const how = isPin(rule) ? 'That address is pinned. To change it, change its pinned value in src/lib/link-hosts.json in the same reviewed commit.' : rule === 'register' ? 'To allow a new form or cart, add its exact address to src/lib/link-hosts.json in code review.' : 'To allow a new host, add it to src/lib/link-hosts.json.';
    throw new Error(`${where} ${say(rule)}. It is ${JSON.stringify(href)}. ${how}`);
  }
}

/**
 * The home page's featured story. The CMS stores the story's file name (a
 * relation to the Stories collection), never an address, and the page's link
 * is built from it here. A name that is not a published story stops the build,
 * so the link can never leave the site or point at a page that isn't a story.
 */
export function storyPath(id: unknown, published: Iterable<string>, where = 'home.json: story'): string {
  const ids = new Set(published);
  if (typeof id !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || !ids.has(id)) {
    throw new Error(`${where} must name one published story by its file name in src/content/posts, like "adults-seek-a-complete-education". It is ${JSON.stringify(id)}. Pick the story from the list in the editor.`);
  }
  return `/${id}/`;
}

/** A YouTube video id, and nothing else. */
export const videoId = (id: unknown): id is string => typeof id === 'string' && /^[A-Za-z0-9_-]{11}$/.test(id);
