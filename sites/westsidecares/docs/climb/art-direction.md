# The climb: art direction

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
