# Mobile Lighthouse

## v4 (Dec 4, 2026), deploy `dpl_BGhEcCMMpKLA7KMxdwg9JJqYGAbB`

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | --- | --- | --- |
| [/](https://cooperativecare.elf.rolln.ai/) | 100 | 100 | 100 | 69 | 1.7 s | 0 | 0 ms |
| [/give/](https://cooperativecare.elf.rolln.ai/give/) | 100 | 100 | 100 | 69 | 1.1 s | 0 | 0 ms |

- **axe-core 4.10.3:** 0 violations on 12 pages at 390 and 1440 (24 runs).
- **Interactions:** 50/50, adding the CTA hierarchy, `aria-current` and menu checks to v3's 41 (see [review-v4.md](review-v4.md)).
- **Redirects:** 163/163, 0 failed.

## v2 (Dec 4, 2026)

Lighthouse 12.8.2, mobile preset, headless Chrome, run against https://cooperativecare.elf.rolln.ai/ after the v2 deploy (`dpl_Hx8qPVSXLn3TmMSkxqZNcGMqtneK`). Raw reports are in `lighthouse/*.json`.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | --- | --- | --- |
| [/](https://cooperativecare.elf.rolln.ai/) | 100 | 100 | 100 | 69 | 1.9 s | 0 | 20 ms |
| [/get-help/](https://cooperativecare.elf.rolln.ai/get-help/) | 100 | 100 | 100 | 69 | 1.4 s | 0 | 0 ms |
| [/give/](https://cooperativecare.elf.rolln.ai/give/) | 100 | 100 | 100 | 69 | 0.9 s | 0 | 0 ms |
| [/about/](https://cooperativecare.elf.rolln.ai/about/) | 100 | 100 | 100 | 69 | 1.4 s | 0 | 0 ms |
| [/stories/](https://cooperativecare.elf.rolln.ai/stories/) | 100 | 100 | 100 | 69 | 1.3 s | 0 | 0 ms |

SEO is 69 because of one audit, `is-crawlable`: every demo page is deliberately `noindex`. Every other SEO audit passes.

## axe-core

axe-core 4.10.3 checked 12 pages at 390 and 1440 (`node scripts/axe.mjs`, results in `axe.json`). It found **0 violations** at any impact. Rerun after the v3 deploy.

## Interactions

`node scripts/interactions.mjs https://cooperativecare.elf.rolln.ai` passed **41 of 41** checks after the v3 deploy `dpl_9K5ah2hUeuBFiEBsxeXbLsm51Grs` (`interactions.json`). That includes the v3 additions: the hero crop at 320, 375, 390, and 430 (the frame shows the whole asset and the sign sits below the lowest face), and the play plate on /, /get-help/, and /give/ at desktop and phone widths (labelled, at least 48px tall, and clear of the client's head):

- **Header and hero:** both calls to action appear in the header and the hero, the nav doesn't repeat them, and the home hero shows the Colorado Gives Day line.
- **Hours sign:** visible in the first screen at both widths.
- **Phone links:** every one is `tel:+17195437484`.
- **Give card:**
  - The Colorado Gives Day line is set in Besley at heading size.
  - The default is $50 monthly, with a "Suggested" tag on $50.
  - Choosing One time hides the monthly match line.
  - $100 and Other update the summary, and the monthly arithmetic is correct.
  - The button reads "Continue to Colorado Gives" and goes to PCCC's donate page.
- **Video:** loads only on click, from youtube-nocookie.
- **Doors and story cards:** clicking a door photo opens its page, clicking a story card title opens the story, and hovering changes the button fill.
- **Home services:** every row has a "How to get it" button and a linked thumbnail.
- **Stories page:** six photo cards sit above a text list with no blank tiles, and every excerpt ends on a whole word or an ellipsis.
- **Sticky header:** the desktop header stays at the top. On phones only the Get help / Give a gift row stays on screen.
- **Phone menu:** opens and closes, including with Escape.
- **Layout:** no horizontal scroll at 390.
