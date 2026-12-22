// One rule for every link on the site. Editors can change links in the CMS, so
// each is checked when the site is built: a page on this site (written as Wix
// writes it, with no slash at the end), an email address at bikestogether.org,
// a plain US phone number, the pinned Donate address by its name
// (pinned:donate), one of the listed PDFs on bikestogether.org, or a plain https
// address on a host listed in link-hosts.json. scripts/check-guards.mjs tests
// every rule here with hostile input, and scripts/check-links.mjs holds every
// built page to them.
import linkHosts from './link-hosts.json' with { type: 'json' };

type Place = { address: string; page: string };
const open = linkHosts.open as Record<string, string[]>;
export const pinned = linkHosts.pinned as { donate: string };
/** The PDFs on bikestogether.org this site may link to, each exact. None is copied here, and never a tax filing. */
export const documents = linkHosts.documents as string[];
/** A tax filing (a Form 990 and its schedules) is never linked, listed or not. */
// Wix names a file by a long hex hash, which can hold "990" by chance, so the
// hash is set aside before the name is read.
export const filing = (h: unknown): boolean => typeof h === 'string' && /990|8879|schedule[-_ ]?b|tax[-_ ]?(return|filing|document)/i.test(h.replace(/[0-9a-f]{24,}/gi, ''));
/** Bikes Together's own live pages this preview links instead of copying: one address and one page each ("*" is every page). */
export const fixed = linkHosts.fixed as Record<string, Place>;
/** Words that always go to one pinned address. */
export const slots = linkHosts.slots as { words: string[]; goes: string }[];
/** How many links with a slot's words a page holds at least, by page ("*" is every page). */
export const placed = linkHosts.placed as Record<string, Record<string, number>>;
/** Each page's required actions, by section: its words, its address, and how many (count, 1 if not given). */
export type Required = { page: string; section: string; words: string; goes: string; count?: number };
export const required = linkHosts.required as Required[];
const BASE = 'https://preview.invalid';
const has = (o: object, k: string) => Object.prototype.hasOwnProperty.call(o, k);

/** A page on this site, written as Wix does: /path with no slash at the end, and an optional #anchor. */
export function localPath(href: unknown): boolean {
  if (typeof href === 'string' && /^#[a-z0-9-]+$/.test(href)) return true;
  if (typeof href !== 'string' || !/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?(#[a-z0-9-]+)?$/.test(href)) return false;
  try { return new URL(href, BASE).origin === BASE; } catch { return false; }
}
function plain(href: unknown): URL | null {
  if (typeof href !== 'string') return null;
  try {
    const u = new URL(href);
    const same = u.href === href || decodeURI(u.href) === decodeURI(href);
    return same && u.protocol === 'https:' && !u.username && !u.password && !u.port ? u : null;
  } catch { return null; }
}
/** An https address on one of the named groups of hosts (all of them by default). */
export function approvedUrl(href: unknown, groups: string[] = Object.keys(open)): boolean {
  const u = plain(href);
  return !!u && !filing(href) && groups.some((g) => has(open, g) && open[g].includes(u.hostname));
}
/** One of the listed PDFs on bikestogether.org, exactly, and never a filing. */
export const documentOk = (h: unknown): boolean => typeof h === 'string' && documents.includes(h) && !filing(h);
const MAILBOX = /^[A-Za-z0-9._+-]+@bikestogether\.org$/i;
/**
 * One mailbox at bikestogether.org, and at most one subject, written as
 * encodeURIComponent writes it. Another recipient, a cc, bcc, body, or any other
 * header, a second subject, an encoded character in the address, and a control
 * character are all refused.
 */
export function mailOk(h: unknown): boolean {
  if (typeof h !== 'string' || /[\u0000- \u007f"<>\\]/.test(h)) return false;
  const m = /^mailto:([^?#]*)(?:\?([^#]*))?$/.exec(h);
  if (!m || !MAILBOX.test(m[1])) return false;
  if (m[2] === undefined) return true;
  const s = /^subject=([^&=]*)$/.exec(m[2]);
  if (!s) return false;
  let words: string;
  try { words = decodeURIComponent(s[1]); } catch { return false; }
  return !/[\u0000-\u001f\u007f]/.test(words) && encodeURIComponent(words) === s[1];
}
export const telOk = (h: unknown): boolean => typeof h === 'string' && /^tel:\+1[0-9]{10}$/.test(h);
const isFixed = (h: unknown) => Object.values(fixed).some((f) => f.address === h);

/** "pinned:donate" to its one address, or the address itself. */
export const resolve = (href: string): string => {
  const m = /^pinned:([a-z]+)$/.exec(href);
  return m && has(pinned, m[1]) ? pinned[m[1] as keyof typeof pinned] : href;
};
const isName = (h: unknown) => typeof h === 'string' && /^pinned:[a-z]+$/.test(h) && has(pinned, h.slice(7));

export const rules = {
  donate: (h: unknown) => h === pinned.donate,
  social: (h: unknown) => approvedUrl(h, ['social']),
  partners: (h: unknown) => approvedUrl(h, ['partners']),
  document: (h: unknown) => documentOk(h),
  /** Any link in a page's content. The pinned address is written by its name, and a fixed one is not written at all. */
  page: (h: unknown): boolean => !isFixed(h) && !filing(h) && !Object.values(pinned).includes(h as string) && (localPath(h) || mailOk(h) || telOk(h) || isName(h) || documentOk(h) || approvedUrl(h)),
};
export type Rule = keyof typeof rules;
export const say = (rule: Rule): string =>
  rule === 'donate' ? `must be exactly ${pinned.donate}`
    : rule === 'document' ? 'must be one of the PDFs listed under "documents" in src/lib/link-hosts.json'
    : rule === 'page' ? 'must be a page on this site (/about, with no slash at the end), pinned:donate, an email address at bikestogether.org (with at most a subject), a phone number, a PDF listed under "documents" in src/lib/link-hosts.json (never a tax filing), or a plain https address on a host listed there'
    : `must be a plain https address on ${open[rule].join(', ')}`;

/** Stops the build with a plain message when a link breaks its rule. */
export function mustBe(rule: Rule, href: unknown, where: string): void {
  if (!rules[rule](href)) throw new Error(`${where} ${say(rule)}. It is ${JSON.stringify(href)}. To allow a new address, add it to src/lib/link-hosts.json in a reviewed commit.`);
}
/** A link in a page's content, checked and turned into its address. */
export function to(href: string, where: string): string { mustBe('page', href, where); return resolve(href); }

/** The address of a fixed link, for a page it belongs on. Only that page's template asks for it, by name. */
export function fixedLink(name: string, page: string): string {
  if (!has(fixed, name) || (fixed[name].page !== page && fixed[name].page !== '*')) throw new Error(`${page} may not hold the fixed link ${JSON.stringify(name)}. They are in src/lib/link-hosts.json, under "fixed", each with its page.`);
  return fixed[name].address;
}
const onPage = (p: Place, page: string) => p.page === '*' || p.page === page;

/** Why a finished page may not carry an outside address, or null when it may. */
export function refused(address: string, page: string): string | null {
  const own = Object.values(fixed).find((f) => f.address === address);
  if (own) return onPage(own, page) ? null : `listed for ${own.page} only`;
  if (filing(address)) return 'a tax filing, which this site never links';
  if (Object.values(pinned).includes(address) || documentOk(address) || approvedUrl(address)) return null;
  return 'not listed in src/lib/link-hosts.json';
}
const decode = (s: string) => s.replace(/&amp;|&#38;|&#x26;/gi, '&');
/** Every outside link in one built page that does not belong there. */
export const strayLinks = (html: string, page: string): string[] =>
  [...html.matchAll(/\shref="(https?:[^"]*)"/gi)].map((m) => decode(m[1])).flatMap((a) => { const why = refused(a, page); return why ? [`${a} is ${why}`] : []; });
export const anchors = (html: string) => [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)].map((m) => ({
  href: decode(/\shref="([^"]*)"/i.exec(m[1])?.[1] ?? ''),
  fixed: /\sdata-fixed="([^"]*)"/i.exec(m[1])?.[1],
  words: (/\saria-label="([^"]*)"/i.exec(m[1])?.[1] ?? m[2].replace(/<span class="sr">[\s\S]*?<\/span>/gi, '').replace(/<[^>]+>/g, '')).replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim().toLowerCase(),
}));
const slotOf = (words: string) => slots.find((x) => x.words.some((w) => w.toLowerCase() === words));
/**
 * Every Donate link on one built page, header and footer included, that does not
 * go where its words say; every link to the pinned address whose words are not
 * listed for it; and a page with no Donate link.
 */
export function wrongSlots(html: string): string[] {
  const bad: string[] = [];
  for (const a of anchors(html)) {
    const s = slotOf(a.words);
    if (s && a.href !== resolve(s.goes)) bad.push(`"${a.words}" goes to ${a.href}, not ${resolve(s.goes)}`);
    for (const [name, address] of Object.entries(pinned)) if (a.href === address && s?.goes !== `pinned:${name}`) bad.push(`"${a.words}" goes to ${address}, and its words are not listed for it`);
  }
  if (!anchors(html).some((a) => a.href === pinned.donate)) bad.push('there is no Donate link');
  return bad;
}
/** A built page's main content, without the header, the menu, or the footer. */
export const mainOf = (html: string): string => /<main\b[\s\S]*?<\/main>/i.exec(html)?.[0] ?? '';
/** Every placement a built page is missing. "*" counts the whole page; a page's own entry counts its main content only. */
export function wrongPlaced(html: string, page: string): string[] {
  const bad: string[] = [];
  const check = (want: Record<string, number>, all: ReturnType<typeof anchors>, where: string) => {
    for (const [words, n] of Object.entries(want)) {
      const s = slotOf(words.toLowerCase());
      if (!s) { bad.push(`"${words}" is placed but in no slot`); continue; }
      const got = all.filter((a) => a.words === words.toLowerCase() && a.href === resolve(s.goes)).length;
      if (got < n) bad.push(`${where} has ${got} "${words}" link(s) to ${resolve(s.goes)}, and needs ${n}`);
    }
  };
  check({ ...placed['*'] }, anchors(html), 'the page');
  if (placed[page]) check(placed[page], anchors(mainOf(html)), 'the main content');
  return bad;
}
/** One region of a built page's main content: the section whose id, or whose labelling heading's id, is this. */
export function region(html: string, key: string): string | null {
  const main = mainOf(html);
  const k = key.replace(/[^a-z0-9-]/g, '');
  const start = new RegExp(`<section\\b[^>]*\\s(?:id|aria-labelledby)="${k}"[^>]*>`, 'i').exec(main);
  if (!start) return null;
  const rest = main.slice(start.index);
  const end = rest.search(/<\/section>/i);
  return end < 0 ? rest : rest.slice(0, end);
}
/** Every required action a built page is missing from its section. */
export function wrongRequired(html: string, page: string): string[] {
  const bad: string[] = [];
  for (const r of required.filter((x) => x.page === page)) {
    const part = region(html, r.section);
    if (part === null) { bad.push(`the section "${r.section}" that holds the required "${r.words}" is missing`); continue; }
    const want = resolve(r.goes);
    const found = anchors(part).filter((a) => a.words === r.words.toLowerCase() && a.href === want).length;
    if (found < (r.count ?? 1)) bad.push(`the section "${r.section}" is missing its required "${r.words}" link to ${want}${(r.count ?? 1) > 1 ? ` (${found} of ${r.count})` : ''}`);
  }
  return bad;
}
/** The placements a page's own entry asks for, so a test can take each one away. */
export const placedOn = (page: string): Record<string, number> => ({ ...(placed[page] ?? {}) });
/** Every fixed link a built page is missing, sends somewhere else, or holds when it is not its page. */
export function wrongFixed(html: string, page: string): string[] {
  const bad: string[] = [];
  const all = anchors(html);
  for (const [name, f] of Object.entries(fixed)) {
    const mine = all.filter((a) => a.fixed === name);
    if (!onPage(f, page)) { if (mine.length) bad.push(`the fixed link "${name}" does not belong on this page`); continue; }
    if (!mine.length) bad.push(`the page is missing its link "${name}" to ${f.address}`);
    for (const a of mine) if (a.href !== f.address) bad.push(`its link "${name}" goes to ${a.href}, not ${f.address}`);
  }
  for (const a of all) {
    if (a.fixed !== undefined && !has(fixed, a.fixed)) bad.push(`"${a.fixed}" is not a fixed link`);
    if (a.fixed === undefined && isFixed(a.href)) bad.push(`"${a.words}" goes to ${a.href}, which only its own fixed link may do`);
  }
  return bad;
}
