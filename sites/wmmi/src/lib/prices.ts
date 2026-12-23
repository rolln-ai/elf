// Admission and membership prices (security review S9): each is a whole-dollar or
// dollars-and-cents amount ("$14", "$12.50"), or the approved free label "Free".
// "See desk", "14", "$14 or so", and markup all stop the build. Checked when the
// site is built (src/lib/site.ts); scripts/check-guards.mjs tries hostile values.
import visit from '../content/settings/visit.json' with { type: 'json' };
import involved from '../content/settings/involved.json' with { type: 'json' };
export const FREE = 'Free';
export const priceOk = (s: unknown): boolean => typeof s === 'string' && (s === FREE || /^\$(0|[1-9]\d{0,3})(\.\d{2})?$/.test(s));
/** Every price in the settings, with where it is. */
export const prices = (): [string, unknown][] => [
  ...visit.admission.rows.map((r, i): [string, unknown] => [`visit.json: admission.rows[${i}] (${r.who})`, r.price]),
  ['visit.json: admission.under3', visit.admission.under3.price],
  ...involved.membership.levels.map((l, i): [string, unknown] => [`involved.json: membership.levels[${i}] (${l.name})`, l.price]),
];
export function checkPrices(list = prices()): void {
  for (const [where, p] of list) if (!priceOk(p)) throw new Error(`${where}: the price ${JSON.stringify(p)} must be a dollar amount like $14 or $12.50, or "${FREE}".`);
}
