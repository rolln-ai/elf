# Design review: Westside CARES

> This review is of the first direction ("Glad you're here", draft PR #11, on stucco). Branch `t3/rebuild-westside-cares-preview` replaces that visual layer with "Neighbors, on the wall" ([art-direction-2.md](art-direction-2.md)), which has not had its own design review yet. The content findings below still apply. The layout, color and motion findings describe pages that no longer look like this.

- Reviewer thread: `Elf Day: westsidecares design review` (red team), on Claude Fable 5.2.
- Reviewed: Wednesday, December 2, 2026, 3:05 to 3:40 am (America/Denver).
- Build reviewed: `95bfaea`, then `e9dccae`, on `t3/day-02-westsidecares` (draft PR #11). `e9dccae` changes redirects and docs only.
- Hosts: I captured a local production build (`pnpm build`, served by `scripts/serve-local.mjs`). https://elf-westsidecares.vercel.app/ came up during the review and https://westsidecares.elf.rolln.ai/ shortly after. I hashed `/`, `/get-help/food/`, `/about/service-area-hours/` and `/donate/financial/` on both hosts and each matched the local build byte for byte, so every finding below applies to the live demo as deployed.
- Status: 14 fixes committed on `t3/westsidecares-design-review` (not deployed). 1 high and 9 medium findings are open for the builder.
- Evidence: [`design-review-evidence/`](design-review-evidence/), 54 compressed screenshots. Files that start with `R` show a finding I fixed (before and after). Files that start with `B` show a finding left for the builder.

## Scope and method

I checked the build against [`art-direction.md`](art-direction.md), the banned patterns and standing checks in `BUILD_STANDARD.md`, and `docs/LESSONS_LEARNED.md`.

- Every page type (27 URLs) captured at 1440×900, 1280×800, 960×720 and 390×844, first screen and full page, plus 320×568 for all of them. I read every full page at 1440 and 390, the layout-changing pages at 960, and first screens at 1280 and 320. Contact sheets of all first screens: [1440](design-review-evidence/contact-1440-first-as-reviewed.jpg), [1280](design-review-evidence/contact-1280-first-as-reviewed.jpg), [960](design-review-evidence/contact-960-first-as-reviewed.jpg), [390](design-review-evidence/contact-390-first-as-reviewed.jpg), [320](design-review-evidence/contact-320-first-as-reviewed.jpg).
- The hours sentence at nine faked Denver clock times, plus JavaScript off.
- Phone dock while scrolling, the Menu sheet, a 34-stop keyboard walk, hover states, `prefers-reduced-motion`, 200% text at 320 and 390, tap-target sizes on every page, and computed plus measured contrast.
- Lighthouse 12 (mobile, simulated throttling) against the local build.
- Tools: Playwright (Chromium) for the capture matrix, clock faking and reduced motion, which the T3 preview cannot do. T3 preview for a real-browser check of the fixed Visit page.

Two things I could not do. Lighthouse against the live host failed, because `elf-westsidecares.vercel.app` started answering 301 to `westsidecares.elf.rolln.ai` mid-review and this machine's resolver still had the new host cached as missing. And I did not test outbound links (PayPal, Colorado Gives, Bonfire, Mailchimp).

## Verdict

This is a good build. It is the least generated-looking Elf Day site so far. The first screen is five of their neighbors along a cedar fence, their own sentence as the headline, and two doors. There are no icons, no cards in a grid, no fades. The hours sentence is correct at every time I threw at it, including the day before a closure. The art direction was followed closely.

Three things were wrong enough to hurt it, and I fixed two of them.

1. The Visit page's main image looked broken. Their street photo has the leaves in focus and the building soft. Cropped to a 1330 px strip of the building alone, it read as a blurry upload, with the crimson address half on a red curb. Fixed (`b7ef12b`).
2. Two of the three campaign logos in the footer were invisible on every page. They are white marks and sat on white tiles. Fixed (`32f94ea`).
3. The phone dock is a green button beside a crimson button, the same size, pinned to the bottom of every phone page. With the green chip and crimson "Make a gift" in the header, a phone shows red and green at the top and bottom of every screen. In December that reads as Christmas. The art direction asks for this dock in section 6 and bans this exact pattern in section 13, item 3. I left it open (B1) because it is a direction call, with a tested replacement.

Past those, the work left is on phones. The "Before you come" panel is 600 px tall and sits between the lede and the content on every service page, so a neighbor on a phone scrolls a screen and a half to reach today's pantries (B2).

## Ranked findings

`R` ids are fixed in my branch. `B` ids are open for the builder. Widths are the ones where I saw it.

| ID | Severity | Page | Width | Finding | Evidence | Exact fix | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R3 | High | `/about/service-area-hours/` | 900 and up | The page's main image read as a blurry, broken upload. The source photo (1800×1766) has the foreground leaves sharp and the building out of focus. The build cropped a 1328×504 strip of the building alone, which cut off the only sharp part and the street. The crimson address straddled the bottom edge, half on a salmon-red curb. | [before and after](design-review-evidence/R3-visit-1440-before-after.jpg), [detail before](design-review-evidence/R3-visit-1440-hero-before-detail.jpg), [source photo](design-review-evidence/R3-building-source-photo.jpg) | Photo at 4:3 in seven columns with the leaves and street in frame. Address beside its base on stucco (crimson on stucco is 8.5:1). This departs from style board 02, where the type straddles the photo. That entry's own rule says to move the type down until it is legible. Ask Westside CARES for a sharp street photo if you want the straddle back. | Fixed `b7ef12b` |
| B1 | High | Every page | Under 700 | The phone dock is two equal fills side by side, green and crimson, 10 px apart, on every page after the first scroll. Art direction section 13 item 3 bans "red and green side by side as equal blocks". With the header's green chip and crimson button, both ends of every phone screen carry the pair. It also puts two crimson fills on one screen. | [now and proposed](design-review-evidence/B1-dock-390-now-and-proposed.jpg), [scrolling home](design-review-evidence/B1-dock-390-home-scroll.jpg) | Make the dock the hero doors in miniature: paper buttons with colored titles. In `Header.astro`, inside the `max-width: 699px` block add `:global(html.js) .dock .btn { background: var(--paper); border: 1px solid var(--line); font-family: var(--serif); font-weight: 500; font-size: 1.25rem; }`, `.dock .btn--help { color: var(--green); }`, `.dock .btn--give { color: var(--crimson); }`. Green on paper is 6.4:1 and crimson on paper 9.4:1. Then update art direction section 6. | Open. Direction call. |
| R2 | High | Every page (footer) | All | The Empty Stocking Fund and Give! Pikes Peak logos were close to invisible. Both PNGs are white on transparent and sat on `background: #fff` tiles. The shop graphic also sat 13 px right of the column edge. | [before and after](design-review-evidence/R2-footer-logos-390-before-after.jpg) | Ink tiles behind the logos. Negative margin on the shop graphic to cancel its clear padding. | Fixed `32f94ea` |
| B2 | Medium | `/get-help/food/`, `/health/`, `/rent-utilities/`, `/clothing-hygiene-mail/`, `/seasonal/`, `/referrals/` | Under 1100 | The "Before you come" panel is about 600 px tall and comes between the lede and the page's content. At 390 px today's pantries start at y≈1090 and the nurses at y≈1030, more than a screen down. The art direction calls this a strip. | [food](design-review-evidence/B2-food-390-top-before-you-come.jpg), [health](design-review-evidence/B2-health-390-top-before-you-come.jpg) | Under 1100 px show three lines only: the status sentence, the address link and the phone link. Move "Service Area", the four boundaries and the two links into a native `<details>` with the summary "Service area and closures", closed by default on phones. Or, simpler, set `.service-aside { order: 2 }` under 1100 px so the content comes first. | Open |
| R1 | Medium | `/`, 404 | 390 | The Get Help door wrapped "Open today until 12:30" and "pm" onto two lines. The art direction names this exact failure. | [before and after](design-review-evidence/R1-door-pm-390-before-after.jpg) | The renderer ties a time to its am or pm with a no-break space. `.door__short` uses `text-wrap: balance`. Unit tests on `statusAt` still pass (9 cases). | Fixed `af7600c` |
| R4 | Medium | Every page, plus Food, Volunteer Inquiry, About, Membership & Leadership, Menu | 390, 320 | Tap targets under 44 px. Header chip 38 px on every page. Pantry Directions links 39 px. Inquiry checkbox rows 36 px. Menu "Call" and "Español" 27 px. About's Get Help and Give Help links 29 px. Faith community links 27 px. | [menu before](design-review-evidence/menu-390-open-before.jpg) | Each raised to 44 px or more. After the fix, the 17 recaptured pages report zero undersized block targets at 390 except the 22 px checkbox inputs, whose label rows are now 44 px. | Fixed `4108a2a` |
| R14 | Medium | `/` (hours band) | All | White type on the band sat on less contrast than the art direction computed. Measured behind the text with the type hidden, the light sweep and grain pulled the ground to a mean of 3.3 to 4.2:1 and as low as 2.6:1 under the address line and the rail times. The target was 4.5. | [before and after](design-review-evidence/R14-band-contrast-1440-before-after.jpg) | Base gradient one step deeper, with emerald `#098666` as the lightest stop. Sweep from 20% to 13%. Now mean 4.1 to 5.0:1 and no pixel under 3.2:1. | Fixed `e34c1cb` |
| R9 | Medium | Every page (header) | 320, 390 at 200% text | With text doubled, the bar overflowed sideways and the Menu button left the screen. The art direction requires the nav to stay reachable at 200%. | [before and after](design-review-evidence/R9-text200-390-320-before-after.jpg) | `flex-wrap: wrap` on the bar and its actions. No change at normal size (checked at 1100, 1120, 1180, 390, 320). | Fixed `9d983c0` |
| B3 | Medium | `/about/news-videos/`, `/about/membership-leadership/` | All | Five identical black rectangles reading "Play video" are the heaviest things on Newsletters & Videos. It is an identical-card grid with no picture in it. | [news and videos](design-review-evidence/R6-B3-news-videos-1440-before-after.jpg) | Save each video's poster frame into `src/assets/videos/` at build or by hand, and show it under the play mark (`img-src 'self'` already allows it). If posters are not wanted, list the videos as rows, a title and "Play", like every other list on the site. | Open |
| B4 | Medium | `/` | 390 (Lighthouse mobile) | Home LCP is 3.2 s against the art direction's 2.5 s. Performance 93. The page weighs 580 KiB on a phone. All 14 portraits download (the five hero photos and the nine in the Neighbors row), and Newsreader italic (86 KB) loads for one quote. | Lighthouse table below | Confirm on the live host with PageSpeed first. Then keep hero portraits 2 to 5 from loading until the row is swiped, defer the Neighbors row until it is near the viewport, and subset Newsreader italic to the glyphs in the one remark. | Open |
| B5 | Medium | `/` and every service page | All | A closure day says "Closed Thursday, December 24: Christmas Day (observed)" and stops. It never says when they reopen, which is the thing a neighbor needs. On the phone door the live status is 15 px in secondary ink, the smallest text on the first screen. | [states](design-review-evidence/status-390-before-open-closed-closure-nojs.jpg) | In `statusAt`, closure state, append the next opening: "Closed Thursday, December 24: Christmas Day (observed). Open Monday at 9:30 am". Set `.door--help .door__short` to `color: var(--ink)` and `font-size: 1rem`. | Open |
| R10 | Medium | `/donate/financial/` | 1440 | "Make a gift" and "Give through Colorado Gives" were both filled crimson, side by side, with a third filled button in the page header above. The rule is one filled button of each color per screen. | [before and after](design-review-evidence/R7-R10-financial-1440-before-after.jpg) | `LinkButtons` fills only the first giving link in a group. | Fixed `0e70e81` |
| R11 | Medium | `/donate/in-kind/`, 404 | 1100 and up | Both pages capped the `.wrap` itself, which centers it. At 1440 their content started about 240 px right of the title above it. | [in-kind](design-review-evidence/R11-in-kind-1440-before-after.jpg), [404](design-review-evidence/R11-404-1440-before-after.jpg) | Cap the children, not the wrap. | Fixed `8e4e297` |
| R7 | Medium | Financial, Volunteer, Volunteer Inquiry, Referrals, Clothing, Donate | All | Ledes of 340 to 810 characters ran 9 to 25 lines at 36 characters with the rest of the row empty. The `.is-long` style for this existed but nothing applied it. | [financial](design-review-evidence/R7-R10-financial-1440-before-after.jpg), [volunteer](design-review-evidence/R7-volunteer-1440-before-after.jpg) | `PageHeader` adds `is-long` when the lede is over 300 characters. | Fixed `39f3a22` |
| R8 | Medium | `/` (hours band) | All | The band ran the address into their sentence: "2808 West Colorado Ave. We" then "prefer in-person inquiries." A closure sentence broke into four ragged lines at the 14-character measure. | [closure before and after](design-review-evidence/R8-band-closure-1440-before-after.jpg), [390 after](design-review-evidence/R8-band-closure-390-after.jpg) | Address and sentence on their own lines. The closure state gets a 21-character measure. | Fixed `e2fdaf5` |
| R12 | Medium | `/get-help/health/` | All | Vivian, a volunteer RN, had an empty white disc where a photo should be. It read as a failed image. | [before and after](design-review-evidence/R12-health-1440-before-after.jpg) | The disc shows her initial in Newsreader. Ask Westside CARES for her photo. | Fixed `a5668f1` |
| R5 | Medium | About, Give Help, Newsletters & Videos, Food | All | Spacing bugs. About's "We welcome you to learn more about:" touched the first row (0 px). Give Help's intro sat 60 px above its rows, Get Help's 24 px. Newsletter year headings were unstyled and jammed between rows. "2nd and 4th Tuesdays of the Month" wrapped at body leading. | [about](design-review-evidence/R5-R6-about-390-before-after.jpg), [newsletters](design-review-evidence/R6-B3-news-videos-1440-before-after.jpg) | One 20 px gap under every list intro. Year groups spaced, with Heading-size years. Weekday headings at 1.15 leading. | Fixed `5027dd1` |
| B6 | Medium | `/about/service-area-hours/` | 1100 and up | The service-area map sits at the top of the aside. Its own section, "Service Area", is about 1,500 px further down, after the closures list. The text says "illustrated in the map" with no map in sight. | [after](design-review-evidence/R3-visit-1440-before-after.jpg) | Move the `figure.visit__map` into `section#area`, beside the four boundaries (two columns at 1100 and up). | Open |
| B7 | Medium | `/` | 390 | The Food row's "Today:" line is a five-line bold run-on: two pantries, three time ranges, commas and a semicolon. | [home 390](design-review-evidence/home-390-full-after.jpg) | Render one line per pantry, name in 600 and times in 400, as a small list inside the row. | Open |
| B8 | Medium | `/volunteer/` | All | The art direction puts their honest sentence first and in sentence case. It is in the second block, after a 9-line lede, and "NOT" is in capitals. | [volunteer](design-review-evidence/R7-volunteer-1440-before-after.jpg) | Lead with "Westside CARES does not have immediate volunteer openings." as the first line under the H1, then the lede. Note the case change in the HANDOFF copy edits. | Open |
| B9 | Medium | Rent & Utilities, Financial, Clothing, news posts | All | Body italics are faked. Public Sans ships upright only, so every `<em>` in running text is a browser-slanted roman. | [rent, in the 1440 contact sheet](design-review-evidence/contact-1440-first-as-reviewed.jpg) | Add a subset `public-sans-italic.woff2` (about 20 KB) with its `@font-face`, and set `font-synthesis: none` on `body`. | Open |
| B10 | Medium | `/about/events/` | All | The June 13, 2026 Feast of Saint Arnold is listed under Past Events with a "Get tickets" link. | [events](design-review-evidence/events-1440-empty-state.jpg) | In `events.astro`, drop links whose label matches tickets or registration once the event date has passed, or add a CMS flag on the link. | Open |
| R13 | Low | `/about/membership-leadership/` | All | The faith communities were in CMS order (Temple Shalom last, Sacred Heart after the St. names). The home roll is alphabetical. | [before and after](design-review-evidence/R11-leadership-1440-before-after.jpg) | Sorted by name. | Fixed `dc86bfb` |
| R15 | Low | `/` | 700 and up | The service-area map ran at 240 px, where its own labels are unreadable. | [home full](design-review-evidence/home-1440-full-after.jpg) | Runs to 320 px, the width of its column. | Fixed `6209615` |
| B11 | Low | Every page (header) | Under 460 | The logo is 66×44 at 390 and 54×36 at 320. The art direction says 50 px tall on phones so the wordmark stays readable. It is not readable at 44. | [320 spot checks](design-review-evidence/spot-320-first-screens-a-before.jpg) | The bar has no room for 50 px with three controls. Either drop the header "Make a gift" under 400 px (the doors and dock cover giving) or use the icon-only logo there. | Open |
| B12 | Low | `/volunteer/inquiry/` | All | "Thank you for your interest in supporting our work!" sits above the H1 in bold sans, 8 px from it. It reads as an eyebrow, which the art direction rules out. | [inquiry](design-review-evidence/R5-R7-inquiry-390-before-after.jpg) | Move it under the H1 as the first sentence of the lede. | Open |
| B13 | Low | `/` | 390 | Phone home height is 7,579 px. The target is 7,500. | [home 390](design-review-evidence/home-390-full-after.jpg) | B7 alone recovers about 80 px. | Open |
| B14 | Low | Every page | All, JavaScript off or slow | Before the script runs, the chip reads "Mon–Thu" in green with a filled dot, which is the open look. | [no JS](design-review-evidence/nojs-home-1440-first.jpg) | Style `.chip[data-state='static']` like the closed states (ink outline, hollow dot). | Open |
| B15 | Low | `/` (hours band) | All | The art direction says the light dims outside hours. `.band.is-after { --light: 78% }` never applies, because the script sets `--light` inline, and nothing dims. | [band states](design-review-evidence/status-390-band-states-before.jpg) | Remove the dead rule, and add `.band.is-after { --sweep: 0.07 }` with the sweep alpha read from `--sweep`. | Open |
| B16 | Low | About, Give Help | All | Both pages show the same 2023 team photo in the same slot. `team-2025.jpg` is in the repo unused. | [about](design-review-evidence/R5-R6-about-390-before-after.jpg) | Use `team-2025.jpg` on Give Help. | Open |
| B17 | Low | `/` | 1440 | The Give Help rows are 1,360 px wide, so each arrow sits about 1,300 px from its label. Under the faith communities, "Subscribe to Our Email List" stands alone in the right column when no event is upcoming. | [home full](design-review-evidence/home-1440-full-after.jpg) | Hold the Give Help rows to columns 1 to 8 like the Get Help rows, with the in-kind fact and "Make a gift" in columns 10 to 12. Move Subscribe under the history sentence when there is no next event. | Open |
| B18 | Low | `/news/` | All | The 2014 Holiday Closures excerpt keeps runs of spaces and tabs from the old post. | [news](design-review-evidence/news-1440-first.jpg) | Collapse whitespace in the excerpt helper: `.replace(/\s+/g, ' ')`. | Open |
| B19 | Low | Food | All | The "Today" label is a filled green pill. The art direction says the open chip is the one pill. | [food](design-review-evidence/food-390-full-after.jpg) | Set it as a Label in green text, no fill. | Open |
| B20 | Low | `/about/service-area-hours/` | All | "Directions" is a filled green button. The art direction's CTA map lists Directions as an ink outline. | [visit](design-review-evidence/R3-visit-390-before-after-and-960-before.jpg) | I would keep it green here, since on this page the way to the door is the help action, and say so in the CTA map. Otherwise make it `.btn`. | Open |
| B21 | Low | `/` | 390 at 200% text | 17 px of sideways scroll remains at 390 with text doubled (the page is 413 px wide). 320 is clean. | [after](design-review-evidence/R9-text200-390-320-before-after.jpg) | Likely the week cells or a door row. Find it with `document.querySelectorAll('*')` and `getBoundingClientRect().right > innerWidth`. | Open |
| B22 | Low | Footer | 390 | Footer links are 32 px apart. That passes WCAG 2.5.8 (24 px) and misses the art direction's 44 px. | [home 390](design-review-evidence/home-390-full-after.jpg) | `li + li { margin-top: 0 }` and `a { display: inline-block; padding: 10px 0 }` in the footer lists. | Open |

## AI-slop audit

Checked on the running build, then confirmed in the built CSS.

| Banned pattern | Verdict | Where |
| --- | --- | --- |
| Generic purple, blue or indigo gradients, glowing blobs | Pass | Six gradient functions in the source, all inside the one mountain band, all in their greens. No glow. |
| Glassmorphism | Pass | Zero `backdrop-filter` in the output. The band's notice is solid paper. |
| Stock landing skeleton (centered hero, icon cards, CTA band) | Pass | The hero is left-set with five portraits. Services are rows of words. No CTA band. |
| Emoji or checkmark bullets | Pass | None in templates or content. The in-kind lists are plain text in two columns. |
| Inter or system fonts only | Pass | Newsreader and Public Sans, self-hosted. One gap, B9. |
| Sparkles, stars, floating orbs | Pass | None. |
| Stock marketing copy, invented copy | Pass | Their sentences throughout. UI labels only ("Before you come", "Today", "Service hours"). |
| Default shadcn or Tailwind looks | Pass, with B3 | No shadows anywhere. Panels are rare. The five video boxes are the one identical-card grid. |
| Fake testimonials or stats, abstract 3D | Pass | One quote, sourced and dated. No counters. |
| Animation unrelated to the organization | Pass | The sign turn (400 ms, once), the rail marker, the pickets on scroll. Zero `infinite`. Zero running animations under reduced motion. |
| Centered everything | Pass | Nothing is centered. I flagged the opposite on two pages (R11). |
| Same-size sections | Pass | Home runs portraits, the band, rows with a side column, a quote with a second fence line, rows, a three-column roll. |
| Drifting marquees | Pass | The roll, sponsors and campaign logos stand still. Both portrait rows move only by the visitor's swipe or scroll. |
| Red and green as a Christmas effect | Hit | The phone dock, B1. Desktop holds: the two colors stay under a sixth of the viewport and never share a panel. |

## Checks every design review runs

| Check | Result |
| --- | --- |
| Nothing generic or "AI future" left | Pass |
| Balance, no dead gaps, current type | Mostly. Interior pages keep text in columns 1 to 8 by design. Long ledes left the right side empty for a screen (fixed, R7). Home's last two sections are thin on desktop (B17). |
| Every step has its own heading | Pass. Each weekday group, giving method, volunteer section, closure year and staff group has one. |
| No drifting marquees | Pass |
| Generous space below the header | Pass. Header to first heading measures 32 to 67 px on phones and 64 to 134 px on desktop across all 27 pages. One jam elsewhere, on the Visit page between the buttons and "Service Hours" (fixed, R3). |
| Phone first screen not jammed, doors stack below 1100 | Pass. H1 is 40 px on two lines. Doors are stacked rows at 960 and side by side at 1280. |
| Captions and crossfades never overlap | Pass. One caption per portrait row, under the photos. No crossfades. The dock never covers the last footer line (72 px of body padding, checked). |
| Accents never recolor type | Pass. The only colored type is the two door titles and the Visit address. |

## Art direction acceptance checks

| Check (section 14) | Result |
| --- | --- |
| 1440×900 first screen has the H1, both doors and five faces. 390×844 has the H1, both doors and one face. | Pass. [1440](design-review-evidence/home-1440-first.jpg), [390](design-review-evidence/R1-door-pm-390-before-after.jpg) |
| H1 is 44 px or less at 390 and 84 px or less at 1440 | Pass. 40 px and 84 px. |
| Doors side by side at 1100, stacked at 1099 | Pass by the CSS breakpoint. Seen side by side at 1280 and stacked at 960. |
| Header to first heading is 28 px or more on phones and 56 or more on desktop | Pass. Minimum 32 and 64. |
| One grain element, zero `backdrop-filter`, zero `infinite`, no self-moving carousel | Pass. `feTurbulence` appears once in the output, on the home page. |
| Zero stock images, no `Website-Header*` file | Pass |
| No text over a portrait, one caption per group | Pass |
| Green fills only on help and status, crimson only on giving | Pass, with the note in B20. |
| Status sentence right at Tuesday 10:00, Tuesday 13:00, Friday 10:00, Sunday and Thursday Dec 24. Static hours with script off. | Pass. Also right at Tuesday 9:00, Thursday 13:00, Wednesday Dec 23 at 13:00 (skips the closure to Monday) and Wednesday Dec 30 at 13:00. |
| Headings on weekday groups, giving methods and volunteer sections | Pass |
| Every text pair at 4.5:1, band type 24 px or larger over emerald | Flat pairs pass (lowest is green on stucco, 5.8:1). The band measured under target and is now at a mean of 4.1 to 5.0 (R14). |
| Shop WSC Gear in the header, outside links work | Shop is in the header and the Menu sheet. I did not test outbound links. |
| Mobile Lighthouse 90 or more on four pages, LCP 2.5 s or less, CLS 0 | Partly. Home LCP is 3.2 s (B4). `/get-help/` was not run. |
| Phone home height 7,500 px or less | Fail by 79 px (B13). |

## Lighthouse

Mobile, simulated throttling, Lighthouse 12, against the local production build. The Visit run is after my fix. The live host needs its own run.

| Page | Performance | Accessibility | Best practices | LCP | CLS | TBT | Weight |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 93 | 100 | 100 | 3.2 s | 0.001 | 0 ms | 580 KiB |
| `/get-help/food/` | 99 | 100 | 100 | 2.0 s | 0 | 0 ms | 190 KiB |
| `/about/service-area-hours/` | 98 | 100 | 100 | 2.4 s | 0.001 | 0 ms | 274 KiB |
| `/donate/financial/` | 100 | 100 | 100 | 1.8 s | 0 | 0 ms | 136 KiB |

An accessibility score of 100 missed R4, R9 and R14.

## The two doors, for someone in crisis on a phone

At 390×844 the Get Help row sits at y≈315, is 68 px tall, and the whole row is the link. It carries the live sentence, so a neighbor reads "Open today until 12:30 pm" without tapping. The header chip says "Open now" or "Closed now" on every page and links to hours. After the doors scroll away the dock keeps both paths one tap away. That works. Two things weaken it: the status line is the smallest, lightest text on the first screen (B5), and one tap later the service page makes them scroll past a 600 px panel (B2).

## Science-led check

| Rule | Status | Note |
| --- | --- | --- |
| 1. Real people, real smiles | Met | Five neighbors on the first screen. Health leads with the nurses on desktop. On phones the panel comes first (B2). |
| 2. Concrete impact of one gift | Not applied | They publish no per-gift figure. Correctly left out. |
| 3. "Gift", not "Donate" | Met | "Make a gift" on every giving button. Page titles keep "Donate". |
| 5. Precise numbers | Met | Only theirs. No counters. |
| 8. Three related claims | Met | Welcoming, Honoring, Serving. |
| 9. Rounded buttons and frames | Met | 12 px buttons, 14 px photos. |
| 13. Statement headlines | Met | The only questions are their own footer heading "Need Help?". |
| 15. Who it is and isn't for | Met | The four boundaries on every help page. Rent eligibility as a list. The volunteer sentence is there but not first (B8). |
| 17. Words match the picture | Met | No headline on a face. |

## Brand rationale against the swap test

The art direction's table (section 3) holds up in the build. Three notes.

- The fence line is the strongest choice here and nobody else could use it. The picket step is small enough that I had to measure it to see it. That is the right amount.
- "The name on the building" did not survive contact with their photo. The idea is sound. The file has a soft building and a dark street, so I set the address beside the photo (R3). The page still passes the swap test, since it is their building and their address.
- The mountain band's ridge is a low, soft outline. At phone width it reads closer to a hill than to the logo's mountain. It is still one surface with grain and one sweep, so it passes the style board's rules, but the ridge could take more of the logo's two peaks.

## Accessibility notes

- Focus. All 34 stops on the home page show a 3 px ink outline with a 2 px offset, white inside the demo bar. Nothing focusable sits on the band's green. [Evidence](design-review-evidence/focus-1440-chip-and-gift.jpg).
- Keyboard. The skip link works. The Menu sheet moves focus to its first link and Escape returns it to the button. The Neighbors row is focusable and scrolls with arrow keys.
- Headings. One H1 on every page.
- Status is never color alone. "Open" and "Closed" are written in the chip, the doors, the band and the week.
- Reduced motion. Zero animations, the light fixed at center, smooth scrolling off.
- Zoom. Fixed in R9, with B21 left.
- Contrast. See the acceptance table and R14.

## Motion

It is quiet and it belongs to them. The chip and the status lines turn over once on load. The rail marker moves with the clock. The shorter portraits rise 16 px as the row enters. Arrows move 4 px on hover. I found no loops, no fades and no parallax.

## Fixes made in `t3/westsidecares-design-review`

Each is its own commit on top of `e9dccae`. None is deployed.

| Commit | Fix |
| --- | --- |
| `af7600c` | R1. "12:30 pm" stays together in the status sentence. |
| `32f94ea` | R2. Footer campaign logos on ink tiles. Shop graphic aligned. |
| `b7ef12b` | R3. Visit page photo, address and button spacing. |
| `4108a2a` | R4. Phone tap targets reach 44 px. |
| `5027dd1` | R5. List intros, newsletter years, a wrapped weekday heading. |
| `39f3a22` | R7. Long ledes use the wider measure. |
| `e2fdaf5` | R8. Hours band line breaks. |
| `9d983c0` | R9. Header wraps at 200% text. |
| `0e70e81` | R10. One filled crimson button per group. |
| `8e4e297` | R11. In-kind support and 404 line up with the grid. |
| `dc86bfb` | R13. Faith communities in alphabetical order. |
| `a5668f1` | R12. A person without a photo shows an initial. |
| `6209615` | R15. Home service-area map fills its column. |
| `e34c1cb` | R14. White type on the band holds 3:1 everywhere. |

After the fixes I rebuilt, recaptured 17 pages at 1440 and 390, reran `scripts/tests/status.test.mjs` (9 cases pass), and checked the header at 1100, 1120 and 1180 px.

## Remaining for the builder

1. Decide B1 with Haydn, then update art direction section 6 to match.
2. B2, the service pages on phones.
3. B3 to B10, the other medium findings.
4. Merge or cherry-pick the 14 commits, then redeploy. The live demo still has every `R` finding.
5. Run Lighthouse or PageSpeed against https://westsidecares.elf.rolln.ai/ for `/`, `/get-help/`, `/get-help/food/` and `/donate/financial/`.
6. Questions for Westside CARES: a sharp street photo of the building, and Vivian's photo.
7. Add the brand rationale and the R3 change to the day's notes, since the Visit page no longer matches style board entry 02 as written.

## Builder resolutions (Dec 2, 2026, about 3:45 am)

Merged with this review's 15 fixes and the security review, then deployed together to `elf-westsidecares` (https://westsidecares.elf.rolln.ai/).

| ID | Resolution |
| --- | --- |
| B1 | **Fixed, pending Haydn's call.** The phone dock now uses the doors in miniature: paper buttons with green and crimson titles, no fills, so green and crimson never sit side by side as equal blocks. Art direction §6 still describes a filled dock; if Haydn prefers that, revert the block marked "design review B1" in `Header.astro`. |
| B2 | Fixed. "Before you come" shows the status, the preference line, the address and the phone. Service area, closures and the two links sit in a `<details>` ("Service area and closures"), closed on phones and opened by the script on screens 1100 px and up. |
| B3 | Fixed. Each video shows its own poster frame (YouTube's thumbnail, Vimeo's via oEmbed), saved in `src/assets/videos/<id>.jpg` and served from this site, under the play mark. |
| B4 | Improved. Newsreader italic is now a static 400 at opsz 24, basic Latin only: 13 KB instead of 87 KB. Local mobile Lighthouse on `/` is 96, LCP 2.9 s (was 93 / 3.2 s), 505 KiB. Re-measure with PageSpeed on the live host. |
| B5 | Fixed. A closure day now says when they reopen: "Closed Thursday, December 24: Christmas Day (observed). Open Monday at 9:30 am" (unit test updated). The phone door's status is ink at 16 px. |
| B6 | Fixed. The map moved into "Service Area", beside the boundaries (two columns at 1100 px and up). |
| B7 | Fixed. The Food row's "Today" is a label and a small list, one pantry per line, name in 600, times in 400. |
| B8 | Fixed. "Westside CARES currently does not have immediate volunteer openings." is the first line under the Volunteer H1 (a CMS field, `statusLead`); "NOT" is lower case in the paragraph too. |
| B9 | Fixed. A subset Public Sans italic (21 KB) ships, and `font-synthesis: none` is on `body`. |
| B10 | Fixed. Past events drop links labelled tickets, registration, sign-up or RSVP. |
| B11 | Fixed. Under 460 px the header shows their "WSC" icon logo (same 3:2 shape), which reads at 44 px. |
| B12 | Fixed. "Thank you for your interest in supporting our work!" is now the first sentence of the lede. |
| B13 | Fixed. Phone home is 7,483 px including the preview banner and note (footer lists side by side on phones, B7). |
| B14 | Fixed. The static chip uses the closed look (ink outline, hollow dot) until the script runs. |
| B15 | Fixed. The light sweep's strength reads from `--sweep`; outside open hours it drops from 0.13 to 0.07. The dead `--light` rule is gone. |
| B16 | Fixed. Give Help uses the 2025 team photo, cropped out of its baked-in drop-shadow frame. |
| B17 | Fixed. Home Give Help rows hold columns 1 to 8, with the in-kind fact and "Make a gift" in 10 to 12. Subscribe sits under the history line when nothing is upcoming. |
| B18 | Fixed. Excerpts collapse whitespace when rendered, and the eight affected summaries were cleaned in the content. |
| B19 | Fixed. "Today" on Food is a green text label, not a pill. |
| B20 | Kept green, as recommended: on the Visit page the way to the door is the help action. Noted in HANDOFF. |
| B21 | Fixed. At 200% text, 390 and 320 have no sideways scroll on `/`, Food, Visit, Membership & Leadership and Volunteer Inquiry: headings may hyphenate, the week cells wrap by a rem minimum, the footer columns shrink, and a few long single words may break. Nothing changes at normal size. |
| B22 | Fixed. Footer links are 44 px tap rows. |
