# Modernization pass: build notes

What the build thread did with [art-direction-modernization.md](art-direction-modernization.md) (from `t3/weecycle-modernization-2026` at `84526f9`), which amends [art-direction-type-balance.md](art-direction-type-balance.md) and [art-direction.md](art-direction.md). Built on `t3/weecycle-custom-site` on Dec 1, 2026 (America/Denver) and measured on the live preview https://elf-weecycle.vercel.app/, deploy `dpl_S8zYmJ577fY6gj6xrASAK7UrgYfn`, in desktop Chrome through Playwright. **Phone results are viewport emulation at 390×844, not a physical phone.** Motion checks ran once with motion allowed and once with `prefers-reduced-motion: reduce` emulated. Phone heights follow the method in [design-review.md](design-review.md#resolutions): every image forced to load and the page scrolled through first.

## What changed

- **Type.** Bricolage Grotesque and Atkinson Hyperlegible Next stay. New `public/fonts/bricolage-figures.woff2` (19,284 bytes, digits and punctuation only, `wdth` 75 to 100, `wght` 400 to 600, unslashed zero), not preloaded, used for every `time`, date, amount, figure and table number. Three new sizes: `--display-xl` (104/48), `--figure-xl` (160/64) and `--date` (88/56). Headings stay at `wdth` 100; figures sit at `font-stretch: 80%`. Nothing above 600.
- **Surfaces.** Paper grain (an SVG noise tile at 7% ink), one full-bleed kraft band per page, and one ink band on home only (impact and partners). No shadows, blur, glass or gradient fills.
- **Home.** The hero photo bleeds from column 8 to the viewport edge and up to the header's bottom, and its height follows the text column. The H1 is 104px. The dead band (review S1) is gone: H1, lede, doors and a new next-distribution strip from the CMS stack with 28/40/40px gaps, and the strip's bottom is the photo's bottom. The campaign is a kraft band with its three CMS pillar photos (the standalone square photo is gone). Events get tear-off dates. The journey gets a step rail with a progress line and the hand-on wipe. Impact moves to an ink band with 160px figures that count up once, plus a wall of all 77 partner names that drifts as you scroll. Our Village rows get amount units and a Join button each.
- **Interior heroes.** Split-bleed (Get Involved, Volunteer), in-grid (Gear Donations), band-bleed (Get Help, Donate, About, Programs) and type-led (Contact, Calendar, Partners, Partner Login, Used Car Seat, 404). Titles at 104px for one or two words.
- **Interior pages.** Sticky section titles; one kraft band each; full-bleed interludes on Get Help (`client-by-truck`), Donate (`girl-pink-coat-truck`) and About (`market-families`); the Calendar's sticky aside as a kraft panel.
- **Motion.** The hand-on wipe (left to right) on photos below the first screen, the hero photo's push-in, band parallax, journey rail and stage, partner drift, event day-number widening, kraft hover fills, press states, the left-to-right link underline, header auto-hide, the phone menu sheet and cross-document view transitions with the header held still. All of it is inside `prefers-reduced-motion: no-preference` or skipped by `site.ts` under reduce.
- **Header, menu and bar.** Logo scales to 0.88 once scrolled; the header hides after 480px going down and returns going up or on focus; its hairline drops over the ink band. Phones get a full-height menu sheet (`inert` on the page behind it, Escape closes). The action bar's "Get involved" is paper with an ink border, the item for your own section is dropped, and `/donate/` has no bar. The demo note is one line: "Volunteer-built preview. Official site: weecycle.org."

## Acceptance checks (§13)

| # | Check | Result |
| --- | --- | --- |
| A1 | Home hero geometry | **Pass.** 1440×900: photo x 848 to 1440 (`innerWidth`), y 101 (header bottom 101) to 822; strip 735 to 822; H1 103.5px (`min(104px, 11.5svh)` at a 900px window; 104px from 909px up). Doors and strip inside the viewport at 1440×900 (822), 1440×780 (759) and 1280×800 (800). 1024×768: strip ends 757, no overflow. 390×844: H1 48px, photo full-bleed y 269 to 529, doors end at 790. |
| A2 | No dead band | **Pass.** Gaps between H1, lede, doors and strip: 28, 40, 40 at 1440×900; 22, 29, 30 at 1440×780; at 390 the photo sits between H1 and doors and every gap is 20 to 24px. |
| A3 | Column balance | **Pass.** A script checks every grid with two side-by-side children on all 14 pages at both widths: 0 pairs whose bottoms differ by more than 160px unless the shorter one is `position: sticky`. |
| A4 | No horizontal overflow | **Pass.** `scrollWidth === innerWidth` on every page at both widths, at rest and after scrolling to the bottom. |
| A5 | Bleeds | **Pass.** Get Help, Donate, About and Programs hero bands are 1440 wide at 1440 and 390 at 390. Home, Get Involved and Volunteer hero photos run from x 848 to 1440. Gear Donations stays in-grid (848 to 1376), as specified. |
| A6 | Surfaces | **Pass.** At most one `.band-kraft` per page; exactly one `.band-ink`, on home only. No other ink or teal background wider than 480px apart from the demo note (the partner rows inside the ink band carry the band's own ink, see below). |
| A7 | Phone height | **Pass.** Home at 390 is 10,194px (budget 10,200). Every page is in the table below. |
| A8 | Weight | **Pass.** 0 elements above 600 on every page at both widths. |
| A9 | Fonts | **Pass.** Loaded faces are only `Bricolage`, `Atkinson Next` and `Bricolage Figures`, plus the two metric fallbacks. Form controls now inherit the site font. |
| A10 | Figures face and zeros | **Pass.** Every `time`, `.t-figure`, `.t-figure-xl`, `.t-date` and amount computes to `"Bricolage Figures"` first (26 on home, 14 on Get Help and the Calendar, 4 on Donate). Screenshot spot-check of events, impact, Our Village, About "2007" and the impact table: no slashed zeros. |
| A11 | Width | **Pass.** Every heading computes `font-stretch: 100%`; every figure, date and amount 80% at rest. |
| A12 | View transitions | **Pass.** `@view-transition { navigation: auto }` sits inside `prefers-reduced-motion: no-preference`. Every page has exactly one `page-title` and at most one `hero-photo`, with no duplicate names. Home to Get Help in Chrome runs groups for `site-header`, `demo-note`, `hero-photo` and `page-title`; the header's top stays at y 28 throughout. A screen recording was captured during the check (not committed). |
| A13 | Reduced motion | **Pass.** On all 11 main pages, scrolling top to bottom in 200px steps: `document.getAnimations().length` is 0 throughout, `header-hidden` never set, the count shows the final values, both partner rows are focusable `role="region"`s, and no photo has a `clip-path`. |
| A14 | Motion allowed | **Pass, with a correction (found while fixing review M1).** `.reveal` photos and the journey stage run `ViewTimeline` animations; the home hero image a `ScrollTimeline`; nothing in the first viewport runs a time-based animation. But the images *inside* clipped frames (`.photo-band`, the pillar and team frames, the phone journey frame) have `overflow: hidden` on their parent, which makes that parent their scroll container, so their `view()` timelines never progress: the band parallax (M3) and the inner 1.06 → 1 settle sit at their midpoint (translate 0, scale 1.03). The wipe on the frames themselves works. Not fixed in the M1 pass; see below. |
| A15 | Firefox | **Pass, with a note.** Playwright's Firefox 159 renders all 11 pages with every heading, paragraph, image and list item visible and no overflow. This Firefox supports scroll-driven animation and `timeline-scope`, so it runs the full stage layout, not the stacked fallback the spec expected "today". The stacked journey, rail bar and scrollable partner rows are the same CSS path reduced motion uses, verified in A13. |
| A16 | Next distribution | **Pass.** Shows Lakewood · St. Paul's Episcopal Church (Dec 2), the first event in `distributions` that hasn't ended. With `Date.now` set to Dec 20, 2026 the empty state shows and the strip's bottom still equals the photo's (808 / 808). |
| A17 | Count-up | **Pass.** Final strings 7,112,288 / 765,758 / 146,867 / 945,577, equal to `homeStats` formatted en-US. The `.sr-only` text never changed. Layout-shift total while scrolling through the band: 0. |
| A18 | Partner wall | **Pass.** 77 name items, 77 unique, 0 links in the wall; the one link below goes to `/get-help/partners/`. Rows drift by 27,826px and 20,896px across the band. |
| A19 | Journey rail | **Pass.** Five items; `aria-current="step"` moves through all five while scrolling; clicking each lands its chapter text at y 88 (within 120). The phone rail is sticky (top 0 while the header is hidden, 64 when shown) and `scrollX` stays 0. |
| A20 | Header | **Pass.** Not hidden at 300px; hidden after scrolling down past 480; shown on scrolling up; tabbing into the header while hidden shows it; never hides while the phone menu is open. |
| A21 | Strikethrough regression | **Pass.** 10px steps from 0 to 1,200 and through the ink band (top − 200 to bottom): 0 frames where a visible header hairline crosses light text on a dark field, at 1440×900 (303 frames, 170 over ink) and 390×844 (255 frames, 121 over ink). |
| A22 | Action bar | **Pass.** No "Get help" under `/get-help/` (or Partners), no "Get involved" under `/get-involved/` (or Volunteer), no bar on `/donate/`. Only "Get help" has a fill (teal); "Get involved" is paper. |
| A23 | Menu sheet | **Pass.** Opening moves focus to the first link, sets `inert` on `main`, footer and bar, and `overflow: hidden` on `html`; the button reads "Close". Escape closes it and returns focus to the button. |
| A24 | D8 | **Pass.** Every element with an orange, orange-deep or peach background, text or border sits inside a link to `/donate/` or `secure.qgiv.com`. |
| A25 | D13 and Qgiv | **Pass.** `/donate/` Donate Today and Be A Difference Maker → `/for/v5thab/`; home Donate today and the journey's Donate → `/for/v5thab/`; every Our Village Join → `/for/ourvillage/`. `/for/weecycle/`, `/for/ourvillage/` and `/for/v5thab/` return 200. |
| A26 | Photos | **Pass.** No photo repeats within any page. Every new placement screenshotted at 1440 and 390 (hero, pillars, journey, three interludes, every interior hero): no crop cuts a head. Alt texts written from the images, as in §6.2. |
| A27 | Contrast | **Pass.** axe-core 4.14 reports 0 `color-contrast` violations on all 14 pages at both widths. Forced hover on an event row, an Our Village row and the Get Involved doors: 0. On the home doors axe returns "incomplete" because the kraft fill is a pseudo-element; the colours there are ink and plum on kraft (12.4:1 and 8.1:1, as measured in §3.1). |
| A28 | Platform | **Pass.** See Lighthouse, redirects and headers below. Network log on home while scrolling the whole page: only `elf-weecycle.vercel.app`. |
| A29 | Slop audit | **Pass.** See the table below. |

## Lighthouse, redirects, headers

- **Mobile Lighthouse 13.6.0**, on `/`, `/donate/`, `/get-help/`, `/get-help/partners/` and `/about-us/`, run normally and again with `--force-prefers-reduced-motion`: performance, accessibility and best practices 100 on all five pages in both runs. CLS 0 and TBT 0ms everywhere; LCP 1.0 to 1.7s (home 1.7, Donate 1.5, Get Help 1.6, Partners 1.1, About 1.5; with reduced motion 1.6, 1.5, 1.5, 1.0, 1.5). SEO is 69 on each, only from `is-crawlable` (the intended noindex).
- **Redirects:** `pnpm check:redirects` against the deploy: 708 paths, 1,400 requests, 0 failed, 0 platform 308s. No path redirects to the homepage as a catch-all.
- **Headers:** `vercel.json` is unchanged (no diff). The CSP still has `font-src 'self'` and the single script hash; every page has exactly one inline script and its hash matches. noindex is present as both the robots meta tag and the `X-Robots-Tag` header on `/`, `/donate/`, `/about-us/`, `/get-help/` and `/get-help/partners/`.
- **Fonts:** preloaded 82,248 bytes (unchanged); `bricolage-figures.woff2` 19,284 bytes, not preloaded.
- **JS:** 3.1 KB gzipped on home (site script 2.0 KB plus Astro's page script 1.1 KB), all same origin, no new inline scripts.

## Page heights

| Page | 1440×900 | 390×844 |
| --- | ---: | ---: |
| Home | 10,237 | 10,194 |
| Get Help | 5,852 | 6,729 |
| Distribution Calendar | 3,537 | 5,973 |
| Partners | 18,870 | 25,045 |
| Get Involved | 3,004 | 4,328 |
| Gear Donations | 8,825 | 10,837 |
| Volunteer | 3,673 | 5,039 |
| Donate | 5,430 | 6,228 |
| About | 6,426 | 7,989 |
| Programs | 4,078 | 4,730 |
| Contact | 1,951 | 2,261 |
| Partner Login | 1,227 | 1,577 |
| Used Car Seat | 1,590 | 2,236 |
| 404 | 997 | 1,391 |

## A29: slop audit (the type-balance review's table, against §11 "Never add")

| Tell | Result |
| --- | --- |
| Purple or any gradient | Pass. No gradient fills. The only `linear-gradient`s are the two-layer underline on text links and nav, and the phone fade at the edge of About's impact table (S7). |
| Glass, blur, frosted header, drop shadows, glowing buttons | Pass. 0 `box-shadow`, 0 `backdrop-filter`, 0 `filter` on any element or pseudo-element on 14 pages at both widths. The header is solid paper. |
| Centered hero with three feature cards | Pass. The hero is a left-aligned split with the photo bleeding right. The campaign pillars are real photos with WeeCycle's words under a left-aligned title, with no boxes, icons or borders. |
| Emoji or icon bullets, sparkles, hearts outside the logo, stitching, dashed borders, tilts, stickers, masks | Pass. 0 emoji (the only pictographic characters are © in the footer and ® in a partner's name), 0 dashed borders, 0 rotated elements, no photo masks. |
| Inter, Geist, Satoshi, DM Sans and the like; serif italic accent | Pass. Only Bricolage, Bricolage Figures and Atkinson Next (and their metric fallbacks). |
| Buzzword copy, invented stats, partners, events, stock photos or video | Pass. Every number, name and event comes from the CMS. New text is only the UI labels the spec lists ("Next distribution", "Our partners", "Cleaned", "Close", the demo note) plus alt text and captions. No video. |
| Auto-playing carousels, marquees without scrolling, cursor tricks, loaders, scroll hijacking | Pass. The partner wall moves only as you scroll; the pillar row on phones scrolls only by hand; the count-up runs once on entry. |
| Third-party script, font host or embed | Pass. Same-origin requests only. |

## Where the build departs from the letter of the doc

- **Hero gaps on short windows.** At 1440×900 the gaps are exactly 28/40/40. To keep the doors and the strip on the first screen at 1440×780 and 1280×800, they shrink with window height (`clamp(20px, 9svh - 41px, 40px)` and `clamp(18px, 5svh - 17px, 28px)`), never above A2's 48px.
- **Strip height.** The desktop strip is 87px (spec about 72): the stacked month, 64px day and weekday need that much. On phones it is about 143px (spec 64), because the 22px place line and the time line wrap at 358px. Nothing is truncated.
- **Doors' kraft hover** is a pseudo-element 12px wider than the door, so the door text never moves and needs no inline padding.
- **Partner wall structure.** The spec asks for one `ul` of 77 `li`s split into two rows. Each row has to move and, under reduced motion, become its own focusable scroll region, which a single list can't do. So the wall is a group labelled "Partner organizations" holding two row frames, each with a `ul` of names: 39 and 38 `li`s, 77 in all, each name once. The rows carry the band's ink background so axe measures the clipped names against ink, not the paper behind the clip.
- **Pillars on phones.** The scroll region is a wrapper around the pillars list (so the `li`s stay in a list), with `role="region"`, `tabindex="0"` and the "This holiday season" label.
- **Get Involved doors (N2).** All three doors show WeeCycle's own text link, so all three arrow chips are gone, including the orange Funds chip. Each door has one affordance.
- **Partners H1** is `--display` (80px), not `--display-xl`: the title is nine words and runs to four lines at 104px.
- **Our Village Join buttons.** Each tier row gets the orange Join button the spec describes; its accessible name includes the amount ("Join Our Village at $12 per month").
- **`client-by-truck`** uses `object-position: 50% 24%` (spec 50% 30%) for headroom above her hood with the band's ±5% parallax; the truck's printed line stays in frame.
- **Firefox (A15).** Current Firefox supports scroll-driven animation, so the stacked fallback was verified through the reduced-motion path instead.
- **Screen recording (A12)** was captured but not committed, to keep video out of the repo.

## Design review must-fix M1

From [design-review-modernization.md](design-review-modernization.md) (on `t3/weecycle-design-review-modernization` at `842c97e`; only M1 applied, S1 to S6 and the nits left alone).

- Deployed as `dpl_3sQDvSXNnTibAESYy9NFdPL4pDAg`. Mobile Lighthouse on `/`, `/donate/`, `/get-help/`, `/get-help/partners/` and `/about-us/`, normal and reduced motion: 100 / 100 / 100 everywhere, CLS 0, TBT 0ms. Redirects: 708 paths, 1,400 requests, 0 failed.
- **M1. Donate hero band cut the volunteer's head at the brow at 1440.** Band heroes now take a separate desktop `object-position` (`PageHero`, `--obj` and `--obj-d`, switched at 900px). `handing-diapers` uses `50% 12%` from 900px up; the phone keeps `50% 35%`. Checked at 1440×900 and 1280×800 at scroll 0, 200 and 400, and at 390×844: both heads are whole with headroom and the wipes handover stays in frame. Screenshots: [1440](design-review-modernization-m1-after-1440.png), [390](design-review-modernization-m1-after-390.png).
- **Parallax range.** The review asked for a check across ±5%. With the drift forced to −5%, 0 and +5%: at 0 (what ships) both heads are whole; at −5% the top of the volunteer's hair touches the band's top edge, and at +5% the wipes start to leave the bottom. `50% 6%` was tried and lost the handover at +5% without clearing the hair at −5%, so `50% 12%` stays. In practice the band's parallax doesn't move today (see the A14 correction), and as a hero already on screen at load it would only travel from about −1.5% toward +5% while scrolling away. Fixing the parallax (for example `overflow: clip` on the frames) would change motion on every band and interlude and needs its own crop pass, so it is left for a follow-up.

## Addendum: Haydn's 11:17 AM home review

Haydn's note on the live home: "Why doesnt Cleaned have a header? And the 'Our Partners' scroll is really weird. The spacign feels too tight up top too."

- **Journey headings.** Every step now has the same structure: rail label = heading, then WeeCycle's sentence, then facts (or the family's own words), then the photo. Chapter 2's heading is "Inspected and Cleaned", taken from WeeCycle's own sentence ("carefully inspected, disinfected and cleaned"); it replaces the "Cleaned" UI label. Chapter 5 is labelled and headed "A family's story" (Haydn's wording) instead of "Taysia"; its body is WeeCycle's own story paragraph from the CMS (`stories/taysia.md`), with Taysia's words under it on a hairline, attributed "Taysia, Mobile Baby Essentials client".
- **Partners.** The scroll-driven drifting wall is gone (spec §8.3 and M5 are superseded). In its place, under an "Our partners" heading on the ink band, is a static alphabetical index of all 77 names in columns (four at 1440, one on phones). Every name links to its own entry in the directory (`/get-help/partners/#id`, which the directory already highlights). On phones, with JavaScript, the first 12 names show with a "Show all 77 partners" button; without JavaScript the whole list shows. Nothing in it moves, with or without reduced motion. The `partnerWall()` script and the wall's keyframes are removed.
- **Spacing.** The section rhythm `--section` grows from 128 to about 151px at 1440 and from about 74 to 96px at 390, which every section and band start uses. Home hero at 1440×900: 72px under the header, then 36 / 48 / 48 between the H1, mission line, doors and strip (was 56 / 28 / 40 / 40); the strip still closes the hero on the photo's bottom edge (y 862). At 800px tall and shorter the spacing stays as before so the doors and strip still fit the first screen (1440×780 ends at 754, 1280×800 at 800). Phone hero: 40px under the header, 28px gaps; both doors end at y 822. Interior heroes: 72px top padding at desktop (was 48), 40px on phones (was 24), and 24px between the H1 and the lede on phones (was 16).
- **Consistency pass.** A script walked 13 pages at 1440 and 390 for sections without a heading, skipped heading levels, overflow and running time-based animations. One gap: Partner Login's lower section had no heading, so WeeCycle's own question ("How does my agency partner with WeeCycle to receive baby gear and/or diaper donations?") is now its heading, with the answer under it. No other missing headings, skips, overflow or leftover motion.

Deployed as `dpl_DZbTW3rvK4hCyaiKkk7fWgj3C4cv`. Checks on that deploy: all 77 partner links resolve to an entry in the directory; the phone index shows 12 names and all 77 after "Show all 77 partners"; 0 animations on home with reduced motion; per-page acceptance (overflow, column balance, weights, D8, photo repeats, axe) clean on home, Get Help, Donate, About, Get Involved, Partner Login and Partners at 1440 and 390; the A21 strikethrough test 0 failures (368 frames at 1440, 299 at 390). Mobile Lighthouse on `/`, `/donate/`, `/get-help/`, `/get-help/partners/` and `/about-us/`, normal and reduced motion: 100 / 100 / 100, CLS 0, TBT 0ms (SEO 69 from noindex). Redirects: 708 paths, 1,400 requests, 0 failed.

**Should-fixes left (not done here):**

- The band parallax and the inner photo settle are still inert (see the A14 correction); turning them on needs a crop pass on every band.
- Donate's "sounds" section has no title in columns 1 to 4 since the type-balance S3 change put the line under the list, so the left columns are empty at 1440.
- The home page is now about 11,060px at 1440 and 11,080px at 390 (the spec's 10,200px phone budget predates the looser spacing).
- Should-fixes S1 to S6 from the modernization design review remain open.

## Addendum: journey captions and photos; hero rebalance (Dec 1, afternoon)

**Journey caption/photo fix.** Reported from `weecycle-journey-1440-v4.png`: several captions stacked as overlapping text, and step 02 "Inspected and Cleaned" showing a distribution-table photo.

- **Cause.** The stage's photos and captions each ran on their own chapter's scroll timeline, separately from the rail's active step (an IntersectionObserver). Their thresholds could disagree, so a later photo could arrive while the rail still showed the earlier step, and any browser with partial support for named, scoped timelines could show more than one caption.
- **Fix.** One source of truth: `site.ts` marks the chapter in the middle of the screen `is-active` (earlier ones `is-past`) and sets `aria-current` on the rail. The active chapter's photo wipes on left to right with a short transition and stays under the next; only the active chapter's caption is visible. Inactive captions get `visibility: hidden` and `opacity: 0` at once, with no fade-out, in a reserved 42px slot, so two are never visible together, even mid-transition; the new one fades in (opacity only). With reduced motion the swap is instant. The stage is on only at 900px and wider with JavaScript; without JavaScript or under 900px, the chapters stack and each shows its own photo and caption. The rail no longer marks step 1 as current in the static HTML.
- **Photo.** Step 02 now uses `sorting-clothes` ("Sorting donated baby clothes at the WeeCycle warehouse."), which matches "inspected, disinfected and cleaned" better than the diaper shelves. All five: We Collect → gear drive; Inspected and Cleaned → sorting donated clothes; We Partner → distribution table; We Distribute → stroller at a market; A family's story → toddler in a wagon with diapers.
- The per-chapter scroll timelines (`timeline-scope`) for the stage are gone; the rail's progress line still follows the journey's scroll.

**Hero rebalance.** Haydn at about 960px: "This is all too jammed together."

- The headline is `clamp(2.75rem, 1rem + 5vw, 5.5rem)`: 88px at 1440, 80 at 1280, 64 at 960, 54 at 768, 44 at 390 (was 104/92/78/59/48), with leading 1.04 (was 0.96).
- Rhythm: headline to intro 32px, intro to cards 48px, cards to strip 48px at 900px tall; on short windows they shrink only to 24 / 36 / 36 (were 20).
- The two cards stack below 1100px. Their descriptions are now body size (17 to 18px, line height 1.5) with 12px between title and text.
- The next-distribution strip has 16px above and 12px below its content and still closes the hero on the photo's bottom edge (1440×900: strip and photo end at 895).
- Tablets (600 to 899px) show the photo at 16:9 instead of 3:2 so the cards aren't pushed off screen.
- Trade-off: at 1280×800 and 960×800 the strip now ends at 834 and 862, just past the fold, and on a 390×844 phone the second door ends at 879 (its description runs under the fold). The earlier "everything on the first screen" target gives way to Haydn's request for room.

## Addendum: shop, forms, index switch and cutover prep (Dec 1, evening)

Haydn asked for the Bonfire shop link and for everything to be ready to hand to WeeCycle. Then: "It looks like we didn't capture all of the forms and things either."

**Shop.** weecycle.org's header links "Shop" to https://www.bonfire.com/store/weecycle-shop/, in its utility bar and its main menu, on every page except Donate. The old footer has no Shop link. Here "Shop" is the last item in the header nav and phone menu sheet, same tab, `rel="noopener"`. The footer's WeeCycle column already had it. `/shop/` (never a page on weecycle.org, which answered 404) is a single 301 to Bonfire. `check-redirects.mjs` now accepts an absolute target only as one 301 with that exact `Location`. Screenshot: `docs/shop-placement-1440.png`.

**Forms.** Crawled weecycle.org in a real browser; the results are in [forms-inventory.md](forms-inventory.md). The five forms that posted to WordPress or Bloomerang are rebuilt with their old fields from one definition file (`src/lib/forms.ts`), rendered by `SiteForm.astro` and handled by `/api/forms/[form]/`:

- contact, at `/contact/#contact-form`
- donation receipt, at the old `#donation-forms` anchor on Gear Drop Off (`#donation-receipt` and `#Donation-Forms` still land there)
- car seat and EZ tax credit, at their old URLs, which are now `kept` instead of 301s
- the footer newsletter

Inputs are 48px tall with a 1px ink border, and submit buttons are the ink `.btn` (D8: these aren't money). Qgiv, Google Form and ColoradoGives embeds are links, because the CSP allows no frames:

- the pick-up donation form, in the new `#pick-up` section; the old pick-up page 301s there
- Host a Diaper Packing Get Together and Host a Diaper Drive, on Get Involved
- Colorado Gives Day, under More Ways to Give

The pick-up donation link is the one orange button added, because it is a donation.

**Index switch.** `PUBLIC_INDEXABLE=true` (or the old `NOINDEX=false`) removes the robots meta and the preview banner (`src/lib/indexing.ts`). `robots.txt` is now built (`src/pages/robots.txt.ts`), so its sitemap line follows `SITE_URL`. Form result pages are always noindex and are left out of the sitemap. Both modes were checked with real builds (see [cutover-runbook.md](cutover-runbook.md), section 3). The preview keeps `NOINDEX=true` and stays noindex.

**Checks** on deploy `dpl_4ZpSoQY6QfE8rR6WJ1uPPBfFuoPN`:

- **Lighthouse.** Mobile Lighthouse 13.6.0 on `/`, `/donate/`, `/get-help/`, `/get-help/partners/` and `/about-us/`, normal and reduced motion: performance, accessibility and best practices 100 on all five pages in both runs, CLS 0, TBT 0ms, LCP 1.0 to 1.7s. Gear Drop Off and Contact, which carry the new forms, are 100 / 100 / 100 too. SEO is 69 only from `is-crawlable` (the intended noindex).
- **Redirects.** 709 paths, 1,402 requests, 0 failed (`/shop/` one 301 to Bonfire)
- **Axe.** At 1440 and 390, axe on contact, gear, car seat, tax credit, a result page, home, Donate and Get Involved: no violations except the existing best-practice `region` note on the preview banner. No horizontal overflow.
- **Repeat rows.** "+" adds rows up to 20 with unique ids.
- **Endpoint.** With the provider stubbed, the endpoint sends the right emails, blocks link-bearing copies and never copies SSN digits. A separate review found one high issue (spam relay through the donor copy), now fixed ([security-review.md](security-review.md), addendum).

## Addendum: science-led pass (Dec 1, late)

Haydn: lead with science-backed, tested ideas; WeeCycle leading with people is exactly right. The brief is `docs/science-led-design.md` at the Elf Day repo root. The rule-by-rule mapping is in [science-led-pass.md](science-led-pass.md). Changes:

- **Contact.** "Who to contact" comes before the form, and Lindsey Zaback and Jennifer Perry have their team photos: 88px, 64px on phones, 12px corners.
- **Donate.** Cassandra's words from WeeCycle's Colorado Gives Day page sit under the poverty statistics on an ink hairline. She is a CMS story entry.
- **Form results.** The friction pages open "Thank you for your patience". The sent page says "Thank you, <first name>" once, from session storage, and never on the tax-credit form.
- **Corners.** `--radius` 6px to 8px for buttons and inputs, matching the hub. A new `--radius-photo` (12px) rounds the contained photos: the journey stage, Lauren, team portraits and contact faces. Bleeds stay square.

Checks on deploy `dpl_4tXEgwkJzAG8KLCowPAtvNNFYas8`: mobile Lighthouse 13.6.0 on `/`, `/donate/`, `/get-help/`, `/get-help/partners/` and `/about-us/`, normal and reduced motion, plus `/contact/`: performance, accessibility and best practices 100 everywhere, CLS 0, TBT 0ms (SEO 69 only from the intended noindex). Axe at 1440 and 390 on the changed pages: only the existing banner `region` note; no overflow. "Thank you, Ana" shows once and is gone on reload. `vercel.json`, `url-map.csv` and the sitemap config are unchanged; noindex and the `/shop/` 301 are as before.

## Addendum: demo host, noindex scope and demo note (Dec 1, night)

- **Host.** The demo is at https://weecycle.elf.rolln.ai/. `SITE_URL` on the Vercel project is that origin (a plain config variable, so `vercel pull` can read it), so canonical links, share images, the sitemap, `robots.txt` and the CMS base URL all use it. `elf-weecycle.vercel.app` answers one 301 to the same path and query, generated by `scripts/redirects.mjs` ahead of every path rule.
- **Noindex.** The `X-Robots-Tag` rules match `^.+\.vercel\.app$` and `<slug>.elf.rolln.ai`, excluding `www`. They never match elf.rolln.ai or weecycle.org. The robots meta tag still follows `PUBLIC_INDEXABLE`, which is unset on the demo.
- **Demo note.** `DemoNote.astro`, with settings in `src/lib/demo-note.json`. The banner adds "About this preview" at 600px and wider; phones keep the 28px one-line strip. The footer note links the GitHub branch tree, offers help at haydn@rolln.ai, and links "See the other Denver nonprofit sites in this series" to https://elf.rolln.ai/.
- **Checks on `dpl_9QjXrRbHmca37FN6im96uMvzkkD8`.** The new host answers 200 with a Let's Encrypt certificate for weecycle.elf.rolln.ai (expires Mar 1, 2027). The robots meta tag and the `X-Robots-Tag` header are on `/` and `/donate/`. Mobile Lighthouse on the five pages, normal and reduced motion: 100 / 100 / 100, CLS 0, TBT 0ms (SEO 69 from noindex). `pnpm check:redirects https://weecycle.elf.rolln.ai --alias https://elf-weecycle.vercel.app`: 709 paths, 2,115 requests, 0 failed. The D13 Qgiv links are unchanged.

## Addendum: "wee ones" accent (Dec 1, evening)

Haydn: "put a little accent under 'wee ones' in the main hero headline. Do not color the font. Give it a nice little animation with color as he scrolls."

- **Mark.** A hand-drawn-style SVG stroke under "wee ones" only (`.wee-line` in `src/pages/index.astro`). It is a single slightly uneven path with round caps, `pathLength="1"`, and a non-scaling stroke of 0.065em: 5.7px at 1440, 3.75px at 834, 2.9px at 390. It is absolutely placed in the gap under the baseline, so the headline box, line positions and lede are pixel-identical to the previous deploy at 1440, 834 and 390, with no layout shift. The text stays ink.
- **Motion.** It draws in once on load (900ms, 350ms delay). A scroll-driven custom property `--wee-p` (`animation-timeline: scroll(root)`, range 0 to 120px, eased steep in the middle) mixes the stroke from teal to peach in oklab. Scrolling back up returns it to teal. Where scroll timelines aren't supported, `site.ts` sets `--wee-p` from `scrollY` with the same curve. Orange is not used (D8).
- **Reduced motion.** The stroke is fully drawn and teal, with no animation running.
- **Checks on `dpl_4DFt6zoPMRXCZnfd1cSLHb7gYsrk`.** Home mobile Lighthouse, two runs each, normal and reduced motion: 100 / 100 / 100, CLS 0, TBT 0ms (SEO 69 from noindex). The robots meta tag and the `X-Robots-Tag` header are still on https://weecycle.elf.rolln.ai/. The D13 Qgiv links are unchanged. Live screenshots: `docs/evidence/home-hero-wee-ones-1440.png` and `docs/evidence/home-hero-wee-ones-390.png` (390 at 2×).

## Files

- New: `public/fonts/bricolage-figures.woff2`, `src/components/NextDistribution.astro`, `src/components/PhotoBand.astro`.
- Tokens, surfaces, motion and view transitions: `src/styles/global.css`. Hero, campaign, ink band and partner wall: `src/pages/index.astro`. Interior heroes: `src/components/PageHero.astro`. Journey rail and stage: `src/components/Journey.astro`. Header and menu sheet: `src/components/Header.astro`. Behaviour: `src/scripts/site.ts`.
