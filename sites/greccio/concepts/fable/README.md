# No more than 1/3

Concept `fable` for Greccio Housing (Elf Days, Day 19), by Claude Fable 5.2.

## The idea

Greccio's home page explains its whole cause in one sentence of arithmetic: housing should cost "no more than 1/3 of their income," because "when that cost is too high, little is left for food, healthcare, clothing, education, transportation, and other necessities." This concept turns that sentence into the page: a navy column exactly one third of the page wide carries every housing action (the call, who qualifies, the 1/3 paragraph), and as you scroll it starts out covering almost all of a photo of a man in a Greccio garden, then recedes to its third and leaves the rest of the picture to him.

Why this and not the obvious housing moves: there is no house shape, roof, floor plan, map, timeline, or wave line anywhere, and no door or key (Day 11). The idea is a proportion, taken from a sentence only Greccio's home page has. It also explains the second half of what Greccio does: after the housing third comes "Resident Resources," which is Greccio's help with the other two thirds.

Open `index.html` from any static server (all URLs are relative). No build step.

## Type

- **Display: Asap Condensed, 800 and 700** (self-hosted, SIL Open Font License). It stands in for Myriad Pro Bold Condensed, which Greccio sets on every heading and which is licensed through Adobe. The live site's headings are very heavy and tight (see "JET WING FLATS" in the before capture), and Asap Condensed ExtraBold has that weight, a humanist build, and sturdy numerals, which matter here because the phone number and "1/3" are the two biggest things on the page. PT Sans Narrow was closer in drawing but only goes to Bold, and looked thin at this size.
- **Text: Source Sans 3** (self-hosted, SIL Open Font License), Adobe's open humanist sans and the closest free relative of Myriad.
- Body text is 18 px on phones and 20 px on desktop at 1.55 line height. Headings keep Greccio's own capitalization. No uppercase labels, no letter-spaced eyebrows.

## Palette

All from Greccio's Wix theme and logo, plus one warm accent. One color, one job:

| Token | Color | Job |
| --- | --- | --- |
| `--ground` | `#FFFFFF` | Page ground |
| `--sky` | `#AFD3E9` | Light band: the headline band and the giving panel (the live site's sky band) |
| `--third` | `#1A2B6D` | The housing third: the navy column and the cover that recedes; also display text on white |
| `--ink` | `#0D1637` | Text on light grounds, rules, the residents row, and the footer ground |
| `--link` | `#305F7E` | Text links and second-tier buttons on white (Greccio's own button blue) |
| `--mark` | `#58A8D8` | Fills only, never small text: the 1/3 numerals and thin rules (logo sky) |
| `--action` | `#F5B83D` | The solid top action only: Call, and Donate in the giving block |

The accent is sunflower yellow. It comes from Greccio's own material (the resident newsletters' sunflowers and the gardens in the photos), and it has a single job, so the one button that matters most is the only warm thing on a blue page. The theme's orange `#E28636` was the other candidate; sunflower reads cleaner against navy and gives more contrast under dark text.

Contrast pairs used (WCAG 2, all checked):

| Text or UI | Ground | Ratio |
| --- | --- | --- |
| `#0D1637` ink | `#FFFFFF` | 17.69 |
| `#0D1637` ink (headline, lede, giving panel, links there) | `#AFD3E9` sky | 11.22 |
| `#FFFFFF` (text and links) | `#1A2B6D` third | 13.04 |
| `#58A8D8` mark (the 1/3 numerals, 64 px and up; rules) | `#1A2B6D` third | 4.97 |
| `#1A2B6D` (resource names, Claudia's question) | `#FFFFFF` | 13.04 |
| `#305F7E` link | `#FFFFFF` | 6.85 |
| `#FFFFFF` on second-tier buttons | `#305F7E` | 6.85 |
| `#0D1637` on the solid button | `#F5B83D` action | 9.95 |
| `#F5B83D` on the button's hover state | `#0D1637` | 9.95 |
| `#FFFFFF` (footer, residents row, "Rendering" tag) | `#0D1637` | 17.69 |
| `#AFD3E9` (footer headings, preview note, "Residents" label) | `#0D1637` | 11.22 |

The solid button also carries a 2 px ink border, so its edge does not depend on yellow against white (1.78). Logo sky `#58A8D8` never carries small text and white never sits on the sky band, the two failures on the live site. Focus rings are 3 px, ink on light grounds and white on dark. Nothing relies on color alone: links are underlined and bold, and the rendering is labeled in words.

## Layout and grid

One grid for every section: twelve equal modules across the page with no gutters. Panels and photos sit flush on module lines, so a block four modules wide is exactly one third of the page, and text is inset from its module line by one padding value (`--pad`) everywhere. That gives three text edges for the whole page (the page edge, one third, and two thirds) and no gaps where a panel meets a photo.

- **1100 px and up:** thirds. The navy column is modules 1 to 4 from the call panel down through the 1/3 numerals, unbroken. Photos take modules 5 to 12. Resident Resources, the property rows, and the giving block put their photo in modules 9 to 12; Our Story puts it in modules 1 to 4.
- **700 to 1099 px:** the same twelve modules, with halves where a third would be too narrow for text (the call panel, the giving block) and thirds kept for the 1/3 row, the photos, and the footer.
- **Under 700 px:** one column, photo first, then the headline on the sky band, then the call on navy. The 1/3 row keeps its proportion: numerals in a navy third, the photo in two thirds. Text never sits on a photo at any width.

Checked at 1440, 1280, 1100, 1024, 768, and 390: no horizontal scroll (`scrollWidth <= innerWidth`), no element past the viewport edge, and every link and button at least 48 px tall, apart from links inside sentences.

## Top actions

- **The solid button is Call (719) 475-1422**, in the header at 700 px and up (sticky) and in a slim dock at the bottom of a phone, with **Donate** (Colorado Gives) as the text link beside it. The first audience is a person looking for a home, often on a phone and under stress, and Greccio's own answer for them is a call. A donor in December still has Donate one tap away at every scroll position, and gets the solid button in "How You Can Help."
- Residents get "Pay rent," "Maintenance" (both AppFolio), and "Habitability request" in a small row above the header at every width, and again in the footer under Greccio's heading "Resident Support."
- One solid button per block: Call in the hero, Donate in the giving block. "See all resources" and "All properties" are second-tier (deep blue). Our Story has text links only.

## Motion

One scroll-driven motion, CSS only: in "Affordable Housing" a navy cover lies over the garden photo at 94% of its width as the section enters, and recedes into the navy third as the photo reaches the middle of the screen (`animation-timeline: view()`, `animation-range: entry 15% cover 56%`, `transform: scaleX`). It says what the paragraph beside it says: when housing costs too much, little is left; at one third, the rest comes back. The text does not move. Only a flat color moves, over a photo.

- It is gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`. The timeline is set in its own, more specific rule after the `animation` shorthand, and the photo's box uses `overflow: clip`.
- With reduced motion, or in a browser without scroll timelines, the cover is gone and the page shows the finished state: navy at exactly one third. Forced colors hides the cover.
- Sampled in Chromium while scrolling at 1440 and 390: the cover's scale runs 0.94, 0.83, 0.58, 0.33, 0.09, 0.
- No hero zoom, word light-up, stacking cards, drifting rows, or parallax. The only other movement is hover and focus feedback on links and buttons.

## Inner pages

Every inner page keeps the grid, the scale (section heads up to 4.25 rem, body 18 to 20 px, one text measure of about 68 characters), and the navy third as the place where the housing action lives.

- **Properties:** the home page's directory rows for every property (name, a line of facts, photo), sorted by Greccio's own list, with filters in plain words (seniors 62+, Teller County, bedrooms). No thumbnail grid and no map.
- **Each property page:** the property's photo across two thirds; the navy third holds the address, the office phone, and the email. Below, "Apartments" and "Qualifying Incomes" as real tables by household size, so a person can check the 30% to 80% AMI range against their own income, then features and nearby places. The portable tenant screening report notice stays word for word on Village at Solid Rock.
- **Apply and the waitlist:** Greccio's "clear, step-by-step process" as headed steps in its own words, with the call and the waitlist email in the navy third. Ary's quote about applying belongs here, with no photo.
- **Jet Wing Flats:** the rendering, labeled, across two thirds; the interest list (email and 719-402-0500) in the navy third; unit sizes and qualifying incomes as tables. No popup. The "Opening in spring 2027" line hides itself after spring ends.
- **Senior communities:** The Atrium at Austin Bluffs and Sunrise at Shiloh Mesa as two directory rows at full size, each with its own office phone.
- **Resident Resources:** "Stabilization Services" and "Enrichment Program & Services" as Greccio's two groups, each program a heading with its sentence, pantry day and place in text, and photos from the pantry, gardens, and libraries on the thirds.
- **Residents:** Pay rent and Maintenance (AppFolio), the habitability request with its English and Spanish text whole, and the monthly newsletter as text, not a 14,000 px image.
- **Ways to Give and the Enterprise Zone:** Donate (Colorado Gives) as the solid button; the Enterprise Zone's 25% state tax credit explained in Greccio's words in the sky panel, with the Director of Community Impact's number.
- **Volunteer:** the six roles as headings, Gordon's quote beside his own photo at the pantry, and a link to Greccio's form.
- **Our Story and Our Founder:** Claudia Deats Rodgers's story at reading width, her question set large as on the home page, and "pace e bene" where Greccio's text ends.
- **Financial Information:** annual reports and audits as a plain dated list of links.
- **Greccio Commercial:** a footer-level page in the same grid, with its own contact.
- **Contact:** the office, phone, fax, email, and the Section 504 notice.

## Photos used

All from `sites/greccio/docs/photos/`, resized to WebP in `assets/` (1.4 MB in all, with the logo).

| File | Where | Note |
| --- | --- | --- |
| `gordon-and-thea-at-home` | Hero | Greccio names them and published their story. Thea's quote sits under their photo, on white, never over it. |
| `resident-gardener-santa-fe-garden` | Affordable Housing | Unnamed, and not called a resident. |
| `adopt-a-family-wrapped-gifts` | Resident Resources | Captioned with Greccio's sentence about Adopt-A-Family. |
| `jet-wing-flats-rendering` | Properties | Labeled "Rendering" on the image and in the alt text. |
| `sunrise-at-shiloh-mesa-entry`, `the-atrium-aerial-pikes-peak`, `hybrook-townhomes-exterior` | Properties | Each property's own photo. |
| `food-pantry-volunteer-team` | How You Can Help | Greccio's alt: "Team of volunteers at Greccio Housing Food Pantry." |
| `opening-day-1990s-porch-balloons` | Our Story | 975 px wide, shown at one third of the page. Not captioned as opening day or as 321 N. Weber, since the site says neither. |
| `brand/greccio-logo-fullcolor.png` | Header | Unchanged, at 640 px. |

## Words

About 456 visible words at 1440 px, counting the header, the residents row, and the footer's contact and link columns, and not counting the legal notices. Every sentence is Greccio's:

- Headline: home page ("provides stable, safe, and affordable housing" in "Colorado Springs"), shortened by cutting.
- Lede: What We Do, "What Sets Us Apart," cut before "through our Resident Resources Program."
- Call panel: the home page's resident band, word for word; "Our communities offer homes for up to six occupants..." from What We Do.
- Thea's quote: the Gordon and Thea post.
- Affordable Housing: the home page paragraph, with its last sentence (on cost-burdened households) cut.
- Resource names: the twelve program headings on What We Do.
- Properties: the Properties page; row facts are cut down from each property page ("Seniors 62+. 50 apartment homes for singles and couples."; "Seniors age 62 and older. 2-bedroom & 1-bedroom units."; "Divide, CO. 49 units with 2 & 3-bedroom options."; "Opening in spring 2027," and "1, 2 & 3 Bedrooms" from the Jet Wing Flats page description).
- How You Can Help: the home page, with the last sentence and "Thank you." cut.
- Our Story: the first sentence of Our Story, cut after "Colorado Springs," and the sentence with Claudia's question from Our Founder, whole.

The only number in a sentence is "over 25 multi-family properties" (Properties page). The resident counts, which disagree from page to page, are not used. "100 square foot," "1990," "50 apartment homes," and "49 units" are Greccio's and sit in sentences.

Section headings are Greccio's: "Interested in Becoming a Greccio Housing Resident?", "Affordable Housing" (its capitalized term on the home page), "Resident Resources," "Properties," "How You Can Help," "Our Story," "Contact Us," "Resident Support," "More Information," and "Notice of Right to Effective Communication." Labels I wrote are plain: "Pay rent," "Maintenance," "Seniors aged 62+" (their phrase), "Jet Wing Flats interest list," "See all resources," "All properties," "Waitlist inquiry," "Join our interest list" (their heading), and "Enterprise Zone tax credit."

## Judgment calls

- **Split hero, on purpose.** The first screen is a headline band over a one third and two thirds split. Day 12 warned about five look-alike split heroes; this one is kept because the split is the concept (the third is the same navy column that the scroll motion returns to), the headline runs full width above it, and the photo is a plain rectangle.
- **"Seniors aged 62+" links to What We Do,** the one page that names both senior communities. A Senior communities page would replace it.
- **The footer shows the Section 504 notice whole,** with an in-page link to it, since the live site has no page of its own for it.
- **The newsletter signup is not on the page.** A preview must not post to Greccio's real list (Day 11), so the footer links to the Newsfeed instead. The build should add the real form on Greccio's domain.
- **Fonts are self-hosted** rather than loaded from Google, so the folder is complete.
- **Full-page screenshots** place the phone dock at the end of the page; in use it is fixed to the bottom of the screen (see `mobile-first.png`).
- **Dated text:** "Opening in spring 2027." carries `data-hide-after="2027-06-21"` and `site.js` hides it after that date (tested with the browser clock at July 1, 2027).
- **Not checked:** no axe run (the repo root has no axe script), no screen reader pass, and no physical phone. Checks were Chromium through Playwright at the widths above, plus a keyboard pass through the first sixteen stops.

## Suggested edits to Greccio's copy (shown as written, or avoided)

- What We Do says "AMI (Annual Median Income)"; the home page says "Area Median Income." The page shows both as written. AMI is Area Median Income.
- The footer link "REQUEST MAINTAINANCE" is misspelled on the live site. The preview's link reads "Request maintenance."
- The anti-discrimination notice has a stray space in "national origin/ ancestry." Shown as written.
- "30%-80%" and "1, 2 & 3 Bedrooms" keep Greccio's hyphen and ampersand.
- The Section 504 notice writes the phone as "(719) 475.1422"; elsewhere it is "(719) 475-1422." Both are shown as written.
- The Atrium page lists "Qualifying Incomes" with no figures for 1 Person or 2 Person.
- The Jet Wing Flats "Join Today" button links to its own page; the preview links the interest list email instead.

## Files

- `index.html`, `styles.css`, `site.js`
- `fonts/` (Asap Condensed 700 and 800, Source Sans 3 variable and italic, all WOFF2)
- `assets/` (nine WebP photos and the logo PNG)
- `screens/` (`desktop-first.png`, `desktop-full.png`, `mobile-first.png`, `mobile-full.png`, `shoot.mjs`)
- `concept.json`, `README.md`

Screenshots: `node sites/greccio/concepts/fable/screens/shoot.mjs` from the repo root. It serves this folder under a sub-path on a free local port, shoots the first screens with motion on, and shoots the full pages with `reducedMotion: 'reduce'` after scrolling top to bottom, and then re-encodes the PNGs with an indexed palette (through `sharp`) to keep the folder small.
