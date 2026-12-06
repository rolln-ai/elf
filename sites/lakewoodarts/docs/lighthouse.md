# Lighthouse, axe, and interactions

## Lighthouse 12.8.2, mobile preset (Dec 6, 2026, after design review round 1)

Run against https://lakewoodarts.elf.rolln.ai (deploy `dpl_8MvPr3MYYNbJBKTchDEaspBAEKiJ`). Raw reports are in `lighthouse/*.json`.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | --- | --- | --- |
| [/](https://lakewoodarts.elf.rolln.ai/) | 100 | 100 | 100 | 69 | 1.7 s | 0 | 0 ms |
| [/shows](https://lakewoodarts.elf.rolln.ai/shows) | 100 | 100 | 100 | 69 | 1.1 s | 0 | 0 ms |
| [/classes](https://lakewoodarts.elf.rolln.ai/classes) | 100 | 100 | 100 | 69 | 1.5 s | 0 | 0 ms |
| [/artists](https://lakewoodarts.elf.rolln.ai/artists) | 100 | 100 | 100 | 69 | 1.9 s | 0 | 0 ms |
| [/artists/sandy-guinn](https://lakewoodarts.elf.rolln.ai/artists/sandy-guinn) | 100 | 100 | 100 | 69 | 1.5 s | 0 | 0 ms |
| [/membership](https://lakewoodarts.elf.rolln.ai/membership) | 100 | 100 | 100 | 69 | 1.3 s | 0 | 0 ms |
| [/donate](https://lakewoodarts.elf.rolln.ai/donate) | 100 | 100 | 100 | 69 | 1.2 s | 0 | 0 ms |

SEO is 69 because of one audit, `is-crawlable`: every demo page is deliberately noindexed. Every other SEO audit passes.

## axe-core 4.14.1

`node scripts/axe.mjs <base> <axe.min.js> docs/axe.json <paths...>` checked 24 pages at 390 and 1440 (48 runs). It found **0 violations** at any impact. Results are in [axe.json](axe.json).

## Interactions

`node scripts/interactions.mjs <base>` passed **41 of 41**. Results are in [interactions.json](interactions.json). The checks are:

- **Headline breaks** at 1440, 960, and 390, with no one-word line. The 390 break is "A home for / Lakewood's / artists, and / anyone who wants / to make something." The 960 break is "A home for / Lakewood's artists, / and anyone who wants / to make something."
- **People first:** the hero photo starts inside the first screen at all three widths, Volunteer and Donate are visible in the header at all three, and nothing scrolls sideways.
- **The press:**
  - "Pull a print" is a real `<button>` with a visible focus ring.
  - Click, Enter, Space, and a mouse drag each pull a print, bump the edition, and change the caption and the photo description.
  - Mid-pull, the old and new prints cover the whole sheet.
  - Filmed frame by frame through two pulls, the first included, no frame is more than 5% bare paper. The first build failed this check at 98% on the first pull.
  - With reduced motion, a pull swaps the registered print in one step.
  - On a phone, a swipe on the squeegee scrolls the page and a tap pulls.
- **Other:** the menu opens, and Escape closes it. The "Original" button shows the color photo. No console errors or CSP violations appear on seven pages.
