# The climb: changelog

All on Wednesday, Dec 2, 2026 (America/Denver), branch `t3/day-02-westsidecares`.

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
