# Lamplight (opus, Claude Opus 5.5)

**The idea.** Mt. Carmel's own best photo is Emily's Garden at dusk: globe lamps on black posts lit along the herringbone brick paths, between the old church's stone walls, the hour when the town comes in for an evening class. The page borrows that one object and nothing else: every section stands on its own lamp post on the grid's first column, its globe lights as you reach it, and in Ways to Support a strip of herringbone brick is laid toward the Legacy Brick you can give.

Why it isn't one of the obvious moves: there is no sunburst, no spinning logo star, no stained-glass pattern, no church silhouette, no mountain ridge, and no ruin-to-renewal timeline. The lamp is a real thing in Mt. Carmel's photographs (`emilys-garden-dusk-lamps.jpg`, `emilys-garden-overhead.jpg`), drawn plainly as a globe, a collar, and a post. It also isn't Day 8's word light-up: no text changes color or moves; only a lamp beside the heading turns on.

Open `index.html` from any static server (all URLs are relative). `screens/shoot.mjs` serves the repo root itself and writes the four screenshots.

## First screen and top actions

- **Headline** (brief section 2, recommended, unchanged): "Low to no cost wellness and community programs for seniors, youth and everyone in between."
- **Header:** the solid button is **Donate** (gold), with **Classes and events** as a text link beside it (it shortens to "Classes" on phones). The header is sticky, so Donate is one tap away at every scroll position and every width. I made Donate the solid one because it is December, Donate is missing from the current site's menu entirely, and the first audience gets its own larger solid button one block down.
- **Hero block:** its one solid button is the big `tel:` link, "Call (719) 845-4838 to register," with "See the event calendar" as the text link and the street address under it. On a 390 by 844 phone, the photo, the whole headline, the call button, and the calendar link all fit in the first screen.
- On phones the hero photo comes first and the words sit below it on the dusk ground. That photo has no faces, but the rule holds anyway.

## Type

- **Jost** (Google Fonts) as the open stand-in for **Futura PT**, which the current site sets everywhere: headings, buttons, links, class times, and dates. Weights 400 to 600.
- **Alegreya** (Google Fonts) for running paragraphs, standing in for the **Calluna** serif lines on the current site. It's warmer and easier to read at length than geometric Futura at body size.
- Sizes: body 21 px on desktop and 20 px on phones, line height 1.55; class times and list text 18 px; headline 64 px at 1440 and about 30 to 37 px on phones; section heads up to 60 px. Paragraph measure is held to about 30 to 34 em (60 to 72 characters). Headings use `overflow-wrap: normal` and `text-wrap: balance`, so a long word never breaks.
- No uppercase tracked labels anywhere. The logo's script is the logo image itself; no script face is faked.

## Palette (role tokens: one color, one job)

| Token | Hex | Job |
| --- | --- | --- |
| `--ink` | `#081B33` | Body text on light grounds; the solid button on light grounds |
| `--dusk` | `#081B33` | Ground of the first screen and the footer (the sky over the garden) |
| `--heading` | `#2C3691` | Section heads on light grounds (logo navy) |
| `--navy` | `#2C3691` | Ground of Ways to Support |
| `--garden` | `#3B7645` | Ground of Sister Blandina Wellness Gardens; link underlines and "Free class" tags on light grounds |
| `--lamp` | `#F8C683` | Lit globes, and the solid button on dark grounds (logo gold) |
| `--sand` | `#F4ECDE` | Main light ground, from the church's tan sandstone |
| `--paper` | `#FBF7F0` | Second light ground (Upcoming Events) |
| `--mist` | `#C9D3E6` | Quiet text on dusk (the address, the preview note) |
| `--brick` | `#BC7D44` | Herringbone bricks only (logo bronze), decorative |

Logo green `#4CA15E` and red `#ED1C24` stay in the logo itself; neither passes as small text on these grounds, so I gave them no text job. Mint `#78C987` isn't needed: on dark grounds links are white with a gold underline.

**Text and UI pairs used, checked with the WCAG formula:**

| Pair | Ratio | Use |
| --- | --- | --- |
| `#081B33` on `#F4ECDE` | 14.73 | body text, list text on sand |
| `#081B33` on `#FBF7F0` | 16.19 | body text on paper |
| `#2C3691` on `#F4ECDE` | 8.76 | section heads, event dates on sand |
| `#2C3691` on `#FBF7F0` | 9.62 | heads and dates on paper |
| `#3B7645` on `#F4ECDE` | 4.63 | "Free class" tags (16 px, semibold) and underlines |
| `#3B7645` on `#FBF7F0` | 5.09 | underlines on paper |
| `#F4ECDE` on `#081B33` | 14.73 | ink button label; body text on dusk |
| `#FFFFFF` on `#081B33` | 17.29 | headline and heads on dusk |
| `#C9D3E6` on `#081B33` | 11.48 | address and preview note |
| `#F8C683` on `#081B33` | 11.03 | footer phone number; gold button against dusk |
| `#081B33` on `#F8C683` | 11.03 | label on every gold button |
| `#FFFFFF` on `#2C3691` | 10.28 | all text in Ways to Support |
| `#F8C683` on `#2C3691` | 6.56 | gold button and underlines against navy |
| `#FFFFFF` on `#3B7645` | 5.44 | all text in the Gardens section |
| `#F8C683` on `#3B7645` | 3.47 | gold underlines on green (UI, 3:1 needed) |

The gold button on the sand header would be only 1.34:1 at its edge, so there it carries a 2 px ink border. Focus rings are 3 px navy on light grounds and 3 px gold on dark ones. Under `forced-colors` the globes become solid `CanvasText` and buttons keep a border. Nothing relies on color alone: "Free class" is a word, dates are words, and links are underlined.

## Layout and grid

One container (max 1440, side padding 20 to 64 px) and one column grid for every section: 12 columns from 1024 px, 8 from 768 px, and 4 below. On tablet and desktop, column 1 is the lamp rail and all content starts on column line 2, so every heading, list, photo, and patch shares the same left edge (176 px at 1440, 130 at 1024, 127 at 768, 20 at 390, checked in the browser). Side-by-side blocks split on column lines 2 to 7 and 8 to 13, or 2 to 8 and 9 to 13. Photos beside text stretch to the text's height with `object-fit: cover`, so no box is half empty; below 1024 they stack at 3:2 on the same edges. Two photos bleed full width (the hero and the Gardens), each at 2000 px. Section padding runs 72 to 144 px.

Order: first screen (dusk) → Wellness Programs (sand) → Upcoming Events at Mt. Carmel (paper) → Ways to Support with Legacy Bricks (navy) → Our history (sand) → Sister Blandina Wellness Gardens (garden green) → Campus Services: Event Venues and Health Services (sand) → Have a Question? (dusk footer).

Visible text is about 455 words on the day of the screenshots, including one event (today's diabetes screenings) that hides itself tomorrow.

## Motion

Two scroll-driven motions, both CSS only (`animation-timeline: view()`), each set in its own declaration after the `animation` shorthand, inside `@media (prefers-reduced-motion: no-preference)` and `@supports (animation-timeline: view())`. No ancestor uses `overflow: hidden` (photos use `overflow: clip`).

1. **The lamps come on.** Each section's globe goes from unlit milk glass to lit gold with a soft halo as it rises into view. Nothing else moves, and no text changes. (The first screen's lamp is already lit.) Checked by sampling: the Wellness Programs globe reads `rgb(226, 217, 201)` before the section arrives and `rgb(251, 217, 162)` after.
2. **The path is laid.** In Ways to Support, a herringbone brick strip (bronze bricks turned 45 degrees, like the garden's paths) is revealed from left to right as you scroll toward it. It sits under the Legacy Bricks block, decorative and `aria-hidden`.

With reduced motion, or in a browser without scroll timelines, every lamp is simply lit and the path is whole. That is the static page in the full-page screenshots.

## Dated items

Every dated line carries `data-hide-after="YYYY-MM-DD"`, and `dates.js` hides it after that day in Mountain time (`[hidden]` is forced to `display: none !important`). If all the events are past, a line pointing to the event calendar appears. Test with `?today=2027-03-14`: all four events hide and the calendar line shows. "2027 classes begin January 4" and "Starting January 13, 2027" hide after those dates while the class rows stay.

## Inner pages (same grid, same lamp rail, same type scale)

- **Wellness Programs and the calendar:** each program as a row like the home list (name, teacher, day and time, room, Free or not, how to register), with a filter by day and a `tel:` button on each row. The calendar becomes one page per program, not 4,061 event pages; one-off events get a date list that hides past dates.
- **Ways to Support and Legacy Bricks:** Donate on top; the Legacy Brick on navy with the brick path, the $150 and $175 prices, and the link out; then General Donations, Naming Opportunities (from $150 to the $20,000 window and the $300,000 hall dedication), and the tax-wise options as a plain list.
- **Sponsorship:** the six levels as a single table (level, amount, benefits), not cards, with Ashley DiPaola's number.
- **Sister Blandina Wellness Gardens:** a season line at the top that switches between "Closed November to April, opening May 1st" and the hours, the Wellness Walks, the bronze plaques, and Who was Sister Blandina? with her portrait.
- **Emily's Garden:** the dusk photos, Who was Emily Roitz Cimino?, Legacy Bricks, and Noreen Perri's number.
- **Event Venues and Weddings:** one block per venue on the same split (photo 2 to 7, words 8 to 13) with capacity and Noreen's number; no third-party badges.
- **Catering:** Emily's catering, the team photo in red aprons, and the testimonials only on this page and never beside a photo.
- **Health Services with Salud:** says plainly that Salud runs the clinic and dentist, with Salud's two numbers and its site; Mt. Carmel's own line kept separate.
- **About and the history:** 1907, 1926 and Fr. Ziccardi, 1950 and 1984, 1998, the 2006 collapse photos, 2007, the state register plaque, and the bell tower restoration, one lamp per era.
- **Our Team:** staff headshots with their titles and direct numbers; Jay Cimino in memoriam.
- **Newsletter:** The Beacon issues as a dated list, linking to the signup page (no embedded form on a preview).
- **Contact:** the main number large, office hours, the address as a maps link, and who to call for what.

## Photos used (all from `docs/photos/`, resized to WebP by `tools/make-assets.mjs`)

- `emilys-garden-dusk-lamps.jpg`: the hero, and the source of the idea.
- `kids-cooking-class.jpg`: Wellness Programs. No one is named.
- `folklorico-dancers.jpg`: Upcoming Events, used at under half width on desktop (it is 1431 px wide), cropped from the top so faces stay in. No one is named.
- `legacy-brick-path.jpg`: Ways to Support, beside the Legacy Bricks.
- `roof-collapse-cross-and-mountains.jpg`: Our history, captioned with the 2006 collapse.
- `sister-blandina-gardens-statue.jpg`: full bleed over the Gardens section.
- `chapel-pews.jpg`: Event Venues.
- `brand/mt-carmel-logo.png`: the header logo, on the sand ground (its black script needs a light ground).

The folder's assets come to about 2.2 MB.

## Judgment calls

- "Lead with people" is only partly met: the first screen is the garden, not a face, because the archive's people photos are few and small (photos.md). Real people come right after, in Wellness Programs and Upcoming Events.
- The hero has no second line under the headline. Sponsorship's "Most are provided at no cost to the participants" was cut to stay near 450 words; "to register" on the call button carries the registration rule.
- Class times are written plainly ("Mon & Wed, 8:30 to 10:00 am") from the event pages. The weekly classes list leaves out Mat Pilates (January 4 to February 12) to hold the word count; it is on the calendar.
- Registration numbers differ on the event pages (some say Sam McDonald at 719-845-4873). I used the line every event page ends with: "If you are interested in attending any of our events, please call (719) 845-4838."
- The history uses three of About's sentences, with "after intensive research into the needs of the community" cut from the third.
- The Gardens' "CLOSED November - April" is written "Closed November to April" (sentence case, a word instead of the spaced hyphen) to follow the house punctuation rule.
- No volunteer ask, no Food Box Program (its page dates from 2021), no El Pomar or bell tower news (no year given), and no "Edmund Burke" quote.

## Suggested edits for Mt. Carmel

- One number for registration. The event pages send people to two lines (845-4838 and 845-4873); one printed everywhere is easier for older readers.
- Fix the footer's main number (845-4877) to match Contact (845-4838), and the `tel:+171984548755` link.
- Agree on the Salud start year (2017 on About, 2018 elsewhere).
- "Noraml" on the home page's garden notice should be "Normal," and "As of July 2024 ... will be open" is two years stale.
- Name the woman in the red dress on the Emily's Garden page if it is Emily Cimino, so a caption can say so.
