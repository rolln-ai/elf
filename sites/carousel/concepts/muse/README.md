# Wet paint (concept key: muse)

## The idea

This homepage is a painter's bench on clean white, ruled with the thick black line of the carousel's own coloring pages. Things arrive unpainted, and paint makes them come alive: the headline paints itself on load, and the first screen is a working paint table where visitors flood-fill a real coloring page, compare it with Scott's painted animal, and then plan a $3 ride.

## Signature motion

Reference 5, color sweep. In the headline "A magical menagerie of carved basswood animals", the words "magical menagerie" start as readable outlined letters, and a sweep of paint runs through them from left to right, one animal color after another, leaving each letter painted a different color like the lettering in the badge logo. The whole pass takes about a second, runs once, and starts from a legible state, so nobody waits to read. The same sweep answers a press elsewhere: choosing an animal to paint, and opening or stepping through an animal in the dialog, paints that animal's name in its colors. It is the only motion on the page.

The letters are real text. A visually hidden copy gives screen readers the whole words, and the split copy is `aria-hidden`. The sweep is plain CSS keyframes with a per-letter delay, and a few lines of JS split the letters. With `prefers-reduced-motion: reduce`, or without JS, the fully painted final state shows from the start.

## The paint table

A canvas flood fill bounded by the drawing's own lines. The line art is thickened once on an offscreen canvas to close small gaps, a click or tap floods the enclosed area with the chosen paint, and the original line art sits on top with `mix-blend-mode: multiply`, so color lands under the ink. Eight paints carry the animals' own names and colors: pig pink, rooster orange, peacock blue, dragon green, ring yellow, letter red, carousel violet, and bare wood. Each area is also a labeled button, so the whole table works by keyboard, and a polite live region announces each painted part. "Show me how Scott painted it" swaps in the real painted cut-out, and "Start over" clears the canvas.

Three of the five drawings are on the table: the pig, the alpaca, and the zebra. The elephant drawing is mostly hatching and lettering, and the gorilla drawing includes a rider and a bench, so both flood into confetti instead of clean parts. They stay in the animal dialog as painted cut-outs instead.

## Type, color, and contrast

One typeface: Baloo 2 (self-hosted WOFF2 with its OFL license in `fonts/`), a heavy, rounded face with a hand-painted feel that stays comfortable at body size. Four type sizes (18, 23, 30, and 40 px) plus the one display headline, and one spacing scale (8, 16, 24, 40, 64, and 96 px).

Four working colors besides ink, white, and the photos, sampled from the animals and checked with a contrast script:

| Use | Colors | Contrast |
| --- | --- | --- |
| Solid buttons | white on rooster orange `#B84A12` | 5.22 |
| Links and blue blocks | peacock blue `#155E9E` on white, and white on it | 6.72 |
| Open-today bar and green blocks | white on dragon green `#1E7A46` | 5.35 |
| Grounds for white animals | ink `#1D1B26` on pig pink `#F7B1C1` | 9.71 |

Every painted headline letter also passes on white: orange 5.22, blue 6.72, green 5.35, letter red 5.32, and violet 6.46.

## Phone and reduced motion

The phone version is its own layout, not a squeeze. The sticky bar keeps Visit, Animals, Volunteer, and Donate on one row (Story joins the bar at wider widths), and the first screen order becomes headline, plain line, today's hours, the two actions, and the top of the paint table. Targets are at least 44 px, focus is a thick orange outline, and there is no sideways page scroll at 1440, 1280, 1024, 768, 750, 390, or 320 px. With reduced motion, nothing animates and smooth scrolling turns off.

## What inner pages would do

Each animal gets its own page in the same bench language: the unpainted drawing where one exists, the painted animal large, its own line, and a printable coloring page. Visit, party, and group pages would reuse the hours table and the thick-ruled fact rows. The story page would run longer, with the bare-wood and painted pairs as its chapter breaks.

## Photos used

Coloring pages: pig, alpaca, and zebra from `drawings/`. Cut-outs: pig, alpaca, zebra, rooster, peacock, giraffe, elephant, gorilla, moose, lion, dragon-boat, coyote, panda, and rabbit. Photos: the giraffe neck in bare wood and painted, the carver meeting his rooster (cropped inside its frame), volunteers repairing, and the warm wide carousel view. The badge logo is shown small and whole. All images were resized copies; originals stay in `sites/carousel/docs/`.

## Test results

`screens/use.mjs` drives the page as a visitor in Chromium (Chrome) and WebKit at 1440, 750, and 390 px, plus an overflow sweep at 1280, 1024, 768, and 320 px. It reaches every section from the menu and returns with Back, paints by mouse and by keyboard, starts over, switches animals, swaps in Scott's painted version, opens and steps through the animal dialog and closes it with Escape, flips the giraffe, and checks today's hours, the directions, volunteer, and donate links, target sizes, and console errors. Final run: ALL PASS in both engines. `screens/shoot.mjs` produced the seven screenshots, including three frames through the headline sweep.

## Judgment calls

- Flood fill over hand-traced SVG areas, because the fill follows the real drawn lines and needs no tracing. Part buttons use seed points, and a press near a line searches a few pixels for the nearest open spot, so keyboard painting never silently fails.
- Part names follow the drawing's true regions, even where that is less tidy: the pig's body, head, and front legs are one enclosed area, and the zebra paints one stripe at a time, so its buttons say so.
- The story drops "with the help of a friend" for length. Nothing else was paraphrased across a fact boundary, and every quote, price, hour, and role comes from the shared brief.
- Winter break hours are coded as dated exceptions ahead of the regular week, in `America/Denver` time, and the winter line hides itself after January 3, 2027.

## Edits made after hand-in

The orchestrator (Opus 5.6) made three small fixes after Muse finished, and retook the screenshots:

- Today's row in the hours table now shows the winter-break hours when they apply. It had said "Closed" beside a bar that said "Open now."
- A sentence tying the $3 price to donations was removed, because the carousel does not say that.
- The giraffe's alt text now matches the carving's colors.
