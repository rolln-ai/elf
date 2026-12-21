// Business Membership's tiers as one table: benefits down the side, tiers
// across (design review D9). Each tier keeps its own list in Settings; a
// benefit that differs between tiers only in its number ("2 tables of 8 at the
// Annual Celebration", "1 table of 8 at the Annual Celebration") or in its
// reach ("Logo on website", "Logo on website, newsletters & event banners")
// is one row, and each tier's cell gives that tier's own words.
export interface Tier { amount: string; name: string; items: string[] }
export interface Row { benefit: string; cells: string[] }

const bare = (s: string) => s.replace(/^\d+\s+/, '').replace(/\s*\(\d+ tickets\)$/, '').toLowerCase();
const tail = (s: string, n = 3) => s.toLowerCase().split(/\s+/).slice(-n).join(' ');
/** Two tiers' words for the same benefit. */
export const same = (a: string, b: string): boolean => {
  const x = bare(a), y = bare(b);
  return x === y || tail(a) === tail(b) || x.startsWith(y + ',') || y.startsWith(x + ',');
};

/** The rows in the order the highest tier lists them; a benefit only lower tiers have follows. */
export function table(tiers: Tier[]): Row[] {
  const rows: Row[] = [];
  tiers.forEach((t, i) => t.items.forEach((item) => {
    const row = rows.find((r) => same(r.benefit, item) && !r.cells[i]);
    if (row) row.cells[i] = item;
    else rows.push({ benefit: item, cells: tiers.map((_, j) => (j === i ? item : '')) });
  }));
  return rows;
}
