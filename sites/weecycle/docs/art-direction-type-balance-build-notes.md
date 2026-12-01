# Type and balance pass: build notes

What the build thread did with [art-direction-type-balance.md](art-direction-type-balance.md) (from `t3/weecycle-type-balance` at `1652b6a`). Measured on the live preview https://elf-weecycle.vercel.app/, deploy `dpl_GPM31PPRMgRzMvcmVzTkgpRWht4U`, Dec 1, 2026 (America/Denver), in desktop Chrome through Playwright. These are viewport emulations, not physical devices. Phone heights follow the method in [design-review.md](design-review.md#resolutions): every image is forced to load and the page is scrolled through before measuring.

## Acceptance checks (§8)

| # | Check | Result |
| --- | --- | --- |
| 1 | 0 computed `font-weight` above 600 | **Pass.** 0 on all 14 pages (13 routes plus the 404) at 1440×900 and 390×844. |
| 2 | Only Bricolage, Atkinson Next and their fallbacks; `document.fonts` lists only those two | **Pass.** Loaded faces: `Bricolage 400 600` and `Atkinson Next 400 600` on every page. No italic ships, because nothing on the site uses italic. |
| 3 | Home hero geometry | **Pass.** At 1440×900 the photo runs x 848 to 1376 (column 8 to the right margin) and y 149 to 809. The H1 cap top is at y 149 (`text-box: trim-both cap alphabetic` is supported, so the fallback margin is unused). Door bottoms are at 809. Both doors are fully visible at 1440×900 (bottom 809), 1440×780 (709) and 390×844 (784). At 1024×768 the hero fits with doors ending at 697 and no overflow. |
| 4 | No leader lines or labels over photos | **Pass.** 0 `.leads` / `.labels` on every page. |
| 5 | 10px-step scroll test, 0 to 1,200px | **Pass.** 121 frames each at 1440×900, 1440×780 and 390×844: 0 frames with light text crossing the header's bottom edge. The same script on the previous deploy (`dpl_GawgvT6BW25P7F4hCkyKT9bT19zZ`) finds 10 failing frames at 1440×900 (y 820 to 910), all on "Donate Gear & Get Involved", and the ink door cut by the fold. |
| 6 | No teal or ink background wider than 480px except the demo note | **Pass** on every page at both widths. |
| 7 | Fonts ≤ 90 KB preloaded; Lighthouse; CLS; LCP | **Pass.** `bricolage.woff2` 63,548 bytes and `atkinson-next.woff2` 18,700 bytes: 80.3 KB together. Mobile Lighthouse 13.6.0 on `/`, `/donate/`, `/get-help/partners/` and `/about-us/`: performance, accessibility and best practices 100 on all four; CLS 0; TBT 0ms; LCP 1.6, 1.4, 1.0 and 1.5s. SEO is 69, only from `is-crawlable` (the intended noindex). |
| 8 | Redirects and Qgiv | **Pass.** `pnpm check:redirects`: 708 paths, 1,400 requests, 0 failed, 0 platform 308s. Home and `/donate/` each link `/for/v5thab/` twice and `/for/ourvillage/` five times; `/for/weecycle/`, `/for/ourvillage/` and `/for/v5thab/` all return 200. |
| 9 | Share images re-rendered; crops checked | **Done.** All 11 cards re-rendered in Bricolage 600 (the home card is the three-line, all-ink headline). Every page's first screen was checked at both widths, plus every screen of home, Get Help, Calendar, Get Involved, Gear, Volunteer, Donate, About, Programs and Contact at 1440: no crop cuts a head. |

Also kept: noindex as both the robots meta tag and the `X-Robots-Tag` header (checked on `/`, `/donate/`, `/about-us/` and `/get-help/partners/`), the CSP (`font-src 'self'`), the security fixes, all copy and event rows, D8 (orange is money only) and D13 (`/donate/` Donate Today and Be A Difference Maker go to `/for/v5thab/` while the campaign is on).

## Page heights

| Page | 1440×900 | 390×844 |
| --- | ---: | ---: |
| Home | 9,043 | 9,578 |
| Get Help | 5,246 | 6,301 |
| Distribution Calendar | 3,513 | 5,667 |
| Partners | 18,777 | 25,007 |
| Get Involved | 3,012 | 4,307 |
| Gear Donations | 8,864 | 10,855 |
| Volunteer | 3,839 | 5,030 |
| Donate | 4,860 | 5,901 |
| About | 5,839 | 7,641 |
| Programs | 4,122 | 4,716 |
| Contact | 1,851 | 2,285 |
| Partner Login | 1,203 | 1,601 |
| Used Car Seat | 1,582 | 2,262 |
| 404 | 997 | 1,417 |

Home at 390, by section: hero 702, campaign 1,033, events 1,077, journey 3,835, impact 808, Our Village 1,045, footer 849. The phone home grew from 8,780 because of the photo sizes the direction asks for (the 3:2 hero photo and five full-width square journey frames). Nothing was cut (D2).

## Where the build departs from the letter of the doc

- **Impact ledger.** The doc places the 2×2 figures in columns 7 to 12 and estimates "7,112,288" at about 335px at 96px. In Bricolage tabular figures it measures about 384px, wider than the 305px cell. The ledger uses the §5.1 title pattern instead (title 1 to 4, figures 6 to 12, 360px cells), each figure is capped at its cell width (`min(var(--figure), 24.4cqi)`), and the grid drops to one column where two cells would be narrower than 336px.
- **Scrolled header.** The header is 72px and shows 64px once scrolled, as specified, but it does this by sticking 8px higher (`top: -8px`) rather than changing its height. Changing the height would push the page down 8px on every scroll (a layout shift).
- **Donate on phones.** The direction puts the doors and the full-width photo on the phone's first screen, so the campaign's Donate today now starts at 1,153px (D1 had it at 984). To keep a way to give on the first screen, the header's orange Donate stays visible beside Menu on phones instead of inside the menu. This also follows §5.4 ("Donate is the orange button").
- **Get Involved doors.** First built as a 3-up section under the hero; moved into the hero as stacked rows after the design review (M2, below).
- **Partners.** The D3 sticky filter column stays in columns 1 to 3, so the directory uses columns 5 to 12 with the 4/8 split inside each row, rather than 1 to 12. There are no index letters on the page to restyle. The deep-link highlight changed from an inset `box-shadow` to a left border.
- **Journey frame.** The square frame is `width: min(100%, 72vh)` with `aspect-ratio: 1`, so it stays square on short windows instead of becoming a 642×561 box.
- **Hero A captions** hang under the photo (absolutely positioned) so the action lines up with the photo's bottom edge, not the caption's.
- **Fallback metrics** were measured with fonttools against Arial and Arial Bold (one fallback face per weight range) rather than with capsize or fontaine. CLS is 0 on all four Lighthouse pages.
- **Donate "sounds".** The section title is placed in columns 1 to 4 by the grid while the list stays first in the source order, so screen readers still hear the sounds before the line that answers them.
- **Demo note link** is paper with an underline instead of peach, because peach is no longer used for type.
- **Lauren's photo (Volunteer).** WeeCycle's file `volunteer-lauren.jpg` is itself cut to a circle on white, which showed as a round mask with white corners on paper. The page now shows the square inside the circle (CSS `scale(1.415)` inside a square frame), so there is no mask and both faces stay in frame. The CMS file is unchanged. A scan of every photo found no other white-cornered source.

## Design review must-fixes (M1, M2)

From the Opus design review of this pass (`sites/weecycle/docs/design-review-type-balance.md` on `t3/weecycle-design-review-type-balance` at `90a11bf`, reviewing `dpl_GPM31PPRMgRzMvcmVzTkgpRWht4U`). Fixed on deploy `dpl_9aVDDsn3XSrsynDjWDhjMeBLsBCB`; the should-fixes and nits were left alone.

- **M1. Layout B H1 floating over empty paper.** The H1 and the right-hand lede and actions now both use `align-self: last baseline` (with `end` as the fallback), so the H1's last baseline sits on the same line as the last action and the space above a short H1 reads as top margin. Measured at 1440×900, H1 baseline against last-action baseline: Get Help 433 / 430.5 ("Get Help" now y 381 to 433, beside "Find baby gear through our partners"), Donate 342.9 / 342.9, About 277.8 / 275.3, Programs 443.3 / 440.9. The 2.5px left on text links is their underline padding. Checked at 1024×768 as well, with no overflow; phones are unchanged because B stacks.
- **M2. Get Involved had no way in on the first screen.** The Gear, Time and Funds doors are stacked rows in the hero's left column under the lede: a 3px ink rule, the title in `--h3`, the description in `--small` with WeeCycle's link label ("Learn How", "Volunteer", "Be A Difference Maker") at its end, and the chip. At 1440×900 they run from y 398 to 839 and end on the photo's bottom edge. `--body` descriptions were tried first (the review's S6 allowance), but the rows grew to 170 to 197px and the last door ended at y 935, below the fold, so the page keeps `--small` as M2's row budget assumes. The Funds chip stays orange and links to `/donate/`. On phones the doors follow the photo, as before (PageHero's new `phoneActionLast` option).
- **Layout A photos now stretch with the left column.** To make "the action ends on the photo's bottom edge" hold whatever the left column's height, the layout A photo fills its grid area (absolutely positioned inside the figure) with the hero clamp as its minimum. Get Involved's photo grows to 690px to meet the doors; Gear Donations and Volunteer keep 640px with their actions ending on it (y 827). Phones keep the 3:2 photo.

## Files

- Fonts: `public/fonts/bricolage.woff2`, `public/fonts/atkinson-next.woff2` and their OFL licenses. Catamaran and the static Atkinson files are deleted, and the three `@fontsource` packages were removed from `package.json`.
- Share-image inputs: `scripts/fonts/bricolage-600.ttf` (wght 600, opsz 96) and `scripts/fonts/atkinson-next-400.ttf`, never shipped to the browser.
- Type system and tokens: `src/styles/global.css`. Hero and doors: `src/pages/index.astro`. Interior heroes: `src/components/PageHero.astro`. Journey: `src/components/Journey.astro`.
