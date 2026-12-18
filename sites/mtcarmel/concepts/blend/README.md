# Bulletin

Concept `blend`, by Claude Opus 5.5, made after the five-model round. Elf Days, Day 18, Mt. Carmel Wellness & Community Center, Trinidad, Colorado.

## How it got here

Haydn asked for one page that takes the best of the five and is both visually interesting and clean to read. The first attempt, "Hem and Lamplight," layered the five ideas together: cut-out dancers, ribbon swooshes, lit lamps in the type, and circle-cropped photos. Haydn said it felt messy and AI sloppy, and it did. It used five motifs and seven background bands. It also had the familiar tells: uppercase eyebrow labels, a pin icon over the headline, "·"-separated metadata, arrow icons, and "+" toggles.

This version keeps what each concept got right about the content and drops every ornament:

- **GPT:** people lead, and dated events hide after they end.
- **Opus and Fable:** a plain weekly class list.
- **Fable:** the directory that gives each place its own phone.
- **Gemini:** three dates for the history, the Enterprise Zone line, and a footer that says who answers which number.
- **Muse:** restraint.

The page is interesting because of Mt. Carmel's own photos and its type, not because of decoration.

## Decisions

- **Type is Mt. Carmel's own pairing.** The live site sets Futura PT with Calluna. Jost stands in for Futura in headings, labels, times, and buttons. Alegreya stands in for Calluna in reading text. Body text is 20 px, and nothing is under 17 px.
- **Four colors, each with one job:** paper (ground), ink `#081B33` (text and the footer), green `#3B7645` (actions only), and sand `#F0E6D4` (the history band). The lowest text contrast is 5.44:1, white on the green buttons.
- **The opening is three real program photos:** folklórico dancers, a cooking class, and a young saxophonist, at equal size, under the headline. On phones the dancers come first and the headline sits on plain paper, never over faces.
- **The schedule is set like a printed bulletin:** when on the left, what on the right, and thin rules between rows. "Coming up" rows and the Zumba start note hide themselves after their dates (`home.js`).
- **The directory has one row per place.** Each row says who runs it and which number to call. The Sister Blandina line, (719) 845-4873, appears only beside the gardens. Salud's numbers are labeled as Salud's.
- **One motion.** In the history band, the 2006 roof photo gives way to the church today as the section scrolls through (a CSS scroll-driven clip). With reduced motion, or in browsers without scroll timelines, the two photos sit side by side.
- **Left out:** no cards, rounded pills, eyebrow labels, icons, arrows, accordions, gradients, or decorative SVG.

## Checks

`node sites/mtcarmel/concepts/blend/tools/check.mjs` passes. It checks:
- no horizontal scroll at 1440, 1280, 1024, 768, 390, and 320
- no text under 17 px and no outside requests
- 447 visible words at 1440 and 441 on phones
- one h1 and alt text on every image
- 48 px tap targets, except links inside a sentence (WCAG 2.5.8's inline exception)
- AA contrast for every text pair
- dated rows hide on schedule

`node sites/mtcarmel/concepts/blend/screens/shoot.mjs` saves the four screenshots, taken with reduced motion.

All copy is from mtcarmelcenter.org, lightly cut.
