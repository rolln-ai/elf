# The Foundry Plate (WMMI Homepage Concept)

**Concept key:** `gemini` (Gemini 4 Neon)  
**Target organization:** Western Museum of Mining & Industry (Colorado Springs, Colorado)

## The Idea

Modeled on the heavy cast-metal builder's plates and machine inspection windows of 19th-century industrial engines, this concept treats each band of the page as a solid slab of one WMMI brand color stamped with monumental Cinzel Roman capitals. Rather than splitting the hero into a text column and a photo column, the headline commands the full 12-column copper field while museum photography enters through 45-degree chamfered sight windows cut directly into the grid.

## Why This Avoids Mining Clichés

Nothing spins, pumps, smokes, or glows on a toggle. There are no gears or cogs in motion, no mine-shaft depth gauges, no rolling ore carts, no blacklight switches, no gold glitter, no parchment or wanted-poster ornament, no stat walls, no three-column feature cards, and no rounded-rectangle photo frames repeated across the page. The museum's industrial heritage comes through architectural structure: heavy solid color fields, flared Roman inscription capitals, and crisp chamfered apertures.

## Typography

- **Display face:** **Cinzel (700, 800, 900)** from Google Fonts. Cinzel's flared Roman capitals directly echo the wordmark in WMMI's own stacked logo ("WESTERN MUSEUM OF MINING & INDUSTRY"), scaled up to foundry-plate authority. Headings use `overflow-wrap: normal` and `hyphens: none` so monumental words never split across lines.
- **Text face:** **DM Sans (400 to 700)** from Google Fonts. DM Sans is the museum's existing website text face; pairing WMMI's logo-inspired Roman display serif with its live geometric sans-serif ties both typefaces directly to WMMI's identity while keeping body prose clean, open, and tabular-numeral friendly at 19 to 20 px on desktop and 18 px on phones.

## Palette Role Tokens and Contrast

Every surface and text role maps strictly to WMMI's brand palette (`sites/wmmi/docs/brief.md`, section 6). No maroon or copper ink ever appears on black.

| Role token | Hex | Job on the page |
| --- | --- | --- |
| `--surface-copper` | `#7D4500` | First-screen copper slab and Field Trips slab |
| `--surface-deep-maroon` | `#4A0700` | Indoor Exhibits slab directly beneath the copper hero |
| `--surface-maroon` | `#7D0C00` | Closing Support slab and primary CTA buttons on light slabs |
| `--surface-cream` | `#E9E3B8` | WMMI Campus slab, logo nameplate backing, and primary CTA buttons on dark slabs |
| `--surface-black` | `#231F20` | Fluorescent Minerals Exhibit slab and footer |
| `--surface-white` | `#FFFFFF` | Plan your visit and Admission Rates ledger slab |
| `--ink-dark` | `#222222` | Body copy on cream and white slabs |
| `--ink-light` | `#FFFFFF` | Primary text and headings on copper, maroon, deep maroon, and black |

Checked WCAG contrast pairs:

- `#FFFFFF` on `#7D4500` (copper): **7.7:1** (AAA)
- `#E9E3B8` on `#7D4500` (copper): **5.9:1** (AA normal, AAA large; also 5.9:1 UI boundary contrast for cream buttons and sight-window rims on copper)
- `#4A0700` on `#E9E3B8` (solid cream button text and campus headings): **12.2:1** (AAA)
- `#222222` on `#E9E3B8` (body text on cream): **12.5:1** (AAA)
- `#7D4500` on `#E9E3B8` (copper datum rules and sight-window rims on cream): **5.9:1** (AA)
- `#FFFFFF` on `#4A0700` (deep maroon): **15.9:1** (AAA)
- `#E9E3B8` on `#4A0700` (cream headings and links on deep maroon): **12.2:1** (AAA)
- `#FFFFFF` on `#7D0C00` (maroon): **10.9:1** (AAA)
- `#E9E3B8` on `#7D0C00` (cream headings and links on maroon): **8.4:1** (AAA)
- `#FFFFFF` on `#231F20` (logo black): **16.4:1** (AAA)
- `#E9E3B8` on `#231F20` (cream text and links on logo black): **12.5:1** (AAA)
- `#222222` on `#FFFFFF` (body copy on white): **15.9:1** (AAA)
- `#7D0C00` on `#FFFFFF` (solid maroon buttons and links on white): **10.9:1** (AAA)
- `#7D4500` on `#FFFFFF` (copper datum rule and admission ledger rule on white): **7.7:1** (AAA)

## Layout, Grid, and Top Actions

- **One shared 12-column grid:** Every header, band, photo aperture, ledger, and footer aligns to the same container (`max-width: 1360px` plus fluid outer gutters) across 1440, 1024, 768, and 390 px widths. No arbitrary insets or stair-stepped margins.
- **First screen without a photo column:** The header, hours strip, and hero share one unbroken solid copper `#7D4500` field. On desktop, the assigned headline spans across all 12 columns at full foundry scale; below it, `kids-gold-panning-trough.webp` enters as an 8-column chamfered sight window cut directly into the copper field, with WMMI's intro copy and primary links anchored cleanly to its right in columns 9 to 12. On phones (`<= 820px`), the photo moves above the headline so no text ever touches a face and the full copper headline sits cleanly beneath it.
- **One solid button in the header:** **Museum Tickets** (`https://fareharbor.com/wmmi/items/77485/`) is the single solid cream button in the header because most visitors arrive to check hours and buy admission. **Donate** (`https://wmmi.org/get-involved/donations.html`) sits beside it as a crisp white outline button. Both remain visible on phones at 390 px with 48 px minimum tap targets and no menu drawer required. Right below the header, one plain hours and location line links directly to `https://wmmi.org/plan-your-visit/`.
- **Logo legibility:** Because WMMI's stacked logo contains black teeth and black type (`MINING & INDUSTRY`) that vanish on dark grounds, the logo rests on a compact chamfered cream `#E9E3B8` nameplate in both the header and the footer.

## Motion and Reduced Motion

All visual motion is CSS-only, gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with `animation-timeline` placed in its own declaration after `animation` and `overflow: clip` on ancestors so scroll timelines never freeze:

1. **Chamfered sight-window opening (`.sight-reveal`):** Below-the-fold exhibit photographs enter as a complete, centered, slightly tighter 8-point chamfered window and smoothly expand open to flush 12-column grid alignment (`entry 5%` to `entry 65%`). Every in-between state is a complete symmetrical chamfered window. The first-screen hero aperture starts fully open so initial loads at 1440x900 and 1440x1110 show no half-drawn frame.
2. **Cast-plate datum rule (`.plate-datum`):** Each major slab below the hero opens with a 4 px cream or copper bar that extends smoothly from `scaleX(0.22)` to `scaleX(1)` (`entry 5%` to `entry 55%`).

Zero text moves while a visitor reads. Under `prefers-reduced-motion: reduce` (or browsers without `animation-timeline: view()`), every sight window renders open at full grid width and every datum rule renders static at full width.

## How This System Extends to Inner Pages

- **Plan your visit and tickets:** Opens on a copper slab with the hours, address, map link, and solid `Museum Tickets` button, followed by the full Admission Rates ledger on white, accessibility notes (loud machinery, hearing protection, handicap parking, service animals), and seasonal stamp mill guidance.
- **Exhibits and campus:** Alternates deep maroon (indoor hall), cast-iron black (Fluorescent Minerals), and foundry cream (27-acre outdoor campus) slabs. Every machine and exhibit currently hidden in lightboxes on `wmmi.org` (Corliss Steam Engine, Skinner engine, Steam Hoist Engine, Walk Through Mine Drift, Chilean Rescue Pod, What's Mined is Yours, Yellow Jacket II Stamp Mill, 1920 Osgood Steam Shovel, Cornwall Steam Engine) receives its own visible heading, chamfered sight window, and short description directly on the grid.
- **The Reynolds House:** Foundry cream slab pairing `reynolds-house.jpg` and `reynolds-dining-room.jpg` with the mid-1890s history, 30-minute tour details, limited-space note, and solid maroon FareHarbor booking button (`https://fareharbor.com/wmmi/items/477325/`).
- **Education (field trips, in-reach, out-reach and kits, STEAM Camp, and Homeschool Days):** Opens on a copper slab leading with people (`docent-kids-machine-hall.jpg`, `inreach-girl-minerals.jpg`, `homeschool-surveying-campus.jpg`, `steam-camp-glass.jpg`). Separates each program cleanly with its own heading, Colorado Model Content Standards note, three-part tour structure, In-Reach library topics, Out-Reach ($100 per session) and Outreach Kit ($60 per week) pricing, Title One discount note, and inquiry form link.
- **Events, lectures, and rentals:** Cream and white slabs for Monthly Speakers' Bureau Lectures ($5, free for members, Feb to Nov), recurring annual traditions (Super Saturdays, October Pumpkin Patch, automatically hiding past dated items once backed by a CMS), and Rental Facilities (library, theater, machinery hall, Hay Barn, and campus grounds) with direct `rentals@wmmi.org` contact.
- **Research library:** Foundry cream slab showcasing `museum-library.jpg`, `usgs-annual-reports.jpg`, and `american-mineralogist-spines.jpg`, explaining member borrowing privileges for over 8,000 publications and linking directly to the `opac.libraryworld.com` catalogue (`WMMI LIBRARY`).
- **Donate, Membership, Volunteer, and Legacy gifts:** Signature maroon slabs using the same architectural ledger format for the four 2026 membership tiers (Individual $45, Family $80, Grandparent $80, Family Plus $125), clear single-path financial donation link alongside curator artifact donation contact (`curator@wmmi.org`), the six volunteer role categories with age 18+ application details (`volunteer@wmmi.org`), and exact bequest language with EIN `84-0603781` for Legacy gifts.
- **Mission and history, Team, and Contact:** Deep maroon and cream slabs surfacing the Farrar founding story, 1970 incorporation, and Husted history out of lightboxes into readable prose; a clean Team and Board roster once WMMI confirms the current Executive Director listing; and a direct Contact ledger listing every department email, phone `(719) 488-0880`, hours, and directions.

## Photos Used

All files come exclusively from `sites/wmmi/docs/photos/` (and `photos/brand/`), resized and converted to WebP inside `assets/` (1.82 MB total):

1. `kids-gold-panning-trough.webp` (1200x1600, framed at `50% 24%` so all five children and their gold pans are centered while cropping below the paper rack sign)
2. `corliss-engine-hall.webp` (1600x1200)
3. `gold-panning-hands.webp` (1200x1500)
4. `mine-drift.webp` (901x708, displayed at or below its native width)
5. `fluorescent-mineral-room.webp` (1600x1200)
6. `stamp-mill-tramway.webp` (1600x900)
7. `reynolds-house.webp` (1450x914)
8. `museum-library.webp` (1200x900)
9. `docent-kids-machine-hall.webp` (1200x825, placed in the Education band below the fold, not on the first screen)
10. `three-at-saloon-bar.webp` (1200x900, uncaptioned per `photos.md`)
11. `logo-stacked.png` (540x214)

## Judgment Calls and Suggested Edits for WMMI

- **No staff names, testimonials, holiday hours, or dated events:** Per the brief, no executive director or staff member is named on the home page, no quotes are invented, and regular hours (Monday to Saturday, 9am to 4pm) replace the live home page's seasonal holiday table.
- **Numbers in prose only:** The 1970 founding year, 12,200 square foot hall, 27 acre campus, 35-ton Corliss engine, 13 remaining stamp mills, 8,000+ library publications, and 2024 visitor counts (50 states, 45 countries, over 5,000 Colorado school children, cited from `wmmi.org/who-we-are/board-members.html`) appear only inside sentences, never in a stat strip.
- **Suggested edits to WMMI's existing copy** (kept verbatim where used on the prototype so nothing is silently altered):
  1. Add an Oxford comma in the homepage headline phrase: "Working machinery, a model mining drift, and gold panning stations" (currently missing before "and gold panning stations" on `wmmi.org/`).
  2. Add an Oxford comma in the homepage subhead: "historic machinery, interactive exhibits, guided tours, and educational experiences" (`wmmi.org/`).
  3. Add an Oxford comma in the Model Mine Drift description: "loud, cramped, and difficult work space of a miner" (`wmmi.org/plan-your-visit/outdoor-exhibits-and-historic-campus.html`).
  4. Standardize hyphenation of "12,200-square-foot" and "27-acre" across the home page (`wmmi.org/`).
  5. Reconcile the three slightly different mission statements across the home page, Mission and History page, and Board page, and update the Team page so only one current Executive Director is listed.
  6. Remove the private `/education/education-volunteer.html` page from public sitemap indexing, fix broken `file:///C:/Users/GiftShop/...` PDF links and doubled `http://https//` resource links, and correct typos flagged in the brief ("WWMI", "it's large red flywheel", "se have a large selection", "Smithsonian Institute", and "Why Must We Mine??").
