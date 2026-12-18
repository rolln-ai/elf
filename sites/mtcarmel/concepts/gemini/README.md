# Beacon & Brick: Mt. Carmel Wellness & Community Center (Gemini 4 Neon)

## The idea

Beacon & Brick is rooted in two physical artifacts that belong only to Mt. Carmel's campus at 911 Robinson Avenue in Trinidad: the glowing amber globe lamps that light Emily's Garden against the 1907 sandstone church walls (echoing their newsletter, *The Beacon*), and the herringbone brick paths inlaid with inscribed Legacy Bricks. Built on one shared 12-column masonry grid with generous, senior-friendly typography, the homepage puts low-to-no-cost classes and a one-tap registration phone number first for Trinidad residents while keeping Donate and December Legacy Bricks one tap away on every screen.

## Why this direction is distinct

Rather than opening with a split hero, a dimmed aerial photo with white text over it (like the current site), stained-glass overlays, a church silhouette, a sunburst behind the headline, a before-and-after roof-collapse slider, or three "Mind, Body, Spirit" cards, the homepage opens with a full-width Deep Trinidad Navy canopy holding the mission headline and registration actions above a luminous, uncropped view of Emily's Garden at dusk. On phones, the photograph comes first and the Deep Navy copy block sits cleanly beneath it, so text never covers any image or face.

## Typography

Mt. Carmel's live site sets everything in Futura PT (Adobe Fonts) with Calluna for serif accents. Because Adobe Fonts cannot be self-hosted in a standalone prototype, this concept uses the closest open Google Fonts stand-ins:

- **Display, UI, and schedules: `Jost`** (weights 400, 500, 600, and 700) as the geometric Futura stand-in. Headings use `overflow-wrap: normal` and `hyphens: none` so long words never break across lines.
- **Heritage and story prose: `Alegreya`** (weights 400, 500, and 700) as the humanist Calluna stand-in, reserved for warm narrative copy in the December appeal, garden descriptions, campus history, and footer mission statement.
- **Senior-friendly scale:** Body text is 19 px on desktop (`21 px` for heritage prose) and 18 px on phones, with 1.55 to 1.6 line height, a 56 to 64 character measure, and every link and button sized to at least 48 px tall. No script font is used for readable copy, and the official logo lockup carries Mt. Carmel's script cleanly.

## Palette, role tokens, and WCAG AA contrast

Every color comes directly from Mt. Carmel's logo, live site, and 1907 sandstone campus, assigned to one clear job:

| Role token | Hex | Job |
| --- | --- | --- |
| `--surface-limestone` | `#F9F6EF` | Primary light ground (header, Wellness Programs, Health Services, Event Venues) |
| `--surface-sandstone` | `#EFE8D8` | Secondary warm band ground (Our Gardens) |
| `--surface-navy` | `#081B33` | Deep Trinidad evening navy (Hero canopy, Our History) |
| `--surface-navy-deep` | `#051121` | Footer ground |
| `--surface-royal` | `#2C3691` | Logo royal navy (Salud accent bar, interactive links, secondary dark CTA) |
| `--surface-garden` | `#2B5A34` | Deepened logo green for the Ways to Support band |
| `--action-donate` | `#3B7645` | Logo dark green reserved for the header Donate button |
| `--action-gold` | `#F8C683` | Logo sunburst gold reserved for primary Call / Gift buttons on dark bands and lamp-glow rules |
| `--accent-brick` | `#9E3422` | Deepened terracotta/red for the Sister Blandina winter closure notice |
| `--accent-bronze` | `#9B612A` | Deepened bronze rim for architectural dividers and link underlines on light grounds |

All 22 text and UI color pairs used on the page were verified mathematically against WCAG 2.1 AA (minimum 4.5:1 for normal text, 3.0:1 for UI components):

- `#081B33` on `#F9F6EF` (primary ink on limestone): **16.02:1**
- `#2D3B4E` on `#F9F6EF` (secondary ink on limestone): **10.53:1**
- `#2C3691` on `#F9F6EF` (links on limestone): **9.52:1**
- `#081B33` on `#EFE8D8` (primary ink on sandstone): **14.16:1**
- `#2D3B4E` on `#EFE8D8` (secondary ink on sandstone): **9.31:1**
- `#2C3691` on `#EFE8D8` (links on sandstone): **8.42:1**
- `#9E3422` on `#EFE8D8` (winter closure notice on sandstone): **5.80:1**
- `#081B33` on `#FFFFFF` (Salud panel text): **17.29:1**
- `#2C3691` on `#FFFFFF` (Salud phone links): **10.28:1**
- `#FFFFFF` on `#3B7645` (Donate button): **5.44:1**
- `#FFFFFF` on `#2B5A34` (Ways to Support headings): **8.03:1**
- `#E8E2D4` on `#2B5A34` (Ways to Support prose): **6.22:1**
- `#F8C683` on `#2B5A34` (Enterprise Zone tax-credit note): **5.12:1**
- `#FFFFFF` on `#081B33` (Hero and History headings): **17.29:1**
- `#E8E2D4` on `#081B33` (Hero hours and History prose): **13.38:1**
- `#F8C683` on `#081B33` (Hero free note and History year headings): **11.03:1**
- `#081B33` on `#F8C683` (Primary Call and Give a gift buttons): **11.03:1**
- `#FFFFFF` on `#2C3691` (Wellness Programs Call button): **10.28:1**
- `#E8E2D4` on `#051121` (Footer text): **14.67:1**
- `#F8C683` on `#051121` (Footer links): **12.08:1**
- `#9B612A` on `#EFE8D8` (Bronze lamp rule, UI): **4.16:1**
- `#9B612A` on `#F9F6EF` (Bronze header link underline, UI): **4.70:1**

## Layout, grid, and top actions

- **One shared 12-column grid (`.grid-shell`):** Every band from the header to the footer shares the exact same container and column rails (`80 px` to `1360 px` at `1440 px`, `32 px` to `992 px` at `1024 px`, `24 px` to `744 px` at `768 px`, and `20 px` to `370 px` at `390 px`), with zero horizontal overflow (`scrollWidth === innerWidth`) at every tested width.
- **No half-empty boxes or equal card grids:** Programs sit in a clean ruled timetable matched vertically to two stacked real-people photographs; gardens alternate in two full-width editorial rows; Salud's clinic and dental numbers sit in their own unmistakable white partner panel with a Royal Navy accent bar; Event Venues and Our History pair balanced prose columns directly against matching photography.
- **Top-action choice:** **Donate** is the one solid button in the sticky header (on both desktop and 390 px phones) because Donate is currently buried off the header on the live site and December is peak giving season. **Classes & events** sits immediately beside it as an underlined text link (`Classes` on phones), while the very first action block inside the hero makes **Call (719) 845-4838 to register** (`tel:+17198454838`) the unmistakable Sunburst Gold primary button paired with the **Event calendar** link. Every section holds at most one solid button plus one or two text links.
- **Automatic date expiry:** Dated classes carry `data-expires="YYYY-MM-DD"` attributes and hide automatically via `main.js` (`[hidden] { display: none !important; }`) once their date passes. Tested by setting the browser clock to February 15, 2027, which cleanly hid *Rest Gathering for Caregivers* (`2027-02-13`) while keeping *Diabetes Education* (`2027-03-14`) visible.

## Motion

Two restrained, CSS-only scroll-driven motions (`animation-timeline: view()`) grow directly from the campus and never move any text while someone reads:

1. **Lamp-glow sill rules and brick-path settle:** As *Ways to Support* and *Our Gardens* enter view, a full-width gold or bronze sill rule draws cleanly across all 12 columns (`scaleX(0.14)` to `scaleX(1)`), and the Legacy Bricks walkway photograph gently settles from `scale(1.06)` to `scale(1)` inside its `overflow: clip` frame.
2. **Masonry history spine:** In *Our History*, a vertical bronze-to-gold mortar bar fills downward (`scaleY(0.12)` to `scaleY(1)`) along the left edge of the 1907, 1998/2006, and 2007 chapters as the reader scrolls through the story of the church walls.

Both animations are gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, declare `animation-timeline` and `animation-range` in separate rules after the `animation` shorthand, and use `overflow: clip` rather than `overflow: hidden` on every ancestor so scroll timelines never freeze. With `prefers-reduced-motion: reduce`, the rules render at full width and height and every photograph rests statically at `scale(1)`.

## Inner pages plan

Every inner page inherits the exact same 12-column `.grid-shell`, typography scale, and role tokens:

- **Wellness Programs and the calendar:** Replace the 18 unreadable image flyers with accessible HTML class rows grouped by type (Movement, Youth, Chronic Health, Social & Caregivers), each showing schedule, room, cost, and a one-tap `tel:+17198454838` registration button, with automatic date-based hiding for past classes and a clean monthly filter on the calendar.
- **Ways to Support and Legacy Bricks:** Lead with the December DonorSnap gift flow and a dedicated Legacy Bricks section ($150 standard, $175 with logo, linking to ThatsMyBrick), followed by clear prose sections for naming artifacts (stained glass windows at $20,000, Ziccardi Hall at $300,000), Las Animas County Enterprise Zone 25% tax credit, RefundCO, appreciated securities, IRA QCDs, and planned giving with Ashley DiPaola's direct phone and email.
- **Sponsorship:** Present the six levels (Platinum $10,000 down to Brass $150) as a clean, readable specification table on limestone ground rather than a wall of equal cards, paired with Ashley DiPaola's direct contact.
- **Sister Blandina Wellness Gardens:** Lead with a clear seasonal status banner (`Closed November to April, opening May 1st`) and the 225 N. Commercial St. address, regular May to October hours, the 1/4-mile and 1-mile walk details, the story and historic portrait of Sister Blandina Segale, and Sam McDonald's booking line `(719) 845-4873`.
- **Emily's Garden:** Feature Emily's dusk garden photography, the Sangre de Cristo mural, the biography of Emily Roitz Cimino, Legacy Brick walkway details, and Noreen Perri's booking line `(719) 845-4875`.
- **Event Venues and Weddings:** Organize indoor spaces (Mt. Carmel Chapel, Ziccardi Hall, Garden Room, Legacy Hall, Mezzanine, Dining Hall) and outdoor spaces (Outdoor Stage, Emily's Garden, Sister Blandina Wellness Gardens) with real capacity numbers, included amenities, real photography (removing the stock wedding couple and Unsplash flowers), and Noreen Perri's direct phone link.
- **Catering:** Highlight Emily's Catering (on-site and off-campus), the real red-apron catering team photograph, catering testimonials on that page only (never placed beside unrelated faces), and Ashley DiPaola's line `(719) 845-4877`.
- **Health Services with Salud:** Keep Salud Family Healthcare (Clinic, `(719) 422-8800`) and Salud Family Dental (`(719) 422-8810`, 928 Smith St.) clearly attributed to Salud Family Health Centers with their lockup and direct link to `saludclinic.org/trinidad`.
- **About and the history:** Expand the vertical masonry spine into a full documentary page pairing the 1907 Rapp architecture, historic black-and-white church and Primero photos, 1926 Fr. Ziccardi music hall, 2006 snow collapse sequence, 2007 Cimino restoration, 2012 ACE Engineering Excellence Award, bell tower restoration grant note, and sister campus link to Mt. Carmel Veterans Service Center.
- **Our Team:** Show the staff headshots and roles from `/our-team` (Ashley DiPaola, Noreen Perri, Carla Segotta, Priscilla Trujillo, Sam McDonald) with direct phone and email links, plus an In Memoriam tribute to founder Jay Cimino with his portrait.
- **Newsletter (*The Beacon*):** Present the bi-monthly archive links cleanly by issue date alongside a link to the official signup form.
- **Contact:** Provide a scannable directory of every campus extension (main office, wellness, giving/catering, campus venues, downtown gardens, and Salud clinic/dental separately), office hours, and a plain Google Maps link for 911 Robinson Ave.

## Photos used

All 11 files in `assets/` are optimized copies from `sites/mtcarmel/docs/photos/` (total size 2.71 MB; zero stock photos and zero flyers):

- `assets/mt-carmel-logo.png` (from `brand/mt-carmel-logo.png`)
- `assets/salud-at-mt-carmel-logo.png` (from `brand/salud-at-mt-carmel-logo.png`)
- `assets/emilys-garden-overhead.webp` (from `emilys-garden-overhead.jpg`, 1800 px wide)
- `assets/folklorico-dancers.webp` (from `folklorico-dancers.jpg`, 1280 px wide, displayed at half width on desktop so it stays crisp)
- `assets/kids-cooking-class.webp` (from `kids-cooking-class.jpg`, 1280 px wide)
- `assets/legacy-brick-path.webp` (from `legacy-brick-path.jpg`, 1080 px wide)
- `assets/emilys-garden-dusk-lamps.webp` (from `emilys-garden-dusk-lamps.jpg`, 1440 px wide)
- `assets/sister-blandina-gardens-statue.webp` (from `sister-blandina-gardens-statue.jpg`, 1440 px wide)
- `assets/chapel-pews.webp` (from `chapel-pews.jpg`, 1440 px wide)
- `assets/campus-aerial.webp` (from `campus-aerial.jpg`, 1440 px wide)
- `assets/roof-collapse-cross-and-mountains.webp` (from `roof-collapse-cross-and-mountains.jpg`, 1200 px wide)

**Note on "lead with people":** Per `photos.md`, Mt. Carmel's photo archive consists mostly of its buildings and grounds, while classes appear on the live site only as stock-photo flyers. Rather than using stock imagery, this concept leads the hero with the campus's warmest gathering space (`emilys-garden-overhead.webp`) and immediately anchors *Wellness Programs* with the two strongest real-people photographs (`folklorico-dancers.webp` and `kids-cooking-class.webp`). No children are named, and no text is placed over any face.

## Judgment calls and suggested edits for Mt. Carmel

- **Phone number fixes:** Used `(719) 845-4838` as the main office and class registration line (matching `/contact` and the event pages) instead of the footer's `(719) 845-4877` (which is Ashley DiPaola's giving and catering line), and corrected the live site's mistyped `tel:+171984548755` link to `tel:+17198454875`.
- **Copy issues to flag for staff:** Recommend fixing the typo `"Noraml Hours of Operation"` and the outdated `"As of July 2024 ... will be open"` phrasing on the home page; clarifying whether the Salud partnership began in 2017 (`/about-us`) or January 2018 (`/physical-health`); confirming whether the 2021 Food Box page is still active; removing the four live Squarespace Latin placeholder pages (`/campaign-1` through `/campaign-4`) and empty `/raffle` page; verifying or dropping the unattributed `"Edmund Burke"` quote on the live homepage; and replacing the image-only class flyers on `/wellness-programs` with readable text.
- **Original quotes preserved:** Verbatim quotes from Mt. Carmel's site (including `"seniors, youth and everyone in between"` and `"managing chronic illnesses and methods for good nutrition"`) keep the organization's exact punctuation; all copy arranged for this prototype uses Oxford commas and avoids em dashes.
