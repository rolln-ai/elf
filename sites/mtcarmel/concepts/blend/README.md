# The Ribbon Hem, completed

Concept `blend`, by Claude Opus 5.5, built on GPT's concept (`../gpt/`). Elf Days, Day 18, Mt. Carmel Wellness & Community Center, Trinidad, Colorado.

## How it got here

Haydn asked for one page that takes the best of the five. It took four passes:
1. **Layered all five concepts' motifs:** messy.
2. **Stripped everything out:** plain.
3. **One new color idea:** not chosen.
4. **This version.** Haydn asked to go back to GPT's concept as the base.

GPT's look is unchanged:
- the cut-out folklórico dancers and ribbon loops
- the striped hem that sweeps as the calendar rises
- the navy calendar with gold dates
- the aerial photo of the campus
- the gold giving section with the ribbon around the garden and brick photos

Both scroll motions are GPT's own: the hem sweep and the ribbon wrap.

## What was added, in GPT's styles

GPT's page was the most distinctive in the round, but it left out several things the others covered. These were added without any new motif:

| Added | From | How it's set |
| --- | --- | --- |
| Every week: Zumba, Qi Gong, Yoga | Opus and Fable | A three-column strip in the calendar's own type sizes and mint rules, above the dated rows. The Zumba "starts again January 4" note hides after that date. |
| Rest Gathering for Caregivers (Feb 12) and Diabetes Education (Mar 12 and 13) | Opus, Gemini, Muse | Two more rows in GPT's calendar. Diabetes Education replaces a dated Yoga row that duplicated the weekly class. The list now lasts into March, and every row hides once its event ends. |
| Gardens and venues, with their own numbers | Fable | A third column in GPT's directory, between Visit and Health services. Sister Blandina Wellness Gardens has (719) 845-4873, and the venues have Noreen Perri at (719) 845-4875. |
| History: 1907, 2006, 2007, and the roof photo | Gemini and Fable | Set like the calendar, with big navy years on ruled rows and one photograph. |
| "Your contribution will be put to good use right here at home." with Donate | Fable | Leads GPT's gift section, above Legacy Bricks. |
| The Enterprise Zone tax credit line | Gemini | A small line under Legacy Bricks. |
| A footer that says who answers which number | Gemini | Classes, Giving, and Venues numbers beside the logo. |

The heading now always reads "Classes and events," because the section holds weekly classes as well as dated events.

## Checks

`node sites/mtcarmel/concepts/blend/tools/check.mjs` passes:
- no horizontal scroll at six widths, from 1440 to 320
- no text under 17 px and no outside requests
- one h1, alt text on every image, and 48 px tap targets
- AA contrast for every text pair
- dated rows and notes hide on schedule

`screens/shoot.mjs` saves the four screenshots. GPT's own README in `../gpt/README.md` covers the palette, grid, and motion.

All copy is from mtcarmelcenter.org, lightly cut.
