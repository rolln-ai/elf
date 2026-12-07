# Lighthouse, axe, and interactions

## Lighthouse 12.8.2, mobile preset (Dec 7, 2026, first full preview)

Run against https://lyg.elf.rolln.ai (deploy `dpl_3ZS6YtdBsYpHrKmxVmtpNyyHLDEo`; the next deploy, `dpl_DTYSewpHxJnN2wewigHsHeXyEgxx`, only changed two links and removed one hot-linked logo). Raw reports are in `lighthouse/*.json`.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | --- | --- | --- |
| [/](https://lyg.elf.rolln.ai/) | 100 | 100 | 100 | 69 | 1.8 s | 0 | 0 ms |
| [/lead](https://lyg.elf.rolln.ai/lead) | 100 | 100 | 100 | 69 | 1.7 s | 0 | 0 ms |
| [/donate](https://lyg.elf.rolln.ai/donate) | 100 | 100 | 100 | 69 | 1.8 s | 0 | 0 ms |

SEO is 69 because of one audit, `is-crawlable`: every demo page is deliberately noindexed. Every other SEO audit passes.

## axe-core 4.10.3

28 pages (27 routes plus the 404) at 390 and 1440, 56 runs: **0 violations** at any impact. A local run over all 63 built pages also found 0. Results: [axe.json](axe.json). Rerun: `node scripts/axe.mjs https://lyg.elf.rolln.ai <axe.min.js> docs/axe.json / /lead ...`

## Interactions

`node scripts/interactions.mjs https://lyg.elf.rolln.ai`: **34 of 34 pass**. See [interactions.txt](interactions.txt). Covered: the picker as a labelled radiogroup with roving tab stop, arrow keys with wrap, Home, End, Space, Enter, click, tiles, `/#job-sell` deep link, visible focus, 44px chips at 320 and 1440, aria-live name tag, reduced motion swap, and the no-JS fallback (plain links, all panels shown); the menu (button, Enter, Escape returns focus, second click closes, no-JS link to the footer site map); Volunteer and Donate in the header at 320, 390, 768, 1024, 1440, and 1920; and the Colorado Gives notes gone on Dec 9.

## Layout sweep

`node scripts/sweep.mjs http://localhost:4326 <dir>`: all 63 pages at 320, 390, 768, 1024, 1440, and 1920. 0 findings (no sideways scroll, no heading, button, chip, or tag wider than its box).
