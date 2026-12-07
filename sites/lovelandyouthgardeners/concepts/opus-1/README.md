# Elf Days Day 7: Loveland Youth Gardeners, concept pitches (Opus 1)

Design review only. Two concept pitches with rough static comps. Nothing here is the built site.

| | Concept A: The Plot | Concept B: The Stand |
| --- | --- | --- |
| Idea | The farm's site plan is the homepage, and every spot on it is a door. | LYG branded like a great little food company, with the teens who sell the produce as the faces. |
| Type | Bricolage Grotesque, Instrument Sans, DM Mono | Shrikhand, Figtree, Kalam |
| Ground | Navy plan sheet, mulch-tan farm, white page | Beet-red sign, kraft crate labels, cream page, chalkboard |
| Motion | Tile and zone light each other up; the walking route crawls to the gate | The farm token turns; crates lift; the hang tag swings once |
| Pitch | [concept-a/README.md](concept-a/README.md) | [concept-b/README.md](concept-b/README.md) |
| 1440 | [concept-a-1440.png](concept-a/concept-a-1440.png) | [concept-b-1440.png](concept-b/concept-b-1440.png) |
| 1440 scroll | [concept-a-1440-scroll.png](concept-a/concept-a-1440-scroll.png) | [concept-b-1440-scroll.png](concept-b/concept-b-1440-scroll.png) |
| 390 | [concept-a-390.png](concept-a/concept-a-390.png) | [concept-b-390.png](concept-b/concept-b-390.png) |
| 390 scroll | [concept-a-390-scroll.png](concept-a/concept-a-390-scroll.png) | [concept-b-390-scroll.png](concept-b/concept-b-390-scroll.png) |

References and pattern notes: [refs/README.md](refs/README.md).

## Scripts

Run from the repo root with `playwright` and `sharp` on `NODE_PATH` (the repo has no root install for them).

- `scripts/ref-shots.cjs <outdir>` shoots the reference sites.
- `scripts/prep-assets.cjs <srcdir>` crops the comp photos from LYG's originals (downloaded from their Square CDN at width=2400, saved as `<id>.img`).
- `scripts/logo-mark.cjs <in> <out>` cuts the fists mark out of the "What's happening at LYG?" graphic.
- `scripts/shoot-comp.cjs <a|b>` renders a comp to PNG at 1440 and 390.

## Notes for the manager

- Every photo is LYG's own. No faces are covered; tags and the token sit on flowers, shirts, or ground.
- The farm plan in A is a diagram. The aerial map shows the street, club, parking, and walk, but not the farm's interior.
- B shows no prices, because the site lists none. The herbs tile is a labeled placeholder.
- The contact page mailto typo (`lovlenadyouthgardeners`) is not reused; comps use no email links.
