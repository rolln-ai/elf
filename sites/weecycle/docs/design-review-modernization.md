# Design review: modernization pass

- Reviewer: a new red-team design thread on Claude Opus 5.5. This is not the art-direction thread, the build thread or either earlier review thread. It changed no site code.
- Preview: https://elf-weecycle.vercel.app/ (deploy `dpl_S8zYmJ577fY6gj6xrASAK7UrgYfn`, branch `t3/weecycle-custom-site`, commit `d366d0b`).
- Reviewed: Tuesday, Dec 1, 2026 (America/Denver). I walked the site in the T3 preview browser (Chromium) at 1440×900 and captured the screenshots with Playwright's Chromium at 1440×900 and 390×844 (DPR 1). The 390 results are viewport emulation with touch enabled, not a physical phone. Reduced motion was checked by emulating `prefers-reduced-motion: reduce`.
- Judged against: Haydn's request for more modernization, [art-direction-modernization.md](art-direction-modernization.md), [art-direction-modernization-build-notes.md](art-direction-modernization-build-notes.md), and the type-and-balance review in git at `90a11bf` (`sites/weecycle/docs/design-review-type-balance.md`). I judged from the screenshots and the live pages, and used the docs only to check intent.
- Screenshots: [design-review-modernization/](design-review-modernization/). `d-` files are 1440×900, `m-` files are 390×844.

## Verdict

**Not final yet. One must-fix: a photo crop on the Donate page.**

This pass delivers what Haydn asked for. The home first screen is now confident: a 104px headline, a photo that bleeds to the right edge and up to the header, and a live "Next distribution" strip that closes the old gap. The page changes surface as it goes, from paper to kraft to ink and back. The 160px condensed impact figures are the most striking thing on the site. The motion is a single idea (the left-to-right wipe), it responds only to scrolling, and reduced motion turns it off. I found no AI-slop tells.

One thing has to change before Haydn sees it. At 1440 the Donate hero band cuts the volunteer on the right just above her sunglasses, so the frame edge sits on her eyebrows. This is the first screen of the page that asks for money. The source photo has plenty of headroom, so the fix is one `object-position` value.

| Area | Result |
| --- | --- |
| Home first screen, 1440 and 390 | Pass. S1 (dead band) is resolved |
| Interior first screens, 1440 | Pass, with should-fixes (S1, S6) |
| Interior first screens, 390 | Pass |
| Photo crops | **Fail** (M1) |
| Type scale, weight, overflow | Pass. Max weight 600 and `scrollWidth` equal to the viewport width on all 13 pages checked |
| Sticky header over light and ink bands | Pass |
| Hover and press | Pass |
| View transitions | Pass |
| Reduced motion | Pass |
| Phone Donate / Get Help actions | Pass |
| AI-slop audit | Pass |
| D8, D13, Our Village, noindex | Pass |

## Must-fix

### M1. Donate hero: the band crops the volunteer's head at the brow (1440)

![Donate at 1440×900](design-review-modernization/d-donate-hero.jpg)

On `/donate/` at 1440×900 the full-bleed band starts at y 409. `handing-diapers` (2000×1506) is set to `object-position: 50% 35%` in an image box 564px tall, oversized for parallax. The visible crop begins at about source row 295. The volunteer's hair and forehead (source rows 130 to 300) fall outside the frame, and the edge lands right on her sunglasses. The family member on the left is whole, and the handover is in frame.

At 390 the same photo works (`m-donate-hero.jpg`). Both faces are whole, with headroom.

**Fix.** Move the desktop band's `object-position` to about `50% 12%`. That starts the crop near source row 100, which keeps both heads and the wipes in frame within the 504px band. Then check the parallax range (±5%) at 1440×900 and 1280×800. Leave the phone crop alone.

## Should-fix

### S1. Band-bleed heroes still leave a block of empty paper above the H1 (Get Help, Programs)

![Programs at 1440×900](design-review-modernization/d-programs-hero.jpg)
![Get Help at 1440×900](design-review-modernization/d-get-help-hero.jpg)

The old M1 is fixed: the 104px H1 now sits on the row's last baseline, level with the actions. But the spec (§10.1) puts crumbs at the top of columns 1 to 7 so that crumbs and H1 frame the space between them. Top-level pages render no crumbs, so on `/programs/` columns 1 to 7 are empty from y 130 to 370 (about 750×240px). On `/get-help/` the gap runs from y 130 to 355. About and Donate have shorter ledes, so their gaps are small. Haydn asked for no dead gaps, and this is the largest one left on any first screen.

Either render the spec's crumbs ("Home / Get Help") at the top of the row, or top-align the H1 with the lede and let the actions sit under the lede. Don't make the lede shorter, because it's WeeCycle's copy.

### S2. Slashed zeros remain in running text (type-balance S5, partly open)

![Journey at 1440](design-review-modernization/d-home-journey-mid.jpg)

Dates, times, amounts and the large figures now use Bricolage Figures and look clean. Figures inside Atkinson text still slash: "Over 16Ø partner organizations" in the journey facts, "2Ø25 Annual Report" to "2Ø22 Annual Report" on About, "In 2ØØ7" in the history body, and "2Ø26 sponsorship materials" on Get Involved. Addresses and phone numbers should keep the slash. For these years and counts, wrap the number in the figures span the build already uses for `time`, or turn on the font's unslashed-zero alternate if it has one.

### S3. Get Involved door descriptions are still 15px (type-balance S6, open)

![Get Involved at 1440×900](design-review-modernization/d-get-involved-hero.jpg)

The three doors now sit in the hero, which fixes M2. Their descriptions are `.door-body { font-size: var(--small) }` (15px), and they're the only text explaining each choice. They run 2 to 3 lines across 752px. At `--body` (18px) they would still end above the photo's bottom edge (y 830).

### S4. Phone impact figures don't share the labels' left edge

![Impact at 390×844](design-review-modernization/m-home-impact.jpg)

At 390 each 64px figure is right-aligned in a narrow box while its label is left-aligned at the 17px margin. "146,867" starts at x 55 and "945,577" at about x 55, and the indent changes with the number's width. The figures look centred by accident. Left-align figures and labels on phones. Right alignment only makes sense at 1440, where the figure and label sit side by side.

### S5. Our Village is five orange buttons in a column

![Our Village at 1440](design-review-modernization/d-home-village.jpg)

On home and `/donate/` the four tier rows each carry an orange Join button, and "Join Our Village" sits under them, so five filled orange blocks are stacked within 560px. D8 allows it, since every one is money. Still, it's the loudest block on the page, louder than the campaign's single Donate today. Keep "Join Our Village" as the one orange button. Set each tier's Join as an ink text link with an orange 2px underline, keeping the accessible names ("Join Our Village at $12 per month").

### S6. Type-led and in-grid heroes leave gaps beside or under the lede

![Distribution Calendar at 1440×900](design-review-modernization/d-calendar-hero.jpg)
![Gear Drop Off at 1440×900](design-review-modernization/d-gear-donations-hero.jpg)

On `/get-help/distribution-calendar/` the lede ends at y 415. Columns 8 to 12 stay empty from y 280 to 545, and the list starts 130px under the lede. Start the kraft "What you need to know" aside at the lede's top instead of the list's top, and cut the gap to 64px. On `/get-involved/gear-donations/` there are 140px of empty paper between the lede (ends y 465) and the hours table (y 607). Close it to 40px so the table and address end nearer the photo's middle.

## Nits

- **N1. Contact links have no underline.** On `/contact/` the phone number and email in the `dl` are links with `text-decoration: none`. Every other text link on the site has the underline, including the same email lower on the page. ([d-contact.jpg](design-review-modernization/d-contact.jpg), [m-contact.jpg](design-review-modernization/m-contact.jpg))
- **N2. 945,577 vs 945,576.** Home's ink band says 945,577 pounds of gear for 2024. About's table says 945,576 for 2024. Both come from `src/content/settings/impact.json` (`stats` vs `years`). This is a content question for WeeCycle, not a design fix.
- **N3. Door hover fill is offset from the rule.** The kraft fill on the home doors is 12px wider than the door on each side, but the 3px rule above it isn't, so the fill pokes out 12px to the left of the rule. ([d-home-door-hover.jpg](design-review-modernization/d-home-door-hover.jpg))
- **N4. Journey rail labels mix forms.** "We Collect / Cleaned / We Partner / We Distribute / Taysia". "Cleaned" is the spec's own label and "Taysia" is a person's story, so the rail reads as three verbs, a participle and a name. Only three of the five chapters have an H3. Consider "Taysia's story", and decide whether chapters 2 and 5 need titles.
- **N5. The count-up shows numbers that aren't real.** For about a second as the ink band enters, the figures read like "5,677,939 diapers distributed". The screen-reader text is always correct, and the count runs once. Anyone who screenshots mid-count captures a wrong number. A shorter run (600ms) or counting only the last three digits would limit it.
- **N6. Programs band crops a background volunteer at the left edge** (the man in the orange vest, about x 0 to 110). He's incidental, so nothing needs to change unless the band is re-cropped anyway.
- **N7. Partner descriptions contain buzzwords** ("Empowering women since 1999", "revolutionizing"). They're the partners' own CMS text, so they pass the slop audit, but they're the only place on the site where that register appears.

## Earlier should-fixes and nits (type-and-balance review, `90a11bf`)

| Item | Status | Evidence |
| --- | --- | --- |
| S1 Home left-column dead band | **Resolved.** H1, lede, doors and the next-distribution strip stack with no free row, and the strip's bottom meets the photo's bottom | [d-home-hero.jpg](design-review-modernization/d-home-hero.jpg) |
| S2 Every section the same ledger | **Mostly resolved.** Sticky titles, one kraft band per page, the home ink band, and interludes on Get Help, Donate and About. Long lists (Get Help "What you need to know", Our Village) still leave the left 40% bare, though the sticky title now travels with them | [d-get-help-kraft.jpg](design-review-modernization/d-get-help-kraft.jpg) |
| S3 Donate "sounds" heading | **Resolved.** Lede size, under the list, in columns 6 to 12 | [d-donate-interlude.jpg](design-review-modernization/d-donate-interlude.jpg) |
| S4 Phone action bar | **Resolved.** No current-section item, no bar on `/donate/`, "Get involved" in paper | [m-get-help-hero.jpg](design-review-modernization/m-get-help-hero.jpg), [m-donate-hero.jpg](design-review-modernization/m-donate-hero.jpg) |
| S5 Slashed zeros | **Partly open.** Fixed in dates, times, amounts and figures; open in running text (new S2) | [d-about-impact.jpg](design-review-modernization/d-about-impact.jpg) |
| S6 Get Involved door text 15px | **Open** (new S3) | [d-get-involved-hero.jpg](design-review-modernization/d-get-involved-hero.jpg) |
| S7 About table clipped on phones | **Resolved.** The right edge fades while the table can scroll | [m-about-impact.jpg](design-review-modernization/m-about-impact.jpg) |
| N1 Uneven door titles | Resolved. Both descriptions start at y 651 | |
| N2 Two affordances per door | Resolved. Chips dropped | |
| N3 Impact figures tight | Resolved. 160px with room to spare | |
| N4 Our Village units | Resolved. "$12 / per month" reads as one unit | |
| N5 Header Donate current state | Resolved. Underlined on `/donate/` | |
| N6 Demo note wraps at 390 | Resolved. One line | |

Fixed must-fixes (M1/M2, the Donate strikethrough, the warehouse annotations, Catamaran Black) were not reopened. I checked that none has regressed. The header over the ink band is paper with its hairline dropped ([d-header-over-ink.jpg](design-review-modernization/d-header-over-ink.jpg), [m-header-over-ink.jpg](design-review-modernization/m-header-over-ink.jpg)).

## What I checked, and how

- **First-screen balance.** All 14 page captures at both widths are in the folder. Home at 1440: the H1 runs from y 157 to 424 at 103.5px, the doors from 558 to 695, and the strip from 736 to 822, which is the photo's bottom. At 390 the photo is full-bleed and the strip peeks at the fold.
- **Overflow.** `scrollWidth` equals `innerWidth` on all 13 pages I measured at 1440 and on every 390 capture.
- **Type.** The only families computed are Bricolage, Bricolage Figures and Atkinson Next. "Times" also appears in the list, from the `<html>` element and empty nodes, never on visible text. The maximum weight on visible text is 600 everywhere. One-word and two-word titles are 104px. Partners and Gear Drop Off are 80px, Donate and Used Car Seat 56px, as specified.
- **Sticky header.** It hides on the way down and returns on the way up. Over the ink band it shows as a solid paper bar with `border-bottom: 1px solid transparent`, so no hairline crosses light text.
- **Hover and press.** Doors get a kraft fill on hover. Pressing scales the door to 0.98. Text links have the left-to-right underline. The `:active` transitions sit inside `prefers-reduced-motion: no-preference`.
- **View transitions.** In the T3 browser at 1440, clicking Get Help from home fired `pageswap` with a view transition. The named groups on the outgoing page were `site-header` and `page-title`. `@view-transition { navigation: auto }` is inside the no-preference block in `global.css`.
- **Reduced motion.** I scrolled home, Get Help, Donate and About top to bottom in 250px steps. `document.getAnimations().length` stayed 0, the header never hid, no image or figure had a `clip-path`, and the impact figures showed their final values. With motion allowed, home runs `push-in`, `hand-on`, `settle`, `rail-fill` and the caption wipes, all scroll-driven.
- **Count-up robustness.** I jumped straight to the footer and back, and flicked through with 60 fast wheel steps, at both widths. The four figures always ended at 7,112,288 / 765,758 / 146,867 / 945,577.
- **Phone actions.** On home at 390, Donate (header, y 48), Find Help & Support (y 549) and Donate Gear & Get Involved (y 675) are all on the first screen. On `/donate/`, Donate Today is at y 396. On `/get-help/`, Distribution Calendar is at y 354. Filled targets are 40 to 48px tall. The menu sheet moves focus to "Get Help", sets `inert` on `main` and `overflow: hidden` on the page, and Escape returns focus to the button ([m-menu-open.jpg](design-review-modernization/m-menu-open.jpg)).
- **Photos and faces.** I checked every hero, interlude, pillar and journey photo at both widths. The only crop that cuts a head is M1. The pillar photos (`eoy-2`, `eoy-3`, `eoy-4`), `client-by-truck`, `girl-pink-coat-truck`, `market-families`, `team-at-van` and both split-bleed heroes keep every face whole.
- **D8.** On home, Donate, Get Help, Get Involved, About and Programs, every element with an orange, orange-deep or peach background, text or border sits inside a link to `/donate/` or `secure.qgiv.com`. Zero exceptions.
- **D13 and Our Village.** On home, "Donate today" and the journey's Donate go to `https://secure.qgiv.com/for/v5thab/`. On `/donate/`, "Donate Today" and "Be A Difference Maker" go to `/for/v5thab/`. Every Join and "Join Our Village" goes to `/for/ourvillage/`.
- **noindex.** The `noindex, nofollow` meta tag is on all six pages checked, and the `X-Robots-Tag` header is on `/`.

## AI-slop audit

Measured on 13 pages at 1440 (computed styles on every element), plus the screenshots at both widths.

| Tell | Result |
| --- | --- |
| Purple or generic gradients | **Pass.** No gradient fills. The only `linear-gradient`s are the text-link underline layers and the About table's edge fade. Colours are paper, kraft, ink, plum, teal and orange |
| Glassy cards, blur, drop shadows | **Pass.** 0 `box-shadow` and 0 `backdrop-filter` on every page. The header is solid paper |
| Centred hero plus three feature cards | **Pass.** Every hero is left-aligned. The closest pattern is the campaign's three pillars: photo, H3, body, three across. They pass because they use WeeCycle's own event photos and copy, have no boxes, icons or borders, and sit under a left-aligned title, with the Donate action beside it rather than under them |
| Emoji bullets, sparkles, decorative icons | **Pass.** The only pictographic characters are © and a partner's ®. Arrows appear only on links and doors |
| Buzzword copy (empower, seamless, unlock, elevate) | **Pass.** No site copy uses them. The only matches are partner names and descriptions from the CMS ("Transformative Justice Project of Colorado", "Empowering women since 1999") and one sentence in WeeCycle's own history ("human empowerment") |
| Stock-template look | **Pass.** Every photo is WeeCycle's: events, the truck, the van, the warehouse, staff |
| Inter-only or default marketing type | **Pass.** Bricolage Grotesque and Atkinson Hyperlegible Next, self-hosted. No Inter, Geist, DM Sans or serif-italic accent |
| Stitching, heart masks, tilts, stickers, dashed borders | **Pass.** None. The heart appears only in the logo |
| Timid or ultra-black type | **Pass.** 104px display and 160px condensed figures give real contrast, and nothing is heavier than 600 |
| Predictable stacked sections | **Pass.** Surfaces change (paper, kraft, ink), photos bleed, the journey has a rail, and events have tear-off dates. The interiors still lean on the 4/6 ledger (S2 above), but no page reads as a uniform stack |
| Decorative filler | **Pass.** Every new element carries real content: the next distribution, real figures, 77 real partner names |
| Marquee or autoplay | **Pass.** The partner wall moves only while you scroll, and becomes focusable scroll rows under reduced motion. Nothing autoplays |

### Why each page's type, colour and layout fit WeeCycle

| Page | Why it fits |
| --- | --- |
| Home | The headline is WeeCycle's tagline at a size that makes the first screen confident. The photo is a parent and baby at a real distribution. The live strip answers the most common question ("when is the next one?") from the CMS. Kraft holds the holiday appeal and ink holds the proof (figures and partners), so the page's surfaces follow what each section is for |
| Get Help | Teal is help only, so the one filled button is the Distribution Calendar. The "What you need to know" rules sit on kraft so parents can find them. The interlude shows a client in front of the truck that reads "Connecting Wee Ones to Baby Essentials" |
| Distribution Calendar | Type-led, because the dates are the content. The tear-off dates scan down one edge, and the rules sit in a kraft side panel |
| Partners | Type-led, with a filterable directory of 77 real organizations. No photo is needed |
| Get Involved | Split-bleed with a real volunteer group, and the three ways in (gear, time, funds) in the hero as ruled rows using WeeCycle's own link labels |
| Volunteer, Gear Drop Off | Real warehouse photos. The hours and address are the main content, set as a ruled table |
| Donate | The H1 is WeeCycle's own sentence at 56px, the only orange button is the year-end form, and the interlude is a child in front of the truck. Kraft holds Our Village |
| About | The van team photo full-bleed, a tabular impact record on kraft in figures type, and "2007" as a large figure beside the founding story |
| Programs | The van at a market as a full-bleed band, the two programs as titled blocks, and one kraft band for environmental preservation |

## Plain-language summary

**What feels modern now.** The home first screen has scale and confidence. A big headline sits against a photo that runs off the edge of the screen, and there's no empty strip. The site no longer sits on one flat cream colour: it moves through a warm kraft band, a dark ink band and back. The impact numbers are huge, condensed and count up once. They're the most memorable thing on the site, and they're WeeCycle's real numbers. Real details make it feel live: next Wednesday's distribution in the hero, calendar-page dates on events, and partner names drifting as you scroll. Motion is one consistent idea (photos revealed left to right, like the arrow in the logo) and it switches off for people who ask for less motion. Pages hand over smoothly when you click between them.

**What still feels conservative.** Below the first screen most interior pages still use the same two-column layout: heading on the left, list on the right. The sticky headings and bands help, but Get Help, Donate and About each have long stretches where the left side is a heading over bare paper. Get Help and Programs open with empty paper above the title (S1). Our Village is a stack of five orange buttons (S5). None of this looks generic or AI-made. It looks careful rather than bold.

**What has to change first.** One photo crop on Donate (M1). After that, this is ready for Haydn to judge.

## Test links

All on the public preview. No login needed.

- M1: https://elf-weecycle.vercel.app/donate/ at 1440×900. Expected after the fix: the volunteer on the right shows her whole head with space above it, and the family member on the left stays whole.
- S1: https://elf-weecycle.vercel.app/programs/ and https://elf-weecycle.vercel.app/get-help/ at 1440×900. Expected: no empty block above the H1 in the left half.
- S2: https://elf-weecycle.vercel.app/about-us/#impact (Annual Report links) and https://elf-weecycle.vercel.app/ (journey, "Over 160"). Expected: unslashed zeros in years and counts.
- S3: https://elf-weecycle.vercel.app/get-involved/ at 1440×900. Expected: 18px door descriptions, all three doors still on the first screen.
- S4: https://elf-weecycle.vercel.app/ at 390×844, scrolled to "WeeCycle's Impact". Expected: figures and labels share the left margin.
- S5: https://elf-weecycle.vercel.app/donate/#village and https://elf-weecycle.vercel.app/ (Our Village). Expected: one orange button per block.
- S6: https://elf-weecycle.vercel.app/get-help/distribution-calendar/ and https://elf-weecycle.vercel.app/get-involved/gear-donations/ at 1440×900.
- N1: https://elf-weecycle.vercel.app/contact/
- Reduced motion: any page with "Reduce motion" turned on in the OS. Expected: nothing animates, the header stays put, and the figures show their final values.
