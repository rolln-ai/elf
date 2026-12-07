# Art direction: The Crew

Concept C from [concepts/opus-2/concept-c](../concepts/opus-2/concept-c/README.md), picked by Haydn on Dec 7, 2026 ("Build C, The Crew").

The site reads like the crew's own gear: a teal crew tee, a magenta name tag, a pennant, and a season sheet pinned in the barn. The people lead every page.

## Type

- **Unbounded 900, caps** for display. Every display heading uses `Heading.astro`, which caps the size so the longest word fits its column at any width (`--chars`, with M and W counted wider). `text-wrap: balance` keeps lines even.
- **Figtree** 400, 600, and 800 for text.
- **Permanent Marker** only for the word written on a name tag.
- All fonts are self-hosted latin subsets in `public/fonts` (about 117 KB for seven files), with the two most used preloaded.

## Color

| Token | Hex | Use | Contrast |
| --- | --- | --- | --- |
| ink | #0C2B33 | text, panels | |
| tee | #1DA8C9 | crew tee, hero, Volunteer | ink on tee 5.32 |
| tee-deep | #0B6F86 | list markers | tag on tee-deep 5.60 |
| cone | #C8137E | name tag head, Donate | tag on cone 5.29 |
| carrot | #F26A1F | motto, shop band | ink on carrot 4.87 |
| beet | #8E0F2B | Gives strip, Back the crew | tag on beet 9.03 |
| sprout | #8DC63F | figures, stories head | ink on sprout 7.30 |
| tag | #FFFBF4 | paper, cards | |
| peach | #F7DCC4 | calendar, staff | |

No gradients. No stock icons: the only glyphs are the pennant and the hand-drawn underline mark, both drawn here.

## Elements

- **Name tag.** "HELLO, my job on the farm is" with the job in marker. On inner pages, "HELLO, we are" holds the program name (L.E.A.D., Green Adventures).
- **Pick a farm job.** Six chips (Grow, Build, Cook, Sell, Bees, Chickens). Each job opens three real paths: who it is for, the program or shift, and a link. Without JavaScript each chip is a link to its own panel.
- **Pennant** kicker on section and page heads.
- **Season sheet.** LYG's real figures as ruled rows with a sentence each, not a stat strip.
- **Group portraits** full width, positioned so no caption or button covers a face at any width.
- **Home hero, round 6.** One message: kicker, H1 with the marker swoosh, lede, and the crew photo with its caption. The "LYG CREW SINCE 1996" pennant and the kicker flag are gone from the home hero, and "Pick a farm job" sits in its own band directly below it.

## Photos

Only LYG's own photos (132 downloaded from its site, resized to 1400px and served as AVIF and WebP at several widths). Not used: LYG's iStock photo and the cartoon in its horticultural therapy story.
