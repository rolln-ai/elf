# Lighthouse, axe, and interactions

## Lighthouse 12.8.2, mobile preset (Dec 7, 2026, after design review round 4)

Run against https://lyg.elf.rolln.ai (deploy `dpl_ALqY7tpGYz3YqoP2AhU3md2q8UAV`). Raw reports are in `lighthouse/*.json`.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | --- | --- | --- |
| [/](https://lyg.elf.rolln.ai/) | 100 | 100 | 100 | 69 | 1.5 s | 0 | 0 ms |
| [/programs-1](https://lyg.elf.rolln.ai/programs-1) | 100 | 100 | 100 | 69 | 1.1 s | 0 | 0 ms |
| [/donate](https://lyg.elf.rolln.ai/donate) | 100 | 100 | 100 | 69 | 1.7 s | 0.002 | 0 ms |

SEO is 69 because of one audit, `is-crawlable`: every demo page is deliberately noindexed. Every other SEO audit passes.

## axe-core 4.10.3

All 61 built pages plus the 404 at 390 and 1440, 124 runs: **0 violations** at any impact. Results: [axe.json](axe.json). Rerun: `node scripts/axe.mjs https://lyg.elf.rolln.ai <axe.min.js> docs/axe.json / /lead ...`

## Interactions

`node scripts/interactions.mjs https://lyg.elf.rolln.ai`: **40 of 40 pass** (round 6). See [interactions.txt](interactions.txt). Covered: the six job cards as the only picker (Grow current on load, click and Enter open a panel and move focus there, the cards stay in view, no hash change, visible focus, three paths side by side at 1440, `/#job-sell` deep link, 44px panel buttons at 320, and the no-JS fallback with plain links and all panels shown); the menu (button, Enter, Escape returns focus, second click closes, no-JS link to the footer site map); Volunteer and Donate in the header at 320, 390, 768, 1024, 1440, and 1920; the menu button saying Close when open; the Colorado Gives notes gone on Dec 9; with the clock at Dec 10, no "Colorado Gives Day" text on /, /donate, or /events and the festival card in the Gives card's place; on Dec 7, the Gives card shown and the festival card waiting; the phone series bar reading "Volunteer preview. Official site →" and linking the official site, a space before the Gives strip arrow, the series bar and Gives strip links at least 44px tall and each bar one line at 320 and 390; and the farm stand board saying the 2026 market is over.

## Layout sweep

`SITEMAP=1 WIDTHS=320,390,768,1440,1920 node scripts/sweep.mjs https://lyg.elf.rolln.ai <dir>`: all 62 built pages plus the old sitemap URLs (70 URLs, all 67 sitemap URLs covered), with lazy media loaded, at 320, 390, 768, 1440, and 1920. 0 findings (no sideways scroll, no heading, button, chip, or tag wider than its box, no word whose text covers two lines anywhere in the header, main, or footer, no one-word orphan on a display heading, card title, or lede, no H1 under 30px at 400px or narrower, no H2 as large as the H1, no H2 or H3 over 70 characters or ending in "!", no page over 12,000px at 1440, no card over 700px wide that is not `.wide` at 768 and up, and no link whose text is a raw URL or "click here").
