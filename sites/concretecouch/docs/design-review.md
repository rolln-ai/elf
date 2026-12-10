# Design review: Concrete Couch

- Reviewer thread: `Elf Day: concretecouch design review` (Claude Opus 5.5, a separate red-team pass on branch `t3/day-10-concretecouch-design-review`). The Brand rationale, Alignment pass, Slop pass, and Science-led check are the builder's own account, kept as written; the reviewer's notes follow each.
- Preview URL: https://elf-concretecouch.vercel.app/ (production, built from `44fa7a1`). `concretecouch.elf.rolln.ai` did not resolve during the review, so every link below uses the `vercel.app` host.
- Concept compared: `concepts/fable/` (Set by hand) and its `screens/`.
- Reviewed at: 2026-12-10, afternoon (America/Denver)
- Status: open. 1 high, 5 medium, and 7 low findings for the builder. Nothing is fixed yet.

## Scope

Visuals and brand fit, UX (including mobile), calls to action, accessibility, motion, how titles, headings, and share imagery show up in the design, and an AI-slop audit against `BUILD_STANDARD.md` ("No AI-slop design").

How it was reviewed: headless Chromium (Playwright 1.65.1 from the repo root) against the live preview. Haydn's note was "some of the alignment stuff is weird", so alignment came first. The home page was captured at 1440, 1280, 1024, 768, and 390 (first screen, full page, and section by section) with `prefers-reduced-motion: reduce`, and a probe measured the left, right, top, and bottom edge of every block against the twelve column lines at each width. It was captured again with motion on at 1440 x 900 and 390 x 844, one frame every half screen, so mid-animation states are visible, and at 1280 x 720, 1366 x 768, and 1920 x 1080 for short and wide screens. All 30 sitemap pages, plus the 404 and a 410, were captured full page at 1440 and 390 and probed at 1440, 390, and 320 for sideways scroll, content clipped inside containers (not only page-level scroll), tile words running past the container, heading outlines, meta and share tags, console errors, and the copy rules. Separate probes checked keyboard focus order, the menu, the accessibility tree of the home page, and what the event lists show on a later day (the browser clock set to Dec 14, 2026).

Pages reviewed (all 200 unless noted): [home](https://elf-concretecouch.vercel.app/), [programs](https://elf-concretecouch.vercel.app/programs), [voluntopia](https://elf-concretecouch.vercel.app/programs/voluntopia), [build the coyote](https://elf-concretecouch.vercel.app/programs/build-the-coyote), [citizen science](https://elf-concretecouch.vercel.app/programs/citizen-science), [coyoetry](https://elf-concretecouch.vercel.app/programs/coyoetry), [dancelympics](https://elf-concretecouch.vercel.app/programs/dancelympics), [environmental restoration](https://elf-concretecouch.vercel.app/programs/environmental-restoration-program), [fab lab](https://elf-concretecouch.vercel.app/programs/fab-lab), [music jam](https://elf-concretecouch.vercel.app/programs/music-jam), [trail building](https://elf-concretecouch.vercel.app/programs/trail-building), [yoga](https://elf-concretecouch.vercel.app/programs/yoga), [creative builders academy](https://elf-concretecouch.vercel.app/creative-builders-academy), [skill share](https://elf-concretecouch.vercel.app/second-saturday-skill-share), [projects](https://elf-concretecouch.vercel.app/projects), [project planning sheet](https://elf-concretecouch.vercel.app/project-planning-sheet), [Wall of Inspiration](https://elf-concretecouch.vercel.app/sam-dunlap-wall-of-inspiration), [Focus on the Creek](https://elf-concretecouch.vercel.app/focus-on-the-creek), [Ivywild Bear](https://elf-concretecouch.vercel.app/ivywild-bear), [Concrete Coyote](https://elf-concretecouch.vercel.app/concrete-coyote), [volunteer](https://elf-concretecouch.vercel.app/volunteer), [calendar](https://elf-concretecouch.vercel.app/calendar), [Couchella](https://elf-concretecouch.vercel.app/couchella), [donate](https://elf-concretecouch.vercel.app/donate), [about](https://elf-concretecouch.vercel.app/about), [contact](https://elf-concretecouch.vercel.app/contact), [summer camps](https://elf-concretecouch.vercel.app/summercamps), [Lantern Parade](https://elf-concretecouch.vercel.app/lantern-parade), [Juneteenth](https://elf-concretecouch.vercel.app/juneteenth), [waiver](https://elf-concretecouch.vercel.app/waiver), [404](https://elf-concretecouch.vercel.app/nope-not-here) (404), and [/general-5](https://elf-concretecouch.vercel.app/general-5) (410).

Evidence is in [`design-review-evidence/`](design-review-evidence/) (compressed JPEG, about 2 MB in all).

## Verdict

The alignment work landed. At every width checked, each block on the home page starts and ends on a column line of one twelve-column grid (measured to the pixel), the hero headline fills columns 1 to 8 with the pink patch's top on the top of the first tile row, the lime tile's bottom meets the photo's bottom, the steps are one size and land on the one-third and two-thirds lines, "What's on" sits on one line with every event title on one vertical, and "Let's create together!" sits on one line over a photo and patch that share a top and bottom. Haydn's nine items are fixed. The concept's idea survives intact and reads as nobody else's site: their own tile face set letter by letter, their colors as tiles on charcoal grout, and their own people and couch. It passes the slop audit, the home page is 432 words, and the copy is theirs with no dash or serial comma slips in anything the builder wrote.

What is left is a different kind of "weird": the boxes line up, but several of them are half empty. The closing pink patch has about 270 px of blank pink between its copy and its button, the park's right column is empty for 356 px under the sign, and the inner pages' main template (a heading on the left, a tall column on the right) leaves the left side blank for up to 1,000 px. These are the medium findings (D2 to D6). The one high (D1) is not visual: past events never hide without a rebuild, because a CSS rule overrides the `hidden` attribute the script sets, so the home page will show Dec 10 events as "What's on" for as long as the demo goes unbuilt. Fix D1 and the mediums and this is ready to show.

## Alignment re-check (reviewer)

Measured on the live home page with reduced motion. "On" means the edge is within 1 px of a column line.

| # | Item | 1440 | 1280 | 1024 | 768 | 390 | Note |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | One container, one set of column lines | pass | pass | pass | pass | pass | Every block's left edge is on the container's left edge (60, 51, 41, 31, 16). The logo mark sits 4 px left of it on purpose (`margin-left: -4px`) so its ink lines up. No sideways scroll at any width |
| 2 | Hero | pass | pass | pass | pass | pass | Headline 1 to 8, patch 9 to 12, lime tile 1 to 4, photo 1 to 12. Patch top 88 vs first tile's ink top 87 at 1440. At 768 the patch takes 1 to 8 and the lime tile 9 to 12, both 139 px tall, and the step under them starts on the lime tile's left edge |
| 3 | Steps | pass | pass | pass | pass | pass | All five are 484, 429, 343, 258, and 129 px wide, each landing on the line after column 4 or before column 9. See D4 for where that line meets a photo edge on column 8 |
| 4 | What's on | pass | pass | pass | pass | pass | One line at every width. Every chip is 119 px and every title starts at one x (873, 790, 655, 164, 149) |
| 5 | Let's create together! | pass | pass | pass | pass | pass | One line at 1440 to 1024, two lines below. Photo 1 to 7 and patch 8 to 12 share top and bottom. The patch's inside is D2 |
| 6 | Fifteen ways | pass | pass | pass | pass | pass | Large photo 1 to 6, small ones 7 to 9 and 10 to 12, rows 234 px. Lines start on columns 1, 5, and 9 |
| 7 | Junk | pass | pass | pass | pass | pass | Copy and couch share a top (1049 at 1440). 1 to 5 and 6 to 12 from 1200 px, 1 to 6 and 7 to 12 below |
| 8 | Park | pass | pass | pass | pass | pass | Sign 8 to 12, notched two steps into the photo, copy from column 1. The empty column under the sign is D3 |
| 9 | Buttons | pass | pass | pass | pass | pass | Each `.actions` row starts on column 1 (or on the patch padding), with one baseline and one gap |

Column numbers describe 1024 px and up. At 768 and 390 the blocks stack to the full container (the hero keeps its 1 to 8 and 9 to 12 split at 768), and every left and right edge is on the container's edges.

## Brand rationale

Each choice comes from something Concrete Couch made or wrote. The swap test for each: could it sit on another nonprofit's site unnoticed?

- **Type.** The display face is Concrete Couch's own hand-made font, where every glyph is a block with the letter knocked out. Each letter is set as one tile with a small tilt, and it is used only for short lines: the headline, "junk", "with us!", "Concrete Coyote", "What's on", "Let's create together!", and page titles. The face has no digits, so dates and addresses use the body face. The body face is Bricolage Grotesque. Bricolage means building with whatever is at hand, which is their third belief ("Junk is just raw material waiting for an idea"), and its notched letters look cut by hand beside the tiles. No other site can use this display face.
- **Color.** Only their colors: hot pink `#FF89C2`, lime `#BADA55`, cream `#FFF9F2`, butter `#FFF1CC`, charcoal `#403E3D`, and near-black `#111010` for type. Charcoal is the grout. The first and last sections are charcoal walls with colored tiles on them, and the sections between are solid patches. There are no gradients, no shadows, and no tints. Black type on every light ground runs from 8.69 to 18.17 to 1, and no white text sits on pink or lime.
- **Layout.** The Sam Dunlap Wall of Inspiration is built from interlocking, stair-edged patches of tile. The page borrows that. The hero photo is an L-shaped patch with the mission set into its top right corner and a lime tile in its bottom left. The park photo has a notch that the real "Concrete Coyote" tile sign sits in. Each section climbs one step into the one above. Everything sits on one twelve-column grid whose gap is also the grout width.
- **Illustration and imagery.** Their own photos carry every page, people first: the smile and the kids sorting stones for a mosaic open the home page. The goose cutout on a pink gradient, which leads the current site, is not used. The flying couch mark is in the header and footer. There is no stock art and no drawn illustration.
- **Motion.** Four scroll-driven pieces, CSS only, each taken from their work. Letter tiles and date chips arrive loose and get pressed flat, like hands pressing tiles. A pile of eighteen shards cut from their mosaic couch photo travels into place and becomes the couch. Their fifteen invitations scroll past a pinned "with us!", and the line in the middle slides over to read "Build the park with us!", while the photo changes to match the words. The park photo is lit pink as it arrives and amber as it leaves, after their line "any time between Dawn and Dusk".
- **Style board.** `BUILD_STANDARD.md` asks each build to borrow one idea from `/style-board/`. That folder is not in this branch, so nothing is borrowed from it.

Reviewer's swap test:

- **Type: passes.** No other organization has this face. Setting it as loose tiles, used only for short lines, makes the display type itself the brand idea, and Bricolage Grotesque sits well beside it without competing.
- **Color: passes.** Every color is theirs, used flat, and charcoal really does work as grout: the grout-width gaps between the hero photo, the patch, and the lime tile are the same width as the column gap. It looks nothing like Day 8 or Day 9.
- **Layout: passes on the home page, partly on inner pages.** The hero L, the notched park sign, and the steps are specific and now sit on one grid. The inner pages fall back on one heading-left, list-right band (D5) and some half-empty patches (D6), which would move to another site unchanged. The near miss between head photos and steps (D4) undercuts the "everything on one grid" claim on those pages.
- **Imagery: passes.** People first, their own photos, square like tiles. The share card's crop is the one miss (D9).
- **Motion: passes.** Pressing tiles, assembling the couch, and docking "with us!" all come from their own work and words. See D11 and D13 for two small tunings.
- **Style board:** the folder isn't on this branch, so the builder's note is fair.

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

Reviewer's note on the two passes above: the alignment items check out at all five widths (see "Alignment re-check (reviewer)" near the top), and the slop items check out too. What the alignment pass didn't look at is how full each aligned box is. That is where the remaining weirdness is (D2, D3, D5, D6).

## Findings

| ID | Severity (high/med/low) | Area | Finding | Recommendation | Resolution |
| --- | --- | --- | --- | --- | --- |
| D1 | high | [Home What's on](https://elf-concretecouch.vercel.app/#whats-on), [Concrete Coyote](https://elf-concretecouch.vercel.app/concrete-coyote), [Volunteer](https://elf-concretecouch.vercel.app/volunteer), every program page (for example [Voluntopia](https://elf-concretecouch.vercel.app/programs/voluntopia)), all widths | Past events never hide after the build day. `site.js` sets `li.hidden = true` on rows whose `data-until` has passed, but `.rows li { display: grid }` overrides the browser's `[hidden] { display: none }`, so the rows stay on screen. With the clock set to Dec 14, 2026, the home page still lists "Thu, Dec 10" and "Sat, Dec 12" as What's on, and Voluntopia, Volunteer, and Concrete Coyote still show Dec 12 and 13. Only the Calendar hides them (its week groups use a different rule). The build task's "past dates never show" fails from Dec 11 on unless someone rebuilds every day. Second problem behind it: the home page renders only the first four events, so once hiding works the list goes empty by Dec 13. Evidence: `past-events-still-shown-dec14.jpg`. | Add `[hidden] { display: none !important; }` (or `.rows li[hidden] { display: none; }`) to `global.css`. On the home page and Concrete Coyote, render about twelve upcoming rows and let the script show the first four that are not past, with an empty-state line that links to the full calendar (the Calendar page already has one, `data-none`). Re-test with the browser clock moved forward. |  |
| D2 | medium | [Home, Let's create together!](https://elf-concretecouch.vercel.app/#donate), 1440 and 1280 | The pink donate patch is stretched to the photo's height (570 px at 1440), and `.actions { margin-top: auto }` pushes the button to its bottom. That leaves about 270 px of blank pink between "...camps, activities and other programs." and the Donate button. It reads as a missing paragraph, on the block that asks for money. At 1024 the gap is about 75 px, and from 768 down the patch is short and fine. Evidence: `home-1440-close-patch-gap.jpg`. | Keep the shared top and bottom, but group the words and the button. Either set the lede ("Every donor helps! Every donation counts!") at display size so it fills the top, or anchor all the copy and the button together to the bottom and let the pink above stand as a solid tile. Don't separate text and button by more than about 2.5rem. |  |
| D3 | medium | [Home, park](https://elf-concretecouch.vercel.app/#park), 900 px and up | Under the "Concrete Coyote" sign, the right half of the lime section is empty for 356 px at 1440 (sign bottom 4081, copy bottom 4437) and 404 px at 1024, while the copy runs down columns 1 to 6. This is the "copy floats beside a short image" problem the build task fixed in Junk, now in the next section down. Evidence: `home-1440-park-empty-column.jpg`. | Move the hours, address, and volunteer days (the two short paragraphs) and the actions into columns 8 to 12 under the sign, so the left keeps the tiles, "Community Park", and the lede. Both columns then end within a line of each other. |  |
| D4 | medium | Inner page heads, for example [Programs](https://elf-concretecouch.vercel.app/programs), [Volunteer](https://elf-concretecouch.vercel.app/volunteer), [Donate](https://elf-concretecouch.vercel.app/donate), [Projects](https://elf-concretecouch.vercel.app/projects), 900 px and up | Two verticals nearly meet just under every head photo. The head photo starts on column 8 (844 px at 1440), and the step that climbs into the head from the next band starts on column 9 (956 px). The photo edge and the step edge sit 112 px apart, one above the other, which reads as a near miss, the same kind of "weird" Haydn flagged. On the home page the same pairing (sign and close patch on column 8, steps on column 9) is far enough apart not to show. Evidence: `inner-1440-step-vs-photo-edge.jpg`. | Make them one line: let the head photo take columns 9 to 12 (and widen the head copy to 1 to 8), or, on inner pages only, start `.step--r` on the column 8 line. Check Programs, Volunteer, Donate, Contact, and Couchella after the change. |  |
| D5 | medium | Inner bands, 1440: [About](https://elf-concretecouch.vercel.app/about) (Our 7 Core Beliefs, Since 2003, Team), [Projects](https://elf-concretecouch.vercel.app/projects) (How We Build, Bring Concrete Couch to your event!), [Volunteer](https://elf-concretecouch.vercel.app/volunteer) (More ways to help), [Contact](https://elf-concretecouch.vercel.app/contact) (Reach us, Team), [Concrete Coyote](https://elf-concretecouch.vercel.app/concrete-coyote) (Want to book), [Couchella](https://elf-concretecouch.vercel.app/couchella) (FAQ), [Donate](https://elf-concretecouch.vercel.app/donate) (Other ways to give) | The main inner-page band is one template: a heading and a line in columns 1 to 7 (or 1 to 5), and a tall ruled list in the right columns. On long bands the left column is blank for most of the band. The worst is About's beliefs band, where the left column holds "Our 7 Core Beliefs" and one line, then about 1,000 px of blank pink beside the seven beliefs. It fails "no dead gaps in a column" and makes the inner pages feel like one document repeated, which is Day 9's D4 again. Evidence: `inner-1440-programs-projects-about-park.jpg`, `inner-1440-volunteer-donate-contact-couchella.jpg`. | Vary it and fill it. Make the left heading block `position: sticky` (below the header) on bands taller than the screen, so it travels with the list. Where a band has a photo in the folder (Volunteer, Projects, Contact), put it in the left column under the heading. Where a band is short, run the heading over the content at full width instead of beside it. |  |
| D6 | medium | [Programs](https://elf-concretecouch.vercel.app/programs) program wall, 900 px and up | The wall of program patches has text patches stretched to their row, so several are half empty: Voluntopia's lime patch has about 200 px of blank lime between its "Saturdays" chip and its link, Sustainability Skill Share's pink patch about 150 px, and First Saturday Citizen Science and Coyoetry the same. The wall is the page's main element, and the gaps make it look unfinished. Evidence: `programs-1440-patch-gaps.jpg`. | Let a text patch end where its text ends (`align-self: start`) and let the photo patch beside it set the row, or pair each short patch with a photo that is shorter. Alternatively, move the "details and dates" link up under the chips. |  |
| D7 | low | [About](https://elf-concretecouch.vercel.app/about) beliefs, 390 | On phones the beliefs keep the 7.4rem label column, so "one", "two", "three" in small tiles take a third of the width and each belief's body runs in a 225 px column (6 to 8 words a line, about 900 px for the first three). Evidence: `about-390-beliefs-column.jpg`. | Below 480 px, stack the number tile over the heading, as `.facts` already does. |  |
| D8 | low | [Couchella](https://elf-concretecouch.vercel.app/couchella) retrospective, all widths | The 2026 numbers ("29 performances", "$8000+ raised", "194 3 day passes", and six more) are a row of nine colored chips. It's a stat strip in pill form, which the brief rules out ("Never set numbers as a row of big figures"), and the chips are the same shape as the date chips, so they read as dates or tags. | Keep their words, but set them as one ruled list in two or three columns (the `.lines--two` style), or as one sentence. |  |
| D9 | low | Share image ([og.jpg](https://elf-concretecouch.vercel.app/og.jpg)) | The card is custom and on brand, but its crop cuts off the young woman's head: only her shoulder and arm are in frame, so the share card loses the genuine smile the hero leads with (science-led rule 1). Evidence: `og-share-image.jpg`. | Re-crop the photo in `scripts/og.mjs` (about 50% 25%) so her face is in, as the site hero does at `50% 30%`. |  |
| D10 | low | [Programs](https://elf-concretecouch.vercel.app/programs) and program pages | Time chips use three formats on one page: "9:00 AM to 12:00 PM" (Build the Coyote), "10:00 a.m. to 12:00 p.m." (Skill Share), and "10:00 A.M. to 1:00 P.M." (Citizen Science), while event rows use "5 PM" and "5:30 PM". These are schedule data, not a quote, so they can be made consistent. | Use the event rows' format everywhere ("9 AM to 12 PM", "5:30 PM"). Leave times inside quoted sentences as they are. |  |
| D11 | low | Fifteen ways, [home](https://elf-concretecouch.vercel.app/#ways), 1440, motion on | The photo changes run early. With "Dance" docked beside "with us!", the frame is half the stage photo and half the field trip photo (the field trip is for "Explore nature", the next line), so for a moment the picture matches neither line. Phones look right. Evidence: `home-1440-motion-frames-1.jpg` (frame y03150). | End each lay-over when its line reaches the "with us!" line: shift the `view-timeline-inset` on lines 4, 8, 10, and 13, or start the range at `cover 20%` instead of `cover 0%`. |  |
| D12 | low | Demo note, every page | The code link points to `https://github.com/rolln-ai/elf/tree/main/sites/concretecouch`, which is a 404 until the branch is merged (checked Dec 10). The build task asked for the main URL, but `BUILD_STANDARD.md` says to use the branch URL until the site is on main so the link never 404s. | Point `repoUrl` in `src/lib/demo-note.json` at the branch tree for now, or make sure the merge lands before anyone gets the preview link. |  |
| D13 | low | Junk couch, [home](https://elf-concretecouch.vercel.app/#projects), reduced motion and at rest | At rest the eighteen shards keep cream gaps between them, so the finished "couch" reads as a cracked photo rather than the whole mosaic couch the rationale promises for reduced motion. With motion on, the pile assembling is good. | Close the gaps at the end state (or make them charcoal grout lines that follow the tiles), so the couch is whole when it lands. If the cracks are meant as grout, say so in the rationale. |  |

AI-slop hits go in this table too. A banned pattern that defines the page (the first screen, a page's main element, or a system used everywhere) is high. One that shows up in a single section is medium.

## AI-slop audit

Checked on the running preview at 1440 and 390 by the reviewer. The builder's notes are in the last column.

| Banned pattern | Verdict (pass/hit) | Where | Builder's note |
| --- | --- | --- | --- |
| Generic purple, blue, or indigo gradients and glowing blobs | pass | Flat pink, lime, cream, butter, and charcoal. The only tints are the scroll-tied dawn and dusk washes on the park photo | No gradients anywhere |
| Glassmorphism as the default layout | pass | None | No blur or translucency |
| Stock landing skeleton (centered hero, three icon feature cards, CTA band) | pass | Left-set tile headline, L-shaped photo, patch set into its corner | Hero is an L-shaped photo patch on a grid. No icon cards |
| Emoji or checkmark bullet lists | pass | Prose lists use square bullets, lineups use ruled lines | None |
| Inter, or system fonts only, with no typographic point of view | pass | Their own block-letter face, set tile by tile, with Bricolage Grotesque | Concrete Couch's own face and Bricolage Grotesque |
| Gratuitous sparkles or stars, floating-orb backgrounds | pass | None | None |
| Stock marketing copy, em-dash-heavy prose, or invented copy | pass | No em dash or spaced en dash on any of the 32 pages, in alt text, or in meta. Headlines and body are theirs. Builder-written lines (alt text, meta, path headings on Donate) use serial commas | All copy is theirs. `pnpm build` fails on an em dash |
| Default shadcn or Tailwind looks | pass | Square patches on grout, no shadows, no rounded cards | No cards, no soft shadows |
| Fake testimonials or stats, abstract 3D illustrations | pass, with a note | No fake stats. Couchella's real 2026 numbers sit in a row of chips, which reads as a stat strip ([D8](#findings)) | None |
| Animation unrelated to the organization | pass | Pressed tiles, the couch assembling, the fifteen invitations, dawn to dusk. None could move to another site unchanged | Tiles pressed, shards to couch, "with us!", dawn to dusk |
| Uppercase, letter-spaced eyebrow labels | pass | None. The small crumb over inner page titles is sentence case | None |
| Numbered circles or rings | pass | About's beliefs are spelled-out numbers in tiles on a ruled list | None |
| Rows of equal-width text cards, paired pills in every section | pass, with a note | One solid button per block everywhere checked. Donate and Volunteer each have one pair of equal patches, which is fine for two paths. The Programs wall varies width, but several patches are half empty ([D6](#findings)) | See the slop pass |
| Ledes wrapped in quote marks | pass | None | None |
| Wordy pages | pass | Home is 432 words (442 counting the phone dock), and the purpose is clear from the headline in five seconds | Home is 432 words |

### The standing checks

| Check | Desktop | Phone | Note |
| --- | --- | --- | --- |
| Nothing generic or "AI future" left over | pass | pass | |
| Balance and modern type, no dead gaps in a column | fail | pass | D2, D3, D5, D6 on desktop. On phones the same blocks stack and the gaps go away, except About's narrow beliefs column (D7) |
| Every step in a process has its own visible heading | pass | pass | The project planning sheet's steps (Goals, Project, Group, Spaces, Timeline, Leaders, Budget, Next Steps) each have a label or heading |
| No drifting or auto-scrolling marquees | pass | pass | None. The fifteen lines move only with scroll |
| Generous spacing, especially header to first heading | pass | pass | 24 px of grout from header to headline on desktop. On phones the photo comes first, 10 px under the header, then the headline |
| Phone first screen not jammed, path cards stack below 1100 px | n/a | pass | Photo first with nothing over it, headline in four short tile lines, then the pink mission. Donate, Volunteer, and What's on are in the dock. Junk, What's on, and the close stack below 900 px |
| Captions, crossfades, and scroll-linked photos never overlap | pass, with a note | pass | Only one photo caption anywhere. The fifteen-ways photos lay over each other with a hard edge, but at 1440 they change a line early (D11) |
| Accent marks never recolor the type they decorate | pass | pass | No underline or scribble accents. Tile colors are fixed per letter and static with reduced motion |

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

Reviewer's notes:

- **Rule 1, confirmed on the home page.** The first screen at every width is the young woman's open, eyes-creased smile beside four kids sorting stones, and on phones the photo comes first with nothing over it. Most inner pages open on people too (Programs, Projects, Volunteer, Donate, Contact, About, Wall of Inspiration, Summer camps). A few open on places or things, which matches what the folder has: Concrete Coyote (a wheelbarrow kid, fine), Couchella (a dark stage), FAB LAB (a tool wall), Ivywild Bear (the sculpture), and the waiver, 404, and 410 (no photo). The Volunteer head photo is people raising a wall, backlit, with faces small. Acceptable. The share card is the one place the smile is lost (D9).
- **Rule 17, mostly met.** The words and the pinned photo agree on phones and once each change finishes at 1440, but each change starts a line early at 1440 (D11).
- **Rule 3** stays partly met, as the builder says. Their own "Give" is already in the closing link ("Give through the GIVE! campaign"). Nothing to change unless Concrete Couch wants it.
- Rules 2, 5, 8, 13, 14, and 15: agreed. Nothing was invented to satisfy a rule.

## Accessibility notes

- axe-core 4.11.1: 0 violations at any impact on 31 pages at 390 and 1440 ([evidence/axe.json](evidence/axe.json)).
- Lighthouse accessibility is 100 on the home page.
- Each tiled display line is one heading with its plain text available to assistive technology. The tiles are decoration.
- One `h1` per page, and no heading level is skipped.
- Focus rings are 3 px and take a color that contrasts with the ground they are on.
- The menu is a `<details>` element, so it works without script. The calendar filter is three radio buttons and CSS.
- Nothing is cut off or scrolls sideways at 320, 390, 768, 1024, or 1440 (`pnpm check:overflow`).
- Every photo has alt text written from what is in the picture. No person is named.

Reviewer's notes:

- **Keyboard and focus, confirmed.** The first Tab reaches "Skip to the main content". At 1440 the order is logo, the five nav links, Donate, More, then the hero's Donate, Volunteer, and What's on. Rings are a 3 px outline in cream on charcoal and near-black on light grounds. The menu opens from its `<details>` summary and closes on Escape and on a click outside, on both widths (`menu-1440-390.jpg`).
- **Headings, confirmed.** One H1 on every page, and no skipped level on any of the 32 pages. The accessibility tree reads the tiled lines as plain text: "We build community through creative projects." (H1), "Junk is just raw material waiting for an idea.", "Concrete Coyote Community Park", "What's on", and "Let's create together!".
- **Overflow inside containers, confirmed clean.** Beyond page-level sideways scroll, the probe looked for any element clipped inside an `overflow` container, any text running past its own block's right edge, and any tile word running past the container, at 1440, 390, and 320. It found none on any page. Long email addresses wrap, and the `.facts` rows stack on narrow phones.
- **Console:** no errors on any 200 page. The 404 and 410 pages log only their own status.
- **Contrast:** near-black type on pink, lime, cream, and butter, and cream on charcoal, are all above 8:1. The footer's preview note is `#d9d3cc` on near-black, about 12:1.
- **Reduced motion:** nothing pins and nothing moves, and the button hover tilt only runs with `no-preference`. The date chips keep their small static tilt, which is fine. The couch keeps its cracks at rest (D13).

## Motion and aliveness

- All motion is in one block inside `@media (prefers-reduced-motion: no-preference)` and `@supports ((animation-timeline: view()) and (timeline-scope: --x))`. Each `animation-timeline` is in its own `html ...` rule after the `animation` shorthand.
- With reduced motion, or in a browser without scroll timelines, nothing pins and nothing moves. Every tile is set, the couch is whole, and the five photos sit in a grid above the fifteen lines.
- Photos in the fifteen ways are laid over each other with a hard edge, so only one is ever fully showing. No captions overlap.
- Mid-scroll screenshots with motion on are in [evidence/](evidence/) (`home-1440-motion-*.jpg` and `home-390-motion-*.jpg`).

Reviewer's notes: it feels handmade and alive without being busy, and every movement comes from their work. On the mid-scroll frames (`home-1440-motion-frames-1.jpg`, `home-1440-motion-frames-2.jpg`, `home-390-motion-frames.jpg`): the headline and "What's on" tiles arrive loose and press flat as they enter; the pile of shards gathers into the couch while the junk block is pinned; at 1440 the fifteen lines slide over to dock beside a pinned "with us!", so each one reads "Dance with us!", "Explore nature with us!"; on phones the photo and "with us!" pin at the top and the lines pass under them; the park photo goes pink on the way in and amber on the way out. No caption overlaps, no text sits over a face on phones, and nothing is left out of place at rest. Two things to tune: the photo changes beside the fifteen lines run a line early at 1440 (D11), and the junk section's pin leaves a screen of plain cream right after the hero (frame y00450) before the headline and pile come into view. That second one is a small cost of the pin, not a finding.

SEO and share, as they show in the design: unique titles on every page (`/events` 301s to `/calendar`, one hop, as the URL map says). Descriptions, `noindex, nofollow` meta, and `X-Robots-Tag: noindex, nofollow` on every page. Canonical URLs and the sitemap point at `concretecouch.elf.rolln.ai`, which is right once its DNS resolves. NGO JSON-LD matches the visible mission and contact details. One share card for every page, 1200 x 630, custom and on brand, with alt text (D9 for its crop).

## Fixes made

See "Alignment pass" and "Slop pass" above for the builder's fixes. Fixes for the review thread's findings go here.

## Remaining / deferred

- Sponsor logos are not on the site until Concrete Couch confirms the list and spellings (HANDOFF, "Open questions").
- News and video links for the Wall of Inspiration and Focus on the Creek were not in the crawl. Both pages link to the current site for them.
- Some calendar dates have no time in the source, so their rows show the place only.
- The security review has not run.
