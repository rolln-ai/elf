# Answer the Call

Concept `fable-alt` for Greccio Housing, Day 19, round 2. Designed by Claude Fable 5.2.

## The idea

Greccio's own pages use one word three ways. Our Story says "the formation of Greccio Housing was based on a calling" and that Claudia "answered the call to a life as a Sister of St. Francis." What We Do says the maintenance team "answer the call in rain, sun, or snow." The home page tells anyone who needs a home to "Call Greccio Housing to inquire about availability and see if you qualify today."

So the page is built on the call. The phone number is the largest piece of type on the first screen, and each block below shows the people who pick up and ends in one real number or link.

This is not one of the round 1 ideas. There are no thirds, fractions, bars, or rent arithmetic, no sunflowers or drawn plants, and no doors or keys. The first screen is a sky-blue poster: headline top left, a photo running off the top right corner, and the number across the full grid at the bottom. Navy appears only as the fill of a button.

## Type

- **Display: Asap Condensed** (700 and 800), standing in for Myriad Pro Bold Condensed. It keeps Myriad's humanist shapes at a condensed width, and its lining numerals hold up at 254 px, which this concept needs more than any other.
- **Text: Source Sans 3** (400, 600, 700), standing in for Myriad Pro Regular. It is Adobe's open humanist sans and the closest free relative.
- Both load from Google Fonts. A build should self-host them.
- Sizes: body 18 px on phones and 21 px on desktop, section heads up to 68 px, the property names up to 56 px, and the hero number sized to the grid's width with container units (about 254 px at 1440).
- Headings keep Greccio's own capitalization. No letter-spaced caps anywhere.

## Palette

Sky blue leads. Six role tokens, one job each:

| Token | Hex | Job |
| --- | --- | --- |
| `--sky` | `#58A8D8` | The call ground: hero, Property Maintenance, footer |
| `--sky-pale` | `#AFD3E9` | The quiet ground: utility row, Properties, Our Founder |
| `--paper` | `#FFFFFF` | The reading ground: header, Leasing, Resident Resources, How You Can Help |
| `--ink` | `#0D1637` | All text, rules, and focus rings |
| `--navy` | `#1A2B6D` | Fill of the one solid button in a block, with white text |
| `--give` | `#E28636` | Fill of the Donate button only, with ink text and an ink border |

The orange is from Greccio's own Wix theme (brief section 6). It marks giving and nothing else, so Donate is the one warm thing on a blue page in December.

Contrast pairs in use, checked by `screens/check.mjs`:

| Pair | Ratio |
| --- | --- |
| Ink text on sky | 6.75:1 |
| Ink text on pale sky | 11.22:1 |
| Ink text on paper | 17.69:1 |
| White text on navy button | 13.04:1 |
| Ink text on the orange Donate button | 6.48:1 |
| White text on ink (button hover, skip link) | 17.69:1 |
| Navy button edge on sky (UI) | 4.97:1 |
| Navy button edge on pale sky (UI) | 8.27:1 |
| Ink rules and focus rings on sky (UI) | 6.75:1 |

No text sits on a photo. No meaning depends on color alone: links are underlined, and buttons are filled shapes.

## Layout and grid

One container (1344 px at most) and one twelve-column grid with 24 px gutters carry every section. The grid's outer tracks run to the screen edge, so a photo can bleed off one side while its other edge sits on a column line. Below 860 px the same grid becomes a single column with 20 px margins.

Column lines in use at desktop widths:

- **Line 5:** where text starts beside a heading or a row name (Leasing quote, Properties intro, every row's text, Our Founder).
- **Line 8:** where the hero photo starts, where the Property Maintenance copy starts, and where the two pantry photos meet.
- **Line 6:** where the Gordon and Thea photo starts.
- **Line 10:** where a row's phone number starts, set flush to the right edge.

The repeating piece is a row between two ink rules: a name on the left, what it is in the middle, and who to call on the right. It carries Jet Wing Flats, Sunrise at Shiloh Mesa, the resident resources, and the Enterprise Zone. It is a short directory, not a set of cards.

The 26 property names from Greccio's own menu are set as one sentence in display type, each a link to its page. The current site hides them in a dropdown; here they are the picture of how many places there are.

Checked at 1440, 1024, 768, and 390 with no horizontal scroll (`screens/shoot.mjs` prints the overflow at each).

## Motion

Two scroll-driven moments, CSS only, inside `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. Neither moves text.

1. **Rain, sun, or snow.** Beside the sentence about the maintenance team, the summer photo of Valley View Place gives way to the winter photo of the same community. The winter photo comes down from the top with one clean edge as the picture crosses the middle of the screen. With reduced motion, or without support, the winter photo is shown (it is December).
2. **The number stays within reach.** On phones, a slim dock (Donate link and a solid Call button) slides up when the hero's number scrolls off the screen. It is tied to that number's own view timeline, so the dock arrives as the number leaves. With reduced motion, or without support, the dock is always there.

The desktop header is sticky, so Call and Donate stay on screen at every scroll position there too.

## Top actions

**Call (719) 475-1422 is the solid button.** The first audience is someone looking for a home, often on a phone, and Greccio's own answer is a call. Donate is the text link beside it, one tap away at every size.

- Desktop: Donate link and solid Call button in the sticky header.
- Phone, first screen: Donate link in the header, and the hero's number as a full-width solid button.
- Phone, after that: the dock.
- Current residents get Pay rent, Maintenance, and Habitability request in the utility row above the header, and again under Property Maintenance and in the footer.

## Inner pages

- **Properties:** the names sentence becomes a filter (Colorado Springs, Teller County, seniors 62+, opening soon). Each property is a row: name, unit sizes, and its office number or the main line.
- **Each property page:** photo first, then the office number at display size, then the qualifying incomes by household size as a real table, then address and amenities. Renderings are labeled as renderings.
- **Apply and the waitlist:** the hero pattern again. "Call Greccio Housing" with the number, the waitlist email as the text link, and Leasing's step-by-step process as rows.
- **Jet Wing Flats:** the rendering (labeled), "Opening in spring 2027," and its own number, (719) 402-0500, at hero size with the interest list email beside it.
- **Senior communities:** The Atrium at Austin Bluffs and Sunrise at Shiloh Mesa, each with its photo and its number.
- **Resident Resources:** every program as a row under "Stabilization Services" and "Enrichment Program & Services," with pantry hours and who to call.
- **Residents:** Pay rent, Maintenance, and Habitability request as three large links; the habitability page's text kept whole in English and Spanish; newsletters as text, not images.
- **Ways to Give and the Enterprise Zone:** Donate in orange, then the Enterprise Zone row with the 25% credit, the $250 minimum, and the Director of Community Impact's number.
- **Volunteer:** the pantry team photo, the six roles as rows, and Gordon's quote beside his photo.
- **Our Story and Our Founder:** Claudia's question at display size, the calling in her story's own words, and the 1990s porch photo kept small.
- **Financial Information:** annual reports and audits as rows with the year on the left.
- **Greccio Commercial:** a footer link to a plain page with its own contact.
- **Contact:** the number at hero size, then the address, fax, email, and the Section 504 Coordinator.

## Photos used

All from `sites/greccio/docs/photos/`, resized to WebP by `screens/prep-assets.mjs` (about 1.3 MB in total).

| File | Where | Note |
| --- | --- | --- |
| `leasing-meeting-greccio-office` | Hero | A staff member and a woman with paperwork, under the logo. Nobody is named or called a resident. |
| `the-atrium-aerial-pikes-peak` | Properties | Captioned with Greccio's own alt text, "The Atrium at Austin Bluffs." |
| `valley-view-place-woodland-park`, `valley-view-teller-county-snow` | Property Maintenance | Summer and winter. One caption for both. |
| `food-pantry-volunteer-team` | Resident Resources | Captioned with Greccio's alt text. |
| `gordon-sorting-eggs-at-pantry` | Resident Resources, desktop only | Not named on the page. |
| `opening-day-1990s-porch-balloons` | Our Founder | Shown at 420 px wide, no caption. |
| `gordon-and-thea-at-home` | How You Can Help | Thea's quote sits under their photo. Not on the first screen. |
| `brand/greccio-logo-fullcolor` | Header | |

## Judgment calls

- **Words:** 451 visible words above the footer, counted by `screens/shoot.mjs`. That includes the header and utility links and the 51 words of property names.
- **Headings** are all Greccio's: "Interested in Becoming a Greccio Housing Resident?", "Leasing," "Properties," "Property Maintenance," "Resident Resources," "Food Security," "Eviction Prevention," "Holiday Programs," "Enrichment Program & Services," "Our Founder," "How You Can Help," "Contact Us," "Resident Support," "More Information."
- **Cuts, not rewrites.** The headline and lede are cut from the home page's Who We Are and What We Do sentences. Row text is cut from longer sentences and capitalized at the cut ("Weekly resident access to our no-cost food pantry," "Up to three months' of financial support...," "For seniors 62+," "A 25% state tax credit...").
- **No resident or community counts.** The numbers disagree from page to page, so the page uses none.
- **Quotes:** Ary's has no photo beside it. Thea's is under her own photo. Claudia's question is attributed by name with no portrait.
- **The winter photo** comes from the Teller County post, not the Valley View Place page. Greccio should confirm it is the same community before this ships.
- **The porch photo** has no caption because the site does not say what day it shows.
- **The Effective Communication notice** is printed in the footer, and its link goes to greccio.org's home page, where the notice lives today. A build should give it its own page.
- **The Enterprise Zone number** is the Director of Community Impact's line from the Financial Donations page.
- **The phone header** has no solid button of its own. The hero number is the solid button on the first screen and the dock takes over after it.
- **Full-page screenshots** pin the dock to the end of the page for that frame, because a fixed bar lands mid-page in a stitched capture.
- **The egg photo is hidden on phones** to keep that section short.
- **No JavaScript.** The phone menu is a `details` element.

## Suggested edits to Greccio's copy

Shown as written, not fixed:

- "up to three months' of financial support" (About): the apostrophe is not needed.
- "Enrichment Program & Services" (What We Do) appears twice as a heading on their page.
- The home page says "Area Median Income" and What We Do says "Annual Median Income." Neither is shown here, but the property pages will need one.

## Files

- `index.html`, `styles.css`
- `assets/` (eight WebP photos and the logo)
- `concept.json`
- `screens/desktop-first.png`, `desktop-full.png`, `mobile-first.png`, `mobile-full.png`
- `screens/shoot.mjs` (screenshots, overflow at four widths, word count, heading list)
- `screens/check.mjs` (contrast pairs, both motions, reduced motion, tap targets)
- `screens/prep-assets.mjs` (photo resizing)

Run the scripts from the repo root, for example `node sites/greccio/concepts/fable-alt/screens/shoot.mjs`.
