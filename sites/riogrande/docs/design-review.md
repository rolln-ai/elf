# Design review: Day 31, Rio Grande Headwaters

Reviewed the build of 08:39 (`.vercel/output/static`, byte-identical to the live home page) at 1440, 750, and 390 px,
plus 1280x720, 1200, 1024, 375, and 360 for first-screen fit. Screenshots are in `/tmp/rg-review/` (outside the repo).

## Verdict

The home page is faithful to "The repair record" and it works: one idea (the form with an ink bar, a stamped photo,
and ruled rows), three plain tasks on the first screen, one motion, one typeface, five sizes, four colors. Ship the
home page after the spacing fixes below.

The inner pages are where it falls short. At 750 and 390 px the three task pages (`/landowners/`, `/volunteer/`,
`/support-us/`) open with a title, a sentence, and a large photo, and the thing to do is below the first screen.
On phones every inner page has section headings larger than its page title. Seven must-fix items, all small.

## Must fix

### 1. Task pages hide their task below the first screen (750 and 390)

- **Where:** `/landowners/`, `/volunteer/`, `/support-us/` at 750x844 and 390x844.
  See `/tmp/rg-review/sheet-first-750-a.png` and `/tmp/rg-review/sheet-first-390-a.png`.
- **What:** the first screen is the title, the lead, and a 16:9 photo. On `/landowners/` the line "please contact
  Daniel Boyes" lands at the very bottom edge with no phone or email beside it. On `/volunteer/` "How to join" starts at
  the fold. On `/support-us/` the "Donate" heading is the last thing visible. "Your part of the work" is the last thing
  on the page below 1200 px (about 4,000 px down on `/landowners/`).
- **Why:** this is Haydn's first rule (what a visitor can do, how, and getting it done, on the first screen), and 750
  is the width he reviews first. Day 26 was rejected for exactly this.
- **Fix:**
  1. `landowners.yaml` already has a `contact:` field (name, role, phone, email) and the schema accepts it
     (`src/content.config.ts:52`), but nothing renders it. Render it in `src/pages/[slug].astro` inside `.page__head`,
     right after the lead and before the photo, as the concept's "Who to contact" slip: reuse the home page markup
     (`.slip` > `.slip__title` "Who to contact" > `.slip__body` with the name, role, a `btn btn--light` "Call
     719.589.2230", and the email as `.link`). Add `.page__head .slip { position: static; margin-top: var(--s5); }`
     so the desktop sticky and grid rules for `.slip` do not apply. This also covers `/stream-management-plans/` and
     `/urg-watershed-assessment/`, which set `contact:` too.
  2. In `volunteer.yaml` and `support-us.yaml`, delete the page-level `photo:` and add it back as a `type: photo` block
     after the first `rows` block ("How to join", "Donate"). Do the same in `landowners.yaml` so the photo follows
     "A streambank". The rows then sit directly under the lead.
  3. `docs/build-task.md` says the panel sits "after the page header on smaller screens". In `[slug].astro` it comes
     after `.page__body`. I would keep it last on inner pages (the header carries the phone and Donate at 750, the bottom
     bar carries them on phones, and a 300 px panel above every project page would push the page's own content down)
     and correct the sentence in the note. Fixes 1 and 2 put each task page's own task first, which matters more.

### 2. Phones: section headings are larger than the page title; at 750 they are nearly equal

- **Where:** every inner page. Measured on `/landowners/`: at 390 px the `h1` is 26 px and `.blk h2` is 28 px. At 750
  the `h1` is 32.75 px and the `h2` is 28 px. See `/tmp/rg-review/sheet-390-b.png` ("A streambank" is bigger than
  "Landowners and irrigators"; "The office" is bigger than "Contact us").
  On the home page at 390 the warning title and the footer's "The office" (28 px) are also bigger than "The repair
  record" (26 px).
- **Why:** the page title reads as a label and the first section reads as the title. It is the first thing wrong on
  every inner page at phone width.
- **Fix, in `src/styles/site.css`:**
  - Line 763 (`.blk h2, .warn__title, .foot h2 { font-size: var(--t-head) ... }`): apply `--t-head` only from 45em.
    Below 45em use `--t-lead` (22 px), which is what `.damage h3` already does.
  - Line 25: make the display size climb faster so 750 gets a real step:
    `--t-display: clamp(1.625rem, 0.25rem + 4.6vw, 2.875rem);` (26 px at 390, 38.5 px at 750, 46 px from 913 px up).
    Still four sizes and one display size.
  - The larger headline needs room on the home first screen: see fix 6, which is tested together with this.

### 3. Home, "No formal portage" entry: a 48 px gap splits the ink bar from its warning

- **Where:** `/#safety`, all widths. `/tmp/rg-review/tiles/_-750-full-03.png`, `/tmp/rg-review/tiles/_-1440-full-03.png`.
- **What:** the ink "Damage" bar floats alone, then 48 px of sand, then the blue warning and photo. Every other entry is
  one joined block. The inner-page rule `.warn { margin-top: var(--s7); }` (site.css line 800) leaks onto the home page.
  The concept has no margin there.
- **Fix:** add `.entry .warn { margin-top: 0; }`.

### 4. Captions touch the rule below them; stacked pair on phones has no gap

- **Where:** every entry with a captioned photo, all widths (home `#diversions`, `#trash`, `#wildfire`; inner-page
  entries such as `/current-projects/`). Measured gap from caption to the row's blue rule: 0 px.
  `/tmp/rg-review/tiles/_-750-full-01.png` ("The Farmers Union Canal diversion, from the air." sits on the line).
- **Cause:** `.entry .shot { margin-bottom: 0; }` (line 779) cancels `.shot { margin-bottom: var(--s5); }`.
- **Fix:** add `.entry .shot figcaption { margin-bottom: var(--s4); }`. Photos without a caption still join the rule,
  which looks right.
- **Also:** at 390 the two "Severe wildfire" photos stack with the first caption pressed against the second photo
  (`/tmp/rg-review/sheet-390-a.png`, second column). Add `row-gap: var(--s4)` to `.duo` (line 489).

### 5. The one motion is half over before the photo is on screen

- **Where:** home `#banks`, all widths. `/tmp/rg-review/sheets-motion-750.png`, `sheets-motion-1440.png`.
- **What:** with `animation-range: cover 20% cover 52%` (line 577), at the moment the photo is first fully visible the
  2022 photo already covers 50% of it at 750x844, 62% at 1440x900, and 72% at 1280x720. A visitor never sees the bare
  bank whole, and the "Before" stamp shows only briefly. Only the phone gets it right (4%).
- **Why:** this is the site's single motion and its whole point is before, then after.
- **Fix:** `animation-range: contain 0% contain 80%;`. Tested by injecting it into this build: 0% healed when the pair
  is fully in view, about 50% when centered, 100% before it reaches the header, at 1440x900, 1280x720, 750x844, and
  390x844. If `check-browser.mjs` samples fixed scroll positions for the wipe, update them.

### 6. The third task is clipped on common first screens

- **Where:** home. Bottom of the last action ("Email to volunteer") against the viewport: 1280x720 cut by 12 px,
  750x844 cut by 14 px, 1024x768 cut by 2 px. It fits at 1440x900, 750x900, and 390x844. The concept's README claims
  1280x720, and the build regressed it when the landowner task gained a second link.
  `/tmp/rg-review/first/_-750.png`, `/tmp/rg-review/sheet-mid.png`.
- **Fix (tested together with fix 2; 750x844 then fits with 15 px spare and 1280x720 with 24 px):**
  - `@media (min-width: 45em) and (max-width: 74.99em) { .hero__photo img { height: 136px; } }` (now 184 px).
  - `@media (min-width: 75em) { .hero { padding-top: var(--s6); } .order { margin-top: var(--s6); } .order__item { padding-block: var(--s3); } }`
  - 1024x768 still clips the last link by 18 px with the bigger headline. If that size matters, add
    `@media (min-width: 45em) and (max-height: 800px) { .hero__photo img { height: 112px; } }`.

### 7. Addresses render as bulleted lists

- **Where:** `/contact/` "Address" row and `/support-us/` "Questions" row, all widths
  (`/tmp/rg-review/sheet-contact-750.png`). Each address line gets a square blue bullet.
- **Why:** a list value in `Row.astro` means "items". An address is not a list, and it reads as a mistake.
- **Fix:** in `contact.yaml`, `value: "623 4th Street, Alamosa, CO 81101"` (as the footer has it). In `support-us.yaml`
  line 44, either one string or add a `lines` prop to `Row.astro` that renders `<p>` per line with no bullet.
  Keep the org's "623 Fourth Street" spelling there as written.

## Nice to have

8. **Link-only rows sit about 12 px lower than their label** (`/contact/` "Phone", "Email"; `/volunteer/` "Email",
   "Call"). The footer already fixes this with `align-items: baseline`. Apply it to `.row` from 45em and drop the
   label's `padding-top: 2px`.
9. **`/rg-diversion-inventory/` is 70 links in one column** (about 3,800 px at 750 and at 1440). In `Blocks.astro`,
   add a class when `b.links.length > 12`, and from 45em give it `columns: 2; column-gap: var(--gap);` with
   `break-inside: avoid` on the items. Same for the Conejos and Saguache inventories.
10. **Home, "Landowners and irrigators":** "How it works for landowners" hangs inside the "Beavers" row, so it reads
    as a beaver link. Move it out of the `Row` to its own line under the rows (like `.record__more`).
11. **Menu at 720 to 1199 px:** the drawer ends with "Call 719.589.2230" while the same number sits in the header
    beside it. Hide `.top__navtel` from 45em.
12. **`/current-projects/`: the heading "More"** says nothing. "Past projects and plans" is plain and true to the two
    links under it.
13. **Small phones (375x667, 360x740):** only the panel's title bar makes the first screen. Hiding `.hero__photo`
    below 45em when `max-height: 700px` brings the first task up. The concept targeted 390x844, so this is optional.
14. **Phone panel:** "Call 719.589.2230" breaks into two underlined lines in the 124 px action column. A 148 px column
    with `white-space: nowrap` fixes it but costs a line of text on the left. Check the 390x844 fit before keeping it.
15. **`/rio-reels/` (content, for HANDOFF "Suggested edits", not a design change):** the lead says "there will be
    dinner, drinks, and a silent auction" and the block is headed "The 2026 festival" with November 6th, eight weeks
    past. The words are the org's, so leave them and list it as a suggested edit.

## What works and should not change

- **Home first screen at all three widths:** mission headline, one plain sentence, and the three tasks with real
  actions (Donate, Call, How it works, Email). Warm and structured, not a wall of buttons.
- **One idea at scale:** the ink bar, stamp, and ruled rows carry the home page, the project list, staff, and
  volunteer days without a second motif. Keep the ink bar for names only, as now.
- **Type and color census (computed, six pages):** one family, sizes 16, 18, 22, 28, and the display size; ink, blue,
  sand, and white only. No stray grays, no fifth color.
- **Transitions:** the full-width reach photo, then a sand caption strip, then the ink flood band. No bright photo
  butts a dark block anywhere. No dark hero.
- **Header and menu:** Menu comes right before the drawer in the tab order; Tab goes to "Projects", Shift+Tab returns
  to Menu, Escape closes and returns focus to Menu (tested at 390 and 750). Current page is underlined, not just colored.
- **Phone bar:** appears only once the panel has left the screen on the home page, and is there from the start on
  inner pages. Body padding keeps it off the footer.
- **Sticky panel on desktop:** stays beside the whole record and the whole inner page, never overlaps, and scrolls
  inside itself on short windows.
- **Reduced motion and no scroll timelines:** the pair shows side by side with both captions. Keep both captions under
  the wipe too.
- **Headings:** "Your part of the work", "The repair record", "Who to contact", "How to join", "Who to ask", "How we
  are funded", and "Other ways to get involved" are plain labels. None reads as marketing copy. No em dashes or spaced
  en dashes in any built page.
- **Footer:** the office as ruled rows, the lockup untouched, the whole site in five short lists.

## How this was checked

- `scripts/shoot.mjs` against a copy of the 08:39 build, first screen and full page, 12 pages by 3 widths
  (`/tmp/rg-review/first/`, `/tmp/rg-review/full/`, tiles in `/tmp/rg-review/tiles/`).
- Scroll steps through the wipe at three widths, the open menu, the phone bar, and the sticky panel
  (`/tmp/rg-review/probe/`).
- Measured in Chromium: computed sizes, colors, and weights; panel bottom against 11 viewport sizes; caption and
  warning gaps; wipe progress at three scroll positions; menu keyboard order.
- Fixes 2 to 6 were tested by injecting the CSS above into the built pages, not by editing source.
- Not checked here: WebKit, 200% text, and axe (covered by `pnpm check:browser`), and a physical phone.

## Applied by the builder

- **Fixed:** all seven must-fix items, with the CSS as written above, including the optional short-viewport rule in
  fix 6. Task pages now open with their task: `/landowners/` (and the two project pages with a contact) shows the
  "Who to contact" slip under the lead, and `/volunteer/` and `/support-us/` open on "How to join" and "Donate", with
  the photo after. Addresses use a new `lines` field in `Row.astro` (one line each, no bullets).
- **Measured after the fix (Chromium):** the last task link ends at 696 of 720 px (1280x720), 829 of 844 (750x844), and
  762 of 768 (1024x768). Inner-page titles are 26 px over 22 px section headings at 390, and 38.5 over 28 at 750. The
  wipe is 0% healed when the pair is fully in view at all four sizes.
- **Also done:** 8 (rows align on the baseline), 9 (inventories in two columns from 45em), 10 (the landowners link on
  its own line), 11 (no second phone in the drawer from 45em). 15 was already in `suggested-edits.md`.
- **Kept as is:** 12 ("More" stays; a new heading would be new copy), 13 and 14 (the concept targets 390x844; 375x667
  still shows only the panel's title bar on the first screen), and the panel stays last on inner pages, with
  `build-task.md` corrected.
- `pnpm build`, `check:copy`, and `check:browser` in Chromium and WebKit pass after these changes.
