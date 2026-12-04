// Actions a migrated page had on www.efaa.org as an embed, now a plain link
// (design review 10, 18). The first one marked primary becomes the page's
// filled button when the page has no other filled action.
export const PAGE_EXTRAS: Record<string, { label: string; url: string; primary?: boolean }[]> = {
  '/donate/food-goods/': [{ label: 'Register a food drive', url: 'https://emergencyfamilyassistanceassociation.jotform.com/262445662383058', primary: true }],
  '/about/why-it-matters/': [{ label: 'Watch EFAA’s video on YouTube', url: 'https://www.youtube.com/watch?v=QfYiINdlBvc' }],
  '/efaa-2026-farm-to-table-know-before-you-go/': [{ label: 'Open the Know Before You Go guide (Google Drive)', url: 'https://drive.google.com/file/d/1qPS1_y6BNCY8nQV4JSBC2r3pmZ4TkCKv/view' }],
  '/farm-to-table-2026/': [{ label: 'Buy Farm to Table 2026 tickets', url: '/donate/farm-to-table-tickets-2026/', primary: true }],
  '/friendfest/': [{ label: 'Friend Fest tickets', url: '/donate/friendfest-tickets/', primary: true }],
};
