# Skirt Green

Concept `blend`, by Claude Opus 5.5, made after the five-model round. Elf Days, Day 18, Mt. Carmel Wellness & Community Center, Trinidad, Colorado.

## How it got here

Haydn asked for one page that takes the best of the five and is both visually interesting and clean to read. It took three passes:

1. **"Hem and Lamplight" layered all five concepts' motifs:** cut-out dancers, ribbon swooshes, lit lamps in the type, and circle crops. Haydn said it was messy and AI sloppy.
2. **"Bulletin" stripped all of that out:** paper, small photos, and polite type. Haydn said it was plain and boring.
3. **This version** keeps Bulletin's clean structure and adds back one idea, pushed hard: big type and committed color.

## The idea

The girl's skirt in the folklórico photo is a bright green. The page opens on a solid field of that green, `#7FB86A`, sampled from the skirt's highlights and close to Mt. Carmel's own logo green. The photo sits beside the field at full height, so the skirt runs straight into it. A flat strip of the skirt's ribbon trim (gold, red, navy, and mint) hems the opening once. After that, each section commits to one solid color from the logo:
- navy for classes and events
- paper for places and history
- gold for giving
- ink for the footer

No section uses more than one ground, and no motif repeats.

## What each concept contributed

- **GPT:** people lead the page; the hem idea, here reduced to one flat strip; and dated events that hide themselves after they end.
- **Fable:** the directory that gives each place its own phone number.
- **Opus and Fable:** the plain weekly class list.
- **Gemini:** three big dates for the history, the Enterprise Zone line, and a footer that says who answers which number.
- **Muse:** restraint.

## Type and scale

- **Type is Mt. Carmel's own pairing.** Jost stands in for Futura PT and Alegreya for Calluna.
- **Big where it counts:**
  - The h1 reaches 86 px.
  - The event dates are 40 px gold on navy, readable across a room.
  - The history years are 96 px.
  - Section heads run up to 76 px.
- **Small sizes:** body text is 20 px, and nothing is under 17 px.

## Motion

There is one motion. In the history section, the 2006 photo of the collapsed roof gives way to the church today as the section scrolls past, using a CSS scroll-driven clip on a named view timeline. On desktop the photos stay pinned beside the years. With reduced motion, or in browsers without scroll timelines, the two photos sit side by side.

## Checks

`node sites/mtcarmel/concepts/blend/tools/check.mjs` passes:
- no horizontal scroll at six widths, from 1440 to 320
- no text under 17 px and no outside requests
- 441 visible words at 1440 and 435 on phones
- one h1 and alt text on every image
- 48 px tap targets, except links inside a sentence (WCAG 2.5.8's inline exception)
- AA contrast for every text pair, the lowest being mint on navy at 5.14:1
- dated rows hide on schedule

`screens/shoot.mjs` saves the four screenshots, taken with reduced motion.

All copy is from mtcarmelcenter.org, lightly cut.
