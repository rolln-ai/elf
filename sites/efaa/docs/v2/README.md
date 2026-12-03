# EFAA v2: the ink band

Design pass of Dec 3, 2026, after Haydn's note on v1: the quote was awkwardly spaced, nothing moved, there was no video, the CTA felt separate from the header, and the site did not read as a well organised non-profit. v1 is tagged `efaa-v1` (commit `80464ab`). Live: https://efaa.elf.rolln.ai/

This file replaces sections 5, 6, 8 (header, hero, doors, impact, donate, footer) and 10 of [`../art-direction.md`](../art-direction.md). Colour, type families, photographs, captions and the Spanish rules in that document still hold.

- Comps and the pick: [`comps/README.md`](comps/README.md), [`comps/contact-sheet.png`](comps/contact-sheet.png)
- v1 as it was: [`before/`](before/)
- v2 on the live demo: [`after/`](after/) (first views at 1440, 1024 and 390; full home pages)
- Checks: [`evidence/`](evidence/), [`lighthouse/`](lighthouse/)

## What changed

| Haydn's point | v1 | v2 |
| --- | --- | --- |
| The quote is awkwardly spaced | 152px at 0.9 leading, mark indented with the text, three ragged lines at 1024 | 116 / 85 / 56px at 1.0 leading, two hand-set lines, the opening mark hung in gold outside the text edge, attribution 18px under it |
| No nice animations or videos | None; the video was a text link | Entrance reveals, hover and press states, count-up on the proof numbers, selection feedback on gift amounts, a header that condenses. EFAA's own video plays in the page from a facade |
| The CTA feels separate from the header | One Donate button in the header, the form a screen further down | The give card sits on the edge of the hero band and laps over the photo. Header: Get help (outline) and Donate (filled) |
| Doesn't say "well organised non-profit I should help" | White page, hairlines, impact as one sentence | Utility row and main nav, ink and mist bands, a proof band with four sourced numbers and the Charity Navigator rating, a four-card services grid, a donate band, partners by name |

## Structure

**Header.** A utility row (today's hours with an "open" dot, Hours & location, the phone, News, English / Español) and a main row (logo, Food bank, Ways to give, Volunteer, About, Blog, then Get help outline and Donate filled). The main row sticks once the utility row has scrolled off and condenses from 84px to 60px. Its outer box keeps its height, so nothing below moves. Under 1100px the nav moves into Menu; under 860px the utility row is "Get help", the phone and the language switch. On short or heavily zoomed screens (under 520px tall) the header does not stick.

"Get help" is not repeated as a nav link at desktop width because the outline button is beside the nav. It is the first item in the Menu.

**Home, in order.** The ink band (Telma's words, her photo, the give card). Three doors, help first. Proof band. Our services. EFAA's video and Andrew "Que" Jones's story. The donate band. Participant stories. Food bank hours. Partners by name. The story is still above the statistics.

**Inside pages.** The same ink band, smaller: the page title in white, EFAA's sentence, the page's photo breaking out of the band on the right. On help pages the action (request form or reservation, hours, phone, address) is a white card on the band.

**/es/.** The same layout with EFAA's Spanish. The card on the band is help first (the phone and Recibir Ayuda, the one filled action there). The proof band is left out because EFAA has not published the 2025 figures in Spanish. The video is EFAA's own Spanish video.

## One filled action per view

The rule holds as one filled *action*. On the home page the header's Donate and the card's "Give $50 monthly" are the same action. On help and volunteer pages Donate is outline and the page's own action is filled. On /es/ Recibir Ayuda is filled and Donar is outline. On /donate/ the header has no Donate.

## Colour and surface

v1's palette, plus two tokens: `--mist` `#F4F6FA` (utility row, proof band, video band, hours block, footer) and `--gold-lite` `#E2B44C` (gold on ink: the quote mark, rules on the band). `--ink-soft` `#DFE5F0` is body text on ink.

| Pair | Ratio |
| --- | --- |
| White on ink | 17.17:1 |
| Ink-soft on ink | 13.4:1 |
| Gold-lite on ink | 8.9:1 |
| Ink on mist | 15.9:1 |
| Ink-2 on mist | 7.4:1 |
| White on blue (button on ink or white) | 9.93:1 |

Radius: 6px on controls and photos, 8px on cards. Shadows: one on a card that sits over a photo or on the ink band, one lighter on hover lift and the condensed header. No gradients, no glass, no icons, no arrows, no pills, no eyebrow labels.

## Quote typography

- League Gothic, sentence case, `line-height: 1`. `--fs-lead: clamp(3.5rem, 1.4rem + 6.2vw, 7.25rem)`; 60px between 761 and 900 so two lines still fit beside the photo.
- Lines are set by hand in the CMS (Stories, "Quote, line by line"): "Now, I can sleep" / "at night." Without that field the browser balances the lines (`text-wrap: balance`).
- The opening mark is positioned outside the text block (`right: 100%`), in gold. "Now", "at", the attribution and the deck share a left edge.
- Attribution: the name in bold and EFAA's own description, 18px under the quote. Deck: 30em, `text-wrap: pretty`, the story link kept on one line.
- Later quotes (story blocks) hang their mark with `text-indent: -0.4em` and are balanced.
- Checked at 1440, 1024, 768, 390 and 320: no widow, orphan, river or clipped line. See [`after/home-1440.png`](after/home-1440.png), [`after/home-1024.png`](after/home-1024.png), [`after/home-390.png`](after/home-390.png).

## Motion

All of it is CSS plus `public/js/motion.js` (4.6 KB before compression, no library). Content is visible without JavaScript: the script adds `.reveal-on` to `<html>` only once it is watching, and holds back only elements still below the fold.

| What | How |
| --- | --- |
| Hero entrance | The quote, attribution, deck and card rise 14px and fade in over 560ms, 70ms apart, once. The photo does not animate (it is the largest paint) |
| Reveals | `[data-reveal]` sections and cards: opacity and a 14px rise over 520ms, staggered 70ms, once, by IntersectionObserver |
| Count-up | The four proof numbers run from zero to the published value over 1.1s, once, when 60% visible. The final value is in the HTML; figures are tabular; nothing shifts |
| Buttons | Hover: fill darkens (outline buttons fill with ink), 1px lift and shadow. Press: scale 0.98 |
| Cards | Hover: 3px lift, shadow, the photo scales to 1.03, the title underlines in gold |
| Links | Nav links grow a gold underline from the left. Doors grow their gold mark to the width of the heading. Text links thicken their underline and turn it blue |
| Gift selection | The chosen chip or row fills, takes the blue border and pulses once to 1.03. The button label updates ("Give $50 monthly") and pulses once. The choice is announced through a polite live region |
| Header | Condenses 84px to 60px over 220ms after 24px of scroll past the utility row; the logo scales to 0.75 |
| Video | Play button scales on hover; the player replaces the poster on click |
| Focus | 3px ring, 3px offset, blue on light grounds and white on ink |
| `prefers-reduced-motion: reduce` | No reveals (the class is never added), no count-up, no entrance, no zoom or lift, instant state changes, no hero loop |

No scroll-jacking, parallax, carousel, marquee, modal, toast or countdown.

## Video

EFAA has no self-hostable video file: its WordPress media library has no mp4, and downloading from YouTube is not appropriate. The site uses a facade (`src/components/Video.astro`):

- Home: `5PvZd7_nGlE`, "Life Happens. EFAA Is Here When You Need It." from EFAA's channel, the video embedded on www.efaa.org's home page.
- /es/: `pe6B9sFN0kk`, "Conozca la Clase de Bienestar Financiero de EFAA", from EFAA's channel.
- The page loads a self-hosted poster (the video's own thumbnail, in `src/assets/video/`) and a link to YouTube. Nothing is requested from YouTube until the visitor presses play. Then the script inserts an iframe for `www.youtube-nocookie.com/embed/<id>` with `referrerpolicy="strict-origin-when-cross-origin"` (YouTube refuses to play with no referrer).
- CSP: `frame-src https://www.youtube-nocookie.com` on `/` and `/es/` only. Every other public page keeps `frame-src 'none'`.
- Without JavaScript the poster is a plain link to the video on YouTube.

Not used: `1log09Gzobc` (Julie Van Domelen, TEDxBoulderSalon 2025). It would suit /about/; adding it needs that route in the video CSP rule.

**Hero loop, wired and off.** `src/components/HeroLoop.astro` renders a muted, looping, `playsinline` clip over the hero photograph, which stays as the poster and the fallback. It is off (`heroLoop.enabled: false` in `home.json`). To turn it on, put `hero.mp4` and `hero.webm` in `public/video/` and set the paths. The clip is fetched after page load, never plays under reduced motion or data-saver, pauses off screen, and fades in over the photo once it is playing.

## Content

Nothing was invented. New lines and where they come from:

- Proof numbers: 7,921, 95 and 589 with their labels, and 89% of 2025 expenses to programs ($8,941,291 of $10,096,051), all from the 2025 Annual Report (`docs/inventory.md`, "Figures verified").
- Charity Navigator Four-Star, 95%: charitynavigator.org/ein/840454115, read Dec 3, 2026.
- "Since 1918, a locally operated community safety net for families in times of need.": EFAA, /about/who-we-are/.
- Service names and sentences: www.efaa.org/get-help/ and each service page.
- Partners: the names on www.efaa.org's home page on Dec 3, 2026, under EFAA's own heading, as text. No logos.
- The give card's label is EFAA's donate headline. Its impact lines are EFAA's two published ones; amounts without one show the yearly total.

## Verification (final deploy `elf-efaa-b2nmapmrh-rolln.vercel.app`, Dec 3, 2026)

- **Redirects:** `pnpm check:redirects https://efaa.elf.rolln.ai`: 706 paths, 1007 requests, 0 failed, 0 platform 308s, 0 chains ([`../redirect-check.md`](../redirect-check.md)).
- **Mobile Lighthouse 12.8.2** ([`lighthouse/`](lighthouse/)):

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | --- | --- | --- |
| [/](https://efaa.elf.rolln.ai/) | 99 | 100 | 100 | 69 | 2.0 s | 0 | 0 ms |
| [/get-help/food-bank/](https://efaa.elf.rolln.ai/get-help/food-bank/) | 100 | 100 | 100 | 69 | 1.2 s | 0.003 | 0 ms |
| [/donate/](https://efaa.elf.rolln.ai/donate/) | 100 | 100 | 100 | 69 | 1.3 s | 0 | 0 ms |
| [/get-help/](https://efaa.elf.rolln.ai/get-help/) | 100 | 100 | 100 | 69 | 1.3 s | 0 | 0 ms |
| [/es/](https://efaa.elf.rolln.ai/es/) | 99 | 100 | 100 | 69 | 2.0 s | 0 | 0 ms |

  SEO is 69 only because the demo is `noindex` on purpose.
- **axe-core 4** on 10 pages at 390 and 1440 ([`evidence/axe.txt`](evidence/axe.txt)): 0 serious, 0 critical. One moderate finding carried over from v1 (`landmark-unique`, two hours blocks share a name) on four pages.
- **Interaction checks** ([`evidence/states.txt`](evidence/states.txt), `node scripts/states.mjs`): 18 of 18 pass on the live demo. Header sticks and condenses and moves nothing below it; reveals all end visible; count-up ends on 7,921 / 95 / 589 / 89%; the hero card's label, live region and One time amounts; its handoff to /donate/ with the choice; no YouTube request before play and the nocookie player playing after; reduced motion; no JavaScript; a focus ring on every one of the first 16 tab stops; the phone menu and Escape; 200% zoom with no horizontal scroll.
- **Overflow:** none at 320, 390, 768, 1024 or 1440 on nine page types (`node scripts/probe.mjs`).
- `pnpm test`: 5 of 5. `pnpm build` passes, including the content lint (Blackbaud forms against the donate-route CSP).

## Slop audit

| Pattern | v2 |
| --- | --- |
| Gradients, glow, glass | None |
| Centred hero, three icon cards, CTA band | The hero is asymmetric with a named family. The four service cards carry EFAA's photographs and sentences and no icons. The donate band holds the working ledger, not a slogan and a button |
| Uniform rounded cards with soft shadows | Cards have a 1px border and no shadow at rest. The shadow appears only on hover and on the two cards that sit over a photo or the band |
| Radius on everything | 6px and 8px. Bands, tables and rules are square. No pills |
| Arrows and icon glyphs | None. The play triangle is the only glyph |
| Eyebrow labels | None |
| Tinted dark ground with tone-on-tone cards | The dark ground is EFAA's blue-black ink; cards on it are white |
| One weight doing everything | League Gothic against Libre Franklin 400 / 650 / 700 |
| Generic animation | Each motion is tied to a thing: the proof numbers count, the gift choice answers, the header gets out of the way |
| Invented copy or figures | None; sources above |

Swap test: remove Telma's words and photograph, the 2025 report figures and the service photographs, and what is left is an empty ink band and four empty cards.

## Open questions

1. **Get help in the nav.** The brief listed Get help both as a nav link and as the outline button. At desktop width it is the button only. Say if the link should be there too.
2. **"Ways to give"** goes to /donate/#ways-title (the other ways EFAA lists). EFAA may prefer /donate/funds/.
3. **News** in the utility row goes to /news-reports/; **Blog** is in the main nav.
4. **Hero loop.** Needs 8 to 15 seconds of EFAA footage of the same family or scene. Off until then.
5. **Second video** (TEDxBoulderSalon) is not placed. It fits /about/.
6. **Partners.** The names are EFAA's current home-page list. EFAA to confirm each is current before logos are considered.
7. **Service card for Financial assistance** uses the appointment photograph (a resource navigator with a family), because EFAA has no photograph specific to that program.
8. **/es/ proof band** is left out until EFAA supplies the 2025 figures in Spanish.
