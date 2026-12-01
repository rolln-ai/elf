# Before and after

Captured Monday, Nov 30, 2026 (America/Denver) in a 1280×800 browser. The "after" shot is the current design from the art direction in art-direction.md. "Before" is https://weecycle.org/. "After" is the preview at https://elf-weecycle.vercel.app/.

## What the live homepage shows today

![weecycle.org homepage hero](before-after/before-home.jpg)

![weecycle.org holiday promo with the hidden placeholder heading above it](before-after/before-campaign.jpg)

Read straight from the live page's DOM (what screen readers, search engines and link previews get):

| Element | weecycle.org today |
| --- | --- |
| H1 | `Connectingwee onesto baby essentials` |
| First H2 | `Add Your Heading Text Here` (Elementor placeholder, still in the page) |
| Other H2s | `WhatWe Do`, `WeeCycle'sImpact 2024:A Year in Review` |
| Impact counters before scrolling | `0`, `0`, `0`, `0` |
| Monthly giving amounts | `$ 0` four times until a script animates them |
| Share title | `Home - Weecycle` |

The counters only show real numbers after a scroll-triggered animation runs. Anyone who doesn't scroll there, has scripts blocked, or reads the page through a crawler or screen reader gets zeros.

## The rebuild

![Rebuilt homepage](before-after/after-home.jpg)

| Element | Rebuild |
| --- | --- |
| H1 | `Connecting wee ones to baby essentials` |
| H2s in order | `Give little ones a little more`, `Upcoming Distribution Events`, `WeeCycle has two main programs`, `WeeCycle’s Impact 2024: A Year in Review`, `Our Process`, `Help Increase Our Impact` |
| Placeholder text | None |
| Impact numbers in the HTML | `7,112,288`, `765,758`, `146,867`, `945,577` |
| Monthly giving amounts in the HTML | `$12`, `$25`, `$50`, `$100` |
| Share title | `WeeCycle \| Connecting wee ones to baby essentials`, with a custom 1200×630 image |

The numbers are plain text in the HTML. There is no count-up animation, so nothing can leave them at zero.

## Lighthouse, mobile, on the preview

Run locally with Lighthouse 13.6.0 and mobile emulation against https://elf-weecycle.vercel.app/ on Nov 30, 2026, after the art-direction rebuild (deploy `dpl_EFEfQauVjJpKmCH2fKAyurupTTCv`). The PageSpeed Insights API had hit its daily anonymous quota.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 100 | 100 | 100 | 69 | 1.2 s | 0.002 |
| `/donate/` | 100 | 100 | 100 | 69 | 1.4 s | 0 |
| `/get-help/partners/` | 100 | 100 | 100 | 69 | 1.0 s | 0 |
| `/about-us/` | 100 | 100 | 100 | 69 | 1.4 s | 0 |

SEO is 69 only because the demo is deliberately noindexed. That audit passes once the noindex rules come off at cutover (see HANDOFF.md).
