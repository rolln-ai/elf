# Day 31 build: what came from the concept, and what was added

Haydn picked Fable's concept, "The repair record" (`concepts/fable/`), and asked for it built out completely.
This note is for the reviewers. It says what the full site kept from the concept and what it added.

## Kept from the concept

- One typeface (Schibsted Grotesk, self-hosted), four colors: sand `#EFE7D8`, ink `#00315C`, blue `#005496`, white.
- The white header with a 4 px blue rule. Below 1200 px the links sit behind Menu, which comes right before them in the tab order.
- "Your part of the work": the blue panel with three tasks (give, landowners, volunteer). It sits beside the content from
  1200 px and on every page. Below 1200 px it comes after the hero on the home page and last on inner pages, where each
  task page puts its own task first ("Who to contact", "How to join", "Donate") and the header or phone bar carries
  Call and Donate.
- The home page's repair record: each entry names a kind of damage in an ink bar, then the repair and a real project,
  all in the organization's words.
- The one motion: on the home page, the streambank "Before" photo wipes to the "2022" photo as it scrolls through view
  (CSS `animation-timeline: view()`). Nothing else moves, and nothing moves with reduced motion.
- The phone bar: Donate and Call stay at the bottom once the panel has scrolled away.

## Added for the full site

- Every old address on riograndeheadwaters.org (32 pages) at the same path, one YAML file each in `src/content/pages/`.
  `/rg-teacup`, an older copy, moves to `/rg-diversion-improvements/`. The two old sitemap addresses move to `/sitemap-index.xml`.
- New pages: `/landowners/` (streambanks, diversions, beavers), `/volunteer/`, and `/contact/`, all in the org's words.
- Inner pages reuse the record: entry names in the ink bar, ruled label and value rows, stamps on photos.
- The three diversion inventories are lists of the org's own report-card PDFs, linked where GoDaddy hosts them. Nothing is re-hosted.
- Videos are links to YouTube and Vimeo, since the security policy allows no embeds.
- The newsletter form on `/wildfire-action-plans` can't come across (no forms), so it is an email link for now.
- Past events (Rio Reels on Nov 6, the 2026 Water Leaders Course) say only what is still true. Ticket details use an `until` date.

## Checks

`pnpm build` runs `check-output` (links, numbers, emails, headers, contrast, self-tests). `pnpm check:copy` compares every
sentence with the crawl. `pnpm check:browser` (Chromium and WebKit) covers seven sizes, axe, the menu, keyboard, no
scripts, motion, and 200% text. `pnpm check:redirects` checks every old address on the live host.
