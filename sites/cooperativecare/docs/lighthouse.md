# Mobile Lighthouse (Dec 4, 2026)

Lighthouse 12.8.2, mobile preset, headless Chrome, run against https://cooperativecare.elf.rolln.ai/. Raw reports are in `lighthouse/*.json`.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | --- | --- | --- |
| [/](https://cooperativecare.elf.rolln.ai/) | 100 | 100 | 100 | 69 | 1.5 s | 0 | 0 ms |
| [/get-help/](https://cooperativecare.elf.rolln.ai/get-help/) | 100 | 100 | 100 | 69 | 1.2 s | 0 | 0 ms |
| [/give/](https://cooperativecare.elf.rolln.ai/give/) | 100 | 100 | 100 | 69 | 1.1 s | 0 | 0 ms |
| [/about/](https://cooperativecare.elf.rolln.ai/about/) | 100 | 100 | 100 | 69 | 1.3 s | 0 | 0 ms |

SEO is held at 69 by a single audit, `is-crawlable`, because every demo page is `noindex` on purpose. Every other SEO audit passes. When `PUBLIC_INDEXABLE=true` is set at cutover, the noindex is removed.

## axe-core

axe-core 4.10.3 checked 12 pages at 390 and 1440 (`node scripts/axe.mjs`; results in `axe.json`). It found **0 serious or critical** issues and 0 moderate. The only finding on the first run, small ink text on teal brand tiles, was fixed before this run.

## Interactions

`node scripts/interactions.mjs https://cooperativecare.elf.rolln.ai` passed 20 of 20 checks (`interactions.json`):

- Header and hero calls to action are present.
- The nav does not repeat the header buttons.
- The sign is inside the first screen at 1440 and at 390.
- Every phone link uses `tel:+17195437484`.
- The give card defaults to $50 monthly. One time, $100 and Other each update the button, and the monthly arithmetic is correct.
- The video loads only on click, from youtube-nocookie.
- Every door and story row has media and a button, and hover changes the button's fill.
- The phone header shows Get help and Give a gift.
- The menu opens and closes, including with Escape.
- There is no horizontal scroll at 390.
