# EFAA v2: the ink band

Design pass of Dec 3, 2026, after Haydn's note on v1: the quote was awkwardly spaced, nothing moved, there was no video, the CTA felt separate from the header, and the site did not read as a well organised non-profit. v1 is tagged `efaa-v1` (commit `80464ab`). Live: https://efaa.elf.rolln.ai/

**The live demo is built from commit `832e426`** on `t3/day-03-efaa` (deploy `elf-efaa-mqsm1jftb-rolln.vercel.app`), with a clean working tree. Later commits on the branch change documents and the token ledger only. That build is v2 with the display face changed ("v2 typography"), the palette changed ("Palette 3, deep teal") and four sections reworked ("Polish pass"). The rest of this file describes v2 as built at `87e8849`: where it says League Gothic, gives a display size, or names navy, blue or a colour value, those two sections replace it.

This file replaces sections 5, 6, 8 (header, hero, doors, impact, donate, footer) and 10 of [`../art-direction.md`](../art-direction.md). Colour, type families, photographs, captions and the Spanish rules in that document still hold.

- Comps and the pick: [`comps/README.md`](comps/README.md), [`comps/contact-sheet.png`](comps/contact-sheet.png)
- v1 as it was: [`before/`](before/)
- v2 on the live demo: [`after/`](after/) (first views at 1440, 1024 and 390; full home pages)
- Independent review (Opus 5.5): `design-review-v2.md` on branch `t3/efaa-v2-review` (commit `4be2426`). Its 19 findings and what was done about each are under "Review fixes" below.
- Checks: [`evidence/`](evidence/), [`lighthouse/`](lighthouse/)

## Polish pass: four notes from Haydn (Dec 3, 2026, 1:43 PM)

Haydn reviewed the teal demo and sent four notes. All four are in the live build. The teal build before this pass is the tag `efaa-v2-teal` (commit `8ea93b3`). Captures: [`after-polish/`](after-polish/).

**1. The three doors read as text, not as links.** They are now three cards, each with EFAA's sentence and one button: Get help, Give now (filled, the same teal as Donate), See volunteer roles. The whole card opens the button's page. The phone number in the help card is its own tap-to-call link. On hover the card tints, the gold mark runs the width of the heading and the button's arrow moves 3px; under reduced motion nothing moves. On phones the buttons are full width. /es/ has the same cards (`src/components/Doors.astro`). [1440](after-polish/pathways-1440.png), [hover](after-polish/pathways-hover-1440.png), [390](after-polish/pathways-390.png), [/es/](after-polish/es-pathways-1440.png).

**2. "Our impact in 2025" looked sloppy.** It is now a chapter of its own on the ink band. [1440](after-polish/impact-1440.png), [390](after-polish/impact-390.png), [recording](after-polish/impact-motion-1440.mp4).

- Heading at the h1 size (60px) under a gold mark; numbers at 96px (52px on phones), up from 44px and 64px. The heading row no longer shares a line with the source.
- Captions lead with a bold phrase ("Boulder County residents helped", "households housed", "volunteers", "of expenses went to programs") and one shorter line. Same figures, same source; nothing added.
- The trust row is three badges: Charity Navigator (four gold stars drawn in CSS, "Four-Star Charity, 95%"), Since 1918, and 501(c)(3) with the tax ID. The source is one quiet line under them.
- Motion: each number counts up once as it arrives, 120ms after the one before it, while its gold rule draws in from the left. The final values are in the HTML, the section's height does not change while counting, and reduced motion turns all of it off.
- /es/ has no figures section, as before (EFAA has not published these figures in Spanish).
- No pages were fetched for reference. The choices follow what the best annual-report impact sections share: one large number per idea, a short bold label, a single dark or tinted ground, sources and trust marks kept quiet.

**3. The video and the story did not line up, and the video was not prominent.** [1440](after-polish/video-story-1440.png), [390](after-polish/video-story-390.png), [/es/](after-polish/es-video-1440.png).

- The video runs the full width of the grid at 16:9 (1344 x 756 at 1440), with its heading and EFAA's sentence above it. It was 7 of 12 columns.
- The poster is the still EFAA itself uses for this video on www.efaa.org (`EFAA_Stills_OneKCreative_May2022_10`, already in the repo as `onek-portrait.jpg`), not the YouTube thumbnail.
- The play control is a labelled plate in the lower left corner, clear of the face: "Play video" with "Loads from YouTube when you press play" under it. The separate caption line is gone. Still a facade: nothing loads from YouTube until play, and the CSP is unchanged.
- One 12-column grid for the whole block. The video, the story photo and the heading share the left edge; the video, the story text and the deck share the right edge; the deck, the story text and every line of the quote start on the column 7 line. The quote's opening mark hangs outside that line.

**4. Services: one row had no image.** [get help 1440](after-polish/get-help-services-1440.png), [390](after-polish/get-help-services-390.png), [home cards](after-polish/services-1440.png).

- On /get-help/ all six rows use the same frame: a 3:2 image in columns 1 to 4, the words from column 5. Financial assistance now has the photograph EFAA uses at the top of its own Financial Assistance page. Resources has no honest photograph (EFAA's own page uses stock), so it gets the brand tile: the gold seal on the teal ink (`src/components/BrandTile.astro`).
- Every service has a call to action ("Learn about the food bank", "See other resources") and the whole row or card is clickable. Row captions are dropped so all six rows match; the alt text still describes each photograph.
- The home Financial assistance card uses the same EFAA photograph instead of the appointment photo.
- Audit of other lists: the blog list and the history list mixed rows with and without images. A mixed page now gives every row the frame, with a quiet version of the tile where there is no photograph; a page where no post has a photograph stays a plain list. Eleven history titles showed a stray `<year>` tag; fixed.

**Checks on deploy `elf-efaa-mqsm1jftb-rolln.vercel.app`, commit `832e426`:**

- Redirects: 706 paths, 1007 requests, 0 failed, 0 platform 308s, 0 chains.
- Interaction checks: 44 of 44 ([`evidence/polish/states.txt`](evidence/polish/states.txt)). The earlier 22, plus: each door's button and where it goes, clicking anywhere on a card, the tel: link, hover, keyboard focus, reduced motion, full-width buttons at 390, the /es/ buttons, the count running once, the rules drawn, the shared grid edges (measured), media on all six service rows, and the service calls to action.
- Contrast: every text run AA or better on /, /es/, /get-help/, /donate/, /get-help/food-bank/, /blog/ and /announcement/ at two widths; lowest 5.48:1 ([`evidence/polish/contrast.txt`](evidence/polish/contrast.txt)). The story's quote mark was gold on the pale ground at 3.12:1 and is now the darker gold, 6.11:1.
- axe-core on the same seven pages at 390 and 1440: 0 violations of any level on all 14 runs ([`evidence/polish/axe.txt`](evidence/polish/axe.txt)).
- Mobile Lighthouse 12.8.2 ([`lighthouse/polish/`](lighthouse/polish/)):

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | --- | --- | --- |
| [/](https://efaa.elf.rolln.ai/) | 100 | 100 | 100 | 69 | 1.8 s | 0 | 0 ms |
| [/es/](https://efaa.elf.rolln.ai/es/) | 100 | 100 | 100 | 69 | 1.7 s | 0 | 0 ms |
| [/donate/](https://efaa.elf.rolln.ai/donate/) | 100 | 100 | 100 | 69 | 1.6 s | 0 | 0 ms |

- Quote: unchanged, Source Serif 4 in two lines at 161 widths. Colour tokens unchanged.

## Palette 3, deep teal: shipped (Dec 3, 2026)

Haydn chose palette 3 from [`color-comps/README.md`](color-comps/README.md). The navy and blue, which were the rebuild's own, are gone. Every colour is now EFAA's gold or EFAA's teal at some depth. The serif build with the navy palette is the tag `efaa-v2-serif` (commit `6a170f8`).

| Token | Value | Job |
| --- | --- | --- |
| `--ink` | `#0F2F33` | Text, rules, the band. EFAA's teal taken down to an ink |
| `--ink-2` | `#44595C` | Captions and fine print |
| `--blue` | `#0E6B62` | The filled button, focus ring, chosen-row border. Deep teal; the token name is kept so nothing else changes |
| `--blue-deep` | `#0A524B` | Hover and pressed |
| `--gold` | `#B1841D` | The seal gold, exact. Rules and marks only |
| `--gold-lite` | `#EDB742` | Gold on the band: the hanging quote mark, the lead rule |
| `--gold-deep` | `#7A5600` | Gold as text: the name beside the roundel |
| `--sky` | `#E2F1EF` | The chosen amount and today's row |
| `--mist` | `#F3F6F5` | Quiet section ground |
| `--ink-soft` | `#DCE8E7` | Body text on the band |
| `--rule` / `--line` | `#CBD6D5` / `#5C7472` | Hairlines / borders that carry meaning |

The shadows and the photo placeholder, which were written as navy literals, now use the ink. **Gold is never a button fill and never text**: white on `#B1841D` is 3.39:1.

**Contrast, measured on the live pages.** `node scripts/contrast.mjs` walks every text run on a page, resolves the ground behind it and fails under AA. On /, /donate/, /get-help/, /get-help/food-bank/, /about/who-we-are/, /es/ and /es/recibir-ayuda/banco-de-comida/ at 1440 and 390 (14 runs, [`evidence/teal/contrast.txt`](evidence/teal/contrast.txt)): no text under AA. Every pair it found:

| Text on ground | Ratio | Where |
| --- | ---: | --- |
| Teal `#0E6B62` on the chosen tint `#E2F1EF` | 5.48:1 | "Recommended", "Today" / "Hoy" (the lowest on the site) |
| White on the filled button `#0E6B62` | 6.37:1 | Donate, Donar, Give $50 monthly, Make a reservation, Recibir Ayuda |
| White on the button, hover `#0A524B` | 9.05:1 | |
| Teal on white | 6.37:1 | "Today" in the hours table; also the focus ring and the button's edge |
| Fine print `#44595C` on tint / mist / white | 6.38 / 6.83 / 7.42:1 | |
| Gold-deep `#7A5600` on white | 6.65:1 | The name beside the roundel |
| Gold `#EDB742` on the band | 7.77:1 | The quote mark |
| Chosen amount `#0A524B` on its tint | 7.78:1 | |
| Ink-soft on the band | 11.35:1 | Deck text |
| Ink on tint / mist / white | 12.25 / 13.10 / 14.24:1 | |
| White on the band | 14.24:1 | The quote, page titles |

Outline buttons are ink on white (14.24:1). On the band the filled button keeps its 1px white ring, because teal on teal ink is 2.24:1, and focus rings there are white.

**Checks on deploy `elf-efaa-arhn0muot-rolln.vercel.app`, commit `8ea93b3`:**

- Redirects: 706 paths, 1007 requests, 0 failed, 0 platform 308s, 0 chains.
- Mobile Lighthouse 12.8.2 ([`lighthouse/teal/`](lighthouse/teal/)):

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | --- | --- | --- |
| [/](https://efaa.elf.rolln.ai/) | 100 | 100 | 100 | 69 | 1.7 s | 0 | 0 ms |
| [/donate/](https://efaa.elf.rolln.ai/donate/) | 100 | 100 | 100 | 69 | 1.6 s | 0 | 0 ms |
| [/es/](https://efaa.elf.rolln.ai/es/) | 100 | 100 | 100 | 69 | 1.8 s | 0 | 0 ms |

- axe-core on the same seven pages at 390 and 1440: 0 violations of any level on all 14 runs ([`evidence/teal/axe.txt`](evidence/teal/axe.txt)).
- Interaction checks: 22 of 22 ([`evidence/teal/states.txt`](evidence/teal/states.txt)).
- Quote: Source Serif 4, two lines at 161 widths with the web font and the fallback; 88px at 1440, 69.7px at 1024, 46.9px at 390 ([`evidence/teal/quote-sweep.txt`](evidence/teal/quote-sweep.txt)).
- Captures: [`after-teal/`](after-teal/): home, donate, food bank and /es/ at 1440, 1024 and 390; who-we-are at 1440 and 390; full home pages.

## v2 typography (Dec 3, 2026, later the same day)

Haydn on v2: "better but the header font still seems weirdly narrow." The display face was League Gothic, a condensed gothic. It is now **Source Serif 4** (semibold, optical size by font size, one self-hosted 32 KB file, OFL). Libre Franklin stays for body text, buttons, labels and the nav. v2 as it was is the tag `efaa-v2` (commit `fbea30b`).

- Comps of four faces and the reasons for the pick: [`font-comps/README.md`](font-comps/README.md), [`font-comps/contact-sheet.png`](font-comps/contact-sheet.png). In short: the "efaa" in the seal is a serif, a quote reads as a person's words in a serif, and it looks like an organisation founded in 1918. Fraunces is the Elf Day hub's face; Archivo was too close to Franklin.
- Where it is used: the hero quote, every h1 to h3, door and card titles, proof numbers, gift amounts, pull quotes, the donate band headline, the phone menu links. Not on buttons or body text.
- Scale for a normal-width face: quote 88 / 70 / 47px at 1440 / 1024 / 390 (it was 112 / 86 / 56 in the condensed face), h1 36 to 60, h2 30 to 44, h3 22 to 26, proof numbers 40 to 64. Leading 1.04 on the quote, 1.1 on h1 and h2, 1.2 on h3.
- **The quote sizes itself to its column** (`14.4cqi`, capped at 88px), so it is the two hand-set lines at every width. v2 broke it into three lines just above 1100px wide (seen at 1120). `node scripts/quote-sweep.mjs https://efaa.elf.rolln.ai/` checks every 10px from 320 to 1920 with the web font and with the fallback: 161 widths each, all two lines ([`evidence/font/quote-sweep.txt`](evidence/font/quote-sweep.txt)).
- The fallback is Georgia at 92% with Source Serif's ascent and descent, so the swap moves nothing (CLS 0).
- Spanish: á é í ó ú ñ ü ¿ ¡ are in the file. Checked on [/es/](https://efaa.elf.rolln.ai/es/) ([`after-font/es-1440.png`](after-font/es-1440.png), [1024](after-font/es-1024.png), [390](after-font/es-390.png)).
- Captures on the live demo: [`after-font/home-1440.png`](after-font/home-1440.png), [1024](after-font/home-1024.png), [390](after-font/home-390.png), full pages [1440](after-font/home-full-1440.png) and [390](after-font/home-full-390.png).

**Checks on deploy `elf-efaa-a4sddxlg0-rolln.vercel.app`, commit `6a170f8`:**

- Redirects: 706 paths, 1007 requests, 0 failed, 0 platform 308s, 0 chains.
- Mobile Lighthouse 12.8.2 ([`lighthouse/font/`](lighthouse/font/)):

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | --- | --- | --- |
| [/](https://efaa.elf.rolln.ai/) | 100 | 100 | 100 | 69 | 1.9 s | 0 | 0 ms |
| [/donate/](https://efaa.elf.rolln.ai/donate/) | 100 | 100 | 100 | 69 | 1.6 s | 0 | 0 ms |
| [/es/](https://efaa.elf.rolln.ai/es/) | 100 | 100 | 100 | 69 | 1.8 s | 0 | 0 ms |

- axe-core on /, /donate/, /get-help/, /get-help/food-bank/, /es/ and /blog/ at 390 and 1440: 0 violations of any level on all 12 runs ([`evidence/font/axe.txt`](evidence/font/axe.txt)).
- `node scripts/states.mjs`: 22 of 22. No sideways scroll at 1024 or 1440 on six page types. `pnpm test` 5 of 5.

### Colour: the analysis

(Written before the decision. Palette 3 has since shipped; see the section above.) Haydn also asked for an analysis of EFAA's logo colours against the blue. It is in [`color-comps/README.md`](color-comps/README.md) with three palettes drawn on the hero ([`color-comps/side-by-side.png`](color-comps/side-by-side.png)). EFAA's brand is one gold (`#B1841D`) with a teal second colour (`#68B8B3`); it has no blue. The recommendation is palette 3, a deep teal built from EFAA's own teal, with the seal gold. At the time of this build the demo still used the v2 navy and blue.

## What changed

| Haydn's point | v1 | v2 |
| --- | --- | --- |
| The quote is awkwardly spaced | 152px at 0.9 leading, mark indented with the text, three ragged lines at 1024 | 116 / 85 / 56px at 1.0 leading, two hand-set lines, the opening mark hung in gold outside the text edge, attribution 18px under it |
| No nice animations or videos | None; the video was a text link | The proof numbers count up as they are revealed, the service cards and the video and story blocks rise in, gift amounts answer a choice, the header condenses. EFAA's own video plays in the page from a facade |
| The CTA feels separate from the header | One Donate button in the header, the form a screen further down | The give card sits on the edge of the hero band and laps over the photo. Header: Get help (outline) and Donate (filled) |
| Doesn't say "well organised non-profit I should help" | White page, hairlines, impact as one sentence | Utility row and main nav, ink and mist bands, a proof band with four sourced numbers and the Charity Navigator rating, a four-card services grid, a donate band, partners by name |

## Structure

**Header.** A utility row (today's hours with an "open" dot, Hours & location, the phone, News, English / Español) and a main row (logo, Food bank, Ways to give, Volunteer, About, Blog, then Get help outline and Donate filled). The main row sticks once the utility row has scrolled off, and its bar condenses from 84px to 60px over 220ms. The bar's outer box (`.head`) keeps its 84px, so nothing below moves; measure `.head__bar`, not `.head`. Under 1100px the nav moves into Menu.

On phones the chrome is 118px in all (it was 163px): a one-line preview note, a 36px utility row (the phone number as a tap-to-call link, Get help, the language switch) and a 56px bar. At 320 the row keeps the phone number and drops Get help, which is in the Menu and is the first door on the page. On short or heavily zoomed screens (under 520px tall) the header does not stick.

Get help is the outline button and is not repeated as a nav link at desktop width (decided). Ways to give goes to /donate/funds/, EFAA's own "Ways To Give" page.

**Home, in order.** The ink band (Telma's words, her photo, the give card). Three doors, help first. Proof band. Our services. EFAA's video and Andrew "Que" Jones's story. The donate band. Participant stories. Food bank hours. Partners by name. The story is still above the statistics.

**Inside pages.** The same ink band, smaller: the page title in white, EFAA's sentence, and the page's photo in a 5:4 frame inside the band on the right. On help pages the action (request form or reservation, hours, phone, address) is a white card on the band. The body starts 56px under the band.

**/es/.** The same layout with EFAA's Spanish. The card on the band is help first (EFAA's eligibility sentence, the phone, Recibir Ayuda). The proof band is left out because EFAA has not published the 2025 figures in Spanish. The video is EFAA's own Spanish video.

## Filled buttons

Donate is the filled button in the header on every page, English and Spanish. Only /donate/ leaves it out, because the page is the form. On the home page the card's "Give $50 monthly" is the same action. On help pages and /es/ the page's own help action (the request form, Make a reservation, Recibir Ayuda) is also filled, in the content.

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

Radius: 6px on controls and photos, 8px on cards. Shadows: one on a card that sits over a photo or on the ink band, one lighter on a hovered button and the condensed header. No gradients, no glass, no icons, no arrows, no pills, no eyebrow labels.

## Quote typography

- (v2 as first built; now Source Serif 4, see "v2 typography".) League Gothic, sentence case, `line-height: 1`. `--fs-lead: clamp(3.5rem, 1.4rem + 6.2vw, 7.25rem)`; 60px between 761 and 900 so two lines still fit beside the photo.
- Lines are set by hand in the CMS (Stories, "Quote, line by line"): "Now, I can sleep" / "at night." Without that field the browser balances the lines (`text-wrap: balance`).
- The opening mark is positioned outside the text block (`right: 100%`), in gold. "Now", "at", the attribution and the deck share a left edge.
- Attribution: the name in bold and EFAA's own description, 18px under the quote. Deck: 30em, `text-wrap: pretty`, the story link kept on one line.
- Later quotes (story blocks) hang their mark with `text-indent: -0.4em`, are balanced, and bind every short word to the word after it with a non-breaking space, so no line ends on "for", "to" or "I". Andrew's quote now breaks "…EFAA was there for me, / and now I want to be there for others."
- Checked at 1440, 1024, 768, 390 and 320: no widow, orphan, river or clipped line. See [`after/home-1440.png`](after/home-1440.png), [`after/home-1024.png`](after/home-1024.png), [`after/home-390.png`](after/home-390.png).

## Motion

CSS plus `public/js/motion.js` (5.2 KB before compression, no library). Content is visible without JavaScript: the script adds `.reveal-on` to `<html>` only once it is watching, and holds back only elements still below the fold.

| What | How |
| --- | --- |
| Hero | Renders at once. No entrance animation |
| Reveals | Only three things: the proof numbers, the four service cards (70ms apart) and the video and story blocks. A 10px rise and a fade over 450ms, ease-out, once, by IntersectionObserver. Section headings, the donate band, story cards, hours and partners do not fade |
| Count-up | Each proof number is set to zero while it is still out of view, then counts to the published value over 1s as its block is revealed, once. The final value is what is in the HTML, so it is what shows with no JavaScript or under reduced motion. Figures are tabular; nothing shifts |
| Buttons | Hover: fill darkens (outline buttons fill with ink), 1px lift and shadow. Press: scale 0.98 |
| Cards | Hover: the photo eases to 1.02 and nothing else. No lift, no shadow, no underline |
| Links | Nav links grow a gold underline from the left. Doors grow their gold mark to the width of the heading. Text links thicken their underline and turn it blue |
| Gift selection | The chosen chip or row fills, takes the blue border and pulses once to 1.03. The button label updates ("Give $50 monthly") and pulses once. The choice is announced through a polite live region |
| Header | The bar condenses 84px to 60px (56 to 52 on phones) over 220ms after 24px of scroll past the utility row; the logo scales to 0.75 |
| Video | Play button scales on hover; the player replaces the poster on click |
| Focus | 3px ring, 3px offset, blue on light grounds and white on ink |
| `prefers-reduced-motion: reduce` | No reveals (the class is never added), no count-up, no zoom or lift, instant state changes, no hero loop |

No scroll-jacking, parallax, carousel, marquee, modal, toast or countdown.

## Giving, in one step

The hero card and the home donate band both go to `/donate/?frequency=…&amount=…&open=1#give`, and /donate/ opens EFAA's real Blackbaud form at once with that amount and frequency filled in (`rgamt` or `onetimeamt`, the parameters Blackbaud's loader accepts). A donor presses one button and is in the form. The form cannot load on the home page itself: only the donate routes' CSP allows Blackbaud's scripts and frames, and that stays as the security review left it. Without JavaScript the card is a plain GET form to /donate/, where the button posts to Blackbaud's hosted form.

## Video

EFAA has no self-hostable video file: its WordPress media library has no mp4, and downloading from YouTube is not appropriate. The site uses a facade (`src/components/Video.astro`):

- Home: `5PvZd7_nGlE`, "Life Happens. EFAA Is Here When You Need It." from EFAA's channel, the video embedded on www.efaa.org's home page.
- /es/: `pe6B9sFN0kk`, "Conozca la Clase de Bienestar Financiero de EFAA", from EFAA's channel.
- The page loads a self-hosted poster (the video's own thumbnail, in `src/assets/video/`) and a link to YouTube. Nothing is requested from YouTube until the visitor presses play. Then the script inserts an iframe for `www.youtube-nocookie.com/embed/<id>` with `referrerpolicy="strict-origin-when-cross-origin"` (YouTube refuses to play with no referrer).
- The play button sits on the poster's gold field at the lower left, clear of the three faces.
- CSP: `frame-src https://www.youtube-nocookie.com` on `/` and `/es/` only. Every other public page keeps `frame-src 'none'`.
- Without JavaScript the poster is a plain link to the video on YouTube.

Not used: `1log09Gzobc` (Julie Van Domelen, TEDxBoulderSalon 2025). It would suit /about/; adding it needs that route in the video CSP rule.

**Hero loop, wired and off (decided: stays off).** `src/components/HeroLoop.astro` renders a muted, looping, `playsinline` clip over the hero photograph, which stays as the poster and the fallback. It is off (`heroLoop.enabled: false` in `home.json`). To turn it on, put `hero.mp4` and `hero.webm` in `public/video/` and set the paths. The clip is fetched after page load, never plays under reduced motion or data-saver, pauses off screen, and fades in over the photo once it is playing.

## Content

Nothing was invented. New lines and where they come from:

- Proof numbers: 7,921, 95 and 589 with their labels, and 89% of 2025 expenses to programs ($8,941,291 of $10,096,051), all from the 2025 Annual Report (`docs/inventory.md`, "Figures verified"). The reviewer checked each against the PDF.
- Charity Navigator Four-Star, 95%: charitynavigator.org/ein/840454115. The rating and the score are plain text in this site's HTML, linked to that profile. Rechecked in a browser on Dec 3, 2026 after the review: the profile shows Four-Star and 95%. The score is drawn by script there, which is why it is not in that page's static HTML.
- "Since 1918, a locally operated community safety net for families in times of need.": EFAA, /about/who-we-are/.
- Service names and sentences: www.efaa.org/get-help/ and each service page.
- Partners: the names on www.efaa.org's home page on Dec 3, 2026, under EFAA's own heading, as text. No logos (decided: logos wait for EFAA to confirm each partner).
- The give card's label is EFAA's donate headline. Its impact lines are EFAA's two published ones; amounts without one show the yearly total.
- The Financial assistance card uses the appointment photograph (a resource navigator with a family), because EFAA has no photograph specific to that program (decided: fine; noted in HANDOFF).

## Review fixes

Findings from the independent review (`design-review-v2.md`, branch `t3/efaa-v2-review`).

| # | Finding | Fix |
| --- | --- | --- |
| 1 | The live site was built from uncommitted work | Stale by the time it was read: `f55be65` was pushed after the reviewer looked. The live demo is now built from pushed commit `87e8849` with a clean tree |
| 2 | /es/ hero card cramped (13px, tight leading, 6px above the phone) | The sentence is 16px at 1.45 leading in ink, 16px above the phone number, and the card has the English card's padding ([after/es-1440.png](after/es-1440.png)) |
| 3 | Food bank hero photo upscaled about 3x and blurry; the crop cut the mother's head | Inside-page photos sit in a fixed 5:4 frame (3:2 on phones) and no longer stretch to the band's height. `sizes` asks for 600px, so a 640 to 1200px file is served. The food bank photo has a crop focus of 32% 30%; both heads are whole at 390, 1024 and 1440 ([after/food-bank-1440.png](after/food-bank-1440.png), [1024](after/food-bank-1024.png), [390](after/food-bank-390.png)) |
| 4 | The hero card went to /donate/ before Blackbaud | One press now opens the real Blackbaud form with the amount and frequency filled in (see "Giving, in one step"). The home donate band does the same. /donate/ is the fallback without JavaScript |
| 5 | Generic fades | Reveals are kept only on the proof numbers, the service cards (staggered) and the video and story blocks: 10px, 450ms, ease-out. The hero renders at once. 11 revealed elements on the home page |
| 6 | Count-up showed the final number, then reset and counted | The number is set to zero while it is out of view and counts as its block is revealed. The final value stays in the HTML for no JavaScript and reduced motion |
| 7 | About 250px of empty ink under the home give card at 1440 | The match and tax credit notes moved to a row under both columns. The family photo now fills the left column to the card's bottom edge, so the photo and the card end on the same line at 1440 and 1024 ([after/home-full-1440.png](after/home-full-1440.png)) |
| 8 | "Who we are" repeated its intro and had about 190px empty under the band | The duplicate is dropped when the body opens with the deck as a heading. The photo sits inside the band, so the body starts 56px below it ([after/who-we-are-1440.png](after/who-we-are-1440.png)) |
| 9 | Hero card heading 13px grey | 16px, ink, semibold |
| 10 | Donate filled on English pages, outlined on /es/, /get-help/ and food bank | Donate is filled in the header on every page, English and Spanish |
| 11 | Phone header 163px; the phone number dropped at 320 | 118px: one-line preview note, 36px utility row, 56px bar. The tap-to-call number stays at 320 |
| 12 | Card hover read as a template (lift, shadow and zoom together) | One thing: the photo eases to 1.02 |
| 13 | Header sticks but doesn't condense | It does condense: the inner bar goes 84px to 60px. The reviewer measured the outer box, which keeps its height on purpose so the page does not shift. `scripts/states.mjs` now asserts 84 to 60 and that nothing below moves; the README says which box to measure |
| 14 | axe moderate: duplicate landmark names, a skipped heading level | The footer columns are no longer landmarks, so "Food bank hours" and "EFAA hours" name one section each. Migrated bodies never skip a heading level. axe reports no violations of any level on 12 pages |
| 15 | Charity Navigator 95% not in static HTML | The rating and score are text in this site's HTML with a link to EFAA's profile. The 95% was reconfirmed on the profile in a browser; the note in `donate.json` says to recheck after each Form 990 |
| 16 | ColoradoGives help article returned 403 to bots | It loads in a browser. ColoradoGives has renamed the article; the link now uses the current address (same article, id 7387908451604) |
| 17 | Image savings of 61 to 104 KiB | Content photographs are served as AVIF with tighter `sizes` and more width steps; the header logo is a 112px file. Lighthouse now estimates 12 to 34 KiB |
| 18 | Andrew's quote broke between "there for" and "me" | Short words are bound to the word after them and the quote is balanced. Checked at 390, 1024 and 1440 |
| 19 | The video play button sat between two faces | It sits on the poster's gold field at the lower left |

## Verification (deploy `elf-efaa-427pg71q3-rolln.vercel.app`, commit `87e8849`, Dec 3, 2026)

- **Redirects:** `pnpm check:redirects https://efaa.elf.rolln.ai`: 706 paths, 1007 requests, 0 failed, 0 platform 308s, 0 chains ([`../redirect-check.md`](../redirect-check.md)).
- **Mobile Lighthouse 12.8.2** ([`lighthouse/`](lighthouse/)):

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | --- | --- | --- |
| [/](https://efaa.elf.rolln.ai/) | 100 | 100 | 100 | 69 | 1.6 s | 0 | 0 ms |
| [/get-help/food-bank/](https://efaa.elf.rolln.ai/get-help/food-bank/) | 100 | 100 | 100 | 69 | 1.1 s | 0.003 | 0 ms |
| [/donate/](https://efaa.elf.rolln.ai/donate/) | 100 | 100 | 100 | 69 | 1.2 s | 0 | 0 ms |
| [/get-help/](https://efaa.elf.rolln.ai/get-help/) | 100 | 100 | 100 | 69 | 1.3 s | 0 | 0 ms |
| [/es/](https://efaa.elf.rolln.ai/es/) | 100 | 100 | 100 | 69 | 1.5 s | 0 | 0 ms |

  SEO is 69 only because the demo is `noindex` on purpose.
- **axe-core 4** on 12 pages at 390 and 1440 ([`evidence/axe.txt`](evidence/axe.txt)): 0 violations of any level on all 24 runs.
- **Interaction checks** ([`evidence/states.txt`](evidence/states.txt), `node scripts/states.mjs`): 22 of 22 pass on the live demo. Count-up starts from zero out of view and ends on 7,921 / 95 / 589 / 89%; the hero has no entrance; 11 reveals; the bar condenses 84 to 60 and moves nothing below it; the hero card's label, live region and One time amounts; one press opens the Blackbaud frame on /donate/ with $100 once kept; no YouTube request before play and the nocookie player playing after; reduced motion; no JavaScript; a focus ring on every one of the first 16 tab stops; the phone menu and Escape; 200% zoom with no horizontal scroll. Nothing was submitted.
- **Overflow:** none at 320, 390, 768, 1024 or 1440 on eleven page types (`node scripts/probe.mjs`).
- `pnpm test`: 5 of 5. `pnpm build` passes, including the content lint (Blackbaud forms against the donate-route CSP).

## Slop audit

| Pattern | v2 |
| --- | --- |
| Gradients, glow, glass | None |
| Centred hero, three icon cards, CTA band | The hero is asymmetric with a named family. The four service cards carry EFAA's photographs and sentences and no icons. The donate band holds the working ledger, not a slogan and a button |
| Uniform rounded cards with soft shadows | Cards have a 1px border and no shadow, at rest or on hover. The shadow is only on the cards that sit over a photo or the band |
| Radius on everything | 6px and 8px. Bands, tables and rules are square. No pills |
| Arrows and icon glyphs | None. The play triangle is the only glyph |
| Eyebrow labels | None |
| Tinted dark ground with tone-on-tone cards | The dark ground is a teal ink made from EFAA's own teal; cards on it are white |
| One weight doing everything | Source Serif 4 semibold against Libre Franklin 400 / 650 / 700 |
| Generic animation | No blanket fade. The proof numbers count, the service cards and the story arrive, the gift choice answers, the header gets out of the way |
| Invented copy or figures | None; sources above |

Swap test: remove Telma's words and photograph, the 2025 report figures and the service photographs, and what is left is an empty ink band and four empty cards.

## Decisions (Haydn, Dec 3, 2026)

1. Get help stays the outline button only at desktop width; it is not added as a nav link.
2. Donate is filled in the header on every page.
3. Ways to give goes to /donate/funds/, which lists all of EFAA's ways to give.
4. The Financial assistance card keeps the appointment photograph.
5. Partners stay a text list; logos wait for EFAA.
6. The hero loop stays off.

## Still open for EFAA

- 8 to 15 seconds of footage if EFAA wants the hero loop.
- Whether to place the TEDxBoulderSalon talk on /about/.
- The 2025 figures in Spanish, for a proof band on /es/.
- Confirmation that each listed partner is current.
