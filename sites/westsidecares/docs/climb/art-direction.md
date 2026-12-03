# The climb: art direction

**Final decision (Wednesday, Dec 2, 2026): there is no climb.** Haydn, after seeing the v4 work: "Lets get rid of the scrolling animation thing, its really distracting." Every scroll animation is gone from the site. The home page's hero and green mountain band are back to the static design he liked before the climb work, as of commit `9d5dca4`. The spacing and accessibility work from v3 and v4 stays. The v4, v3 and v1/v2 sections below are kept as history. None of them is in the build.

## Final state

### Removed

- **The v4 range:** the two parallax ridges behind the band, the trail drawn up its face, the footer's ridge edge and the home-only green footer. Deleted `src/components/RangeEnd.astro`, `src/lib/range.ts` and the `--range-far` and `--range-mid` tokens.
- **The `page-end` wrapper and `end` slot** in `src/layouts/Base.astro`. They existed only for the climb, so `Base.astro` is back to its `9d5dca4` version.
- **The hero portraits' "settle".** The two shorter portraits used to rise their last 16 px as the row scrolled in. It was part of the original build, not the climb, but it was a scroll-driven animation, so it went too. Its resting position is the same as the static layout.
- **The climb's scripts:** `scripts/trail-capture.mjs`, `trail-check.mjs` and `trail-perf.mjs`.
- **Everything from v1 to v3b was already gone:** walkers, cairn, signposts, the dot, footsteps, pines, contours, `Stage.astro`, `Summit.astro`, `src/lib/trail.ts`, `src/lib/climb.ts` and `src/scripts/climb.ts`.

A grep of `src/`, `public/` and the built site finds no walker, cairn, signpost, trail, summit, stage, footstep, pine, contour, climb or range code, and no `animation-timeline`, `view-timeline` or `animation-range`. The only matches are the word "trails" in three 2019 news posts and the fonts' `ascent-override`. Scrolling the whole home page in Chromium runs no animation at 1440. At 390 the only motion is the phone dock's existing 0.2 s slide-in when the doors scroll away (design review B1). That runs on the document clock, not a scroll timeline.

### Restored

- `src/components/MountainBand.astro` is checked out from `9d5dca4`, byte for byte. That brings back the band's original traced ridge mask (straight segments between the traced points, as before), its grain, gradient and light sweep, the status sentence, the hours rail and the hours panel.
- The hero markup was never changed by the climb work. The band again sits one `--section` gap under the portrait caption, as in `9d5dca4`.
- Checked against the pre-climb capture committed at `9d5dca4` (`docs/design-review-evidence/home-1440-full-after.jpg`, `home-390-full-after.jpg`): the hero and band match. The only differences on the page are the spacing work below.

### Kept

- **Neighbors:** the 12-column grid. The three statements are rows in columns 1 to 6, and Kristy Milligan's remark is a real pull quote in columns 8 to 12. From 1100 px the remark centers on the statements and sets at up to 44 px. From 900 px, where the two sit side by side, the last statement has no rule under it. Below 900 the remark stacks 32 px under the statements (`--gap-block`). Its attribution breaks only between the name and the date: two lines at 320, one from 390.
- **Get Help at 700 to 899 px:** the Service Area's words and its map sit side by side (`minmax(0, 1fr) 320px`).
- **Spacing:** one scale (`--section` 128/92/56 px at 1440/1024/390, `--gap-block`, `--gap-head`, `--gap-text`). Get Help and Give Help go two-column from 900 px. The sign-up link sits beside the history. There is one section gap above the footer, not two.
- **After the spacing review** ([design-review-v4.md](design-review-v4.md), last section): the 768 blank, the stacked quote's gap, the attribution at 320 and the 900 px rule were fixed.
- **Accessibility:** the hero portrait row is focusable and labelled, the preview banner is `<aside aria-label="Preview notice">`, and the home Service Area block is a `<section>`. axe reports 0 violations.

---

# History: v4 (removed)

## v4. The range

- Thread: Day 2, design and build, on Claude Opus 5.5. Written Wednesday, Dec 2, 2026 (America/Denver), and revised the same day after the review failed the first build (`8ea0617`). This section describes the revised build. What the review changed is in v4.10. Not deployed: it waits for the next review.
- Brief, from Haydn, on v3b (t74u): "These added animations are terrible slop. Make them better." Earlier (t73u) he called the signposts "super cheesy" and asked for "a fun scroller that goes with you". He likes the band from the header down through the green mountains.
- The manager's fallback, which v4 starts from: one fine trail line that draws with scroll, and gentle layered-ridge parallax. Add only what clearly improves it.
- Files: `src/lib/range.ts` (every shape), `src/components/MountainBand.astro` (the ranges behind the band, the trail over it, the band's smooth mask), `src/components/RangeEnd.astro` (the closing ridge), `--range-far` and `--range-mid` in `src/styles/global.css`, two lines in `src/pages/index.astro`.

### v4.1 Concept

**The logo's mountain, three times over, and one path up it.**

Where the hero ends, the green band rises as before, its top edge the logo's ridgeline. Behind it two more ranges stand in paler greens, the way a printed landscape steps back into haze. The middle range is the same ridge mirrored, so its peak sits to the right of the band's. The far range is the same ridge again, wider and higher, its peak between the two, like the big mountain behind the foothills. While the band passes, the ranges behind drift a few pixels against it. That small difference in speed is the only depth cue.

On screens 1100 px and wider, one fine paper-white line draws itself up the band's face as you scroll. It runs a long traverse, a hairpin, a shorter traverse, a second hairpin, and a last short pitch, and ends just under the summit. It finishes while the band is in the middle of the screen, and then it stays. Narrower screens have the ranges alone (v4.5).

The footer stands on the same ridge, in the far range's pale green. The page ends where it began, on that shape, with nothing moving.

Nothing else on the page moves.

### v4.2 What was removed, and why

| Removed | Why |
| --- | --- |
| The crimson dot, its stucco ring and the ring pulse at the summit | A marker riding the page is a widget, not part of the picture. Crimson is the giving color. The pulse was decoration announcing itself |
| Footsteps (tick marks) and the dotted route ahead | Read as a dashed border in any still frame. Two line styles where one will do |
| Pine clumps, the tree line, contour lines | Triangles on a hairline read as clip-art or chart ticks (review v3, item 6). Contours added a third drawing style |
| The N-shaped climbs across each section gap and the margin legs | The diagonals cut across the reading order five times. On desktop the legs framed the page like a scroll indicator |
| The heading rules that drew in as the dot passed | Motion on content the reader is trying to read |
| The rising-marker logic (`--trail-h0`, `--trail-step`, `--trail-cross`, the stepped resting lines, the 360 px give-back) | It only existed to move the dot |
| The green summit strip above the footer with the paper route | Replaced by the footer's own ridge edge |
| `Stage.astro`, `Summit.astro`, `src/lib/trail.ts`, the generated keyframes in the page head, every `--trail-*` and `--summit-h` token, the `overflow-x: clip` the moving pieces needed | Nothing uses them |
| (After the review) the stretched trail, the closing ink trail, the trail on screens under 1100 px | See v4.10 |

A grep of `src/` and the built home page finds no `trail__`, `summit__`, `stage--`, walker, cairn, signpost, pine or contour code. The v1/v2 walkers, cairn and signposts were already gone in v3 and stay gone.

### v4.3 The drawing

| Layer | Shape | Color (lightness L*) | Size at 1440 |
| --- | --- | --- | --- |
| Far range | Logo ridge stretched 1.3 times about its summit, peak at 52% of the width, lifted 92 units | Sage 46% into stucco, `#c8d1ae` (82.3) | Peak 57 px above the band's top |
| Middle range | Logo ridge mirrored, peak at 69%, 85% height, lifted 24 units | Sage, `#93ab6e` (66.9) | Shows only right of the band's summit |
| Front | The band itself, its mask now the smooth ridge | The band's own greens, unchanged (47 to 52 as rendered) | 140 px ridge box, as before |
| Trail (1100 px and up) | Three bowed legs and two hairpins, drawn at true proportions | Paper at 72%, 1.25 px, round caps and joins | Legs 420, 260 and 162 px; 433 px across with the turns; turn radius 13 px; ends 6 px under the summit |
| Closing ridge | The front ridge, as the footer's top edge | The far range's green, which the footer takes on this page | 80 px |

- The page's tones step down from stucco: 95.3, far 82.3, middle 66.9, band about 47 as rendered. Steps of 13, 15 and 20. The review asked for the far range at 38%. I measured that at 84.4, which left the first step the smallest (11, 17.5, 20), so I took it to 46%. Footer text on it is 10.1:1 (ink) and 5.45:1 (secondary ink).
- All three ridges come from the logo's traced points through one Catmull-Rom curve, so the band's top edge has no facets. The ranges behind are resampled every 20 units.
- Flat fills only. No gradients, glows, outlines or blur are added. The band keeps its existing grain and light sweep.
- **The trail is never stretched.** It has its own box with a fixed aspect (`preserveAspectRatio="xMidYMin meet"`), sized from `--bw: clamp(200px, 30vw, 420px)`, which is the first leg's width on screen. The box is anchored so the path ends 6 px under the summit (37.2% across the band, 5% down its ridge box). From 1100 to 1440 px the whole drawing scales evenly with the screen: 330 px wide at 1100, 420 px from 1400.
- **The shape.** It comes up from the left, under the gentle shoulder, where the crest is shallow. The legs shorten as they climb (about 100%, 62% and 38% of the first). They climb more steeply as they go: about 4°, then 6°, then 11°. Each leg bows 6 to 7 px at 1440 (5 to 6 px at 1100). The bottom leg bows up, away from the band's words; the upper two bow down, away from the crest. The turns are hairpins of radius 13 units, 10.2 px at 1100 and 13 px at 1440. Each turn leaves a leg along that leg's own end tangent, so nothing kinks. The last pitch runs straight on to the summit, with no hook.
- **It stays clear of everything.** Measured from the drawn geometry (`scripts/trail-check.mjs`): 24 px from the band's words at 1440 and 1920, 61 at 1280 and 68 at 1100. It is 202 px from the hours panel at 1440 (158 at 1100, 265 at 1920), and below the crest along its whole length.

### v4.4 Motion

| Motion | Driver | Range | Property |
| --- | --- | --- | --- |
| Far range drift | `view-timeline` on the ranges' box | The whole time it is on screen | `transform: translateY`, from -32 to +32 px desktop, -8 to +8 px phones |
| Middle range drift | Same | Same | Half the far range: ±16 px desktop, ±4 px phones |
| Trail draws (1100 px and up) | `view-timeline` on the band's ridge box | From the ridge entering about 85% down the screen to its summit about 40% down | `stroke-dashoffset` |

- At rest (band centered) the ranges sit at zero, which is also the still picture.
- Linear throughout. It is the scroll position, so there is nothing to ease.
- **The dash length is in px.** The trail keeps a constant line width at any size (`vector-effect: non-scaling-stroke`). Chromium, WebKit and Firefox then all measure dashes on screen, not in the path's own units, so `pathLength` cannot be used. Now that the box is scaled evenly, the on-screen length is just the path's length times the scale. `range.ts` measures the path once at build time, and the CSS multiplies by `--bw` (with 2% to spare). All three engines draw the full line, from 100% undrawn at the top of the page to 0% at the end.

### v4.5 Phones and tablets

- Both ranges stay. Drift is a quarter of desktop: far ±8 px, middle ±4 px.
- **No trail under 1100 px.** Below 1100 the band's words sit 60 to 100 px under the summit. I drew a second, narrower trail for those widths and checked it at 3x. Two hairpins of 10 px or more left no room for the legs to climb, and it read as a stacked ribbon at 1024, 390 and 320. The review's rule was to remove a trail that reads as a scribble, so I removed it there. The ranges alone make a cleaner band on a phone. The trail returns from 1100, where the band goes two-column and the face is deep enough.

### v4.6 Reduced motion, no script, older browsers

One still picture: the ranges at rest and the trail drawn to the top (1100 px and up). All motion sits inside `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. Nothing needs JavaScript. With the script off, the motion still runs, because it is CSS.

### v4.7 Accessibility

- The ranges, the trail and the closing ridge are three `aria-hidden="true"` elements with `pointer-events: none` and `focusable="false"` SVGs. Nothing in them can be focused. They add no words.
- axe 4.14.1 and 4.10.3 report 0 violations at 1440, 1024, 390 and 320. Three fixes, two of them to faults that were already in v3b:
  - **Hero portrait row:** now `tabindex="0"` with an `aria-label`, like the gallery row (`scrollable-region-focusable`). It has no `role="group"`: on the `<ul>` that would leave its `<li>`s without a list, which is its own axe violation (`listitem`).
  - **Preview banner:** now an `<aside aria-label="Preview notice">` (`region`). Not "About this preview": the footer's section already has that name, and two landmarks with one name break `landmark-unique`.
  - **Service Area block on the home page:** a labelled `<section>` instead of an `<aside>` nested in a section. That clears `landmark-complementary-is-top-level`, which axe 4.10 reports.

### v4.8 Self-scoring (after the review)

Scored 1 to 5 from the frames in `evidence-v4/`, at 3x where it matters.

| Against | Score | Notes |
| --- | --- | --- |
| "Slop" (Haydn, t74u) | 4 | One idea, one place. The trail now reads as a mountain switchback at 3x, not a Z. Layered-mountain parallax is still a familiar move. What keeps it specific is that the ridges are their own logo, the palette is theirs, and the motion is ±32 px at most |
| "Cheesy" (Haydn, t73u) | 5 | Nothing literal. No figure, sign, label, tree, marker or arrival effect |
| Codrops Seam Transitions / Canopy | 3 | The landscape lives at the seam between hero and band, and now at the footer's edge too |
| Chrome scroll-driven Baseline demo | 4 | CSS only, reversible, no script |
| Santioni (two-color discipline) | 4 | Four greens from the existing palette, and paper. The footer's green is one of them. No new color |
| Still (ink-wash flatness) | 4 | Flat tonal planes, more evenly stepped now. No outline on any ridge |
| "Goes with you through the whole site" (t73u) | 2 | Deliberately traded away. Motion at the band, and the same ridge where the page ends. If Haydn still wants a companion, say so before anything is added |

What a reviewer may question:

- **No trail under 1100 px.** See v4.5. If the reviewer prefers a trail on tablets and phones, the band would need more room under its ridge (a taller `--ridge-h` or more padding on top). That changes the spacing Haydn has accepted, so I did not do it.
- **The footer is green on the home page only.** Inner pages keep the stucco footer and its hairline. That is deliberate (only the home page has the range), but it means the footer differs between pages.
- **The far tone is 46%, not 38%** (v4.3).

### v4.9 Turn it off or tune it

- `enabled: false` in `src/lib/range.ts` removes the ranges, the trail and the closing ridge. The band keeps its smooth top edge, and the footer goes back to stucco with its hairline.
- To drop only the trail, delete the `.ascent` block from `MountainBand.astro`. To drop only the footer's ridge, delete `<RangeEnd>` from `index.astro`.
- `--drift` on `.landscape` sets the travel (the far range moves twice it). `--range-far` and `--range-mid` in `global.css` set the two tones. Keep footer text at 4.5:1 on `--range-far`.
- The trail's corners are `TRAIL` in `range.ts` (units: the first leg is 420 long, x from the summit, y down from the end). `scripts/trail-check.mjs` fails if the trail comes within 18 px of the band's words or 32 px of the hours panel, is wider than 460 px, does not end 6 px under the summit, shows under 1100 px, or does not draw completely. It also fails if the far range reaches the caption, if the closing ridge is not the footer's top edge, or if anything scrolls sideways.

### v4.10 What the independent review changed

| Review item | Change | Deviation |
| --- | --- | --- |
| 1, unstretched trail | Own box, fixed aspect, anchored 6 px under the summit, `--bw: clamp(200px, 30vw, 420px)`, legs about 100/62/38%, turns 10.2 to 13 px radius, no hook, paper 72%, 1.25 px, computed px length | Shown from 1100 px only (v4.5) |
| 2, start on the band, bowed legs | Starts on the band's face (x 216 at 1440), longest leg 420 px, every leg bowed 6 to 7 px at 1440 (5 to 6 at 1100); 24 px or more from text, 202 px from the hours panel at 1440 | None |
| 3, closing ridge | The footer takes the far tone on the home page; the ridge is its top edge, with no gap or hairline; footer text 10.1:1 and 5.45:1 | None |
| 4, one trail | The ink trail on the closing ridge is gone | None |
| 5, tonal steps | Middle range 100% sage; far range 46% | 46%, not 38%: at 38% the first step was still the smallest (v4.3) |
| 6, hero row | `tabindex="0"` and `aria-label` | No `role="group"` (v4.7) |
| 7, banner landmark | `<aside aria-label="Preview notice">` | The label differs (v4.7). Also changed the Service Area `<aside>` to a `<section>` |
| 8, Neighbors | From 1100 px the remark centers on the statements, sets at up to 44 px, and the last statement has no rule; the attribution is balanced | None |

---

# History: v3 and v3b (superseded)

## v3. The trail (superseded by v4)

- Thread: Day 2 follow-up, design and build, on Claude Fable 5.2. Written Wednesday, Dec 2, 2026 (America/Denver), and revised the same day after the independent review ([design-review-v3.md](design-review-v3.md)). This section describes the revised build ("v3b"). What the review changed is listed in v3.12.
- Brief, from Haydn, on v2: "that's super cheesy looking with the signs. I was thinking it would be more of a fun scroller that goes with you as you go through the whole site. Also, this spacing looks terrible. Give it a design pass again."
- References: [references-v3.md](references-v3.md), gathered by the manager from X and Firecrawl.
- Files: `src/components/Stage.astro`, `src/components/Summit.astro`, `src/lib/trail.ts`, `src/pages/index.astro`, tokens in `src/styles/global.css`, one wrapper in `src/layouts/Base.astro`. There is no script.

### v3.1 Concept

**One route goes down the whole home page with the reader, climbs at every gap, and ends on the logo's mountain.**

The route starts as a small ring beside "We are glad you're here." It runs down the page margin beside each section. In the gap between two sections it climbs a hillside, from the bottom corner on one side to the top corner on the other, and then goes on down the opposite margin. So the route is a row of N shapes, and every crossing goes uphill in the direction of travel. Where the footer begins, the logo's mountain stands again in the band's green, and the route goes up its right-hand slope to the top.

A crimson dot is the reader's place on the route. Behind it the route is footsteps: short ink ticks, left and right of the line, out of step. Ahead of it the route is a dotted line. Scroll back and the footsteps are taken back.

The dot moves on the screen. On each climb it crosses the whole page and rises by more than the height of the gap. On the next stretch it eases back toward a resting line that is a little higher at every stage. On phones there is no line beside the text at all: the dot appears on the climbs and on the summit.

No signs, no figures, no labels and no new words.

### v3.2 What each reference became

| From references-v3 | In the build |
| --- | --- |
| One continuous line, owned by the page, not a widget (1) | The route runs in the grid's margin and across the gaps the layout already had. From 1280 px it sits 32 px outside the content block, not at the screen edge. It never crosses text and sits behind photographs. |
| The marker is exactly where you've scrolled to (2, ref 4) | The dot's place on the route is a pure function of scroll position: sticky positioning on the legs, scroll timelines on the climbs. No easing, no lag, no script. Scroll back and it retraces exactly. |
| Milestones light up as you pass (ref 4) | Each section's first rule draws in from the trail's side as the dot passes it. At the summit the dot's ring opens once. |
| Transitions live at the seams (3, ref 3) | Each gap is a hillside the route climbs. The second carries a forest in clumps, some of it hanging below the trail toward the next section. On the third the trees thin out. Above that the hillsides are contour lines, closer together on the last one. |
| Restraint and a tight palette (4, refs 6, 8) | Ink, one crimson dot, and the band's two flat greens. No gradients, glows or outlines-plus-fills. |
| CSS scroll-driven animations (5, refs 1, 2) | All CSS: `view-timeline` per piece, behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. Zero JavaScript, nothing for the CSP. |
| Motion at reading pace (6, ref 10) | Nothing moves unless the reader scrolls. The type is not animated. |

### v3.3 The route

| Stage | Section | Leg | The climb above it |
| --- | --- | --- | --- |
| 0, trailhead | Hero | Left margin, from the H1 | None. A 9 px ring marks the start |
| 1, foothills | The mountain band | Right, drawn over the green | Plain, left to right, above the band's ridge |
| 2, forest | Get Help | Left | Nineteen pines in six clumps, thirteen of them standing below the trail |
| 3, tree line | Neighbors | Right | Six smaller pines on the lower part only |
| 4, open ground | Give Help | Left | Two contour lines above the trail |
| 5, the last pitch | Member Faith Communities | Right, running on down to the mountain's foot | Three contour lines, closer together |
| Summit | Where the footer begins | Up the logo's ridge, right to left, to its top | The logo's mountain in flat green, 120 px tall on desktop and 72 px on phones |

The hillside is one traced polyline (`RISE` in `src/lib/trail.ts`), mirrored for alternate gaps. The mountain is the same ridgeline the band's mask uses (`RIDGE`).

### v3.4 Storyboard (1440×900)

| Scroll | What the reader sees |
| --- | --- |
| Top of page | The ring beside the H1, footsteps down to the dot at 78% of the screen height, dotted route below |
| Hero ends | The dot leaves the left margin at the bottom of the gap and climbs to the right, 256 px up the screen, over 128 px of scrolling |
| The band | It walks down the right edge over the green, easing back down the screen to its new line, 3.6% higher than the last |
| Each later gap | Another climb the other way. On the forest climb each pine grows from its base as the dot reaches it. As the dot starts down a section, that section's first rule draws in from its side |
| Last section | Down the right margin, past the last sentence, to the foot of the green mountain |
| End of page | Up the ridge in paper-white, to the summit. The ring opens once. The page ends with the dot on top |

Frames: `evidence-v3/v3b-1440-p000.png` to `p100.png` and the same for 390; each climb with the dot part-way up in `v3b-1440-seam1.png` to `seam5.png` (and 390).

### v3.5 Motion table

| Motion | Driver | Curve | Property |
| --- | --- | --- | --- |
| The dot down a leg | Sticky positioning on that stage's line across the screen | It is the scroll position | Layout by the browser's scroller |
| The dot coming back down to its line after a climb | The leg's view timeline, first 360 px | Linear | `transform` |
| The dot up a hillside | A view timeline that starts when the leg before runs out and lasts one gap height of scrolling (180 px on phones) | Linear across; up by the polyline's own points | `transform` |
| Footsteps down a leg | The leg's view timeline | Linear | Two pairs of opposite `translateY`s (clipping windows) |
| Footsteps up a hillside | The climb's timeline | Linear | Two opposite `translateX`s |
| A pine | The climb's timeline, over the 12% before the dot reaches it | Linear | `transform: scaleY` from the base |
| A section's first rule | Its own view timeline, 120 px | Linear | `transform: scaleX` from the trail's side |
| The last climb | The page-end wrapper's view timeline | Linear between the ridge's points | `transform` |
| The ring at the summit | The last 36 px of that timeline | Linear | `transform: scale`, `opacity` |

Only `transform` and `opacity` are animated. No `stroke-dashoffset`: the paths are stretched to the page width, and dash lengths on stretched paths differ between browsers, so drawing is done with clipping windows moved by transforms. Nothing runs on a timer.

The lines across the screen: on desktop the dot rests at 78% of the screen height at the trailhead and 3.6% higher at each stage, 60% on the last. On phones, 74% and 6.8% higher each time, 40% on the last. They are the `--trail-*` tokens in `global.css`.

### v3.6 Phones

- No legs below 700 px, so no line beside the text. The dot is on screen for about a quarter of the scroll: on the five climbs and the summit.
- Climbs take 180 px of scrolling and lift the dot 236 px up the screen.
- Pines and contour spacing are two-thirds the desktop size. The dot is 10 px (14 px on desktop).
- The footer is taller than a phone screen, so the last climb finishes while the mountain is still in view, and the summit then scrolls away with the dot on it.

### v3.7 Reduced motion, no script, older browsers

One still picture: footsteps along the whole route, every pine standing, every rule drawn, the mountain, and one dot on the summit.

- `prefers-reduced-motion: reduce`: none of the animation rules apply.
- No JavaScript: there is no script to miss. With motion allowed, the trail still works.
- A browser without `animation-timeline`: the still picture.

### v3.8 Accessibility

- Every piece is inside `aria-hidden="true"`, and the SVGs are `focusable="false"`. Nothing in the layer can be focused or pressed.
- `pointer-events: none` on the whole layer.
- The section wrappers (`.stage`) are plain `div`s with no role. The one new element in the content, the rule under the Neighbors title, is an empty `div`.

### v3.9 Spacing and layout pass

One scale, in `global.css`: `--section` between sections, `--gap-block` between blocks in a section, `--gap-head` between a section title and its first block, `--gap-text` between a title and its own sentence.

| Where | Before v3 | Now |
| --- | --- | --- |
| Neighbors, 900 px and up | Three sentences and the quote stacked in a 40-character column on the left; the right half empty | 12 columns under one shared rule. The three sentences are rows in columns 1 to 6. Kristy Milligan's remark is a pull quote in columns 8 to 12: Newsreader italic at up to 40 px, in real quotation marks with the opening mark hung. Its first line sits on the first sentence's baseline |
| Neighbors, phones | Sentences, then a small quote | The same rows, then the pull quote at 26 px, then the portraits |
| Get Help and Give Help, 900 to 1099 px | One long left-hand column | Two columns from 900 px |
| Communities, no upcoming event | The sign-up link under the history, right half empty | History in columns 1 to 7, the sign-up link in 9 to 12 |
| End of the home page | Two stacked section gaps and a hairline | The mountain 56 px under the last line (32 px on phones), and the footer standing on it. From the history sentence to the footer is 176 px at 1440 and 104 px at 390 |

Checked at 1440, 1024, 390 and 320: `evidence-v3/v3b-1440-full.png`, `v3b-1024-full.png`, `v3b-390-full.png`, `v3b-320-full.png`. Neighbors before and after: `v3-before-1440-neighbors.png`, `v3b-after-1440-neighbors.png` (and 390).

### v3.10 Self-check against the references' anti-patterns

| Anti-pattern | Result |
| --- | --- |
| Signposts with labels, cairns, waving figures | None. Nothing in the layer has a label, a face or a limb |
| A self-contained animation in one band | The route runs from the first heading to the footer |
| Decoration that competes with content | The route is in the margin and the gaps, behind photographs. On phones it is not beside the text at all |
| Clip-art figures | No figure. A dot, and tick marks for footsteps |
| Mixed illustration styles, glows, gradient blobs, emoji-like icons | Ink marks, one crimson dot, flat green triangles and one flat green hill. No glow, blur, gradient or icon |
| Build standard: motion that could move to any site | The mountain is their logo's ridge, the same shape as the band. Remove the logo and the trail has nowhere to end |
| Build standard: purple gradients, glass, sparkles, stock copy | None. No new copy |

Three things a reviewer may still question:

- **The crimson dot.** The Day 2 art direction reserves crimson for giving. The review asked for the accent so the eye can find the dot at 1440, and I agree it needs it, but it bends that rule, and it is a red dot on the green band and the green summit. It keeps a stucco ring there so the two colors never touch.
- **Footsteps on the legs** are a dashed double line when the page is still. They read as footsteps in motion, less so in a screenshot.
- **The dot sinks a little after each climb.** The climbs lift it further than the page can afford five times over, so each leg gives some back. The resting line still rises at every stage.

### v3.11 Not done, on purpose

- **No altimeter (review item 9).** Westside CARES publishes no elevation, and the Day 2 art direction allows only numbers they publish. The "summit" is their logo, not a named peak, so there is no true top figure to count to. It would also need an animated number, which is not a `transform` or `opacity` animation.
- **No trail on inner pages.** A line beside a form or a pantry timetable would be decoration next to a task.
- **No walker.** After v2, a dot and footsteps are the safer reading of "not cheesy".
- **No line-by-line reveal of the mission or the quote.** The type stays still.

### v3.12 What the independent review changed

| Review item | Change | Deviation from the review's wording |
| --- | --- | --- |
| 1, phones | Legs hidden below 700 px. The dot shows on the climbs and the summit | None |
| 2, seams climb | Every gap is redrawn rising in the direction of travel; the route is N shapes | The review suggested a 0.3 s transition to hide the snap back to the line. There is no timed transition: the next leg gives the height back over its first 360 px of scrolling, so it stays scroll-driven and reversible |
| 3, the dot rises | Each stage's line across the screen is higher than the last | The review asked for 72% to 34% on a `scroll(root)` timeline. On phones it is 74% to 40%. On desktop it is 78% to 60%, because the last leg has to reach the mountain's foot before the page ends, and with the line at 34% it would not on any window taller than about 800 px. The climbs supply the on-screen movement instead: 256 px each. It is stepped per stage, not continuous, so the dot stays exactly on the diagonal lines |
| 4, the summit | A flat green mountain from the band's own ridge, round joins, no hairline under it, the route in paper-white on the green | The mountain is 120 px tall on desktop, not 140, to meet item 8's 180 px limit |
| 5, presence | 14 px crimson dot (10 px on phones) with the stucco ring, footsteps behind, a 45% dotted line ahead | None |
| 6, forest | Clumps of 3, 5, 2, 4, 4 and 1, heights 11 to 24 px (times 1.5 on desktop), thirteen of nineteen below the trail, two greens. Contour lines above the tree line | Contours are 8 px then 6 px apart, on two hillsides, not three steps of 8, 6, 4: there are only two hillsides above the tree line. They sit above the trail, because below it they ran into the next heading on phones |
| 7, sections acknowledge | The first rule in Get Help, Neighbors and Give Help draws in from the trail's side over 120 px | The communities section has no first rule, so nothing draws there |
| 8, summit band | 176 px from the history sentence to the footer at 1440, 104 px at 390 | None |
| 9, altimeter | Not built. See v3.11 | Skipped |
| 10, arrival | The dot's ring opens to 2.6 times its size and fades, over the last 36 px | The review said the last 2% of the timeline, which is about 3 px of scrolling. 36 px can be seen |
| 11, Neighbors | One rule under the title across both columns, and the two first baselines aligned with `align-items: first baseline` | A shared rule, not a second rule over the quote. The baselines match exactly at every width, not by a 10 px nudge |
| 12, rail | From 1280 px the route is 32 px outside the content: x 24 and 1416 at 1440, x 248 and 1672 at 1920 | None |

---

# History: v1 and v2 (superseded)

- Thread: Day 2 follow-up, design and build, on Claude Fable 5.2. Written Wednesday, Dec 2, 2026 (America/Denver).
- Brief, from Haydn: "I like the header down through the green mountains, but can we give it a nice 'going up the mountain' type animation to make it more interesting, fun, and interactive."
- Scope: one new layer on the home page, over the top edge of the mountain band. The header, the hero, the portraits and the band are unchanged.
- Revised the same day after the independent design review (ship after fixes): bigger walkers and a longer walk on phones, an arrival pose, equal-height walkers, dots that fill, a capped start on tall screens. Evidence for the revision is prefixed `climb-v2-`.
- Files: `src/components/Climb.astro`, `src/scripts/climb.ts`, `src/lib/climb.ts`, two lines in `src/pages/index.astro`.

## 1. Concept

**Two people walk up the logo's mountain together, and the top of the trail is the open door.**

The band's top edge is the ridgeline traced from Westside CARES' logo. Its summit sits at the left third of the page, directly above the sentence "Open today until 12:30 pm". So the trail runs from the low right-hand end of the ridge up to that summit, and arriving means arriving at the hours.

There are two walkers, never one. Westside CARES' own word for the people it serves is "neighbors", and its sentence is "we are glad you're here". The picture is a neighbor and someone walking with them. Nobody races, nobody plants a flag.

No new copy. The only words in the layer are three link labels the site already uses: Get Help, Volunteer, Give Help.

### How it sits with the Day 2 art direction

The first art direction (§9, §13) ruled out parallax and mountain line art "anywhere except the one band". Haydn has now asked for motion here, so this layer is a deliberate, owner-requested exception, kept as narrow as I could make it:

- It lives only on the band's own ridge and the strip of stucco above it. Nothing is added to any other section or page.
- It moves only when the visitor scrolls. Nothing loops, drifts or plays by itself, which keeps §9's rule ("things move when the clock moves or when the visitor moves").
- The sun stands where the band's light sweep already is, which the clock places. It is the same idea, drawn.
- Green still means help and crimson still means give: the three boards are paper with colored type, the same treatment as the phone dock (design review B1).

## 2. Storyboard

Progress is 0 when the ridge enters at the bottom of the screen. On a tall screen that already shows the ridge at the top of the page, it is 0 at the top of the page, so the walkers always start at the trailhead. Progress is 1 when the ridge has risen 56% of the screen height on desktop and 80% on phones, where the longer walk lasts through a flick (`climb.ts`, `target()`).

| Progress | Walkers | Trail | Sun (desktop) | Far ridge | Cairn |
| --- | --- | --- | --- | --- | --- |
| 0% | At the trailhead, far right, low on the ridge | Dotted route only | Below the ridge, out of sight | 14 px low | Three stones |
| 25% | Past the Give Help post | Solid line drawn from the trailhead to their feet | Top edge showing | 10 px low | Three stones |
| 50% | At the Volunteer post | Half drawn | Half risen | 7 px low | Three stones |
| 75% | Past the Get Help post, on the last rise | Three quarters drawn | Nearly up | 3 px low | Three stones |
| Arrival | Standing beside the cairn at the summit, above the hours. Over 300 ms they stop walking: the lead walker lifts the stick and the other raises a hand | Fully drawn | Up, resting on the ridge | In place | A fourth stone settles on top |

Each signpost's dot fills as the walkers pass it. Scrolling back up walks them back down: the dots empty, the stone lifts off, the arms come down. Nothing is one-way.

Evidence frames: `evidence/climb-v2-1440-f00.png` to `f100.png`, `evidence/climb-v2-390-f00.png` to `f100.png`, and the arrival close up in `climb-v2-1440-walking.png` and `climb-v2-1440-arrived.png` (and the same for 390). The first round's frames are `climb-*` without `v2`.

## 3. Layers, back to front

| Layer | What | Drawn as | Moves |
| --- | --- | --- | --- |
| Sun | A pale disc behind the ridge, at the band's `--light` position | A CSS circle, `#F4E9C4` with a sage hairline. Desktop only | Rises 0.8 of its height |
| Far ridge | The same logo ridgeline, mirrored, in meadow `#E0E3AD` at 60% | Inline SVG path | Rises 14 px |
| The band | Unchanged. It covers the lower half of the two layers above | `MountainBand.astro` | No |
| Route | A dotted paper-white line along the ridge, 6 to 7 px inside the green | Inline SVG, non-scaling stroke | No |
| Walked trail | The same line, solid, from the trailhead to the walkers | Inline SVG inside a clipping window | The window opens (two opposite translates) |
| Cairn | Three stones at the summit, a fourth on arrival | Inline SVG | The fourth stone drops 7 px and fades in |
| Signposts | Three paper boards on ink posts, a dot where each post meets the trail | Real `<a>` elements, CSS | Board lifts 3 px on hover or press. The dot fills when the walkers pass |
| Walkers | Two figures of the same height in 2 px ink line, one with a pack and a stick | Inline SVG: two strides and an arrived pose | Translate along the ridge, legs swap every 13 px, a 3 px step up over each post's dot, a 300 ms turn to the arrived pose |

One stroke style throughout: ink `#16241E`, round caps and joins, paper fills. The walkers and the cairn use a non-scaling stroke, so their line is 2 px at every size (the first round scaled it to 2.4 px on desktop and 1.6 px on phones). The inline markup for the layer is 5.4 KB (1.6 KB gzipped) and the script is 3.2 KB (1.5 KB gzipped).

## 4. Easing and duration

| Motion | Driver | Curve | Duration |
| --- | --- | --- | --- |
| Walkers along the ridge | Scroll position | Linear in distance, then eased toward the scroll position with a time-based damping (time constant 95 ms with a mouse, 38 ms under a finger), so a mouse wheel's jumps read as steps and 60 and 120 Hz screens settle alike | Settles in about 0.4 s with a mouse, 0.15 s on touch |
| Walked trail window | Same value as the walkers | Same | Same |
| Leg swap | Every 13 px of ground covered | Instant swap of two poses (opacity) | None |
| Sun rise | Scroll progress × 1.15 | Ease-out cubic | Scroll-linked |
| Far ridge | Scroll progress | Linear | Scroll-linked |
| Arrived pose | Progress passes 98.5% | Opacity cross-fade from the stride to the arrived pose | 300 ms |
| Signpost dot | The walkers pass the post | Background color, 150 ms ease | 150 ms |
| Stone on the cairn | Progress passes 98.5% | `cubic-bezier(0.3, 1.3, 0.5, 1)` for the drop, ease-out for the fade | 500 ms, 200 ms |
| Board hover or press | Pointer | Ease-out | 180 ms |

Only `transform` and `opacity` change (plus the dot's background color, a 10 px paint). Nothing animates `stroke-dashoffset`: the ridge SVG is stretched to the band's width, and dash lengths on a stretched path differ between browsers, so the "drawing" is a clipping window moved by two opposite translates instead.

## 5. Waypoints

Three, in reading and tab order, left to right. Each is a real route (checked against `src/pages` and `src/lib/nav.ts`).

| Board | Goes to | Type color | On the trail |
| --- | --- | --- | --- |
| Get Help | `/get-help/` | Green `#0B6B52` on paper, 6.4:1 (5.5:1 on the hover tint) | Nearest the summit and the hours |
| Volunteer | `/volunteer/` | Ink on paper, 15.8:1 | Midway |
| Give Help | `/give-help/` | Crimson `#8F0024` on paper, 9.4:1 (8.2:1 on the hover tint) | Near the trailhead |

The donate page is not a fourth board. "Make a gift" is already in the header on every screen, and the Give Help page leads to it. Four boards do not fit a 320 px ridge.

Each board is at least 44 px tall and 85 px wide at 390 (measured: 85×44, 92×44, 91×44). Hover, press and keyboard focus all tint the board meadow and fill the dot on the trail. Hover and press also lift the board 3 px. Keyboard focus adds the site's 3 px ink ring and does not lift, so the board stays inside its ring.

## 6. Phones

- Walkers are 34 px tall (44 px on desktop), and the walk covers 80% of the screen height, so it is on screen through a flick.
- The sun is left out below 700 px. Three boards fill the sky there and a disc behind them was clutter.
- The boards stand at 25%, 55% and 83% of the width. At 320 they are 18 px and 7 px apart. Their label is capped at `4.3vw` so three always fit. Browser zoom still enlarges them.
- Posts are 37 px, and the middle board stands on a 51 px post so the arrived walkers fit under its corner. The cairn stands at 31%.
- The layer adds 42 px to the phone home page (7,519 to 7,561 px in this measurement, preview banner and note included). See tradeoffs in `perf.md`.

## 7. Reduced motion, no script

The HTML and CSS draw the finished picture: route and trail fully drawn, walkers at the cairn in the arrived pose, all four stones, every dot filled, sun up, far ridge in place. The script only ever moves that picture.

- `prefers-reduced-motion: reduce`: the script binds no scroll listener, no observer and no timer, and sets no styles. If the setting changes while the page is open, it undoes everything it set. Board hover loses its transition through the site's global rule.
- No JavaScript: the same still picture, and the three links work.
- No autoplay anywhere, so there is no pause control.

## 8. Accessibility

- The three boards are ordinary links inside a list named "Get Help, Volunteer or Give Help" (the phone dock's own label, with Volunteer added), in DOM order that matches the visual order. They are the only focusable things in the layer. Their accessible names are their visible text.
- Everything else (`aria-hidden="true"`, `focusable="false"`): sun, far ridge, route, trail, cairn, walkers.
- No information is carried by motion. The destinations are words.
- Focus ring: 3 px ink on stucco, 14.3:1.
- The layer has `pointer-events: none` except on the links, so it never blocks a tap on the band or the portraits.
- Checked at 320 px (no sideways scroll) and with the keyboard: Tab goes Get Help, Volunteer, Give Help.
- Checked in Chromium, WebKit and Firefox (Playwright builds) at 1440 and 390.

## 9. Performance budget

| Budget | Result |
| --- | --- |
| Animate only `transform` and `opacity` | Yes |
| One passive scroll listener, frame-throttled | Yes, and it is bound only while the layer is within a quarter-screen of the viewport (IntersectionObserver). Frames stop when the walkers reach the scroll position |
| No layout shift | All space is reserved in CSS. CLS during a scripted scroll: 0 |
| No LCP change | The layer has no images. Lighthouse LCP is the same before and after |
| Under 15 KB gzipped | About 4.3 KB gzipped: 1.6 KB markup, 1.5 KB script, roughly 1.2 KB of CSS |
| No third-party script or font | None |
| CSP unchanged | The script is an external same-origin file. The one inline hash is untouched |

Numbers are in [perf.md](perf.md).

## 10. AI-slop audit

Against `BUILD_STANDARD.md`, "No AI-slop design", and §13 of the Day 2 art direction.

| Pattern | Result |
| --- | --- |
| Purple, blue or indigo gradients, glowing blobs | None. No new gradient at all |
| Glass, backdrop blur, translucent cards | None. Boards are solid paper |
| Centered hero, three icon cards, CTA band | Not applicable. No layout added |
| Emoji or checkmark bullets | None |
| Inter or system fonts | Board labels are Public Sans 600, the site's label face |
| Sparkles, stars, floating orbs | None. The sun is a flat disc that sits on a ridge and is placed by their opening hours |
| Stock marketing copy | No new copy. Three existing labels |
| Template card grids, soft shadows | None. No shadows |
| Fake stats or testimonials, abstract 3D | None. No numbers, no elevation figure |
| Animation unrelated to the organization | The path is their logo's ridgeline. The summit is over their hours. The sun follows their opening hours. Two walkers, for an organization whose word is "neighbors" |
| Day 2 §13.3: red and green as equal blocks | Avoided. Paper boards with colored type, and an ink board between them |
| Day 2 §13.5: hearts outside the logo | None |
| Day 2 §13.6: mountain art outside the one band | Stays on the band's ridge and the stucco directly above it |
| Day 2 §13.16: fade-ups, parallax, floating shapes | No fade-ups or floating shapes. One far ridge moves 14 px. This is the owner-requested exception, limited to this strip |
| Gamification: points, confetti, progress scores | None |
| Tone: conquering, hustle, cute | Two people walking, a cairn, no flag, no celebration burst. The arrival is one stone settling |

**Swap test.** Move this layer to another nonprofit's site and it breaks in three places: the ridge is no longer their logo, the summit no longer sits over an hours sentence, and the sun no longer has a 9:30 to 12:30 morning to follow. The walkers and the signposts alone would transfer, which is why they are drawn small and plain and the ridge does the work.

## 11. Not done, on purpose

- No elevation counter or "you are here" tick. Any number would be invented.
- No arrival message, confetti or sound. The hours sentence under the summit is the message; the walkers only lift a stick and a hand.
- No motion on the header, the H1, the doors or the portraits.
- No scroll-jacking, pinning or snap. The page scrolls at the visitor's own speed.
- No climb on interior pages. The band is home-only, so the trail is too.
