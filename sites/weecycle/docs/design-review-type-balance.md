# Design review: type and balance pass

- Reviewer thread: a red-team design pass on Claude Opus 5.5. It is not the art-direction thread or the build thread, and it changed no site code.
- Preview: https://elf-weecycle.vercel.app/ (deploy `dpl_GPM31PPRMgRzMvcmVzTkgpRWht4U`, branch `t3/weecycle-custom-site`, commit `56fe0fb`).
- Reviewed: Tuesday, Dec 1, 2026, late morning (America/Denver), in the T3 preview browser at 1440×900 and 390×844 (DPR 2). Phone results are viewport emulation, not a physical device.
- Judged against: Haydn's 8:41 AM note ("more balanced, and more modern fonts"), [art-direction-type-balance.md](art-direction-type-balance.md) and [art-direction-type-balance-build-notes.md](art-direction-type-balance-build-notes.md). I judged from the screenshots and live pages, and used the docs only to check intent.
- Screenshots: [design-review-type-balance/](design-review-type-balance/). `d-` files are 1440×900, `m-` files are 390×844.

## Verdict

**Not final yet. Two must-fixes, both layout only.**

The fonts are fixed. Bricolage Grotesque at 600 with optical sizing looks current and calm, and the Black-weight shouting is gone. Atkinson Hyperlegible Next reads well at every size I checked. The home hero now looks balanced at both widths. The Donate strikethrough is gone, D8 holds and D13 holds.

Balance still fails on the interior pages, and that was the other half of Haydn's note. Every hero that uses layout B (Get Help, Donate, About, Programs) puts a two-word, 80px H1 at the top left of an empty half-screen while the lede and buttons sit high on the right. Get Involved is worse: at 1440×900 it has 420px of empty paper on the left and no way into any of its three doors above the fold. Haydn will open these pages from the nav right after home, and they look like the old problem mirrored.

Both fixes are CSS-scale changes to `PageHero.astro` and the Get Involved page. No copy changes are needed.

| Area | Result |
| --- | --- |
| Type modern, not chunky | Pass |
| AI-slop audit | Pass |
| Home hero balance, 1440 and 390 | Pass, with one should-fix (S1) |
| Interior balance, 1440 | **Fail** (M1, M2) |
| Interior balance, 390 | Pass, with should-fixes (S4, S7) |
| Donate strikethrough gone | Pass |
| D8, orange is money only | Pass |
| D13, year-end form on `/donate/` | Pass |

## Must-fix

### M1. Layout B heroes leave the H1 floating over empty paper (Get Help, Donate, About, Programs)

![Get Help at 1440×900](design-review-type-balance/d-get-help-hero.jpg)

At 1440×900 on `/get-help/`, "Get Help" is 52px tall (y 149 to 201) in a 752px column. The right column holds a five-line lede and two actions from y 149 to 443. Columns 1 to 7 are empty from y 201 to 490, about 290px × 750px of bare paper next to the busiest block on the screen. About (`/about-us/`) has the same shape with a shorter gap. Donate's two-line H1 makes it milder but it still tops out 116px above the button.

![About at 1440×900](design-review-type-balance/d-about-hero.jpg)

The direction (§6.1 B) asks for the lede and action to be bottom-aligned to the H1's last baseline. The build sets `align-self: end` on the right block, but that block is taller than the H1, so it stretches the row and the H1 stays pinned to the top. Nothing lines up.

**Fix.** Align the H1 to the bottom of the row instead: `align-self: end` on the H1 (and keep it on the right block), so the H1's baseline sits on the same line as the last action. On Get Help that puts "Get Help" at about y 360 to 412, level with "Find baby gear through our partners", and the empty block moves above it where it reads as top margin. Check Get Help, Donate, About and Programs at 1440×900 and 1024×768. Phones are unaffected because B stacks.

### M2. Get Involved has no way in on the first screen at 1440

![Get Involved at 1440×900](design-review-type-balance/d-get-involved-hero.jpg)

At 1440×900 on `/get-involved/`, the left column ends at the lede (y 365) and stays empty to the photo's bottom (y 789). The three doors (Gear, Time, Funds) start at y 939, below the fold. The page's whole job is those three choices, and the first screen shows none of them.

![Get Involved doors, below the fold](design-review-type-balance/d-get-involved-doors.jpg)

The builder's note says three doors don't fit a 3-up grid inside columns 1 to 7. They don't need to be 3-up. Stack them as rows in the 424px gap under the lede: each row is the 3px ink rule, the title in `--h3`, the description in `--small` across 752px (two lines at that width) and the chip. That is about 130px a row, which fits between y 400 and 789 and ends on the photo's bottom edge, the same rule the home hero uses. On phones keep the current stacked section under the hero.

## Should-fix

### S1. Home hero: 177px dead band in the left column at 1440

![Home at 1440×900](design-review-type-balance/d-home-hero.jpg)

The hero itself works. The 7/5 split, the photo to the margin, the H1 cap top level with the photo top and the doors ending on its bottom edge all land. What's left is the `1fr` air row: the lede ends at y 459 and the door rules start at y 636. The direction calls that air, but next to a 660px photo it reads as the left column running out of things to say.

Try a 1:1 photo (528×528) and a fixed 48px between lede and doors. The left block then measures about 528px, the door bottoms still meet the photo bottom (about y 677), and the campaign section moves up 130px. The photo is already framed at `50% 30%`, so a square crop keeps both faces.

### S2. Every section is the same "title left, list right" ledger

![Events at 1440](design-review-type-balance/d-home-events.jpg)
![Impact and Our Village at 1440](design-review-type-balance/d-home-impact-village.jpg)

Home events, impact and Our Village, all four Donate sections, three Get Help sections, Get Involved's "More ways" and About's mission and history all use columns 1 to 4 for an H2 and 6 to 12 for content. The H2 is 104 to 207px tall and its content runs 450 to 950px, so the left 40% of the page is empty paper for most of every scroll. With the slabs removed, nothing changes the rhythm between sections. It's tidy, but over 9,000px it reads like documentation.

Make the column 1 to 4 title `position: sticky; top: 96px` inside its section, so the left side carries the title down the content beside it. Then break the rhythm once per long page. Home already has the journey. Donate and Get Help need one full-width photo or one paper-2 band between sections.

### S3. Donate: the "sounds" heading outweighs the sounds

![Donate sounds section at 1440](design-review-type-balance/d-donate-sounds.jpg)

"All of these sounds are possible because you love and care for kids who aren't your own." sets at 48px in a 416px column and wraps to six lines (311px tall). The three sounds beside it are single 24px lines (199px). The answer is twice the size of what it answers, and the right column has 110px of empty space under it. Set this H2 at `--lede` × 1.15 (the Volunteer quote size), place it under the list in columns 6 to 12, and keep the list first in source order.

### S4. Phone quick-action bar points to the page you're on, and is the heaviest thing on screen

![Donate at 390×844](design-review-type-balance/m-donate-hero.jpg)
![Get Help at 390×844](design-review-type-balance/m-get-help-hero.jpg)

On interior pages the fixed bar shows teal "Get help" and ink "Get involved" from the first paint. On `/get-help/` it offers Get help. On `/get-involved/` it offers Get involved. On `/donate/` the first screen has three filled buttons (header Donate, Donate Today and the bar) and the ink half of the bar is the darkest block on the page. It also covers the photo captions at the fold. These are the full-width slabs the pass meant to lighten, back as a 65px band.

Drop the item for the current section. Hide the bar on `/donate/`. Render "Get involved" as paper with a 2px ink rule so only the teal half reads as a fill.

### S5. Slashed zeros in times, years and money

![Events with slashed zeros](design-review-type-balance/d-home-events.jpg)

Atkinson Hyperlegible Next draws its zero with a slash. In addresses and the phone number that's the point of the face. In "9:00 AM to 10:00 AM", "2012 or newer", "$100" and "Over 160 partner organizations" it reads as Ø and looks like a glitch, especially in the journey fact lists. Check the font's GSUB for an unslashed alternate and turn it on outside addresses. If there isn't one, set event times and fact figures in Bricolage with `tnum`, which is already loaded.

### S6. Get Involved door descriptions at 15px are too small for the page's main content

On `/get-involved/` the three door descriptions are the only content explaining each choice, set in `--small` (15px) plum, four to five lines each at 1440. On home the doors carry one line, so 15px is fine. Here the text is the content. Use `--body` (18px) on this page.

### S7. About table clips the last column on phones

![About at 390×844](design-review-type-balance/m-about-hero.jpg)

At 390 the impact table is 417px wide inside a 355px scroll box (`overflow-x: auto`, focusable, so it is accessible). "Car Seats Recycled" is cut at the screen edge with no cue that the table scrolls. Add a right-edge fade on the wrapper while `scrollLeft` is less than the max, or drop the year column into row headers so four columns fit.

## Nits

- **N1. Home door titles wrap unevenly at 1440.** "Find Help & Support" is one line and "Donate Gear & Get Involved" is two, so the descriptions start 23px apart (y 743 and 766). Give both titles a two-line minimum height, or put the doors on a subgrid so the descriptions share a row.
- **N2. Two affordances per Get Involved door.** Each door has an arrow chip and a text link ("Learn How", "Volunteer", "Be A Difference Maker") to the same page. Keep WeeCycle's labels and drop the chip, or the reverse.
- **N3. Impact figures are tight.** "7,112,288" runs to within a few pixels of its cell edge at 1440, so the 2×2 looks crammed against the airy sections around it. 88px would give it a gutter.
- **N4. Our Village rows read as a four-column table.** "$12", then "per month" in its own 95px column, then the description, then an arrow at the far right. Set "$12 per month" as one unit.
- **N5. Header Donate on `/donate/`** has no current-page state, unlike the nav links' underline.
- **N6. Demo note wraps to two lines at 390** (46px). "Volunteer-built preview. Official site: weecycle.org." would fit one line. This is a preview-only element, so it only matters for the review.

## Screenshot findings by page

### Home

- **1440 hero** (`d-home-hero.jpg`). H1 Bricolage 600 at 79.5px, three lines, all ink. Photo 528×660 from x 848 to the right margin, cap top and photo top both at y 149, door bottoms at y 809. Both doors fully visible. See S1 and N1.
- **390 hero** (`m-home-hero.jpg`). H1 45px, photo 355×237 at 3:2, both doors end at y 784, above the fold. Header shows logo, orange Donate and Menu, and it doesn't feel crowded. The mission lede is hidden below 600px, as the direction says. Good.
- **Campaign** (`d-home-scrolled-620.jpg`). Title in `--display` across columns 1 to 8, lede and "Donate today" left, square photo right. Balanced. The right column is empty above the photo for about 190px beside the H2, which is fine.
- **Events** (`d-home-events.jpg`). Dates in Bricolage 500 scan well. See S2 and S5.
- **Journey 1440** (`d-home-journey.jpg`). Leader lines and photo labels are gone. The chapter sentence sits in `--lede` with a hairline fact list under it and the photo holds to the right. Clean, no faces cut. The left column is empty below the facts (S2).
- **Journey 390** (`m-journey.jpg`). Title, sentence, facts, then a full-width square photo. Reads well. "Over 160" shows the slashed zero (S5).
- **Impact and Our Village** (`d-home-impact-village.jpg`). See N3 and N4.
- Page heights: 9,045px at 1440 and 9,578px at 390, matching the build notes.

### Donate (`/donate/`)

- **1440** (`d-donate-hero.jpg`). Two-line H1 at the left, lede and orange Donate Today at the right, full-width photo below. The best-balanced interior hero, because the H1 has two lines. M1 still applies.
- **Sounds** (`d-donate-sounds.jpg`). See S3.
- **390** (`m-donate-hero.jpg`). Reads well. See S4.

### Get Help (`/get-help/`)

- **1440** (`d-get-help-hero.jpg`). See M1. The teal Distribution Calendar button and the underlined partners link are clear.
- **390** (`m-get-help-hero.jpg`). Good stack. "Get help" in the bar duplicates the page (S4).

### Get Involved (`/get-involved/`)

- **1440** (`d-get-involved-hero.jpg`, `d-get-involved-doors.jpg`). See M2, S6 and N2. The Funds chip is orange and links to `/donate/`, which is money (D8 pass).
- **390** (`m-get-involved-hero.jpg`). The first door's title reaches the fold at y 716 with its rule at 693. Acceptable on a phone.

### About (`/about-us/`)

- **1440** (`d-about-hero.jpg`). See M1. The van photo is the strongest image on the site.
- **History** (`d-about-history.jpg`). "2007" in Bricolage 500 beside the story works.
- **Team** (`d-about-team.jpg`). Square crops, every face whole, names in `--h3`. No issues.
- **390** (`m-about-hero.jpg`). See S7.

## Type: modern and balanced, or just different?

It is better, not just different. The old site had Catamaran 900 at 151px. This one has Bricolage 600 at 80px with optical sizing, so the H1 is firm without bulk. The "g" and "y" have enough quirk to keep it from looking like a system font. Ledes in Bricolage 400 at 24px give a second voice between the display and the Atkinson body, which the old site lacked. I measured no computed weight above 600 on the pages I checked, and the H1s compute to `Bricolage, "Bricolage Fallback"`, body text to `"Atkinson Next"`.

Two cautions. Bricolage is a popular choice for 2024 to 2026 startup and indie sites, so its character comes from restraint: keep it at 600, keep `wdth` at 100 and don't add stunt sizes. And at 80px, two-word page labels like "Get Help" and "About Us" are the largest thing on their pages while saying the least. M1 handles that by placement. Promoting the lede to display size would need a copy decision.

Chunky type, heavy bars, cropped faces, unreadable CTAs: none on the pages above. Every filled button has dark text on orange or teal, or paper on ink.

## AI-slop audit

| Tell | Result |
| --- | --- |
| Purple or generic gradients | None. Paper, ink, plum, teal and orange tokens only. |
| Glassy or frosted cards, drop shadows | None seen. I didn't rerun the counting script from [design-review.md](design-review.md). The builder's checks and my screenshots show hairlines only. |
| Centered hero with three feature cards | No. The home hero is a left-aligned 7/5 split with a real photo. The two 3-up groups (campaign pillars and Get Involved doors) are hairline-ruled text with WeeCycle's own copy, not icon cards. |
| Emoji bullets, sparkles, decorative icons | None. Arrows only, and only on links. |
| Buzzword copy | None added. All copy is WeeCycle's. The only new line is the home lede, which reuses WeeCycle's mission sentence. |
| Stock-template look | No. WeeCycle's own event, warehouse and staff photos throughout. |
| Inter-only or default marketing type | No. Bricolage Grotesque for display, Atkinson Hyperlegible Next for text. No Inter, Geist, DM Sans, Space Grotesk, Manrope or Plus Jakarta, and no serif-italic accent word. |
| Is the pairing justified? | Yes. Bricolage's optical-size axis does the display-to-H3 range with one family at 600 or lighter. Atkinson Next is a legibility face WeeCycle already chose, upgraded, and it fits parents reading distribution rules on a phone. |

**Pass.**

## Donate strikethrough

Pass. I scrolled home at 1440×900 to `scrollY` 620, so the sticky header (top −8px, bottom y 65) sits across the door titles (y 71 to 137). The header is paper (`#fff8f0`) with a 1px `rgba(43,30,54,0.12)` bottom border and no shadow. The doors are now paper blocks with ink type, so the header's hairline can't cross white-on-ink text anywhere. The failing case was the old ink door, and it no longer exists. See `d-home-scrolled-620.jpg`. The builder's 121-frame sweep from 0 to 1,200px also found 0 failing frames.

## D8, orange is money only

Pass. On home, Donate, Get Help, Get Involved and About at 1440, I listed every rendered element whose background, text or border color is orange (`#ee7a10`), orange-deep (`#a64b05`) or peach (`#f8ae6e`). Every match sits inside a link to `/donate/` or `secure.qgiv.com`. That covers the header Donate, the campaign and `/donate/` "Donate today", the Our Village "Join" button and the Get Involved Funds chip. The doors are teal (help) and ink (involved). "wee ones" in the H1 is ink now. The logo's orange is in the image file and doesn't count.

## D13, year-end form on `/donate/`

Pass. On `/donate/`, "Donate Today" and "Be A Difference Maker" both link to `https://secure.qgiv.com/for/v5thab/`. Home's campaign "Donate today" and the journey's Donate go to the same form. The four Our Village rows and "Join Our Village" go to `https://secure.qgiv.com/for/ourvillage/`. The header Donate goes to `/donate/` on every page.

## Test links

All on the public preview. No login needed.

- M1: https://elf-weecycle.vercel.app/get-help/, https://elf-weecycle.vercel.app/about-us/, https://elf-weecycle.vercel.app/donate/ and https://elf-weecycle.vercel.app/programs/ at 1440×900. Expected after the fix: the H1's last baseline level with the last action, with no empty block under the H1.
- M2: https://elf-weecycle.vercel.app/get-involved/ at 1440×900. Expected after the fix: all three doors visible above y 900, ending on the photo's bottom edge.
- S1, N1: https://elf-weecycle.vercel.app/ at 1440×900.
- S3: https://elf-weecycle.vercel.app/donate/ scrolled to the "sounds" section.
- S4: https://elf-weecycle.vercel.app/get-help/ and https://elf-weecycle.vercel.app/donate/ at 390×844.
- S7: https://elf-weecycle.vercel.app/about-us/#impact at 390×844.
- D13: https://elf-weecycle.vercel.app/donate/ (Donate Today goes to https://secure.qgiv.com/for/v5thab/).
