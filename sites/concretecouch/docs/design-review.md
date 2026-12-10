# Design review: Concrete Couch

- Reviewer thread: `Elf Day: concretecouch design review` (not run yet)
- Preview URL: https://elf-concretecouch.vercel.app/
- Reviewed at: builder's own pass, Dec 10, 2026 (America/Denver). The separate review fills in its findings below.
- Status: open. Builder's sections are complete. Findings, and the reviewer's slop audit, are for the review thread.

## Scope

Visuals and brand fit, UX (including mobile), calls to action, accessibility, motion, how titles, headings, and share imagery show up in the design, and an AI-slop audit against `BUILD_STANDARD.md` ("No AI-slop design").

## Brand rationale

Each choice comes from something Concrete Couch made or wrote. The swap test for each: could it sit on another nonprofit's site unnoticed?

- **Type.** The display face is Concrete Couch's own hand-made font, where every glyph is a block with the letter knocked out. Each letter is set as one tile with a small tilt, and it is used only for short lines: the headline, "junk", "with us!", "Concrete Coyote", "What's on", "Let's create together!", and page titles. The face has no digits, so dates and addresses use the body face. The body face is Bricolage Grotesque. Bricolage means building with whatever is at hand, which is their third belief ("Junk is just raw material waiting for an idea"), and its notched letters look cut by hand beside the tiles. No other site can use this display face.
- **Color.** Only their colors: hot pink `#FF89C2`, lime `#BADA55`, cream `#FFF9F2`, butter `#FFF1CC`, charcoal `#403E3D`, and near-black `#111010` for type. Charcoal is the grout. The first and last sections are charcoal walls with colored tiles on them, and the sections between are solid patches. There are no gradients, no shadows, and no tints. Black type on every light ground runs from 8.69 to 18.17 to 1, and no white text sits on pink or lime.
- **Layout.** The Sam Dunlap Wall of Inspiration is built from interlocking, stair-edged patches of tile. The page borrows that. The hero photo is an L-shaped patch with the mission set into its top right corner and a lime tile in its bottom left. The park photo has a notch that the real "Concrete Coyote" tile sign sits in. Each section climbs one step into the one above. Everything sits on one twelve-column grid whose gap is also the grout width.
- **Illustration and imagery.** Their own photos carry every page, people first: the smile and the kids sorting stones for a mosaic open the home page. The goose cutout on a pink gradient, which leads the current site, is not used. The flying couch mark is in the header and footer. There is no stock art and no drawn illustration.
- **Motion.** Four scroll-driven pieces, CSS only, each taken from their work. Letter tiles and date chips arrive loose and get pressed flat, like hands pressing tiles. A pile of eighteen shards cut from their mosaic couch photo travels into place and becomes the couch. Their fifteen invitations scroll past a pinned "with us!", and the line in the middle slides over to read "Build the park with us!", while the photo changes to match the words. The park photo is lit pink as it arrives and amber as it leaves, after their line "any time between Dawn and Dusk".
- **Style board.** `BUILD_STANDARD.md` asks each build to borrow one idea from `/style-board/`. That folder is not in this branch, so nothing is borrowed from it.

## Alignment pass

The build task listed nine alignment problems in the concept. Each was fixed, then checked at 1440, 1280, 1024, 768, and 390 by measuring element edges in the browser and by looking at the screenshots in [evidence/](evidence/).

| # | Item | What it is now |
| --- | --- | --- |
| 1 | One container, one set of column lines | Every section uses `.wrap` (1320 px at most, one gutter) and one twelve-column `.grid`. At 1440 every left edge is at 60 px and every right edge at 1380 px |
| 2 | Hero | Both headline lines span columns 1 to 8 (870 and 871 of 872 px at 1440). The pink patch takes columns 9 to 12 with its top on the top of the headline tiles. The photo fills the L under both. The lime "since 2003" tile takes columns 1 to 4, and its bottom is the photo's bottom at 1440, 1280, and 1024. A grout-width charcoal line separates it from the photo, the same as every other joint |
| 3 | Steps | One step size (`--step`). Each step ends on the column line after column 4 or starts at column 9 |
| 4 | What's on | The display line is one line at every width. Rows take columns 7 to 12 with a fixed 119 px chip column, so every name starts on the same line. Every phone row has the same shape |
| 5 | Let's create together! | One line at 1440, 1280, and 1024, and two lines at 768 and 390. The photo takes columns 1 to 7 and the patch columns 8 to 12, with the same top and bottom (5519 and 6089 px at 1440) |
| 6 | Fifteen ways | The photo grid is one large photo on columns 1 to 6 and four on columns 7 to 9 and 10 to 12, in two equal rows (234 px each at 1440). The list is three columns that start on column lines 1, 5, and 9 |
| 7 | Junk | Copy and couch share a top line (1049 px at 1440). Copy takes columns 1 to 5 and the couch 6 to 12 from 1200 px up, and six columns each from 900 to 1199 px. The gap is the grid gap |
| 8 | Park | The sign takes columns 8 to 12 and is notched two steps into the photo's bottom right corner. The copy starts at column 1, like every other section |
| 9 | Buttons | One solid button per block, then text links, in one `.actions` row with one baseline and one gap. A button takes its color from the ground it is on: pink on charcoal, near-black on every light patch |

Found and fixed during the pass:

- At 1024 the hero photo stopped short of the lime tile. The photo now fills its grid cell at every desktop width.
- At 1024 and 1280 the hero patch's two links wrapped under the button unevenly. Below 1360 px the button takes its own line and both links sit under it.
- A long email address ran off a 390 px screen on fifteen pages. Long addresses wrap, and on a narrow phone a fact's label sits above its answer so the address stays whole.
- At 320 px one program's day chip pushed its patch 12 px wide. Program chips wrap.

## Slop pass

A separate look at the finished pages against the banned list and the Day 8 notes ("What Haydn called slop").

- **Mission patch.** It ended in an ellipsis in the concept. It ends in a period.
- **Eyebrows.** None. No text on the site is uppercase with letter spacing. The display face is typed in normal case.
- **Equal text cards.** None on the home page. On Programs the patches alternate wide and narrow, swap sides each row, and each carries its own photo and color. The seven beliefs on About are a ruled list with the number spelled out in the display face, not numbered circles.
- **Paired pills.** None. Each block has one solid button, and the rest are underlined text links.
- **Quoted ledes.** None.
- **Rounded cards and shadows.** None. Only buttons have rounded corners. Patches and photos are square, like tiles.
- **Wordy.** The home page is 432 visible words with the header, footer, and preview note counted.
- **Changed in this pass:** date rows on a program's own page repeated the program's name on every row. They now show the time and place. The small "with us!" tiles beside each line of the Programs index are hidden on phones, where they wrapped under some lines and not others. RSVP links in date rows had lost their underline and have it back.

## Findings

For the review thread.

| ID | Severity (high/med/low) | Area | Finding | Recommendation | Resolution |
| --- | --- | --- | --- | --- | --- |
| D1 |  |  |  |  |  |

## AI-slop audit

For the review thread. The builder's own verdicts are in the last column as a starting point.

| Banned pattern | Verdict (pass/hit) | Where | Builder's note |
| --- | --- | --- | --- |
| Generic purple, blue, or indigo gradients and glowing blobs |  |  | No gradients anywhere |
| Glassmorphism as the default layout |  |  | No blur or translucency |
| Stock landing skeleton (centered hero, three icon feature cards, CTA band) |  |  | Hero is an L-shaped photo patch on a grid. No icon cards |
| Emoji or checkmark bullet lists |  |  | None |
| Inter, or system fonts only, with no typographic point of view |  |  | Concrete Couch's own face and Bricolage Grotesque |
| Gratuitous sparkles or stars, floating-orb backgrounds |  |  | None |
| Stock marketing copy, em-dash-heavy prose, or invented copy |  |  | All copy is theirs. `pnpm build` fails on an em dash |
| Default shadcn or Tailwind looks |  |  | No cards, no soft shadows |
| Fake testimonials or stats, abstract 3D illustrations |  |  | None |
| Animation unrelated to the organization |  |  | Tiles pressed, shards to couch, "with us!", dawn to dusk |
| Uppercase, letter-spaced eyebrow labels |  |  | None |
| Numbered circles or rings |  |  | None |
| Rows of equal-width text cards, paired pills in every section |  |  | See the slop pass |
| Ledes wrapped in quote marks |  |  | None |
| Wordy pages |  |  | Home is 432 words |

## Science-led check

Against [docs/science-led-design.md](../../../docs/science-led-design.md). Nothing was invented to satisfy a rule.

| Rule | Status | Where | Note |
| --- | --- | --- | --- |
| 1. Lead with real people and genuine smiles | Met | Home hero, and the top of every inner page | The first image is a smiling young woman and four kids sorting stones for a mosaic |
| 2. Concrete impact of one gift | Not applicable | Donate | Concrete Couch publishes no per-gift impact. Their own sentence about what gifts pay for is used |
| 3. "Gift," not "Donate" | Partly met | Donate, home closing patch | Buttons say "Donate" because their site does. The copy around them uses their words "gifts" and "Give" |
| 5. Precise numbers | Met where they exist | About, Volunteer, Donate | "Since 2003", "almost 8 acre", "10-15 interns", "$500 for one week or $1000 for two weeks", and the form's own amounts. No number was rounded or added |
| 8. Three related claims | Met | Home hero | The mission's three parts: create public art, build community, and create environments and experiences |
| 9. Rounded buttons and photo frames | Partly met | Everywhere | Buttons are rounded. Photos are square on purpose, because they are tiles in a wall |
| 11. Write as a person | Met | Footer preview note | The offer to help is in the first person |
| 13. Statement headlines | Met | Every page | "We build community through creative projects." No headline is a question, except their own "Want to book Coyote Park for your own program or event?" |
| 14. Recommend a mid-level gift | Not applied | Donate | The amounts live on their Wix form. This page does not pick one for them |
| 15. Who it is (and isn't) for | Met | Calendar, program pages | "Most listings are free, all-ages, and don't require any sort of reservation", and each program's own line on who is welcome |
| 17. Words match the picture | Met | Fifteen ways, park | The pinned photo changes at Perform, Explore nature, Cook, and Fundraise so the picture matches the line |
| 4, 6, 7, 10, 12, 16, 18 | Not applicable | | No sharing prompt, testimonials, named donors, thank-you flow, or renewal terms exist in their content |

## Accessibility notes

- axe-core 4.11.1: 0 violations at any impact on 31 pages at 390 and 1440 ([evidence/axe.json](evidence/axe.json)).
- Lighthouse accessibility is 100 on the home page.
- Each tiled display line is one heading with its plain text available to assistive technology. The tiles are decoration.
- One `h1` per page, and no heading level is skipped.
- Focus rings are 3 px and take a color that contrasts with the ground they are on.
- The menu is a `<details>` element, so it works without script. The calendar filter is three radio buttons and CSS.
- Nothing is cut off or scrolls sideways at 320, 390, 768, 1024, or 1440 (`pnpm check:overflow`).
- Every photo has alt text written from what is in the picture. No person is named.

## Motion and aliveness

- All motion is in one block inside `@media (prefers-reduced-motion: no-preference)` and `@supports ((animation-timeline: view()) and (timeline-scope: --x))`. Each `animation-timeline` is in its own `html ...` rule after the `animation` shorthand.
- With reduced motion, or in a browser without scroll timelines, nothing pins and nothing moves. Every tile is set, the couch is whole, and the five photos sit in a grid above the fifteen lines.
- Photos in the fifteen ways are laid over each other with a hard edge, so only one is ever fully showing. No captions overlap.
- Mid-scroll screenshots with motion on are in [evidence/](evidence/) (`home-1440-motion-*.jpg` and `home-390-motion-*.jpg`).

## Fixes made

See "Alignment pass" and "Slop pass" above for the builder's fixes. Fixes for the review thread's findings go here.

## Remaining / deferred

- Sponsor logos are not on the site until Concrete Couch confirms the list and spellings (HANDOFF, "Open questions").
- News and video links for the Wall of Inspiration and Focus on the Creek were not in the crawl. Both pages link to the current site for them.
- Some calendar dates have no time in the source, so their rows show the place only.
- The security review has not run.
