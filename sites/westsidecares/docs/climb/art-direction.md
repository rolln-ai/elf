# The climb: art direction

**Current version: v3, "the trail" (this section).** The first two versions (the walkers, signposts and cairn on the band's ridge) are kept below as history and are no longer in the build.

## v3. The trail

- Thread: Day 2 follow-up, design and build, on Claude Fable 5.2. Written Wednesday, Dec 2, 2026 (America/Denver).
- Brief, from Haydn, on v2: "that's super cheesy looking with the signs. I was thinking it would be more of a fun scroller that goes with you as you go through the whole site. Also, this spacing looks terrible. Give it a design pass again."
- References: [references-v3.md](references-v3.md), gathered by the manager from X and Firecrawl. This version is designed from that file.
- Files: `src/components/Stage.astro`, `src/components/Summit.astro`, `src/lib/trail.ts`, `src/pages/index.astro`, three spacing tokens in `src/styles/global.css`, one wrapper in `src/layouts/Base.astro`. `Climb.astro` and `climb.ts` are deleted. There is no script.

### v3.1 Concept

**One ink line goes down the whole home page with the reader, and ends on the logo's summit.**

The trail starts as a small ring beside "We are glad you're here." It runs down the page margin beside each section. Between sections it crosses the page on a hillside, to the other margin, so it switches back the way a mountain trail does. Above the footer it meets the logo's ridgeline, drawn in the same ink line, and goes up its right-hand slope to the top.

A small ink dot rides the end of the line. It is always at the same height on the screen (60% of the way down), so it is exactly where the reader has scrolled to. Above it the line is solid, because it has been walked. Below it the line is dotted, because it is still ahead. Scroll back and it un-walks.

Everything v2 added is gone: the signboards, the posts, the cairn, the two walkers, the wave, the sun and the far ridge. There are no labels and no new words.

### v3.2 What each reference became

| From references-v3 | In the build |
| --- | --- |
| One continuous line, owned by the page, not a widget (1) | The line runs in the grid's own margin and across the gaps the layout already had between sections. It never crosses text. It sits behind photographs. |
| The marker is exactly where you've scrolled to (2, ref 4) | The dot is `position: sticky` at 60% of the screen inside each piece of the line, so its height is the scroll position by construction. No easing, no lag, no script. |
| Transitions live at the seams (3, ref 3) | Each gap between sections is a hillside. Low on the mountain it carries pines, which grow as the dot passes them. One section later the pines thin out at the tree line. Above that the hillsides are bare. |
| Restraint and a tight palette (4, refs 6, 8) | Ink line, one flat green for the pines, nothing else. No crimson in the layer. No gradients, glows or outlines-plus-fills. |
| CSS scroll-driven animations (5, refs 1, 2) | The whole thing is CSS: `view-timeline` per piece, behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. Zero JavaScript, so nothing to add to the CSP. |
| Motion at reading pace (6, ref 10) | Nothing moves unless the reader scrolls, and it moves by exactly as much as they scroll. The type itself is not animated. |

### v3.3 The route

| Stage | Section | Side | The hillside above it |
| --- | --- | --- | --- |
| Trailhead | Hero | Left margin, from the H1 | None. A 9 px ring marks the start |
| Foothills | The mountain band | Right, drawn over the green | Bare, falling left to right above the band's ridge |
| Forest | Get Help | Left | Eleven pines, falling right to left |
| Tree line | Neighbors | Right | Six smaller pines on the lower half only |
| Above the trees | Give Help | Left | Bare |
| The last pitch | Member Faith Communities | Right, running on down to the ridge's foot | Bare |
| Summit | Above the footer's hairline | Up the logo's ridge, right to left, to its top at 37% | The logo's whole ridgeline, dotted until the dot arrives |

The hillside is one traced polyline (`SLOPE` in `src/lib/trail.ts`) that only ever goes down, mirrored for alternate gaps. The summit is the same ridgeline the band's mask uses (`RIDGE`).

Going down the page is going up the mountain: forest, tree line, bare ground, summit. The line cannot literally rise while the page scrolls down, so the altitude is told by what grows at each seam and by the last pitch, where the line does climb, up the logo's ridge.

### v3.4 Storyboard

| Scroll | What the reader sees |
| --- | --- |
| 0% | The ring beside the H1, a solid line down to the dot at 60% of the screen, dotted below |
| About 15% | The dot leaves the left margin and crosses the first hillside, above the green band |
| 20 to 30% | The dot goes down the band's right edge, over the green |
| About 32% | It crosses back on the forest hillside. Each pine grows from its base as the dot reaches it |
| 40 to 60% | Left margin beside Get Help, then the tree line, then the right margin beside Neighbors |
| 60 to 85% | Two bare hillsides, either side of Give Help |
| 85 to 97% | The right margin beside the communities, on down past the last sentence to the foot of the ridge |
| 97 to 100% | The dot climbs the ridge. As it comes over the last rise, the rest of the mountain turns from dotted to solid. The page ends with the dot on the summit |

Frames: `evidence-v3/v3-1440-p000.png` to `p100.png` and the same for 390; each hillside with the dot part-way across in `v3-1440-seam1.png` to `seam5.png` (and 390).

### v3.5 Motion table

| Motion | Driver | Curve | Property |
| --- | --- | --- | --- |
| The dot's height | Sticky positioning | It is the scroll position | Layout by the browser's scroller, not animated |
| The dot's sideways move across a hillside | The hillside's own view timeline | Linear between the polyline's own points, so it stays on the line | `transform` |
| The walked line down a margin | That leg's view timeline | Linear | `transform: scaleY` |
| The walked line across a hillside | The hillside's view timeline | Linear | Two opposite `translateY`s (a clipping window) |
| A pine | The hillside's timeline, over the 16% before the dot reaches it | Linear | `transform: scaleY` from the base |
| The last climb | The page-end wrapper's view timeline | Linear between the ridge's points | `transform` |
| The mountain completing | The last 70 px of that timeline | Linear | `opacity` |

No `stroke-dashoffset`: the paths are stretched to the page width, and dash lengths on stretched paths differ between browsers, so "drawing" is done with clipping windows moved by transforms. Nothing runs on a timer.

### v3.6 Phones

- The line sits 6 px from the screen edge and the text starts at 16 px.
- Hillsides are 56 px tall and pines are two-thirds the desktop size.
- In Neighbors the right-hand leg passes behind the portrait row, which bleeds to the edge.
- The footer is taller than a phone screen, so the last climb finishes while the ridge is still in view near the top, not at the very end of the page.

### v3.7 Reduced motion, no script, older browsers

One still picture in all three cases: the whole line solid from the ring to the summit, every pine standing, the whole ridge solid, one dot on the summit, no other dots.

- `prefers-reduced-motion: reduce`: none of the animation rules apply.
- No JavaScript: there is no script to miss. With motion allowed, the trail still works.
- A browser without `animation-timeline`: the still picture.

### v3.8 Accessibility

- Every piece is inside `aria-hidden="true"`, and the SVGs are `focusable="false"`. Nothing in the layer can be focused or pressed. The v2 signpost links are gone; the same destinations are the hero's two doors, the header and the Give Help rows.
- `pointer-events: none` on the whole layer.
- The section wrappers (`.stage`) are plain `div`s with no role, so the heading outline and landmarks are unchanged.

### v3.9 Spacing and layout pass

One scale, in `global.css`: `--section` between sections, `--gap-block` between blocks in a section, `--gap-head` between a section title and its first block, `--gap-text` between a title and its own sentence. The home page's hand-set gaps (12, 24, 28, 32, 40, 48 px) are replaced by these.

| Where | Before | After |
| --- | --- | --- |
| Neighbors, 900 px and up | Three sentences and the quote stacked in a 40-character column on the left; the right half empty | 12 columns. The three sentences are rows on hairlines in columns 1 to 6. Kristy Milligan's remark is a pull quote in columns 8 to 12: Newsreader italic at up to 40 px, in real quotation marks with the opening mark hung, her attribution under it |
| Neighbors, phones | Sentences, then a small quote | The same rows, then the pull quote at 26 px, then the portraits |
| Get Help and Give Help, 900 to 1099 px | One long left-hand column | Two columns from 900 px (rows in 1 to 8, the side column in 9 to 12) |
| Communities, no upcoming event | The sign-up link under the history, right half empty | History in columns 1 to 7, the sign-up link in 9 to 12 |
| End of the home page | Two stacked section gaps (the communities' bottom margin and the footer's top margin) | One gap, then the summit standing on the footer's hairline |
| The band | 152 px above its ridge (v2's signposts) | Back to the standard section gap |

Checked at 1440, 1024, 390 and 320: `evidence-v3/v3-1440-full.png`, `v3-1024-full.png`, `v3-390-full.png`, `v3-320-full.png`. Neighbors before and after: `v3-before-1440-neighbors.png`, `v3-after-1440-neighbors.png` (and 390).

### v3.10 Self-check against the references' anti-patterns

| Anti-pattern | Result |
| --- | --- |
| Signposts with labels, cairns, waving figures | All removed. No object in the layer has a label or a face |
| A self-contained animation in one band | The line runs from the first heading to the footer |
| Decoration that competes with content | The line is 1.5 px, in the margin and the existing gaps, behind photographs. No text was moved to make room for it |
| Clip-art figures | No figure. An 11 px dot with a paper ring |
| Mixed illustration styles, glows, gradient blobs, emoji-like icons | One ink line and one flat green triangle shape. No glow, blur, gradient or icon |
| Build standard: generic motion that could move to any site | The summit is their logo's ridge. Remove the logo and the trail has nowhere to end. The dot-on-a-line mechanic alone would transfer, which is why it is kept this plain |
| Build standard: purple gradients, glass, sparkles, stock copy | None. No new copy at all |

What a reviewer might still question, stated plainly: a margin line beside every section can read as a border on phones, where it is 10 px from the text; and the pines are the one illustrative element, so if anything reads as decoration it is those.

### v3.11 Not done, on purpose

- No trail on inner pages. The band is home-only, and a line beside a form or a pantry timetable would be decoration next to a task.
- No walker. The references allow "a minimal 2-stroke walker at most"; after v2, a dot is the safer reading of "not cheesy".
- No snow line. Paper-white marks do not show on the stucco ground, and outlined ones looked like stray dashes.
- No line-by-line reveal of the mission or the quote. The type stays still.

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
