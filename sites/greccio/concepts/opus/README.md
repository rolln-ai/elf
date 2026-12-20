# The Other Two-Thirds (Greccio Housing, concept `opus`, Claude Opus 5.5)

Greccio's home page already says what affordable housing is for: "ensuring that their housing cost is no more than 1/3 of their income," so that something is left "for food, healthcare, clothing, education, transportation, and other necessities." This concept builds the page from that rule: a grid of thirds (a 4-column third and an 8-column two-thirds in most blocks), and one big bar where the rent pulls back from the whole width to exactly one third, uncovering the necessities it leaves room for.

Open `index.html` from any static server (all URLs are relative). Screens are in `screens/`.

## Why this idea, and why it isn't an earlier day's

- It's Greccio's own arithmetic, from its own home page, and it explains in one picture why an affordable home matters to the person on the other end of the phone. It works for donors too: the bar shows what a gift protects.
- It's not a house, roof, door, key, threshold, map, timeline, blueprint, wave-line, or mountain-ridge motif. The bar is a single proportion (one family's budget), not a growing chart of apartments. The 4 + 8 grid is asymmetric and never shows two equal halves side by side, so it stays clear of Day 9's and Day 14's pairs and seams.
- None of Day 8's motions (hero zoom, word light-up, stacking cards, drifting rows, parallax) appear.

## Type

- **Display: PT Sans Narrow Bold**, self-hosted (`fonts/`). Greccio sets every heading in Myriad Pro Bold Condensed. PT Sans Narrow is a humanist condensed bold with the same open apertures and plain, sturdy forms, and its numerals make the big "1/3" read cleanly. No earlier Elf Day used it.
- **Text: Source Sans 3** (variable, self-hosted). Paul Hunt designed it at Adobe in the Myriad tradition, so it is the closest open match for the Myriad Regular Greccio uses for text.
- Body text is 18 px on phones and 20 px on desktop, line height 1.6, one measure (about 46 to 64 characters). Section heads run up to 72 px. No uppercase eyebrows, no tiny caps.

## Palette: role tokens (one color, one job)

| Token | Hex | Job |
| --- | --- | --- |
| `--ink` | `#0D1637` (deepest navy) | Text on light grounds, utility row ground |
| `--navy` | `#1A2B6D` | Dark grounds (hero band, How You Can Help) and the housing third of the bar, white text |
| `--action` | `#305F7E` (deep blue, the live site's button color) | Primary buttons on light grounds (white text), links on white and mist |
| `--sky` | `#58A8D8` (logo sky) | Primary buttons on dark grounds (ink text), focus ring and link underline on dark grounds. Never text on white |
| `--band` | `#AFD3E9` (the live site's sky band) | Resident Resources ground (ink text and ink links), the "Housing" label on navy |
| `--sun` | `#F4C243` | The other two-thirds of the bar, nothing else (ink text) |
| `--paper` / `--mist` | `#FFFFFF` / `#EEF4F9` | Page and footer grounds |

**Why a warm accent:** `--sun` is the sunflower yellow of Greccio's resident newsletters and of the Santa Fe garden, which Greccio's Garden Spotlight says was "planted a flower garden full of sunflowers." It marks only "what's left for life" in the bar, so it means one thing.

**Contrast pairs checked (WCAG 2.x):**

| Pair | Ratio | Use |
| --- | --- | --- |
| ink on paper | 17.69 | body text |
| ink on band | 11.22 | Resident Resources text and links |
| ink on mist | 15.96 | footer text |
| ink on sun | 10.65 | bar words |
| ink on sky | 6.75 | sky buttons on navy |
| white on navy | 13.04 | hero band, Help section, bar third |
| white on action | 6.85 | primary buttons on light grounds |
| action on paper | 6.85 | links |
| action on mist | 6.18 | footer links |
| band on navy | 8.27 | "Housing" label in the bar |
| band on ink, white on ink | 11.22, 17.69 | utility row |
| sky on navy (UI) | 4.97 | focus ring, link underlines, button edge on dark |
| ink on paper (UI) | 17.69 | focus ring on light |
| navy vs sun (UI) | 7.85 | the bar's one-third edge |

One pair failed and was fixed: `--action` links on `--band` were 4.35:1, so links in the band section use `--ink`. The brief's failing pairs (white on `#AFD3E9`, sky text on white) are not used. Forced-colors mode drops the cover and outlines the bar's two parts; color never carries meaning alone (the bar's parts are labeled).

## Layout and grid

- One container (`min(100% - 2 × pad, 1280px)`, pad 24/40/64 px) and one column grid for every section: 4 columns under 768 px, 6 from 768, 12 from 1024. Gaps 16/24/32 px. Full-bleed photos run edge to edge; their captions and all text sit on the container's lines. Checked at 1440, 1024, 768, and 390 with no horizontal scroll.
- The thirds: the hero band puts the headline in 8 columns and the call in 4. Section heads sit in the first 4 columns, their text in the other 8. Resident Resources puts the program list in 4 columns beside an 8-column photo; Gordon and Thea flip it; Jet Wing Flats is a 4-column rendering beside 8 columns of text; How You Can Help pairs a 4-column Adopt-A-Family photo with an 8-column pantry photo of the same height.
- No boxes of color are left half empty: the only patches are the hero band, the bar, and full-width section grounds, each sized to its content.
- **Order:** people photo, then what Greccio does and the call; What We Do and the bar; Resident Resources; Gordon and Thea; Properties and Jet Wing Flats; How You Can Help; Our Story; footer.

## Top actions

- **Solid button: "See if you qualify / Call (719) 475-1422"** (`tel:+17194751422`). The first audience is someone looking for a home, often on a phone and under stress, and Greccio's own answer is a phone call. **Donate** (Colorado Gives) is the text link right beside it in the header and in the phone dock, so it's one tap away on every screen.
- Residents get a utility row above the header: Pay rent, Maintenance (both AppFolio), and Habitability request (hidden under 768 px for room; it's in the menu and the footer).
- On phones the header doesn't stick; a slim bottom dock holds the call button and Donate. From 1024 px the header sticks.

## Motion (one motion, CSS only)

- **The rent comes down to a third.** In What We Do, a navy cover starts across the whole bar ("When that cost is too high, little is left") and pulls back to exactly one third as the bar scrolls up through the viewport (`animation-timeline: view()`, range `entry 90%` to `cover 55%`), uncovering "Food, healthcare, clothing, education, transportation, and other necessities" in sunflower yellow. Only the cover's `clip-path` changes; the words under it never move, and the "1/3" label stays put.
- Gated by `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`; the timeline is set in its own, more specific rule after the shorthand. No ancestor uses `overflow: hidden` (the page and the bar use `overflow: clip`).
- **Without motion** (reduced motion, Firefox, or no support), the bar simply rests at its end state: one third housing, two-thirds the rest. The page is complete without it.
- Checked by sampling the cover's computed `clip-path` while scrolling (0% at entry, 22% and 48% in between, 66.667% at rest).

## Photos used (all Greccio's own, resized to WebP in `assets/`)

- `woman-smiling-outside-apartments` (hero; unnamed, not called a resident, no quote beside her). She is holding keys in the photo; the concept is not built on keys or doors.
- `resident-gardener-santa-fe-garden` (Resident Resources; captioned "Community Gardens, Santa Fe," not named).
- `gordon-and-thea-at-home` (beside Thea's own quote, named as Greccio names them).
- `the-atrium-aerial-pikes-peak` (Properties, full bleed).
- `jet-wing-flats-rendering` (labeled "Rendering," shown small since it's 1486 px).
- `adopt-a-family-wrapped-gifts` and `food-pantry-volunteer-team` (How You Can Help).
- `opening-day-1990s-porch-balloons` (Our Story, kept small at 975 px; captioned only as from Greccio's Our Story page, since the site doesn't say what event or house it shows).
- Logo: `brand/greccio-logo-fullcolor.png`, resized.

## Copy

About 450 words of visible text above the footer (the menu duplicate and footer legal text not counted). Every sentence is Greccio's, shortened by cutting where needed:

- Headline: what-we-do, shortened ("Safe, stable, and supportive affordable housing for individuals and families across the Pikes Peak region."), then the home page's "through properties across Colorado Springs and Teller County."
- Call: the home page's resident line, verbatim.
- What We Do: the home page's affordable-housing paragraph.
- Resident Resources: what-we-do's "What Sets Us Apart" sentence, cut; program lines from what-we-do and about (Eviction Prevention).
- Gordon and Thea: Thea's quote from the post, verbatim.
- Properties: what-we-do's "What We Offer" and "Who We Serve" sentences, joined. Jet Wing Flats: its page ("INTEREST LIST NOW OPEN," "Opening in spring 2027," "1, 2 & 3 Bedrooms").
- How You Can Help: home page.
- Our Story: our-story, with Claudia's question shortened by cutting ("Claudia's first priority when hearing of a success is to ask, 'how is this good for the residents?'") and "The charge:" as a two-word lead-in to their "peace and all good" line. "pace e bene" keeps their straight quotes.
- Headings are Greccio's: What We Do, Resident Resources, Properties, How You Can Help, Our Story, Resident Support, More Information, Notice of Right to Effective Communication. "Gordon and Thea" is a plain label from their names.
- Footer: the Colorado anti-discrimination notice and the Notice of Right to Effective Communication with the Section 504 Coordinator, word for word, plus the habitability request link and the preview note.

Labels I wrote: nav items, button text ("Call (719) 475-1422," "See all properties," "Donate on Colorado Gives"), "Email a waitlist inquiry," "Join the interest list," "Enterprise Zone tax credit," "Read their story," "Housing" in the bar, captions, and the capitalized "Through" that starts the place line.

## Inner pages (same grid, same scale, same thirds)

- **Properties:** no wall of 27 thumbnails. A filter row (Seniors 62+, families, Teller County, interest lists open) above a list where each property is one row: the third holds its name, address, and office phone; the two-thirds holds its photo. The waitlist email sits at the top.
- **Each property page:** photo full bleed, then the third for the facts (address, unit sizes, office, interest list link) and the two-thirds for a plain table of qualifying incomes by household size. Village at Solid Rock keeps its portable tenant screening notice word for word.
- **Apply and the waitlist:** the leasing steps as headed paragraphs (no numbered circles), with the call button and the waitlist email; the income table explains the 30% to 80% AMI ranges in Greccio's words.
- **Jet Wing Flats:** the rendering labeled as one, the interest list email and phone as the one primary action, and no popup anywhere.
- **Senior communities:** The Atrium at Austin Bluffs and Sunrise at Shiloh Mesa together, with Sunrise's office number.
- **Resident Resources:** a bar per need, reusing the home bar as a static figure, then Stabilization Services and Enrichment Program & Services as headed lists in Greccio's words.
- **Residents:** Pay rent and Maintenance (AppFolio), the habitability request page kept whole in English and Spanish, and the newsletters as real text, not 14,000 px images.
- **Ways to Give and the Enterprise Zone:** Colorado Gives as the primary button; the Enterprise Zone explained in their words with the 719-419-5606 contact; financial reports linked.
- **Volunteer:** the six roles as headed paragraphs, Gordon's quote beside his own pantry photo, and a link to the live form (no form posts from the preview).
- **Our Story and Our Founder:** the storefront, the nine apartments, Claudia's calling, and "pace e bene," with the porch photo small.
- **Financial Information, Greccio Commercial, Contact:** plain pages on the same grid; Greccio Commercial stays a footer door.

## Judgment calls

- The headline is the shortened what-we-do line rather than the home page's longer CHDO sentence, because it says "affordable housing" and "individuals and families" in the fewest words. A line under it, cut from the home page's "through properties across Colorado Springs and Teller County," names the place on the first screen. The Properties block carries the seniors 62+ line.
- The bar repeats the words of the paragraph above it, so it is `aria-hidden` to keep screen readers from hearing the list twice.
- Gordon's "still volunteers weekly" line and the income-range sentence were cut to hold the word count; both belong on inner pages.
- The 2022 "Impact of Your Giving" amounts are not used, and no number appears outside a Greccio sentence. "25+ communities" is from what-we-do; "600+ apartments at over 2 dozen properties" is from our-story.
- No dated events are shown, so no date-hiding script is needed. The page has no JavaScript.

## Suggested edits for Greccio (not fixed silently)

- what-we-do says "30%-80% AMI (Annual Median Income)" while the home page says "Area Median Income." The page shows only the home page's sentence; Greccio may want one term.
- about.md: "up to three months' of financial support" (the apostrophe and "of" read oddly); shown as written.
- Our Story's "pace e bene" uses straight quotes beside curly ones; shown as written.
- From the brief, not shown on this page: "REQUEST MAINTAINANCE" (footer), "El Paso Country Enterprise Zone" and "multiples the value" (financial-donations), "maintaining a sounds and sustainable operation" and "Claudia did more that start a nonprofit" (our-story), "Addtl. Partners" (what-we-do).

## Files

- `index.html`, `styles.css`, `fonts/` (PT Sans Narrow Bold, Source Sans 3), `assets/` (8 photos and the logo, about 1 MB).
- `screens/desktop-first.png`, `desktop-full.png`, `mobile-first.png`, `mobile-full.png`; `screens/shoot.mjs` (serves the folder from a sub-path, shoots, and checks overflow); `screens/prep-assets.mjs` (resizes the photos).
- In `mobile-full.png` the fixed phone dock shows where the first viewport ends; that is how Playwright draws fixed elements in a full-page capture.
