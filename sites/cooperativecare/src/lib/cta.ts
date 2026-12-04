// CTA hierarchy (docs/cta-hierarchy.md). One pattern for every call to action,
// so a page can carry two to five without them competing.
//
// rank:  1 primary   – filled. At most ONE per group (one group = one context:
//                      the header, a hero, a section, a card, the footer).
//        2 secondary – outlined in the role colour. Up to two per group.
//        3 tertiary  – a bold underlined text link. Any number, after the rest.
// role:  help  – navy. "I need help": get help, call, directions.
//        give  – PCCC aqua. "I want to give": gift, monthly gift, goods.
//        act   – ink. Everything else: volunteer, read, learn, contact.
//
// The role colour keeps audience paths distinct (help never looks like give);
// the rank decides loudness. Order within a group is always primary, then
// secondary, then tertiary, whatever order the items were written in.

export type CtaRole = 'help' | 'give' | 'act';
export type CtaRank = 1 | 2 | 3;
export interface Cta {
  label: string;
  href: string;
  role: CtaRole;
  rank: CtaRank;
  /** Extra words for screen readers, e.g. which service a "How to get it" is for. */
  srLabel?: string;
  /** Size: 'lg' in heroes, 'sm' in the compact phone header row. */
  size?: 'sm' | 'md' | 'lg';
}

export const MAX_CTAS = 5;

/** Validates and orders a group. Throws at build time if a group breaks the rules. */
export function orderCtas(items: Cta[], context = 'group'): Cta[] {
  if (items.length > MAX_CTAS) throw new Error(`CTA ${context}: ${items.length} actions; the limit is ${MAX_CTAS}.`);
  const primaries = items.filter((c) => c.rank === 1);
  // The one exception (v7, Haydn): the audience pair. In the header and the
  // hero, Get help (help) and Give a gift (give) may both be filled, because
  // the colour already tells the two audiences apart. No other pair qualifies.
  const audiencePair = primaries.length === 2 && primaries.some((c) => c.role === 'help') && primaries.some((c) => c.role === 'give');
  if (primaries.length > 1 && !audiencePair) throw new Error(`CTA ${context}: ${primaries.length} primary actions; a group has at most one (or the help + give audience pair).`);
  if (items.filter((c) => c.rank === 2).length > 2) throw new Error(`CTA ${context}: more than two secondary actions; demote the rest to links.`);
  return [...items].sort((a, b) => a.rank - b.rank);
}

/** Class list for one CTA. Ranks 1 and 2 are buttons; rank 3 is a text link. */
export function ctaClass(c: Pick<Cta, 'role' | 'rank' | 'size'>): string {
  if (c.rank === 3) return `cta-link cta-link--${c.role}`;
  return ['btn', `btn--${c.role}`, c.rank === 2 && 'btn--outline', c.size === 'lg' && 'btn--big', c.size === 'sm' && 'btn--sm'].filter(Boolean).join(' ');
}
