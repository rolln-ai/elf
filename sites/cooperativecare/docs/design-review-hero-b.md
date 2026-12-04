# Design review: hero B (v7)

Dec 4, 2026. Fable 5.2 critiqued `d7f35b9` (option B as the home hero, "more room to breathe"); this is that thread's second run, on `mcp:launch:8d80bd26…`. The builder (Claude Opus 5.5) applied the fixes and redeployed as `dpl_DtnV2E4vRAuZuk9miKtNbpGV3xdA`.

## Critique summary

**Verdict: ship after fixes.** The slop check was clean, the must-hold rules passed, and every face was whole. Eight fixes were requested.

## What was applied

| # | Fable's fix | Applied | How |
| --- | --- | --- | --- |
| 1 | Hours text runs together | Yes | The live line ("Closed now. Opens Monday at 9am, except holidays.") has its own line, and "9am to 1pm" is `nowrap`. |
| 2 | Phone order | **Adapted** | The order is now headline, lede, the hero Get help / Give a gift pair, hours, Gives Day, then photos. Fable suggested hiding the hero CTA pair on phones because the sticky header repeats it; that was **not** done, because Haydn's rule is a CTA in the header *and* the hero. To make room, the phone hero padding, gaps, and cell padding each drop one step on the ladder. At 390×844 the Gives Day line now ends at 738px, inside the first screen. |
| 3 | One emphasis rule in the header and hero | Yes | Get help is filled navy and Give a gift filled aqua, identically in both places, which a script checks. `src/lib/cta.ts` now allows exactly one two-primary group, the help + give audience pair, and the build still rejects any other group with two filled buttons. Contrast: white on navy 8.21:1, ink on aqua 6.6:1. Focus is the 3px ink ring with a 3px offset (white on navy grounds). |
| 4 | The fold cuts through faces at 1440×900 | Yes | Hero padding drops from 72 to 56 and the two big gaps from 56 to 36, both on the ladder (36 is the nearest step to the suggested 40). From 1024px up the band tiles are 4:3, anchored per photo (family 50% 8%, girl and volunteer 50% 45%, mother and baby 50% 35%). The whole hero ends at about 892px at 1440×900, with the Gives Day line ending at 543px. |
| 5 | One mark too many | Yes | The mark on "largest" is gone. On phones only "Pueblo" is marked. |
| 6 | Dead space in the CTA cell | Yes, with one cost | The row is `auto 1fr 1fr`, vertically centred, so the CTA cell fits its buttons and the hours fit on two lines at 1024. **Cost:** the dividers between cells 2 and 3 no longer line up with the band's column edges. The row's outer left and right edges still match the band and the 12-column container. |
| 7 | The Gives Day cell is solid bold | Yes | It is now normal weight, with only "Colorado Gives Day is Tuesday, December 8." in bold. |
| 8 | Two crops | Yes, adapted | The left band tile is width-fit, so `object-position` can't move it sideways. Instead its source is pre-cropped (`sack-volunteer-band.jpg`, the left 33px removed), which loses the third person's hair sliver. On phones the fifth impact figure (6,902 additional services) spans the full row. |

## Checks after the fixes (live, cooperativecare.elf.rolln.ai)

- **Interactions:** 74/74. New face check: for every band photo at 320, 375, 390, 430, 768, 900, 1024, 1100, 1280, 1366, 1440, and 1920, the visible part of the source, computed from its rendered size and object-position, must contain every face. The face spans were measured on grids: family 0.065–0.43 of the height, girl and volunteer 0.15–0.70, mother and baby 0.10–0.48. Nothing in the hero may overlap a photo. Also checked:
  - headline, CTAs, hours, and Gives Day on the first screen at 1440×900 and 1024×700;
  - hero CTAs, hours, and Gives Day on the first screen at 390×844;
  - the header and the hero use the same emphasis;
  - /hero-a/, /hero-b/, and /hero-c/ each answer one 301 to `/`.
- **Accessibility (axe):** 0 violations on 12 pages at 390 and 1440.
- **Lighthouse (mobile):** home 99/100/100 (LCP 2.0s from the three-photo band), /give/ and /get-help/ 100/100/100. SEO is 69 because of the noindex.
- **Redirects:** 166/166 (the 163 legacy paths plus the 3 retired previews), 0 failed.
- **Noindex:** the meta tag and `X-Robots-Tag` are on both hosts.
- **Captures:** [captures/v7/](captures/v7/).

## Skipped

- **Hiding the hero CTAs on phones** (Fable's fix 2): kept, per Haydn's header-and-hero rule.
- **Exact 40px gaps** (fix 4): 36px is used, the nearest step on the space ladder.
- **Shared column edges for the inner row dividers** (fix 6): given up for content-sized cells, as above.
