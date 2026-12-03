# Westside CARES climb v4: independent design review

> **Outcome:** superseded. After this review, Haydn decided to remove the scroll animation altogether ("Lets get rid of the scrolling animation thing, its really distracting"). The round-2 review was cancelled.
>
> - **Removed:** the trail and the ranges, the subject of findings (a) to (d) and items 1 to 5.
> - **Kept:** the axe fixes (items 6 and 7) and the Neighbors fixes (item 8).
> - **Restored:** the band, to its static `9d5dca4` design.
>
> See [art-direction.md](art-direction.md), "Final state".

- **Reviewed:** commit `8ea0617` on `t3/day-02-westsidecares`, served locally (not deployed).
- **Reviewer:** Claude Fable 5.2, independent of the builder.
- **Date:** Wednesday, Dec 2, 2026 (America/Denver).
- **Verdict: FAIL.** The three ridges are good and stay. The trail and the closing ridge fail.

This file records the review summary as the manager relayed it. What the builder changed in response is in [art-direction.md](art-direction.md) (v4.10) and [CHANGELOG.md](CHANGELOG.md).

## Scores

| Measure | Score | Bar | Result |
| --- | --- | --- | --- |
| Craft | 6 | 8 or more | FAIL |
| Restraint | 8 | | PASS |
| Reference fit | 6 | 7 or more | FAIL |
| Slop | 3 | 2 or less | FAIL |
| Cheesy | 2 | | PASS |
| Delight | 4 | | |
| Phone | 7 | | PASS |
| Spacing | 8 | | PASS |

Engineering:

| Check | Result |
| --- | --- |
| axe | **FAIL**, 2 violations. Both are also on the live v3b; the bar is zero |
| Reduced motion, no JS, `aria-hidden` | PASS |
| CSP and `vercel.json` untouched | PASS |
| Sideways overflow, CLS, throttled frames | PASS |
| Lighthouse | Mobile 100, desktop 100. PASS |

## Findings

- **(a) The trail is stretched.** On desktop its SVG stretches x and y unequally: 1.44 px per unit across against 0.70 up. The switchbacks are squashed about 2:1. The right turn comes to a point, the left turn is a tight loop, and the top ends in a hook. It reads as a Z scribble.
- **(b) The first leg reads as a ruled line.** It is a dead-straight line in from the right edge: about 713 px at 1440 and 950 px at 1920. It runs about 20 px above the hours card's top edge, so it reads as a ruled line that is slightly off.
- **(c) The tonal steps are uneven.** Lightness runs stucco 95, far 87, mid 75, band 47. The middle range reads as a pale slab.
- **(d) The closing ridge floats.** It is a 93 px pale strip with a flat-cut bottom, between the stucco page and the stucco footer. It also repeats the same squiggle.
- **(e) Neighbors is fixed, with residual flaws.**

## Changes asked for, in priority order

1. Redraw the trail in its own unstretched box: fixed aspect (`preserveAspectRatio="xMidYMin meet"`), anchored to the summit, width `clamp(200px, 30vw, 420px)`. Three legs that shorten as they climb, about 100%, 62% and 38% of the box width. Each turn has an on-screen radius of 10 px or more. It ends 6 px below the summit with no hook. Keep paper at 72% opacity, 1.25 px on desktop and 1 px on phones, and the draw-with-scroll technique with the computed on-screen length.
2. Start the trail on the band, not at the screen edge. No leg longer than 420 px at any width, and no straight lines: each leg gets a slight bow (a cubic with 6 to 10 px of sag). Keep 32 px or more between the trail and the hours card at 1440, and 18 px or more from any text at all widths.
3. Closing ridge: preferably, set the footer background to the far tone so the ridge is the footer's top edge, and verify all footer text at 4.5:1 or better. If that cannot be made to look right, delete `<RangeEnd>`.
4. Remove the ink trail from the closing ridge either way. One trail on the page.
5. Even out the tonal steps: the middle range from 72% sage to 100% (`#93ab6e`), the far range from 30% to 38%. Check by eye at 1440 and 390 and measure the lightness steps.
6. Hero portrait row for keyboards: `tabindex="0"`, `role="group"` and an `aria-label` on `.fence--hero > .fence__row`, as the gallery row has. This fixes axe `scrollable-region-focusable` at 390 and 320.
7. Preview banner landmark: wrap `.demo-note` in `<aside aria-label="About this preview">` or move it inside `<header>`. This fixes axe `region` at all widths. Run axe at 1440, 1024, 390 and 320 and confirm 0 violations.
8. Neighbors from 1100 px: `align-self: center` on `.pull` so it centers against the three statements, raise it from 40 px to 44 px so it fills the column, and drop the bottom rule under "Our values". At 320, give the attribution `text-wrap: balance`.

If the redrawn trail still reads as a scribble at 1440, 1024, 390 or 320 after a genuine attempt, remove it and ship the ranges alone. The reviewer says that would score higher than the current version. Judge with 3x zooms, not thumbnails.

## Spacing reviews of the static page

- Round 1, `c441133`, narrow FAIL: [design-review-v4-spacing.md](design-review-v4-spacing.md).
- Round 2, `ac158fb`, PASS (Neighbors 9, pull quote 9, whole-page rhythm 8, phone 9, overall 9): [design-review-v4-spacing-round2.md](design-review-v4-spacing-round2.md).

The preview was then deployed as `dpl_AhQ4UPvU9ReF4eVwTMaaswRWaKmx`.

### Round 1 summary (`c441133`)

An independent spacing-only review (Claude Fable 5.2) after the climb was removed. **Verdict: a narrow FAIL.** Every score had to be 8 or more.

| Measure | Score |
| --- | --- |
| Neighbors layout | 8 |
| Pull quote | 8 |
| Phone spacing | 8 |
| Overall | 8 |
| Whole-page rhythm | 7 (the fail) |

Fixes made, as the manager specified:

1. **Get Help at 700 to 899 px.** The Service Area block left a 386×479 px blank to the right of the map. It is now two columns: heading, sentence and boundaries on the left, the 320 px map on the right, 28 px apart. A last flexible row takes the map's extra height, so the words stay together. Below 700 and from 900 nothing changes.
2. **Stacked pull quote (under 900 px).** The space above it goes from `--gap-head` (20 px at 390) to `--gap-block` (32 px).
3. **Attribution at 320.** It renders as two unbreakable parts split at the first comma, "Remarks by Kristy Milligan," and "October 23, 2025". At 320 they stack as two lines and the name never breaks. From 390 up it is one line. The text content is unchanged: two spans and the space between them, with no added punctuation.
4. **No rule under the last statement from 900 px,** where the statements sit beside the remark. Before, that held only from 1100, which left a half-width hairline at 900 to 1099.

Skipped on purpose:

- Item 5, the band's top margin. The band's geometry is restored to `9d5dca4` deliberately.
- Item 6, the footer's social links grid. It is shared by every page and is the same on live.

