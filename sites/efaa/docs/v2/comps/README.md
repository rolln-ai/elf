# EFAA v2 hero comps

Three first views, drawn Dec 3, 2026 after Haydn's note on v1. All three share the new header (utility row, main row with Get help outline and Donate filled) and the same give card. Sheet: [contact-sheet.png](contact-sheet.png).

## What was wrong with v1

Seen live at 1440, 1024 and 390 ([../before/](../before/)):

1. **The quote.** The opening mark was indented with the text, so the second line started 50px to the right of the attribution and the deck under it. At 1024 it broke into three ragged lines ("Now, I can / sleep at / night."). At 152px with 0.9 leading the descenders of line one touched the ascenders of line two.
2. **No action in the hero.** The only button was Donate in the header, 400px from the quote. The donate form was a full screen further down. The hero and the ask read as two separate things.
3. **Nothing moved, and the video was a text link.**
4. **It read as a newspaper, not an organisation.** No proof numbers (the impact was one sentence), no programs, no rating, three stacked strips of chrome, hairlines everywhere and long stretches of white with no rhythm.

## The comps

| | A. The seam | B. Full bleed | C. The ink band |
| --- | --- | --- | --- |
| Shots | [1440](comp-a-1440.png) [1024](comp-a-1024.png) [390](comp-a-390.png) | [1440](comp-b-1440.png) [1024](comp-b-1024.png) [390](comp-b-390.png) | [1440](comp-c-1440.png) [1024](comp-c-1024.png) [390](comp-c-390.png) |
| Source | [comp-a.html](comp-a.html) | [comp-b.html](comp-b.html) | [comp-c.html](comp-c.html) |
| Idea | Telma's photo bleeds off the left edge, her words sit right, a horizontal give bar crosses the seam | One wide food bank photograph edge to edge, EFAA's headline in a white panel breaking the bottom edge, give card floating right | An ink band holds Telma's words in white. Her photo is taller than the band and breaks out of it. The give card sits on the band's edge and laps over the photo |

## Pick: C

Against Haydn's four points:

- **Quote spacing.** All three fix the setting the same way (below). C gives it the most room: white on ink at 116px, two hand-set lines, nothing beside it competing.
- **Motion and video.** Same for all three; built in step 3.
- **CTA part of the hero.** In C the card is physically on the band's edge and overlaps the photo, so band, photo and card are one object. In A the bar hangs below the words and reads as a toolbar. In B the card floats well but the hero no longer leads with a named person.
- **"Well organised non-profit I should help."** C is the only one with a ground. The ink band gives the page a spine that the proof band, the donate band and the footer can repeat, which is what makes the reference sites (GiveDirectly, IRC, Feeding America) read as institutions. A is still v1's white newspaper page with a card added.

Against the slop list: no gradient, glow, glass, icons, arrows, pills or eyebrow labels. One shadow, on the one card that sits over a photo. The dark ground is EFAA's own blue-black ink with the logo gold as the quote mark, not a tinted mood colour, and it holds a real family photograph. Radius is 6 to 8px on controls, the card and the photo, and nowhere else. B was rejected partly because the unnamed food bank photo cannot carry a quote (art direction, section 7), so the first view would have led with a slogan.

What C gives up: the photo is no longer full-bleed. It is 544px wide and 560px tall at 1440, which suits a 1500px phone photograph better than v1's edge-to-edge crop.

## Quote setting (all widths)

- League Gothic, sentence case. 116px at 1440, 85px at 1024, 56px at 390. Line height 1.0.
- Two lines, broken by hand after "sleep": "Now, I can sleep / at night." 16 characters on the long line.
- The opening mark hangs in the left margin in gold, so "Now", "at", the attribution and the deck share one left edge.
- Attribution 18px under the quote: the name in bold, EFAA's own description after it. Deck under that, 30em, `text-wrap: pretty`, the story link kept on one line.
