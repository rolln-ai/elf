// One rule for every link on the site. Editors can change links in the CMS, so
// each is checked here when the site is built: a page on this site, an email
// address at mc-wcc.org, a plain US phone number, a name from link-hosts.json,
// or a plain https address on a host listed there. Donate and the Legacy Brick
// store are pinned, each to one exact address.
import linkHosts from './link-hosts.json' with { type: 'json' };

type Named = Record<string, { address: string; on: string[] }>;
const named = linkHosts.named as Record<string, Named>;
const open = linkHosts.open as Record<string, string[]>;
export const pinned = linkHosts.pinned;
/** How many links to each pinned address a page holds, by page. */
export const pinnedOn = linkHosts.pinnedOn as Record<string, Record<string, number>>;
/** The links an editor cannot move: Mt. Carmel's own live pages with the forms this preview does not copy. */
export const fixed = linkHosts.fixed as Record<string, { address: string; page: string }>;
/** Words that always go to one address: Donate, and the Legacy Brick store. */
export const slots = linkHosts.slots as { words: string[]; goes: string }[];
const BASE = 'https://preview.invalid';
const has = (o: object, k: string) => Object.prototype.hasOwnProperty.call(o, k);

/** A page on this site, written as Squarespace does: /path with no slash at the end, and an optional #anchor. */
export function localPath(href: unknown): boolean {
  if (typeof href !== 'string' || !/^\/(?![/\\])[^\s\\?]*$/.test(href)) return false;
  if (/.\/(#|$)/.test(href)) return false;
  try { return new URL(href, BASE).origin === BASE && !/[\u0000-\u001f]/.test(href); } catch { return false; }
}

/** The address parsed once, if it is plain https written in its standard spelling. */
function plain(href: unknown): URL | null {
  if (typeof href !== 'string') return null;
  try {
    const u = new URL(href);
    const same = u.href === href || u.href === `${href}/`;
    return same && u.protocol === 'https:' && !u.username && !u.password && !u.port ? u : null;
  } catch { return null; }
}
/** An https address on one of the named groups of hosts (all of them by default). */
export function approvedUrl(href: unknown, groups: string[] = Object.keys(open)): boolean {
  const u = plain(href);
  return !!u && groups.some((g) => has(open, g) && open[g].includes(u.hostname) && (g !== 'newsletter' || shareLink(u)));
}
/** A share link to one PDF (/:b:/p/name/code, with an optional ?e= code), never a path into someone's folders. */
const shareLink = (u: URL) => /^\/:b:\/[gps]\/[A-Za-z0-9._-]+\/[A-Za-z0-9_-]{20,}$/.test(u.pathname) && [...u.searchParams.keys()].every((k) => k === 'e');
const esc = (s: string) => s.replace(/\./g, '\\.');
export const mailOk = (h: unknown): boolean => typeof h === 'string' && new RegExp(`^mailto:[A-Za-z0-9._%+-]+@(${linkHosts.mail.map(esc).join('|')})$`, 'i').test(h);
export const telOk = (h: unknown): boolean => typeof h === 'string' && /^tel:\+1[0-9]{10}$/.test(h);

/** "pinned:donate" to its one address, or null. */
function byName(href: unknown): string | null {
  const m = typeof href === 'string' && /^([a-z]+):([a-z0-9-]+)$/.exec(href);
  if (!m) return null;
  if (m[1] === 'pinned') return has(pinned, m[2]) ? pinned[m[2] as keyof typeof pinned] : null;
  return has(named, m[1]) && has(named[m[1]], m[2]) ? named[m[1]][m[2]].address : null;
}
const entries = Object.values(named).flatMap((g) => Object.values(g));
const isFixed = (h: unknown) => Object.values(fixed).some((f) => f.address === h);
/** The address a link in the content goes to. A name becomes its one listed address. */
export const resolve = (href: string): string => byName(href) ?? href;

export const rules = {
  donate: (h: unknown) => h === pinned.donate,
  social: (h: unknown) => approvedUrl(h, ['social']),
  newsletter: (h: unknown) => approvedUrl(h, ['newsletter']),
  map: (h: unknown) => approvedUrl(h, ['map']),
  bricks: (h: unknown) => h === pinned.bricks,
  health: (h: unknown) => approvedUrl(h, ['health']),
  family: (h: unknown) => approvedUrl(h, ['family']),
  /** Any link in a page. An address that has a name is written by its name, and a fixed one is not written at all. */
  page: (h: unknown): boolean => !isFixed(h) && (localPath(h) || mailOk(h) || telOk(h) || byName(h) !== null || (approvedUrl(h) && !entries.some((e) => e.address === h))),
};
export type Rule = keyof typeof rules;
export const say = (rule: Rule): string =>
  rule === 'donate' || rule === 'bricks' ? `must be exactly ${pinned[rule]}`
    : rule === 'page' ? 'must be a page on this site (/about-us, with no slash at the end), pinned:donate, an email address at mc-wcc.org, a phone number, or a plain https address on a host listed in src/lib/link-hosts.json'
    : `must be a plain https address on ${open[rule].join(', ')}`;

/** Stops the build with a plain message when a link breaks its rule. */
export function mustBe(rule: Rule, href: unknown, where: string): void {
  if (!rules[rule](href)) throw new Error(`${where} ${say(rule)}. It is ${JSON.stringify(href)}. To allow a new address, add it to src/lib/link-hosts.json in a reviewed commit.`);
}
/** A link in a page's content, checked and turned into its address. */
export function to(href: string, where: string): string { mustBe('page', href, where); return resolve(href); }

/** The address of a fixed link, for the page it belongs on. That page's template asks for it by name. */
export function fixedLink(name: string, page: string): string {
  if (!has(fixed, name) || fixed[name].page !== page) throw new Error(`${page} may not hold the fixed link ${JSON.stringify(name)}. They are in src/lib/link-hosts.json, under "fixed", each with its page.`);
  return fixed[name].address;
}

/** Why a finished page may not carry an outside address, or null when it may. */
export function refused(address: string, page: string): string | null {
  const own = Object.values(fixed).find((f) => f.address === address);
  if (own) return own.page === page ? null : `listed for ${own.page} only`;
  const listed = entries.filter((e) => e.address === address);
  if (listed.length) return listed.some((e) => e.on.includes(page) || e.on.includes('*')) ? null : `listed for ${[...new Set(listed.flatMap((e) => e.on))].join(' and ')} only`;
  if (Object.values(pinned).includes(address) || approvedUrl(address)) return null;
  return 'not listed in src/lib/link-hosts.json';
}
const decode = (s: string) => s.replace(/&amp;|&#38;|&#x26;/gi, '&');
/** Every outside link in one built page that does not belong there. */
export const strayLinks = (html: string, page: string): string[] =>
  [...html.matchAll(/\shref="(https?:[^"]*)"/gi)].map((m) => decode(m[1])).flatMap((a) => { const why = refused(a, page); return why ? [`${a} is ${why}`] : []; });
const anchors = (html: string) => [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)].map((m) => ({
  href: decode(/\shref="([^"]*)"/i.exec(m[1])?.[1] ?? ''),
  fixed: /\sdata-fixed="([^"]*)"/i.exec(m[1])?.[1],
  words: m[2].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim().toLowerCase(),
}));
/** Every Donate or form link on one built page, header, dock, and footer included, that does not go where its words say. */
export function wrongSlots(html: string): string[] {
  const bad: string[] = [];
  for (const a of anchors(html)) {
    const s = slots.find((x) => x.words.some((w) => w.toLowerCase() === a.words));
    if (s && a.href !== resolve(s.goes)) bad.push(`"${a.words}" goes to ${a.href}, not ${resolve(s.goes)}`);
    for (const [name, address] of Object.entries(pinned)) if (a.href === address && s?.goes !== `pinned:${name}`) bad.push(`"${a.words}" goes to ${address}, and its words are not listed for it`);
  }
  if (!anchors(html).some((a) => a.href === pinned.donate)) bad.push('there is no Donate button');
  return bad;
}
/** Every pinned link a built page is missing or has too many of, by pinnedOn; and any on a page not listed. */
export function wrongPinned(html: string, page: string): string[] {
  const bad: string[] = [];
  for (const [name, pages] of Object.entries(pinnedOn)) {
    const address = pinned[name as keyof typeof pinned];
    const n = anchors(html).filter((a) => a.href === address).length, want = pages[page] ?? 0;
    if (n !== want) bad.push(`the page has ${n} link(s) to ${address}, and should have ${want}`);
  }
  return bad;
}
/** Every fixed link that a built page is missing, sends somewhere else, or copies. */
export function wrongFixed(html: string, page: string): string[] {
  const bad: string[] = [];
  const all = anchors(html), here = Object.entries(fixed).filter(([, f]) => f.page === page);
  for (const [name, f] of here) {
    const mine = all.filter((a) => a.fixed === name);
    if (!mine.length) bad.push(`the page is missing its link "${name}" to ${f.address}`);
    for (const a of mine) if (a.href !== f.address) bad.push(`its link "${name}" goes to ${a.href}, not ${f.address}`);
    // The same words on another link would send people astray beside the right one.
    for (const a of all) if (a.fixed !== name && a.href !== f.address && mine.some((m) => m.words === a.words)) bad.push(`"${a.words}" goes to ${a.href}, and on this page those words belong to ${f.address}`);
  }
  for (const a of all) {
    if (a.fixed !== undefined && !here.some(([name]) => name === a.fixed)) bad.push(`the fixed link "${a.fixed}" does not belong on this page`);
    if (a.fixed === undefined && isFixed(a.href)) bad.push(`"${a.words}" goes to ${a.href}, which only its own fixed link may do`);
  }
  return bad;
}
