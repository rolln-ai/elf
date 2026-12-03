# The climb: changelog

All on Wednesday, Dec 2, 2026 (America/Denver), branch `t3/day-02-westsidecares`.

## Deployed: the static home page (`dpl_AhQ4UPvU9ReF4eVwTMaaswRWaKmx`)

The spacing re-review of `ac158fb` passed: Neighbors 9, pull quote 9, whole-page rhythm 8, phone 9, overall 9 ([design-review-v4-spacing-round2.md](design-review-v4-spacing-round2.md)). Deployed by hand to `elf-westsidecares` and served at https://westsidecares.elf.rolln.ai/.

- **Live checks:**
  - The home page is byte-identical to the local build: no climb code, the pull quote present.
  - Security headers are identical to the previous deployment, and the CSP matches `vercel.json`. `X-Robots-Tag: noindex, nofollow` is still sent.
  - Both `*.vercel.app` aliases answer one 301 to the custom domain.
- **Redirects:** 1,070 paths, 2,702 requests, 0 failed, 0 chains, 0 platform 308s.
- **Lighthouse:** mobile 99 to 100, desktop 100.
- **axe:** 0 violations at 1440 and 390.
- **Evidence:** live captures in `evidence-v4/v4-live-*`. Ledger updated: 390,326,112 tokens, $160.87.

## Spacing review fixes (`ac158fb`)

The spacing review of `c441133` was a narrow fail: whole-page rhythm scored 7 ([design-review-v4.md](design-review-v4.md)).

- Get Help at 700 to 899 px: Service Area's words and map side by side (`minmax(0, 1fr) 320px`, 28 px gap), so there is no blank beside the map.
- Stacked pull quote under 900 px: 32 px above it, not 20.
- Attribution: two unbreakable parts split at the first comma. Two clean lines at 320, one line from 390.
- The rule under the last statement is dropped from 900 px, not 1100.
- Evidence: `evidence-v4/` stills regenerated, plus a 768 full page.

## Final: no climb (`c441133`)

Haydn: "Lets get rid of the scrolling animation thing, its really distracting." The round-2 review of v4 is cancelled.

- Removed every scroll animation and climb layer:
  - the v4 ridges, the trail, the footer's ridge and the green footer;
  - `RangeEnd.astro`, `src/lib/range.ts` and the range tokens;
  - the `page-end` wrapper and `end` slot in `Base.astro`;
  - the hero portraits' scroll-driven "settle";
  - `scripts/trail-*.mjs`.
- Restored `MountainBand.astro` and `Base.astro` from `9d5dca4`, byte for byte: the static band as it was before the climb.
- Kept the Neighbors layout, the spacing scale and the axe fixes.
- Added `scripts/home-capture.mjs` for the static evidence in `evidence-v4/`. The trail frames and videos were deleted.

## v4, after its independent review (not deployed; waiting for the next review)

The review ([design-review-v4.md](design-review-v4.md)) failed `8ea0617` on craft, reference fit, slop and two axe violations. The ridges stay; the trail and the closing ridge were redone.

- The trail is redrawn in its own unstretched box, anchored 6 px under the summit. It has three bowed legs (420, 260 and 162 px at 1440) and two round hairpins (13 px radius), and starts on the band's face. It is 24 px from the words and 202 px from the hours panel at 1440.
- No trail under 1100 px. A narrower version read as a ribbon at 1024, 390 and 320, so those widths show the ranges alone.
- The footer takes the far range's green on the home page, and the closing ridge is its top edge. The ink trail on it is gone, so there is one trail on the page.
- Tones: the middle range is full sage, the far range sage 46% into stucco. Lightness 95, 82, 67, about 47.
- axe: the hero portrait row is focusable and labelled, the preview banner is a labelled `<aside>`, and the home page's Service Area block is a `<section>`. 0 violations at four widths.
- Neighbors from 1100 px: the remark centers on the statements, sets at up to 44 px, and loses the rule under the last statement. The attribution is balanced.
- `trail-check.mjs` checks the new rules. `trail-capture.mjs` also saves the live v3b Neighbors for comparison. `evidence-v4/` is regenerated.

## v4, the range (`8ea0617`, failed review)

After Haydn's feedback on v3b (t74u): "These added animations are terrible slop. Make them better."

- Removed everything v3 and v3b added: the crimson dot and its ring pulse, footsteps, the dotted route, pines, contours, the climbs across the section gaps, the margin legs, the drawing heading rules, the rising-marker logic, the green summit strip. Deleted `Stage.astro`, `Summit.astro`, `src/lib/trail.ts` and every `--trail-*` and `--summit-h` token. No walker, cairn or signpost code remains.
- Added the range: two ridges behind the mountain band in paler greens (the logo's ridge mirrored, and wider and higher), drifting ±16 and ±32 px against the band on desktop (±4 and ±8 on phones). One fine paper line draws up the band's face to its summit with scroll.
- The band's top edge is now a smooth curve through the logo's traced points, not straight segments.
- At the end of the page the same ridge stands once more, small and pale, under the footer. The same trail draws to its top in ink before the page ends.
- Everything else is still. CSS only, `transform` and `stroke-dashoffset`, behind `@supports` and `prefers-reduced-motion`.
- Files: `src/lib/range.ts`, `src/components/RangeEnd.astro`, `src/components/MountainBand.astro`.
- Scripts: `trail-check.mjs` rewritten for v4 (clearances, drift, complete drawing, accessibility, sideways scroll, in Chromium, WebKit and Firefox). `trail-capture.mjs` writes `evidence-v4/v4-*`.
- Evidence: `evidence-v4/`. Design notes: `art-direction.md`, v4. Measurements: `perf.md`, v4.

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
