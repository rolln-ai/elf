# Carousel of Happiness: design review

- **What:** an independent design red team of https://carousel.elf.rolln.ai/, measured against the concept it grew from (https://elf-carousel-concepts.vercel.app/concepts/gpt/, "Never carved before") and Haydn's note: "Can you just build out the gpt one."
- **When:** December 29, 2026 (a Tuesday inside the winter break, so the hours line should read "Open today").
- **Who:** Claude Opus 5.5 (`claude-opus-5-5`), in Claude Code. The reviewer didn't build the site.
- **What was reviewed:** the production build from the evening of December 29. The custom domain answered this machine with a 403 Vercel Security Checkpoint, so a frozen copy of the deployed output was served locally with the same Content-Security-Policy. It was confirmed byte for byte against the production deployment (home, Visit, and Pig) and against https://elf-carousel.vercel.app/ (home). Later local edits were not reviewed.
- **How:** Playwright screenshots, opened and looked at.
  - **Pages (38):** home, Visit, Story, Animals, 10 animal pages (Pig, Navajo Pony, Giraffe, Lynx, Swans, Frog, Rooster, Gorilla, Bear Bench, and Sheep), Somewhere Else, History exhibit, Party, Group visits, Memorial services, Join, Volunteer, Donate (`/getinvolved/`, which is also the "get involved" page), Adopt a painting, Mayor, Coloring pages, Podcast, Board, Contact, Through the year, News, 4 posts (Lakeview Fire, The Beehive, Meet Wolf and Owl, and A Cozy Season Party), In the news, Privacy, `/gone/`, and the 404.
  - **Sizes:** every page above at 1440x900, 1280x720, 820x1180, and 390x844, first screen and full page, in Chromium. Home, Visit, Pig, Animals, Join, Coloring pages, and Donate again in WebKit. Headlines close up at 2x. The phone header also at 360 and 430 px wide.
  - **Measured on every page and size:** sideways overflow, broken images, console errors, words in `<main>`, and every distinct text size in `<main>`. Result: no overflow, no broken images, and no errors apart from the 404 page's own status.
  - **Used:** the menu at all sizes, keyboard only (Tab order, focus ring, skip link, and nothing hidden under the sticky header on a phone), the hours display at seven emulated Denver times (inside and after the winter break, before opening, after closing, on closed days, and New Year's Eve), JavaScript off, reduced motion, text enlarged to 150% and 200% with browser zoom left at 100%, and browser zoom at 200%.
  - **Motion:** the carve animation frozen at ten moments from 0 to 4.6 seconds on the home page (1440 and 390), the Pig, and Visit, and the gallop on the Pig.
  - **Facts:** compared with the crawl in `docs/crawl/` page by page for Home, Visit, Story, Animals, Party, Group visits, Memorial services, Join, Donate, Adopt, Volunteer, Through the year, Coloring pages, Podcast, Lakeview Fire, and the carving diary.
- **Not tested:** a physical phone or tablet, a screen reader, Firefox, Lighthouse or a slow network, print, and the 23 animal pages and 10 posts not listed above (they share the templates checked). Nothing on carouselofhappiness.org was opened, so the store, donation, booking, membership, and volunteer forms, and the coloring and annual report PDFs, were checked only by address against the crawl's media list. Contrast in the painted headlines was judged by eye, not measured.

## Verdict

**Yes, with fixes. This is the most specific site in the series so far, and it still feels like the concept.** One typeface, a warm wood ground, real carved animals on brass poles, and a headline that peels from bare wood to paint all belong to this carousel and nowhere else. Nobody could swap the photos and pass it off as another day. The facts are careful: nearly every line checked traces to the Carousel's own pages, and the hours logic was right at every time tried.

**It isn't finished, for three reasons:**

1. **The first screen has two layout faults.** On tablets and most laptops the red sprigs sit on top of the headline's letters. On phones the menu splits into two uneven rows, with "Story" and "Visit" jammed against the name.
2. **Enlarged text breaks the home page.** At Chrome's "Very large" setting (150%) the intro paragraph rides up over the word "carved". At 200% the menu words break mid-word.
3. **People are almost absent.** Every first screen except Board shows a carving, so the volunteers, riders, and families the site asks people to join never lead a page.

Below that are smaller things: one summer sentence that contradicts the hours table, thin animal pages that miss the Pig's mayoralty, and a few equal-width text grids.

## What was done about it

Fixed by the builder (Claude Opus 5.6) on December 29, 2026. The findings below are the reviewer's, unchanged.

| Finding | Now |
| --- | --- |
| D1 | **Fixed.** The sprigs sit beside the first line, in clear space, and are hidden at 950 px and below |
| D2 | **Fixed.** Name and Donate on the first row, four links on the second, 104 px tall |
| D3 | **Fixed.** The home page's top is a real grid. At 150% and 200% text nothing covers the headline, and menu words stay whole. `check-browser.mjs` now tests this |
| D4 | **Fixed.** "Plan your visit" is a solid button, and the plain sentence is larger. The panorama stays where it was, at the end of the story |
| D5 | **Partly.** Volunteer and Group visits now open with people. Party keeps the Pig, because the photo suggested for it carries a photographer's mark, and we don't know yet if a new site may use it |
| D6 | **Fixed.** Larger paint and a fine ink edge on phones. The lightest paint is 3.31:1 on the wood |
| D7 | **Fixed.** Visit shows pictures for the gears and the history exhibit. Donate and Adopt use plain lists. Story Catcher has no picture, because the only one is 300 px wide |
| D8 | **Fixed.** Removed, and listed in [suggested-edits.md](suggested-edits.md) |
| D9 | **Fixed.** Pig, Giraffe, Moose, Zebra, and Peacock have a photo, and the three mayors have their terms. Every animal has its own share picture |
| D10, D11, D12, D13, D15, D16, D17, D18 | **Fixed** |
| D14 | **Fixed.** Events says "Four events to plan around." The puppet theater line follows the Carousel's words |
| D19 | **Left on purpose.** The GitHub link works once this is merged, and the address isn't shared before then |

**Style board:** none of the `style-board/` references was used. The motion comes from the Carousel's own story, wood turning to paint, with a masked headline as the technique.

## High

### D1. The sprigs cover letters in the home headline

- **Where:** `/`, `.home h1 b`. Worst at 820x1180, where the left sprig covers the "c" of "carved" and the right one covers the "e." of "before." Also touching the letters at 1440x900 and 1280x720, in both Chromium and WebKit.
- **What's wrong:** the sprigs are absolutely placed at the top corners of the whole `<h1>` (`top:0; height:50%; width:10%`), so as the lines reflow they land on the second line's first and last letters. In the concept they flanked the first line, "Scott had never", in clear space.
- **Why it matters:** this is the first thing anyone reads, and the brief's test for the motion is that the headline stays readable at every moment. The animation passes that test; the ornament doesn't.
- **Fix:** put the sprigs back beside the first line, as in the concept. Wrap line one as `<span class="line1"><b aria-hidden="true"></b><span class="paint" …>Scott had never</span><b aria-hidden="true"></b></span>`, then `.home h1 .line1{display:flex;justify-content:center;align-items:center;gap:.25em;width:100%}` and `.home h1 b{position:static;flex:none;width:.85em;height:.7em}`. Keep `display:none` on them at 950 px and below, where line one already fills the width. Check by eye at 1440, 1280, 1100, and 951.

### D2. The phone menu splits into two uneven rows

- **Where:** the header on every page, at 700 px and below (checked at 360, 390, and 430).
- **What's wrong:** row one is the name, then "Story" and "Visit" with only 4 px between them. Row two is "Animals", "Volunteer", and "Donate" spread with `space-between`. It reads as a layout mistake. The header is sticky and 120 px tall, 14% of a 390x844 screen on every page.
- **Why it matters:** it's on every page's first phone screen, and it's how phone visitors reach Visit and Donate.
- **Fix:** name and Donate on row one, the four other links evenly on row two. In the 700 px block: `header nav .brand{flex:1 0 calc(100% - 120px)}`, `header nav .button{order:1}`, `header nav a:not(.brand,.button){order:2;flex:1 0 auto}`. Drop the badge to 40 px and `--nav` to about 104px. Check at 320 px, where the existing 359 px rules apply.

### D3. Enlarged text pushes the home intro over the headline and breaks menu words

- **Where:** `/` at 951 px and wider (`.intro` and `.today` are `position:absolute`), and the header on every page.
- **What's wrong:** with text at 150% (Chrome's "Very large" setting), the intro paragraph at 1280x720 starts above the bottom of the headline and sits on "carved". At 200% it covers the headline at 1440 too. At 200% the menu items break mid-word ("Stor/y", "Visi/t", "Donat/e") because `body{overflow-wrap:anywhere}` reaches them, and the links spill below the header rule. On a phone at 200% the sticky header grows to about 215 px.
- **Why it matters:** older visitors are a real part of this audience, and they raise text size. Text resize is in the review checklist (WCAG 1.4.4).
- **Fix:** take the intro and hours out of absolute positioning. Above 950 px: `.home{display:grid;grid-template-columns:1fr 2fr 1fr;align-items:end}`, with the `<h1>` across all three columns, the bear in the middle column (keep its negative top margin), `.intro` in column 1, and `.today` in column 3, all on the same row. Add `header nav a{overflow-wrap:normal;white-space:nowrap}` and `header nav{height:auto;min-height:var(--nav);flex-wrap:wrap}`. Recheck at 150% and 200% text at 1280 and 390.

## Medium

### D4. The first screen never shows a carousel, and its main task has no button

- **Where:** `/`, first screen at every size.
- **What's wrong:** five-second test: a first-time visitor sees a carved bear and "Scott had never carved before." The bear isn't a riding animal and has no pole. The word "carousel" appears only in the body-size sentence and the site name, so a quick look can read as a woodcarver's site. Both actions on the first screen ("Read Scott's story" and "Plan your visit") are text links. The only solid button is Donate in the header.
- **Why it matters:** the standard asks that the purpose be clear in five seconds and that the top action be obvious. Visiting is what most people come to do.
- **Fix:** keep the bear and the headline, which are the concept Haydn chose. Then:
  - Make "Plan your visit" the solid button under the hours (`class="button"`), and leave "Read Scott's story" as the text link.
  - Set the plain sentence at `--sub` above 950 px, so "a nonprofit carousel of hand-carved animals in Nederland, Colorado. Rides are $3." holds its own beside a 131 px headline.
  - Optional: let the panorama follow the cover directly, before "The music box", so the carousel itself is the second thing seen.

### D5. People never lead a page

- **Where:** every first screen except `/board/`. Clearest on `/volunteer/`, `/party/`, `/group-visits/`, and `/join/`.
- **What's wrong:** `docs/science-led-design.md` rule 1 asks first screens to show identifiable people with real smiles. Here every cover is a carved animal on a pole. Volunteer opens with a donkey, and the parade photo waits below. The best people photo in the set, `photos/rider` (a silver-haired rider laughing at the pole), appears only halfway down `/events/`.
- **Why it matters:** the pages that ask people to join in are the ones where faces persuade most. The animals already carry the home page, Story, and all 33 animal pages.
- **Fix:** use the Cover's existing `photo` prop on the pages about people:
  - `/volunteer/`: `photo="parade"`, or add `volunteers-repairing` to `scripts/photos.mjs` and use it. Keep the donkey for the Grease Monkeys section.
  - `/party/`: `photo="rider"`.
  - `/group-visits/`: `photo="ramp"`.
  - `/join/`: keep the Lion, since the levels below are animals.
  - Leave Memorial services without people.
  - Note the rule as met on those pages in the build thread's science-led table.

### D6. Painted headlines are muddy at phone size

- **Where:** every `.paint` heading at 700 px and below. Clearest on the home headline at 390 (about 45 px) and on "Visit the carousel".
- **What's wrong:** at display size the coyote's ribbons and the grain read as paint. At 40 to 48 px, each letter holds three or four bands of color, and the tan and brown bands ("had", "carved", and "Visit") sit close to the wood ground. The bare-wood frame at the start of the animation is easier to read than the painted end.
- **Why it matters:** the headline is the brand's one big idea, and on phones it looks smudged instead of painted.
- **Fix:** at 700 px and below, enlarge the paint so each word gets one or two colors: `.paint{background-size:auto 320%}`. Add `-webkit-text-stroke:.6px var(--ink)` to firm the edges. Then measure the lightest pixel in each letter against `#f0c18f` and keep 3:1, as the concept's README did for desktop.

### D7. Equal-width text grids on Visit, Donate, and Adopt

- **Where:** `/visit-the-carousel/` "More to do inside" (two rows of three), `/getinvolved/` "Other ways to give" (two rows of three) and "What a gift does" (four equal cells), and `/getinvolved/adopt-an-animal/` "Adopt for good" (three).
- **What's wrong:** these are the banned "rows of equal-width text cards" in all but borders: a bold heading, a short paragraph, and an arrow link, repeated in a grid. Everywhere else the site lays text beside a picture.
- **Why it matters:** they are the only places where the site looks like a template, and the six giving routes are hard to compare when scattered across a grid.
- **Fix:**
  - Visit: give the three things people can see a picture each, as a `.grid beside` row: the gears window with `photos/gears`, Story Catcher with `story-booth.webp` (add it to the photo script), and the History exhibit with `photos/ex-looff-first`. Fold the Puppet theater, Wonder Box, and Gift shop into one plain paragraph.
  - Donate: make "Other ways to give" a single-column `dl` at the 34em measure, one line each: name, then sentence, then link.
  - Donate "What a gift does": keep the large red amounts, in two columns, not four.
  - Adopt: list the three items the same way as the Donate list.

### D8. A summer sentence contradicts the hours table

- **Where:** `/visit-the-carousel/`, under Rides: "The carousel is generally open 7 days a week from Memorial Day through Labor Day."
- **What's wrong:** it is the Carousel's own sentence, but in December it sits beside a table that says Tuesday and Wednesday are closed. The crawl's next clause, "and open on weekends through the fall, winter, and early spring", was dropped, and it also disagrees with the table (Monday and Thursday are open).
- **Why it matters:** a family planning a drive up from Denver gets two answers.
- **Fix:** remove the sentence and keep "To check before a long drive, call 303-258-3457." Add the contradiction to `docs/suggested-edits.md` so the Carousel can say which is right.

### D9. Animal pages are thin and miss what makes some animals famous

- **Where:** all 33 `/about/animals/<animal>/` pages. Checked: Pig, Giraffe, Peacock, Lynx, and others.
- **What's wrong:**
  - Every page is the same: painted name, the description, "Come for a ride", and two neighbors.
  - The Pig page never says the Pig is the sitting Mayor (May 2025 to May 2027), and the Giraffe and Moose pages skip their terms.
  - Photos already in the build (`photos/pig-mayor`, `photos/giraffe-mayor`, `photos/moose-close-up`, and `photos/zebra-on-carousel`) aren't used there.
  - The Peacock shows the cut-out that lost its crest, though `peacock-close-up.webp` shows it whole (photos.md flags this).
  - All 33 share the bear as their share image, though the concept promised each animal "a shareable portrait".
- **Why it matters:** these are the pages people will share, and the Mayor is the funniest true thing the Carousel has.
- **Fix:** add optional `photo`, `photoAlt`, and `note` fields to `animals.json`. Render them as one `.grid beside` row under the cover:
  - **Pig:** `pig-mayor`, with "Mayor of the Carousel, May 2025 to May 2027. [Read the campaign](/mayor-of-the-carousel/)".
  - **Giraffe:** `giraffe-mayor`, with "Mayor, 2023 to 2025."
  - **Moose:** `moose-close-up`, with "Mayor, 2021 to 2023."
  - **Zebra:** `zebra-on-carousel`.
  - **Peacock:** `peacock-close-up` (add it to `scripts/photos.mjs`).
  - Generate a 1200x630 share image per animal from its cut-out on the wood ground, in the same build step.

## Low

### D10. "before." never gets its own delay or paint position

- **Where:** `/`, `src/styles/site.css`, the `.home h1 span:last-child` rules.
- **What's wrong:** the two sprig `<b>` elements come after the spans, so `span:last-child` matches nothing. Frozen frames show the animations ending at 1.15 s, 1.27 s, and 1.15 s, not the intended 1.15, 1.27, and 1.39. The `60% 82%` paint crop meant for "before." isn't applied either.
- **Fix:** use `.home h1 span:nth-of-type(3)`, or `.home h1 .line2 span:last-child` once D1 adds the wrappers.

### D11. Six text sizes on desktop, two of them nearly equal

- **Where:** site-wide at 1440: 18, 21.4, 29.5, 62.4, 106.6 (inner titles), and 131 px (home). The CSS comment says five.
- **Why it matters:** Haydn asks for about four. Phones already use four (18, 24, 40, and 48). On desktop, 18 and 21.4 are close enough to look accidental.
- **Fix:** let `--small` follow `--body` above 950 px (`--small: var(--body)` in a `min-width:951px` block), and fix the comment.

### D12. Coloring sheets look like faint pencil on wood

- **Where:** `/coloring-pages/`.
- **What's wrong:** `.sheets img{background:#fff;mix-blend-mode:multiply}` multiplies the white away, so the thin line drawings sit straight on the tan grain and read as faint.
- **Fix:** remove `mix-blend-mode:multiply`, so each sheet shows as a white page.

### D13. A post points to a podcast with no link

- **Where:** `/a-cozy-season-party/`, first line: "Don't want to read it? Listen to the Podcast!"
- **Fix:** link "Listen to the Podcast!" to `/carousel-podcast/`. Keep the words as written, and note the link in `docs/suggested-edits.md`.

### D14. Two lines are invented

- **Where:**
  - `/events/`: "Four days worth planning around." It is our line, and it also lacks the apostrophe in "days' worth".
  - `/visit-the-carousel/`: "Kids run the show." The Carousel says the puppet theater is for creative play with gently used animal puppets.
- **Fix:** Events: "Four days to plan around." Visit: "Upstairs, in the front of a restored band organ, with gently used animal puppets for creative play."

### D15. Two spans for the carving years

- **Where:** `/about/animals/` says Scott carved them "between 1986 and 2006". Home and Story say 26 years.
- **What's wrong:** both come from the Carousel's own pages (Adopt and Story), but side by side they disagree.
- **Fix:** on Animals, write "Scott Harrison carved them all from basswood, starting in 1986." List the conflict in `docs/suggested-edits.md`.

### D16. Beams and hanging animals float

- **Where:** `/about/animals/` "Watching from the rafters", and the raccoon on the `/carousel-blog/` cover.
- **What's wrong:** the raccoon and skunk beams end in straight cuts in mid-air. The orangutan and lemur hang from nothing. `docs/photos.md` asks to run the beams to an edge and to hang the hanging figures from something.
- **Fix:** on the News cover, run the raccoon off the right edge (`.stand img{object-position:100% 50%;margin-right:calc(-1*var(--gutter))}`). In the rafters row, put the four on a 6 px red rail along the top, and hang the orangutan and lemur from it.

### D17. The memorial page uses the party treatment

- **Where:** `/memorial-services/`.
- **What's wrong:** "A silent spin" peels from wood to rainbow ribbon paint, exactly like "Hold a party".
- **Fix:** pass `still`, which the Cover already supports, and paint the heading with a single quiet fill (for example `paint="heron"`, the page's own animal).

### D18. Four solid buttons in one block on Join

- **Where:** `/join/`, the levels.
- **Fix:** make the four "Join as …" links text actions (`class="action"`). The header's Donate stays the only solid red on the page. Don't single out a level until the Carousel says which one to recommend (science-led rule 14).

### D19. The GitHub link in the footer is dead until merge

- **Where:** every page's footer: `https://github.com/rolln-ai/elf/tree/main/sites/carousel`.
- **What's wrong:** `sites/carousel` isn't on `main` yet. `BUILD_STANDARD.md` says to use the branch tree URL until it is.
- **Fix:** point `site.json` `demo.repo` at `https://github.com/rolln-ai/elf/tree/t3/day-29-carousel/sites/carousel` until the merge, then switch back.

## AI-slop audit

| Banned pattern | Result |
| --- | --- |
| Purple, blue, or indigo gradients and glowing blobs | None. The only gradient is the brass shine on the poles, which is a material, not a mood |
| Glassmorphism | None |
| Centered hero, three icon cards, then a CTA band | None. The home page is a cover, a four-step story, animals, a diary quote, Visit, and a Volunteer and Donate pair |
| Emoji or checkmark bullets | None. Party and Join use small red dots |
| Inter or system fonts only | None. Bitter, one variable face |
| Sparkles, stars, or floating orbs | None. The sprigs are leaves (see D1 for placement) |
| Stock marketing words and em dashes | None in our copy. The only spaced en dashes are inside the Carousel's own verbatim text |
| shadcn or Tailwind card look | None. No rounded cards and no shadows |
| Fake testimonials or stats | None. Every number checked is the Carousel's |
| Animation unrelated to the organization | None. Carving to paint, and a gallop on a brass pole, belong only here |
| Uppercase, letter-spaced eyebrows | None. The small labels on Through the year ("Memorial Day", "August") are sentence case and only on that page |
| Numbered 01 to 04 circles | None |
| Rows of equal-width text cards, or paired pills in every section | Present in one section each on Visit, Donate, and Adopt. Medium, D7 |
| Ledes wrapped in quote marks | Not as ledes. The home diary quote and the Somewhere Else line are attributed quotations from Scott, set as quotes. Fine |
| Wordy pages | No. The home page has 404 words in `<main>`, under the 450 limit |

**Swap test:** the bear, the carved-to-painted headline, the animals on poles, the gallop, and the carving diary couldn't move to another nonprofit. The wood ground and the inner-page skeleton could move to another museum or maker, but they're carried by the Carousel's own animals on every page. The equal grids in D7 could move anywhere.

## Brand rationale

- **The one idea:** Scott Harrison had never carved before, so every headline begins as bare basswood and is painted in front of you, the way each animal was. That is the Carousel's own story, told in type.
- **Type:** Bitter, a single slab serif. Its thick serifs hold the wood grain and the paint, and it stays plain and readable in body text. Phones use four sizes. So does the desktop, plus the larger home headline.
- **Color:** the ground is sampled from the bear's forehead (`#F0C18F`), with dark ink and the letter red from the Carousel's lettering logo for giving. The animals bring every other color, as the brief asked.
- **Layout:** a picture-book spread. Each inner page opens with its name painted on, one sentence, and one animal standing on the rule. Text sits beside photographs, never on top of a face.
- **Motion:** the carve (about a second, once, readable throughout, and removed with reduced motion), the brass pole, and two gallops that stop. Animals rise on their poles when pointed at or focused.
- **Style board:** this review didn't find a named borrowing from `style-board/` in the build docs. The build thread should name one in its own rationale, or say none fit.

## What's good, and shouldn't change

- **The carve.** It stays readable at every frozen frame from 0 to 4.6 seconds. It hides the moving copy from screen readers, and it doesn't run with reduced motion or with JavaScript off.
- **The hours.** Correct at every Denver time tried, including the end of the winter break and New Year's Eve. The winter line hides itself after January 3, and the regular week stays readable with JavaScript off.
- **The carving diary on Somewhere Else.** Scott's notes and shed photos, kept in his voice with his typos, are the best page in the series for showing a person behind the work.
- **The animals on brass poles,** the red platform rail, and the rise when an animal is pointed at or focused.
- **Facts.** Apart from D8, D14, and D15, nothing invented or wrong turned up. That includes prices, party and memorial terms, membership perks, the fire, Saltair, and the history exhibit captions.
- **Keyboard use.** A 3 px ink ring on every link and button, a working skip link, a sensible order, and nothing hidden under the sticky header.
- **One typeface, generous spacing,** and quiet inner pages for plain things like Contact, Privacy, and Board.
- **The Mayor page,** with the Pig's own campaign promise.
- **The calm 404 and `/gone/` pages,** which point to Home and Visit.
