# Design review: builder self-review (first pass)

Dec 4, 2026, by the builder thread (Claude Opus 5.5) against https://cooperativecare.elf.rolln.ai/ at 1440×900 and 390×844. This self-review comes **before** the separate design-review thread that BUILD_STANDARD requires; that thread still has to run. The art direction is concept A, "The sign on the door" ([art-direction.md](art-direction.md)). Haydn hasn't reviewed it yet, so it's provisional. Colour, type, and spacing all live in `src/styles/tokens.css` so the design is easy to change.

## Brand rationale

- **Type.** Besley, a Clarendon slab, set against Figtree. The heavy slab is the letterform of post offices, union halls, and church noticeboards. That fits a center started in 1982 by five churches and Colorado Fuel & Iron. Neither face appeared on Days 1 to 3.
- **Colour.** All three colours are PCCC's own: navy `#155475`, teal `#2E95A6` and aqua `#02D3C9`. One rule runs through the whole site: navy means help and aqua means giving. The aqua, which is barely visible on PCCC's current site, fills the whole give section.
- **Layout.** The idea is a white sign hung on PCCC's own photo of children with their groceries, giving the days, hours, address, and phone. A person in need gets their two answers (are you open, and where are you) on the first screen. On a phone the sign sits under the photo.
- **Motion.** On first paint the hero photo eases from 1.04 to 1 and the sign drops 8px. When the impact figures scroll into view, the rule above each one draws once. Nothing is tied to scroll position and nothing counts up. Under reduced motion, all of it is off.
- **Style board.** Entry 02, "the name on the building" (Day 2), is adapted: PCCC has no building photo, so the hours become the sign. See [style-board-entry.md](style-board-entry.md).

## Haydn's standing checks

| Check | Result |
| --- | --- |
| Lead with people | Hero: PCCC's photo of laughing children with their grocery bags. Doors: a girl with a grocery sack, a donor at a car trunk, volunteers in matching shirts. Story block: the large group photo. Video: a Nutrition On Wheels client at home. |
| CTA in the header and the hero | Desktop: Get help (navy) and Give a gift (aqua) in the header and the hero. Phone: both buttons sit in a second header row. The hero pair comes after the lede, so the same pair doesn't appear twice in one screen. |
| No duplicate nav and button | The nav (What we do, Volunteer, Stories, About, Contact) no longer repeats Get help or Give. The phone menu puts them first. (Fixes manager note d.) |
| Every card is clickable, with a button and a hover state | Each door and story row has a visible button. Hover lifts the button 2px and changes its fill (checked by script: steel to steel-deep). |
| Consistent grid alignment | Everything sits on the 12-column, 1200px grid. The logo, h1, doors, figures, and footer share the same left edge. Door buttons line up across the three cards. |
| Every media row has an image or brand tile | Services use 8 PCCC photos. 6 of the 29 stories have photos and 23 have dated kraft or ice tiles. Give goods uses three photos and one "Toilet paper" tile. Checked by script on /stories/. |
| Big, confident impact section | Home: "In 2025, Cooperative Care provided 53,975 services to our community." Then 6,609 households, 13,838 individuals and 1,403 individuals experiencing homelessness at 88px, with 25,382 food services, 10,988 children and youth services, 6,339 clothing and 4,364 hygiene and shower services beneath. The give field repeats 6,609 / 25,382 / 10,988. |
| Purposeful motion | Covered above. No carousels, no marquees, no scroll-jacking. |
| PCCC's video given real prominence | "NOW Client Testimonial" from PCCC's YouTube channel, given half the width on Home and on Get help, click to load. |
| Colorado Gives Day without gimmicks | The give card has two plain sentences: the confirmed match ("New monthly gifts are matched up to $100 on Colorado Gives.") and "Colorado Gives Day is Tuesday, December 8." Both hide themselves after Dec 8. There is no countdown, banner, or modal. |
| Hero photo crop (manager note b) | Changed to `object-position: 50% 0`, which shows every head the file contains. The girls on the left and right are cut at the top edge of PCCC's own file (`Home-Header.jpg`, 1056×927), so a crop can't bring them back. Ask PCCC for the original. |
| Sign in the first screen at 1440 (manager note c) | It sits at 522 to 720px and is always opaque: the drop-in animation no longer fades from 0, so a capture taken mid-animation still shows it. At 390 its bottom edge is at 621px. |
| Generous spacing under the header | At least 72px from the header to the h1 on desktop. |
| Phone first screen not jammed | Header, then the photo (390×330), the sign, then the h1. |

## AI-slop audit (BUILD_STANDARD and the 16-point SafeHouse list)

There are no gradients, glass, blobs, sparkles, or emoji, and no centred hero over three icon cards: the doors have photos and the hero is a left-set split. There is no Inter. The page doesn't use a uniform soft-shadow card grid; white cards with a 2px ink edge appear only on the sign, the doors, the give card, and the hours card. Services and stories are lists. There are no eyebrows, arrows, or icon glyphs, and no pills (one 6px radius throughout). Nothing is a dark plum ground. One h1 per page. No figure or quote is invented.

**Swap test.** The sign carries PCCC's hours. The aqua is PCCC's brand colour. Every heading is a sentence PCCC wrote. Moved to another site, none of it would make sense.

## Science-led check

| Rule | Where |
| --- | --- |
| Real people, genuine smiles | Hero, doors, story block, video |
| "Gift", not "donate", on buttons | Every button says "Give a gift" or "Give $50 monthly" |
| Precise numbers | 53,975; 6,609; 13,838; 1,403. None are rounded |
| Three related claims | Three lead figures, three doors |
| Recommend the middle gift | $50 of $25 / $50 / $100 is pre-chosen and named as suggested; monthly is the default |
| Concrete impact of a gift | **Deferred.** PCCC publishes no per-dollar outcome, so the card shows real arithmetic ($50 a month is $600 a year) and 2025 figures, never "$50 feeds a family" |
| Statement headlines | Each heading is a full sentence ending in a full stop |

## Copy that PCCC did not write (for PCCC to approve)

All page text is PCCC's, from cooperativecare.org, its Colorado Gives profile, or the old site. These pieces of interface text are new:

- "It is the amount we suggest." in the give card, carried over from the art direction.
- "You finish your gift on ColoradoGives.org: choose the same amount and how often there."
- "Call 719-543-7484 with questions about a donation." on /give/goods/.
- Get help, "Other help" section: "Ask our staff about other programs in Pueblo County when you visit, or call 719-543-7484."
- Volunteer: "Call 719-543-7484 to ask which roles are open now." and the heading "Churches, businesses and groups can host a drive."
- The Stories intro, the /privacy/ page, the 404 page, and the notes in the URL map.

## Open items for the design-review thread

1. The hero photo is low resolution (726px wide) and cuts two heads at its top edge. Ask PCCC for the original.
2. On the give card, Colorado Gives doesn't take the amount or frequency in the link (tested Dec 4). The button repeats the visitor's choice, and the fine print tells them to choose it again on Colorado Gives.
3. The staff and board lists (2020) are not shown. Should an About section with current names come back?
4. Twenty-three stories have no photo, because the Wayback image downloads were throttled. The tiles are honest placeholders. A later pass can recover more photos.

## v2 fix pass (Dec 4, 2026)

These fixes respond to the independent review ([design-review-independent.md](design-review-independent.md), Claude Fable 5.2). Art direction A is unchanged. The checks were rerun after the v2 deploy `dpl_Hx8qPVSXLn3TmMSkxqZNcGMqtneK` and are recorded in [lighthouse.md](lighthouse.md).

| # | Review item | What changed |
| --- | --- | --- |
| 1 | Colorado Gives Day was fine print | The give card opens with "Colorado Gives Day is Tuesday, December 8. New monthly gifts are matched up to $100." in Besley at heading size (26px desktop, 22px phone), above the amount picker. The same line is the /give/ hero lede and a plain line under the home hero's two buttons. There is no countdown or banner, and every one of these lines hides after Dec 8. |
| 2 | The stories index looked broken | The page is now headed "Stories from 2018 and 2019." The six photo stories sit at the top as three-up cards. The other 23 form a compact text list: month and year, a 22px title (26px on desktop), a one-line excerpt and a "Read the story" button. There are no tiles. Each date is printed once, and excerpts are cut at a word boundary with an ellipsis. |
| 3 | Home story cards were blurry and misaligned | The softness came from a wrong `sizes` value: the browser picked a 220px rendition for a 384px card. The source photos are 450 to 2048px wide. Cards are now column flex with the button at `margin-top: auto`, so dates and buttons line up. |
| 4 | The hero cut a child's face | A new asset, `family-right.jpg`, keeps the right 72% of PCCC's file. The centre girl, the boy, and the girl in purple all have whole faces at 1440 and 390. The girl on the left is out of frame. The frame is a 3:4 portrait, 400px wide. The sign sits on the boy's sweater and the box, not on a face. No photo swap was needed. |
| 5 | The impact section was tidy, not big | The section is now on navy `#155475` with white type. 53,975 stands alone at 152px (72px on phones) with the label "services to our community in 2025". The three lead figures sit in one row on phones at 34px. The waiting-room photo fills the right half beside PCCC's sentence, and "number—it" is kept on one line. |
| 6 | Cards were clickable only on the button | Doors and story cards are now clickable as a whole card: the one link per card is stretched over the card with `::after`. Hovering lifts the card, turns its edge navy, and changes the button fill, and focus outlines the whole card. Home service rows get a real "How to get it" button (with the service name in a visually hidden span) and a linked thumbnail. Text links change colour on hover. |
| 7 | Get help and Give opened without a person | Get help puts the girl-with-sack photo under the hours card. Give puts the girl-and-volunteer photo under the lede, at most 425px wide. |
| 8 | The header scrolled away and the phone page was long | The header is sticky on desktop. On phones only the Get help / Give a gift row sticks, because the header's sticky top is minus the logo row. On phones, home service rows show a full-width 16:9 thumbnail and a two-line description. |
| 9 | The video was framed as a program listing | The play control is a centred 72px navy square with "Play the video" under it. The video is 960px wide on home under "Hear from a Nutrition On Wheels client." The eligibility text now lives only on /get-help/. The video also appears on /give/ between the give field and the impact figures. |
| 10 | Give card copy and behaviour | "It is the amount we suggest." is gone; $50 carries a small "Suggested" label instead. Choosing One time swaps the match line to "Choose monthly and your gift is matched up to $100." The button reads "Continue to Colorado Gives", above the summary "You chose $50 monthly. Enter the same on Colorado Gives." and the note "Colorado Gives opens in this tab". |
| 11 | Smaller items | The About history photo is top-aligned. On phones the group photo is cropped 4:3. Get help's "other help" block gets a short heading ("Other help in Pueblo County.") with PCCC's sentence as the body; the typo is kept and flagged in HANDOFF. Volunteer adds a final cell with Call and Email buttons, which also fills the orphan cell. About's five figures sit 3 + 2. The Hygiene thumbnail sits on an ice mat. Footer, hours, and sign links get 44px tap height on phones. The goods button reads "Give food or supplies" on phones. The Blueprint story's goals are now a list. EndTheHunger.org is a parked domain now, so it stays as text, not a link. |

New interface text in v2, for PCCC to approve: "Hear from a Nutrition On Wheels client.", "Stories from 2018 and 2019.", "More stories.", "Suggested", "Continue to Colorado Gives", "You chose … Enter the same on Colorado Gives.", "Choose monthly and your gift is matched up to $100.", "Other help in Pueblo County.", "Ready to help?" and "Call us to take a tour or ask which roles are open now."

## v3 (Dec 4, 2026, after Haydn's first look at v2)

- **Mobile hero crop.** `family-right.jpg` is now PCCC's photo from x=224 (502×927). That drops the sliver of the striped-shirt girl's hair that showed at the left edge, and it leaves the centre girl's face whole with margin to spare. On phones the frame is `aspect-ratio: 390 / 360` with `object-position: 50% 0`, slightly taller than v2, so the hours sign starts below the boy's chin at every width from 320 to 430. Checked by script (`interactions.mjs`) and in `captures/after-mobile-hero-320-375-390-430.webp`. Desktop is unchanged: three whole faces, and the sign sits on the boy's sweater.
- **Play button.** It follows EFAA's labelled plate: a navy plate with a white 64px play square, "Play the video" in 22px bold, and "Loads from YouTube when you press play" under it. The plate sits lower right on desktop, clear of the client's head (x 10–36%, y 0–56% of the poster). On phones it becomes a full-width 64px bar under the poster. The whole poster and bar are one button. This applies on Home, /get-help/, and /give/. The video still loads only on click, from youtube-nocookie.
- **Phone overflow at 320.** The hours card's buttons, the long email address, and the services grid pushed the layout to 357px at 320. Grid children now get `min-width: 0` and long words can break. No page overflows at 320, 375, 390, or 430.

## v5 (Dec 4, 2026, after Haydn looked at the live demo)

- **The hours sign never covers a face.** At about 1024px the floating sign covered the boy's face. The sign no longer floats: it hangs directly under the photo (12px gap) in the hero's right column, still the white sign with its 2px ink edge, and full width under the photo on phones. On tablets (700–999px) the photo is capped at 560px instead of going full-bleed. `object-position` stays at the top, and the frame is always wider than the asset, so every face is whole. `scripts/interactions.mjs` checks 320, 375, 390, 430, 768, 900, 1024, 1100, 1280, 1366, 1440, and 1920: the sign must not intersect the photo, and the frame must reach below the boy's chin. Captures: [captures/v5/hero-*.jpg](captures/v5/).
- **The video sits on the page grid.** A new `VideoFeature` component puts the video in seven columns and the heading, caption, and CTAs in five, with the video's left edge on the same line as every other section and the text ending at the container's right edge; the two columns are vertically centred. On phones the video comes first, then the text. The play plate is vertically centred over the right side of the poster with the same 5% inset at every width, clear of the client's face. On phones it remains the labelled bar under the poster. It is used on Home and /give/; /get-help/ keeps its 7/5 split. Checked at 390, 768, 1024, 1280, and 1440. Captures: [captures/v5/video-*.jpg](captures/v5/).
- **Checks on deploy `dpl_GrXdh6quv9HoHdxvwBFaJoGMog7S`:** interactions 68/68, axe 0 violations (12 pages, both widths), redirects 163/163, and Lighthouse mobile 100/100/100 on home, /give/, and /get-help/ (SEO 69, noindex).

## v8 (Dec 4, 2026, Haydn on v7, plus writing rules)

- **Calls to action:** Get help, Give a gift, and Volunteer sit under the lede, above the dark rule. Volunteer is an ink outlined secondary. The header carries the same three from 1000px (the Volunteer nav link becomes the button; the header stays one row at 1000 and 1024). The phone sticky row stays at Get help and Give a gift; in the hero, Volunteer sits full width under them, and every button is 54px tall.
- **Row:** Hours and Monthly gift match take half each (6/6 on the grid), with a hairline between them. Their titles are Besley 600 at 19px (17px on phones). The line under the row is gone, and the photo band sits one hero gap below the row.
- **Writing:** Oxford commas throughout our copy, and no em dashes. PCCC's own sentences are unchanged and listed in HANDOFF under "Suggested edits for PCCC". `scripts/copy-check.mjs` runs in `pnpm build` and fails the build on a list without a serial comma or on an em dash in our text.
- **Checks on deploy `dpl_EVyaHRYFHoyNfUVRC9pMhd7vrA9i`:** interactions 79/79, axe 0 violations (12 pages × 2 widths), Lighthouse mobile 100/100/100 on home, /give/, and /get-help/ (SEO 69, noindex), redirects 166/166, and copy-check 0 findings on 40 pages. Captures: [captures/v8/](captures/v8/).
