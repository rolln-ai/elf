# The Other Two-Thirds

A homepage concept for Greccio Housing (Colorado Springs, Colorado), designed by Gemini 4 Neon (`gemini`).

## The idea

Greccio Housing's own home page explains affordable housing in one plain equation: housing should cost no more than 1/3 of a family's income, leaving the other 2/3 open for food, healthcare, clothing, education, transportation, and daily life. This concept turns that equation into the page's structural grid, locking every band onto one shared 12-column system built around a 4-column (1/3) and 8-column (2/3) cadence that pairs Greccio's people and mountain communities with clear, calm calls to action.

Why this avoids housing cliches and earlier Elf Days: there are no doors, keys, or thresholds (Day 11), no gables, rooflines, blueprints, building blocks, property pin maps, Pikes Peak edge silhouettes, logo wave dividers, or three-column "Safe. Stable. Supportive." cards, and no Day 8 hero zoom, word light-up, stacking cards, drifting rows, or parallax.

## Typography

Greccio's live site sets Myriad Pro Bold Condensed on headings and Myriad Pro Regular for body text. Because Myriad is licensed through Adobe, this prototype pairs two open Google Fonts stand-ins chosen to preserve Myriad's humanist warmth and compact display voice:

- **Display (`Asap Condensed`, weights 600 and 700):** Matches Myriad Pro Bold Condensed's architectural headline punch while keeping rounded, approachable humanist terminals that feel welcoming rather than corporate. Set with `overflow-wrap: normal` and balanced wrapping so big headings never split inside a word.
- **Body (`Source Sans 3`, weights 400, 500, 600, and 700):** Created at Adobe by Paul D. Hunt as an open-source humanist sans in the same lineage as Myriad, offering open counters and clean legibility for stressed readers on phones. Body text is set at 18 px (`1.125rem`) on phones and 20 px (`1.25rem`) on desktop with `1.55` line height and a `66ch` measure.

## Palette and WCAG AA contrast

Every color comes from Greccio's existing Wix theme (with `#EDF5FA` as a light sky wash derived from `#AFD3E9`), assigned to strict role tokens so one color performs one job:

| Token | Hex | Role |
| --- | --- | --- |
| `--surface-ground` | `#FFFFFF` | Primary page ground and high-contrast giving card |
| `--surface-tint` | `#EDF5FA` | Soft sky wash alternating sections and Jet Wing feature block |
| `--surface-sky` | `#AFD3E9` | Greccio's signature sky band for resident-help and qualify panels (dark ink only) |
| `--surface-navy` | `#1A2B6D` | Display headings on light surfaces, quote card, Seniors 62+ block, and giving section ground |
| `--surface-footer` | `#0D1637` | Deepest navy body ink on light grounds and footer ground |
| `--action-primary` | `#305F7E` | Greccio's own button blue for housing-seeker buttons, resident utility bar, and text links on light surfaces |
| `--action-give` | `#8D0D0F` | Greccio theme brick red, reserved exclusively for December giving (Donate link and Donate button on white) |
| `--accent-sky` | `#58A8D8` | Greccio logo sky blue for 1/3 and 2/3 rules, gauge ticks, and dark-surface structural accents |

### Checked text and UI contrast pairs

All foreground/background pairs were verified programmatically and meet or exceed WCAG AA (4.5:1 normal text, 3:1 large text and UI controls):

- `#0D1637` on `#FFFFFF`: **17.69:1** (AAA)
- `#1A2B6D` on `#FFFFFF`: **13.04:1** (AAA)
- `#305F7E` on `#FFFFFF`: **6.85:1** (AA/AAA large)
- `#8D0D0F` on `#FFFFFF`: **9.56:1** (AAA, Donate link and Donate button contrast against white)
- `#0D1637` on `#EDF5FA`: **16.04:1** (AAA)
- `#1A2B6D` on `#EDF5FA`: **11.83:1** (AAA)
- `#305F7E` on `#EDF5FA`: **6.22:1** (AA)
- `#0D1637` on `#AFD3E9`: **11.22:1** (AAA, replaces the live site's failing 1.58:1 white-on-sky band)
- `#1A2B6D` on `#AFD3E9`: **8.27:1** (AAA, navy primary buttons inside Sky Band panels)
- `#FFFFFF` on `#305F7E`: **6.85:1** (AA/AAA, primary buttons and resident utility bar)
- `#FFFFFF` on `#1A2B6D`: **13.04:1** (AAA)
- `#FFFFFF` on `#0D1637`: **17.69:1** (AAA)
- `#FFFFFF` on `#8D0D0F`: **9.56:1** (AAA, Donate button text)
- `#AFD3E9` on `#1A2B6D`: **8.27:1** (AAA, sky button and links on navy)
- `#AFD3E9` on `#0D1637`: **11.22:1** (AAA, footer links)
- `#58A8D8` on `#1A2B6D`: **4.97:1** (UI rules and accents on navy)

## Layout and grid

One shared container (`max-width: 1360px`, consistent `padding-inline`, `24px` gutters) and one 12-column CSS Grid govern every section from the hero through the footer. At `1440px` and `1024px`, all outer edges lock to column 1 and column 12 (`left: 40px`, `right: 1400px` at 1440), and internal divisions lock cleanly onto the 4-column / 8-column (1/3 : 2/3) seam.

- **Desktop first screen (`1440x900`):** Fits the resident utility bar, sticky header, headline, Sky Band qualify block, Gordon and Thea's portrait, and Thea's quote panel cleanly above the fold with no half-empty columns.
- **Tablet (`768px`) and phone (`390px`):** Below `960px`, every 1/3 and 2/3 pair stacks cleanly to full width so no narrow or half-empty columns appear. On phones, Gordon and Thea's photo renders first with zero text over faces, followed immediately by the headline and Call CTA on a solid `#AFD3E9` Sky Band panel. The sticky header keeps `Call (719) 475-1422` (solid button) and `Donate` (brick-red text link) pinned at every scroll position, with every button and action link at `48px` height.
- **Word count:** 448 visible words across the utility bar, header, and main content (432 words in `<main>`), excluding footer legal notices.

## Motion

Two purposeful, CSS-only scroll-driven motions (`animation-timeline: view()`) are gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with `animation-timeline` declared in its own rule after `animation` and `overflow: clip` (never `overflow: hidden`) on ancestors:

1. **Cost-burden relief bar (`.proportion-fill` in Who We Are):** A dedicated visual fill bar inside the 1/3 housing gauge starts stretched to `scaleX(1.62)` (representing a severely cost-burdened household spending over 50% of income on rent) and eases smoothly back to `scaleX(1)`, locking onto the exact 1/3 column seam as the section scrolls into reading position. No text moves while anyone reads it.
2. **Pikes Peak horizon reveal (`.panorama-frame` in Properties):** A subtle horizontal `clip-path: inset()` opens the 12-column golden-hour aerial of The Atrium at Austin Bluffs and Pikes Peak cleanly across the grid.

With `prefers-reduced-motion: reduce` (or in browsers without `animation-timeline: view()`), the gauge sits cleanly in its settled 1/3 : 2/3 proportion and the panorama renders at full 12-column width from first paint.

## Inner pages plan

Every inner page inherits the same 12-column container, 1/3 : 2/3 cadence, type scale, and color tokens:

- **Properties (`/properties`) and individual property pages:** Replaces the 27-item dropdown with a filterable index grouped by area (Colorado Springs, Woodland Park, Divide) and eligibility (All ages, Seniors 62+, Coming Spring 2027). Each property page uses the 1/3 column for address, phone, unit sizes, and qualifying AMI income table (1 to 6 occupants), paired with the 2/3 column for exterior photography, amenities, and waitlist or interest-list links. Village at Solid Rock preserves its mandatory portable tenant screening report notice verbatim.
- **Apply and the waitlist:** A plain-language step-by-step page answering how AMI eligibility works, what documents to bring, and how to call `(719) 475-1422` or email `info@greccio.org?subject=WAITLIST INQUIRY`, anchored by `leasing-meeting-greccio-office.jpg`.
- **Jet Wing Flats:** Dedicated page at `/jet-wing-flats` fixing the live site's self-linking button, displaying the architectural rendering clearly labeled as a rendering, apartment sizes (1 to 3 bedrooms), 30% to 80% AMI table, and direct `mailto:jetwingflats@greccio.org` and `tel:+17194020500` links.
- **Senior communities:** Dedicated spotlight connecting The Atrium at Austin Bluffs and Sunrise at Shiloh Mesa (62+), with direct leasing office contact (`719-445-3790`) and senior Mobile Market details.
- **Resident Resources (`/what-we-do`):** Keeps Greccio's exact groupings (Leasing, Property Maintenance, Stabilization Services, Enrichment Program & Services) in the 1/3 : 2/3 ruled ledger format rather than card grids, with direct partner links (Care and Share, The Pet Cross, Inc.).
- **Residents (rent, maintenance, habitability, newsletters):** One hub linking AppFolio for rent and maintenance (in plain English, never labeled "AppFolio"), preserving the full English and Spanish Warranty of Habitability notice at `/habitabilityrequest`, and replacing the inaccessible 2550 px newsletter JPEGs with real HTML text issues archived by month.
- **Ways to Give and Enterprise Zone:** Features the Colorado Gives link, Enterprise Zone 25% Colorado tax credit calculator/sample table ($1,000 example from Greccio's page), check mailing instructions, December online credit-card note, and Director of Community Impact phone (`719-419-5606`), without relying on 2021-2022 donor lists or outdated 2022 impact graphics.
- **Volunteer:** Clean individual and group opportunity ledger (Community Gardens, Grab-and-Go Libraries, Clerical Help, No-Cost Food Pantry, Painting Projects, Adopt-A-Family) paired with `food-pantry-volunteer-team.jpg` and Gordon's pantry photo and quote, plus the signup form.
- **Our Story and Our Founder:** Claudia Deats Rodgers' founding story from 321 N. Weber St. to Teller County, paired with archival photography, the Rocky Mountain PBS feature link, the 2026 State of the City link, and Greccio's awards (Eagle Award, 2023 Owner/Operator of the Year).
- **Financial Information:** Clean chronological ledger of annual reports (Issuu and PDFs) and annual audits with file sizes and dates.
- **Greccio Commercial:** Separate partner-facing page linked from the footer, detailing third-party property management, brokerage, and GPR Properties without cluttering the resident navigation.
- **Contact:** Office address (`1015 E. Pikes Peak Ave., Ste. 110, Colorado Springs, Colorado, 80903`), phone, fax, `Info@greccio.org`, property office numbers, Section 504 Coordinator Harlan Hobson, and fair-housing notice.

## Photos used

All images come exclusively from `sites/greccio/docs/photos/` and `sites/greccio/docs/photos/brand/`, resized and converted to WebP in `assets/` (1.19 MB total):

- `assets/greccio-logo-fullcolor.png` (1913x398 PNG, transparent brand mark)
- `assets/gordon-and-thea.webp` (from `gordon-and-thea-at-home.jpg`, 1600x900): Gordon and Thea, named by Greccio, paired directly with Thea's verbatim quotes
- `assets/atrium-pikes-peak.webp` (from `the-atrium-aerial-pikes-peak.jpg`, 2000x1124): The Atrium at Austin Bluffs with Pikes Peak behind
- `assets/jet-wing-flats-rendering.webp` (from `jet-wing-flats-rendering.jpg`, 1200x675): Explicitly labeled "Architectural rendering"
- `assets/santa-fe-garden.webp` (from `resident-gardener-santa-fe-garden.jpg`, 1600x1069): Unnamed gardener; no name added per dignity rules
- `assets/opening-day-1990s.webp` (from `opening-day-1990s-porch-balloons.jpg`, 975x837 native size, never upscaled): Archival 1990s Colorado Springs gathering; not labeled as 321 N. Weber St.
- `assets/adopt-a-family-gifts.webp` (from `adopt-a-family-wrapped-gifts.jpg`, 1000x1333): Wrapped holiday gifts under the Greccio wall sign
- `assets/pantry-volunteers.webp` (from `food-pantry-volunteer-team.jpg`, 1600x900): Greccio Housing Food Pantry volunteer team

## Judgment calls and suggested edits to Greccio's copy

### Key judgment calls

- **Solid top button = Call (719) 475-1422; text link beside it = Donate:** A person searching for an affordable home under stress on a phone is Greccio's highest-priority audience, and Greccio's own primary intake path is a phone call. Giving `Call (719) 475-1422` the solid deep-blue button makes help unmistakable on every screen, while `Donate` sits beside it as a bold, underlined brick-red (`#8D0D0F`, 9.56:1 contrast) text link so December donors spot it immediately without splitting visual focus.
- **Current residents utility strip:** `Pay rent`, `Maintenance`, `Habitability`, and `Newsletter` sit one tap away in a slim deep-blue utility bar above the header, replacing the live site's vendor label ("AppFolio") and keeping resident tools out of the hero.
- **Handling disagreeing numbers across greccio.org:** Rather than building a stat strip or guessing between "nearly 1,000," "nearly 1,500," and "1,350+," this homepage avoids resident totals altogether and cites two consistent portfolio figures in prose: `25+ communities` (from `/what-we-do`) and `from 9 apartments in a single property to 600+ apartments at over 2 dozen properties` (from `/our-story`).
- **No silent typo fixes:** On the homepage, Greccio's phrase `"Up to three months' of financial support"` (from `/about`) is preserved verbatim and listed below for Greccio's review.

### Suggested edits for Greccio Housing

- `/about`: "up to three months' of financial support" -> remove the apostrophe or "of" ("up to three months of financial support").
- Site footer: "REQUEST MAINTAINANCE" -> "Request Maintenance" (and reconcile the habitability page's mention of RentCafe.com with AppFolio).
- `/financial-donations`: "El Paso Country Enterprise Zone" -> "El Paso County Enterprise Zone"; "multiples the value" -> "multiplies the value".
- `/our-story`: "maintaining a sounds and sustainable operation" -> "maintaining a sound and sustainable operation"; "Claudia did more that start a nonprofit" -> "Claudia did more than start a nonprofit".
- `/jet-wing-flats`: Fix the "INTEREST LIST NOW OPEN / Join Today" button, which currently links back to `/jet-wing-flats` instead of `mailto:jetwingflats@greccio.org`.
- `/volunteer-opportunities`: Remove duplicate program headings, fix "Leasing Help" under Clerical Help, replace the leftover "Name, Title" heading above Gordon's quote, and add the missing opening quotation mark on Gordon's quote.
- `/meet-the-team`: Remove or replace the untouched Wix template page ("Don Francis, Founder & CEO; Ashley Jones, Tech Lead; info@mysite.com").
- Resident counts and property counts: Confirm one canonical set of numbers across the home page, `/what-we-do`, `/properties`, `/our-story`, and `/financial-donations`.
