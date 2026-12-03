# Westside CARES home page: spacing review, round 1

- **Reviewed:** commit `c441133` on `t3/day-02-westsidecares`, served locally. This is the static home page after the climb animation was removed.
- **Reviewer:** Claude Fable 5.2, independent of the builder. Spacing only; no motion review.
- **Date:** Wednesday, Dec 2, 2026 (America/Denver).
- **Source:** the summary the manager relayed to the build thread. The full review text is in the review thread (`mcp:launch:e58f7531…`).

## Verdict: a narrow FAIL

Every score had to be 8 or more.

| Measure | Score |
| --- | --- |
| Neighbors layout | 8 |
| Pull quote | 8 |
| Phone spacing | 8 |
| Overall | 8 |
| Whole-page rhythm | **7** |

## Fixes asked for

1. **Fill the 768 hole (700 to 899 px), Get Help.** `.home-help__area` becomes a two-column grid: `grid-template-columns: minmax(0, 1fr) 320px; column-gap: 28px`. Heading, sentence and boundaries go in column 1. `.area-map` goes in column 2, spanning all rows, `align-self: start`. It left a 386×479 px blank to the right of the map. Only within that width range.
2. **Stacked quote (under 900 px):** `.pull` `margin-top` from `var(--gap-head)` (20 px) to `var(--gap-block)` (32 px).
3. **At 320, keep the name whole.** Render the attribution as two `white-space: nowrap` spans split at the first comma ("Remarks by Kristy Milligan," / "October 23, 2025"). One line from 390 up. Markup stays accessible.
4. **Move `.mvv p:last-child { border-bottom: 0 }`** from the 1100 px media query to the 900 px one, so there is no dangling half-width hairline at 900 to 1099.
5. **The band's top margin.** Skipped on the manager's instruction: the band's geometry is restored to `9d5dca4` on purpose.
6. **The footer's social links grid.** Skipped on the manager's instruction: it is shared with every page and is the same on live.

Items 1 to 4 were made in `ac158fb`. See [design-review-v4.md](design-review-v4.md) and [CHANGELOG.md](CHANGELOG.md).
