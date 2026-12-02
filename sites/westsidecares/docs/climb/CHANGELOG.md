# The climb: changelog

All on Wednesday, Dec 2, 2026 (America/Denver), branch `t3/day-02-westsidecares`.

## v3b, after the independent review of v3

The review ([design-review-v3.md](design-review-v3.md)) passed v3 as clean but too timid, with nothing that read as climbing.

- The route climbs at every gap (N shapes), and the dot rises on the screen with each climb and rests a little higher at each stage.
- The dot is crimson, 14 px (10 px on phones). Footsteps behind it, a dotted line ahead.
- Phones: no line beside the text. The dot shows on the climbs and the summit.
- The summit is the logo's mountain in flat green, close under the last line, with the route in paper-white and the dot's ring opening once on arrival.
- Forest in clumps, some below the trail; contour lines above the tree line.
- Each section's first rule draws in as the dot passes. Neighbors has one rule across both columns and aligned baselines.
- From 1280 px the route sits 32 px outside the content block.
- Not built: the altimeter (no published elevation to count to).
- Evidence: `evidence-v3/v3b-*`. A marker continuity check: `scripts/trail-check.mjs`.

## v3, the trail

After Haydn's feedback on v2 ("super cheesy looking with the signs", "more of a fun scroller that goes with you as you go through the whole site", "this spacing looks terrible").

- Removed: signboards, posts, cairn, both walkers, the arrival wave, the sun, the far ridge, and the script (`Climb.astro`, `src/scripts/climb.ts`, `src/lib/climb.ts`).
- Added: one ink line down the whole home page with a dot that rides it at scroll position, hillsides between sections with pines that thin out at the tree line, and the logo's ridge above the footer where the line ends (`Stage.astro`, `Summit.astro`, `src/lib/trail.ts`). CSS only.
- Layout: Neighbors rebuilt on the 12-column grid with the remark as a pull quote; Get Help and Give Help go two-column from 900 px; one spacing scale replaces the home page's hand-set gaps; the doubled gap above the footer is gone.
- Docs: `references-v3.md`, the v3 section of `art-direction.md`, `perf.md`, evidence in `evidence-v3/`.

## v2, review fixes (`0745d23`, deployed at `15f66f1`)

Bigger walkers and a longer walk on phones, an arrival pose, equal-height walkers, dots that fill, a capped start on tall screens. Evidence `evidence/climb-v2-*`.

## v1 (`657ecb0`)

Two walkers on the band's ridge, three signpost links, a cairn and a sun. Evidence `evidence/climb-*`.
