# Ground Line (La Puente, Day 15, concept `opus`)

In La Puente's logo, the original shelter house stands on one hand-drawn pen line, and this page runs that line under everything: the header, the hero photo, the Volunteer patch, the program list, and the photos all stand on the same inked ground. Halfway down, the same pen draws the San Luis Valley's horizon up to Blanca Peak as you scroll, so the page says what La Puente is in a picture as well as in words: one house of help on a very wide valley floor.

Made by Claude Opus 5.5. Open `index.html` from any static server or straight from disk; every URL is relative.

## Why this and not the obvious moves

The bridge, a thermometer, snow, map pins, house-shaped crops, and a quilt grid are all out. The pen line is not a bridge: it never spans a gap or joins two things. It is the ground line from the logo, the thing the house stands on. The ridge is the one landscape drawing, drawn after La Puente's own photo of Blanca Peak (`valley-blanca-peak.jpg`); I tried tracing the skyline from the photo automatically, but foreground grass broke the trace, so the ridge is hand-authored to match it. No photo is cut into a shape; every photo is a rounded rectangle on the grid.

## Type

- **Work Sans** (800 for headlines, 700 for need labels and phone numbers, 600 for links): La Puente's own display face, kept per the Day 8 lesson that swapping the brand face reads as boring. Set big and tight (78 px headline at 1440, 38 px on a phone), sentence case, so it carries the page the way the old site's carousels did not.
- **Varela Round** 400 for body text: La Puente's own body face. Its round terminals sit well beside the pen line. 20 px on desktop, 18 px on phones, line height 1.62.
- No third face. The pen line, not a novelty serif, carries the hand-drawn feeling of the logo.

## Palette (role tokens, one job each)

| Token | Hex | Job |
| --- | --- | --- |
| `--paper` | `#f5e9df` white linen | the page |
| `--ink` | `#3f2710` brown | all text on linen, the pen line, the footer |
| `--give` | `#ad4b42` apple blossom | Donate and the giving block only |
| `--give-deep` | `#8a3c34` apple blossom dark | phone numbers and links on linen, Donate hover |
| `--help` | `#6c597a` smoky purple | getting help: the urgent box and the Get help band |
| `--serve` | `#676e2f` pesto | volunteering |
| `--serve-deep` | `#525825` pesto dark | text on the white Volunteer button |
| `--sun` | `#f1ae44` tulip tree gold | a fill under brown text only (the party notice and the quote band) |

Contrast pairs used (WCAG 2.x ratios, all checked with a script):

| Pair | Ratio |
| --- | --- |
| ink on paper (body, headings) | 11.67:1 |
| give-deep on paper (header phone, links) | 6.34:1 |
| white on give (Donate button, giving block) | 5.44:1 |
| white on give-deep (Donate hover) | 7.56:1 |
| give-deep on white (Donate button inside the red block) | 7.56:1 |
| white on help (urgent box, Get help band, phone numbers) | 6.27:1 |
| white on serve (Volunteer patch) | 5.46:1 |
| serve-deep on white (Volunteer button) | 7.55:1 |
| serve-deep on paper (Volunteer button hover) | 6.33:1 |
| ink on sun (party notice, quote) | 7.21:1 |
| paper on ink (footer) | 11.67:1 |
| UI: Donate button against paper | 4.56:1 |
| Focus rings: ink on paper, white on purple, olive, and red, paper on brown, ink on gold | 5.44:1 or better |

Gold never sits under white text (1.93:1). No meaning depends on color alone: every need has a heading, every phone number is underlined, and the pen lines fall back to plain rules in forced colors.

## Layout and grid

One container (`min(100% - 2 × pad, 1312px)`, pad 64 px at 1440) and one grid for every section: 12 columns with 24 px gutters at 768 px and up, 4 columns with 16 px gutters below. Color bands run full-bleed, but their content sits on the same columns. Measured left and right edges at 1440, 1024, 768, and 390: every block starts at the container edge (64, 46, 34, and 20 px) and ends at the other one; the only element that leaves the grid is the ridge drawing on phones, which is widened and clipped on purpose so Blanca Peak stays big.

- **Hero:** headline across the top; the Welcome sign photo on columns 5 to 12; the lede and the purple "If your need is urgent, please call 719-589-5909" box on columns 1 to 4, both standing on the ground line. Below 1100 px the photo goes full width and the lede and urgent box sit under it side by side; on phones the urgent box hangs directly under the photo, so the headline, a smiling face, and a tappable 24/7 number all fit the first 844 px.
- **Get help:** one row per need ("A bed tonight," "A hot meal," "Food for your family," "Help with rent or utilities," "Living outside," "Clothes and shoes"), on a column subgrid so the need, the details, and the phone number line up from row to row (columns 1 to 4, 5 to 9, and 10 to 12). Every number is a `tel:` link at 26 to 34 px.
- **Volunteer** (third on the page): photo on columns 1 to 8, the olive patch on columns 8 to 12 overlapping one column at the bottom corner, away from faces, so there is no slim gap between patch and photo.
- **Programs:** all nine programs as one typeset list on columns 1 to 6, separated by pen lines, beside one photo on columns 7 to 12. No cards.
- **Story:** the ridge across all 12 columns, then the founding story on columns 1 to 7 and the Shelter porch on columns 8 to 12.
- **Give:** one red block across all 12 columns with the potatoes photo flush inside its right five columns (the words "$500 covers a whole pallet of potatoes" sit beside a man carrying potatoes).
- **Quote:** the Spanish shelter guest quote alone on gold, no portrait anywhere near it.

The solid header button is **Donate**: it is December, donors are the second audience, and the old phone header hid Donate entirely. The person in crisis gets something better than a button: the Shelter's 24/7 number as a big phone link in the first screen at every width, a "Shelter, 24/7 719-589-5909" link in the desktop header, and a "Get help" link beside Donate in the phone header that jumps to the need rows.

About 470 visible words including header and footer.

## Motion

One motion. As the story section enters the viewport, the pen draws the ridge from the flat valley floor up to Blanca Peak (`stroke-dashoffset` on a `view()` timeline, range `entry 10%` to `cover 52%`), and the hatching on the peak's shaded slope fades in at the end. It means the distance La Puente covers ("15 food pantries spread across 8,000 square miles") and the place the 1978 story happened. No text moves. It is CSS only, gated behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`; without it the ridge is simply drawn. The timeline is set in its own declaration after the `animation` shorthand, and the only clipped ancestor uses `overflow: clip`, not `hidden`. Checked: the dash offset goes 1 → 0.42 → 0 as the section scrolls in.

## Inner pages

Every inner page keeps the header, the 12-column grid, the 1312 px container, the 20 px body measure (about 65 characters), and the pen ground line under each block.

- **Get help:** the home page's need rows at full length, one per need, each with hours, address, intake times, and phone; the Shelter's Cold Weather Protocol (below 32 degrees) and Deep Freeze Protocol (zero, wind chill included) in their own row; all 15 food pantries as a plain list by town, with hours.
- **Each program page:** its badge at the top (the badges are La Puente's own system; each carries the house), a full-width photo standing on the ground line, then a purple "Need services?" block with hours, address, and a big `tel:` link before anything else, then what the program does, then its "what your gift does" lines in sentences beside one red Donate button.
- **Donate and tax credits:** the giving block at full size, every "$X covers" line in sentences, the Colorado tax credits with the "$1000 may only cost you $515" line linked to the rules, then in-kind items and Colorado Gives. The LGL form embeds only on La Puente's own domain.
- **Volunteer and AmeriCorps:** the olive patch system, one per path (community volunteers, work groups, full-time volunteers, AmeriCorps), each with one Apply button.
- **Who We Are and the timeline:** the ridge drawing again at the top, then the timeline as a single column of years down the left two columns with text beside, held to the same measure; the history photos small, as photos.md asks.
- **Events:** a dated list with the same date script hiding past events.
- **Social Enterprises:** Milagros and Rainbow's End with the chalkboard photo and "100% of net profits" in their words.
- **Contact:** the urgent box first, then the main number, addresses, and the staff directory.

## Photos used

All from `sites/lapuente/docs/photos/`, resized and saved as WebP in `assets/` (folder under 1 MB):

- `portrait-woman-pink-cap-welcome-sign.jpg` (hero, cropped to 3:2 so the painted sign and her smile both show)
- `americorps-two-members.jpg` (Volunteer)
- `pals-kids-face-paint-hug.jpg` (Programs)
- `shelter-building-porch.jpg` (Story: the real house in the logo)
- `food-bank-man-potatoes.jpg` (Give)
- `brand/logo-house-line.png` and `brand/favicon.png`

Nobody is named, no text sits on a face at any width, and the only quote stands alone with no portrait.

## Judgment calls

- Need labels ("A bed tonight," "Living outside," and so on) are short plain labels I wrote; everything under them is La Puente's own words, cut, not rewritten. "Providing a Safety Net of Services" is set in sentence case without changing a word; "See the Need, Meet the Need" keeps its capitals as a motto.
- The hero lede is the home page's sentence cut at "meeting families where they are," and the headline is the rest of it.
- The "Deep Freeze Protocol" line went in the first row because it is December in Alamosa and it is "a service provided to everyone."
- I kept one quote (the Spanish one, marked `lang="es"`) and cut the English "safe haven" quote to stay near 450 words. Either one works there.
- The Christmas party notice hides itself after 3:00 PM Mountain on December 19, 2026 (tested with the clock moved forward).
- The phone `tel:` link for the Shelter in the first need row dials ext. 203 after a pause.

## Suggested edits for La Puente

- Food bank page header says "M-F: 12am - 4pm"; the list says 12pm. I used 12pm.
- "spectific" and "passsions" (`/donate`, `/support-us`), "meed needs" (Crisis Prevention), "administrativehours" (food bank).
- Shelter page uses both "Homecooked" and "Home-cooked."
- Home meta description: "programs assist" should be "programs assists" (or "programs help").

## Files

- `index.html`, `styles.css`, `script.js` (date hide only), `assets/`
- `concept.json`
- `screens/desktop-first.png`, `desktop-full.png`, `mobile-first.png`, `mobile-full.png`, and `screens/shoot.mjs` (run from the repo root: `node sites/lapuente/concepts/opus/screens/shoot.mjs`)
