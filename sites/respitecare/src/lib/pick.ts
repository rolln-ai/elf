// Picks one of a family of painted edges (band-1 to band-12, say) from a key,
// so the same section always gets the same edge and neighbors usually differ.
export function pick(family: string, count: number, key: string) {
  let h = 2166136261;
  for (const c of key) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return `${family}-${((h >>> 0) % count) + 1}`;
}
