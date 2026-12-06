// Migrated Squarespace pages kept at their old paths. The JSON for each is in
// src/content/pages/ and is rendered by src/components/Blocks.astro.
const files = import.meta.glob('../content/pages/*.json', { eager: true }) as Record<string, { default: { title: string; oldPath: string; sections: { blocks: any[] }[] } }>;
export function page(slug: string) {
  const f = files[`../content/pages/${slug}.json`];
  if (!f) throw new Error(`No migrated page: ${slug}`);
  return { ...f.default, blocks: f.default.sections.flatMap((s) => s.blocks) };
}
export const wallPages: Record<string, { title: string; description: string; crumb?: boolean }> = {
  'virtual-gallery': { title: 'Current exhibitions', description: 'The virtual gallery: work on the walls at Lakewood Arts Gallery right now, with titles, media, sizes, and prices.' },
  acorn: { title: 'Acorn Gallery', description: 'Work shown in the Acorn Gallery at Lakewood Arts.' },
  acorn2: { title: 'Printmaking show in the Acorn Gallery', description: 'Prints from the printmaking show in the Acorn Gallery at Lakewood Arts.' },
  community: { title: 'Community Wall', description: 'Work shown on the Community Wall at Lakewood Arts.' },
  communitywall2: { title: 'Heidi Snyder and Deb Jenkins', description: 'Work by Heidi Snyder and Deb Jenkins on the Community Wall at Lakewood Arts.' },
  commwall3: { title: 'Peg Hart and Rose Murray', description: 'Work by Peg Hart and Rose Murray on the Community Wall at Lakewood Arts.' },
  communitywall4: { title: 'Women’s History Month on the Spotlight Wall', description: 'Women’s History Month on the Spotlight Wall at Lakewood Arts.' },
  president2: { title: 'Acorn Gallery Holiday Gift Market', description: 'Work from the Holiday Gift Market in the Acorn Gallery at Lakewood Arts.' },
  preswall2: { title: 'Myth and Fantasy in the Acorn Gallery', description: 'Work from the Myth and Fantasy show in the Acorn Gallery at Lakewood Arts.' },
  lacmembershow: { title: 'LAC Members Show', description: 'Work from the Lakewood Arts Council Members Show.' },
  'artist-choice': { title: 'Artist’s Choice at the Lakewood Cultural Center', description: 'Artist’s Choice, an open theme show from Lakewood Arts at the Lakewood Cultural Center, September 12, 2026 through January 2, 2027.' },
  'community-art': { title: 'Community Art', description: 'Community art at Lakewood Arts.' },
};
// Test products on the Squarespace store. Left out of the shop; their URLs redirect to /store.
export const hiddenShop = ['test', 'test-1', 'test-2', 'emi-test'];
