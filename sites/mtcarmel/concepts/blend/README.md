# Hem and Lamplight

Concept `blend`, by Claude Opus 5.5, made after the five-model round at Haydn's request: take the best of each concept and make one page that is both visually interesting and clean to read. Elf Days, Day 18, Mt. Carmel Wellness & Community Center, Trinidad, Colorado.

## What came from where

| Part | From | Why it stayed |
| --- | --- | --- |
| Opening: cut-out folklórico dancers, ribbon loops, the centered headline, and the hem that sweeps into the calendar | GPT, The Ribbon Hem | People lead, the light ground avoids a harsh dark-to-photo band, and the hem is the page's one scroll-tied motion. |
| "Coming up" events with big gold dates, opening for details and hiding after they end | GPT | The most useful block in the round, and it never shows a past event. |
| "Every week" class list beside it | Opus, Lamplight, and Fable | The weekly classes are what most visitors want; a plain list reads faster than an accordion. |
| "On campus and downtown" directory: name, one line, and that place's own contact | Fable, Lamps on | The cleanest way to separate Mt. Carmel's line from Salud's, the venues line, and the downtown gardens line. |
| History as three dates beside the 2006 roof photo | Gemini, Beacon & Brick, with Fable's heading | Short, scannable, and in the org's own words. |
| Giving headline with lit lamps in every o | Fable | The most memorable type in the round, used once, on the dark ground where it glows. |
| Legacy Bricks in two circles wrapped by the ribbon | GPT | Ties the dancers' ribbon to the garden's bricks without another motif. |
| Enterprise Zone tax credit line | Gemini | Useful to donors and sourced from Ways to Support. |
| Footer that says which number reaches whom | Gemini | Fixes the live site's mixed phone numbers. |
| Restraint: one section idea at a time, no cards | Muse, One Brick, One Name | Keeps the page clean. |

What was left out: the lamp post spine (Opus), string lights (Fable), the brick strip dividers (Opus and Muse), and the history spine animation (Gemini). Each was good on its own, but together they would have been four motifs.

## Checks

`node sites/mtcarmel/concepts/blend/tools/check.mjs` (adapted from Fable's) passes. It checks:

- no horizontal scroll at 1440, 1280, 1024, 768, 390, and 320
- no text under 17 px and no outside requests
- 443 visible words on phones and desktop
- one h1, alt text on every content image, and 48 px tap targets
- AA contrast for every text color pair (lowest 5.14:1)
- dated notes and events hide on schedule

The two cut-out dancer images have empty alt because their wrapper carries the description.

`node sites/mtcarmel/concepts/blend/screens/shoot.mjs` saves the four screenshots.

All copy is from mtcarmelcenter.org, lightly cut. Registration is by phone at (719) 845-4838. The downtown gardens line, (719) 845-4873, appears only beside Sister Blandina Wellness Gardens.
