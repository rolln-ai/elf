# The Welcome Sign: La Puente Homepage Concept (`gemini`)

**Model:** Gemini 4 Neon  
**Concept key:** `gemini`

## The Idea

Outside 913 State Ave. in Alamosa, La Puente greets neighbors with a painted "Welcome to La Puente Home" plaque by the porch and a plain sidewalk signboard posting meal hours, the address, and the 24/7 phone number before anyone steps inside. This concept brings that same open-porch clarity online by pairing uncovered photography of La Puente's people above a solid dark-wood signboard for immediate 24/7 help, followed by the four urgent services stamped with La Puente's own round program seals, a widening San Luis Valley panorama from 1978 to today, and concrete gift and volunteer bands in La Puente's Valley pigments.

## Typography

- **Display headings: Bitter (600, 700, 800)** from Google Fonts, with fallback to `Georgia, 'Times New Roman', serif`. Bitter's sturdy, warm slab serifs echo the hand-lettered serif caps beneath La Puente's pen-line house logo, the painted wooden porch sign at 913 State Ave., and the arched serif titles on the round program badges, without slipping into a thin editorial hairline style.
- **Body and UI: Work Sans (400, 500, 600, 700)** from Google Fonts, preserving La Puente's existing heading typeface for crisp legibility at 18 px on phones and 20 px on desktop, generous line height (1.5 to 1.6), and `font-variant-numeric: tabular-nums` on every phone number, hour, and dollar amount.
- **Measure and scale:** Body paragraphs sit at a consistent 54 to 60 characters (`max-width: 54ch` to `58ch`). Section headings hold the first screen's scale (`clamp(2.125rem, 3.6vw, 3.25rem)`) all the way down the page, with `overflow-wrap: normal` and `hyphens: none` so big headings never split mid-word.

## Palette and Contrast

Every color comes directly from La Puente's existing CSS palette (with one darker brown tone derived for secondary metadata on white linen). Each role token has one job:

| Role Token | Hex | Brand Color | Job |
| --- | --- | --- | --- |
| `--bg-linen` | `#f5e9df` | White Linen | Page canvas and warm breathing ground |
| `--bg-paper` | `#ffffff` | Pure White | Standalone quote surface, event strip, and Volunteer primary button |
| `--ink-brown` | `#3f2710` | Brown | Primary text, headings, Porch Signboard ground, and Footer ground |
| `--ink-muted` | `#5c432b` | Warm Umber | Secondary metadata, addresses, hours, and quote attribution |
| `--action-red` | `#ad4b42` | Apple Blossom | Solid Donate button fill and accent borders |
| `--action-red-dark` | `#8a3c34` | Apple Blossom Dark | Donate button hover state and text links on linen or white |
| `--surface-pesto` | `#525825` | Pesto Dark | Give a gift band background (carries white text and gold UI accents cleanly) |
| `--surface-smoky` | `#6c597a` | Smoky Purple | Volunteer and AmeriCorps band background |
| `--ink-smoky-dark` | `#564761` | Smoky Dark | Button label inside the white Volunteer CTA |
| `--beacon-gold` | `#f1ae44` | Tulip Tree Gold | High-visibility 24/7 phone CTA, Give a gift CTA, divider rule, and horizon rule (never carries white text) |

### Checked Contrast Pairs (WCAG AA / AAA)

- `#3f2710` (Brown) on `#f5e9df` (White Linen): **11.67:1** (AAA)
- `#3f2710` (Brown) on `#ffffff` (White): **13.92:1** (AAA)
- `#5c432b` (Warm Umber) on `#f5e9df` (White Linen): **7.68:1** (AAA)
- `#5c432b` (Warm Umber) on `#ffffff` (White): **9.16:1** (AAA)
- `#ffffff` (White) on `#3f2710` (Porch Signboard and Footer): **13.92:1** (AAA)
- `#f5e9df` (White Linen) on `#3f2710` (Brown): **11.67:1** (AAA)
- `#3f2710` (Brown) on `#f1ae44` (Tulip Tree Gold CTAs): **7.21:1** (AAA)
- `#ffffff` (White) on `#ad4b42` (Apple Blossom Donate button): **5.44:1** (AA)
- `#ffffff` (White) on `#8a3c34` (Apple Blossom Dark hover): **7.56:1** (AAA)
- `#8a3c34` (Apple Blossom Dark links) on `#f5e9df` (White Linen): **6.34:1** (AA)
- `#8a3c34` (Apple Blossom Dark links) on `#ffffff` (White): **7.56:1** (AAA)
- `#ffffff` (White) on `#525825` (Pesto Dark Give band): **7.55:1** (AAA)
- `#f5e9df` (White Linen) on `#525825` (Pesto Dark): **6.33:1** (AA)
- `#f1ae44` (Tulip Tree Gold UI border and CTA edge) on `#525825` (Pesto Dark): **3.91:1** (passes 3:1 UI contrast; standard `#676e2f` measured 2.83:1 under gold, so the band uses La Puente's `pesto-dark` `#525825`)
- `#ffffff` (White) on `#6c597a` (Smoky Purple Volunteer band): **6.27:1** (AA)
- `#f5e9df` (White Linen) on `#6c597a` (Smoky Purple): **5.26:1** (AA)
- `#564761` (Smoky Dark) on `#ffffff` (Volunteer button): **8.50:1** (AAA)
- `#f1ae44` (Tulip Tree Gold divider) on `#3f2710` (Brown): **7.21:1** (AAA)

## Layout and Shared Grid

- Every band on the page uses a single `.grid-frame` container (`width: min(100% - 2 * var(--gutter), 1320px)`, 12 columns, `24px` column gap on desktop and tablet, `14px` on phones). Verified in Playwright so all sections share identical outer left and right edges at 1440 px (`60` to `1380`), 1024 px (`41` to `983`), 768 px (`31` to `737`), and 390 px (`18` to `372`), with zero horizontal scroll.
- **First screen (1440x900 and 390x844):** Rather than a split hero or text laid across faces, uncovered photographs sit cleanly above a full-grid dark-brown Porch Signboard. On phones (390x844), the header exposes both `Get help` and the solid red `Donate` button, the hero photo of the smiling neighbor beside the "Welcome to La Puente Home" sign sits first with zero text over her face, and the dark-brown Porch Signboard below fits completely inside the 844 px viewport with the 24/7 Shelter hours and a full-width tappable `Call 719-589-5909` gold button.
- **Urgent help rows (`#get-help`):** Replaces equal-width card grids and carousels with four horizontal 12-column rows stamped on the left with La Puente's authentic round program seals, details and addresses in Columns 3 to 8, and large tappable phone numbers in Columns 9 to 12. The Spanish quote from a Community Shelter Guest sits alone below on Columns 3 to 12, aligned with the text edge and never placed next to a portrait.
- **No lonely headings or half-empty boxes:** `See the Need, Meet the Need` spans all 12 columns above two top-aligned story columns; `Beyond emergency help` balances two stacked photographs in Columns 1 to 5 against the five-item directory in Columns 6 to 12; `Give a gift` and `Volunteer` pair 6-column copy blocks with square 6-column photographs that stack cleanly at 1080 px and below.

## Motion and Reduced Motion

All scroll motion is pure CSS (`animation-timeline: view()`), declared in its own rule after `animation` shorthand, gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`. Ancestors use `overflow-x: clip` rather than `overflow: hidden` so scroll timelines never freeze. Text never moves while someone reads it.

1. **San Luis Valley panorama aperture (`.valley-panorama`):** Opens `clip-path` gently from `inset(0 6% 0 6% round 16px)` to `inset(0 0% 0 0% round 16px)` as Blanca Peak enters the viewport, evoking the open 8,000-square-mile valley.
2. **Horizon rule draw (`.horizon-rule`):** The tulip-tree gold line beneath Blanca Peak draws from left to right (`scaleX(0)` to `scaleX(1)`), linking the 1978 founding story to today.
3. **Program seal settle (`.seal-img`):** Each round La Puente program seal settles into alignment (`rotate(-8deg) scale(0.9)` to `rotate(0deg) scale(1)`) as its urgent-help row scrolls in.

With `prefers-reduced-motion: reduce` (or browsers without `animation-timeline: view()`), every photo, rule, and badge renders statically in its crisp final state with no blank stretches or missing content.

## Inner Pages Plan

- **Get Help hub and individual program pages (Community Shelter, Food Bank Network, Crisis Prevention, Street Outreach, Adelante, PALS, VEGI, ReThreads):** Every program page opens with the same dark-brown Porch Signboard component carrying that program's exact hours, street address, eligibility (such as "No eligibility requirements" at the Food Bank and ReThreads, or Cold Weather and Deep Freeze check-in times at the Shelter), and a primary gold `tel:` button before any background copy. The Food Bank page places a clean, filterable 15-pantry town list (Alamosa, Antonito, Blanca, Capulin, Center, Creede, Crestone, Del Norte, Ft. Garland, La Jara, Moffat, Monte Vista, Saguache, San Luis, plus monthly Alamosa County Commodities in English and Spanish) ahead of the map.
- **Donate and Colorado Tax Credits:** Carries the Pesto Dark gift band framing with concrete impact tiers (highlighting the mid-level gift), embeds the Little Green Light donation form directly beneath on the live domain, and pairs a plain-language Colorado HCTC (30%, $100 minimum) and CCTC (50% for PALS) breakdown with the step-by-step memo and last-four-digit instructions plus links to Colorado Gives, Legacy Fund, and In-Kind Wish Lists.
- **Volunteer and AmeriCorps:** Uses the Smoky Purple band system for Community Volunteers (7,000 annual hours, student and court-mandated hours, direct application link, and 911 State Ave. walk-in info), Work Groups, Full-Time Volunteers, and AmeriCorps Rural Alliance for Dignity (RAD), including host sites, community living details, and recruitment contact (`719-992-2050`).
- **Who We Are and History:** Expands the Blanca Peak panorama and gold horizon rule into a chronological six-decade timeline (1978 and 1982 through the 2024 Food Bank building), keeping historical photographs (`history-sister-lobato.jpg`, `history-outreach-sign.jpg`) sized cleanly to their native resolution without upscaling, and preserving La Puente's verbatim "See the Need, Meet the Need" mission text.
- **Events:** Uses the date-gated event strip pattern so upcoming community celebrations (Community Christmas Party, Thanksgiving Meal, Thanksgiving Box Drive, Share the Magic, Hope Vigil, Summer BBQ) hide automatically after their event date without manual editing.
- **Social Enterprises:** Highlights Milagros Coffee House (529 Main Street, Pay It Forward board, art shows, catering) and the three Rainbow's End Thrift Stores (Alamosa, Monte Vista, Center) with exact shopping and donation drop-off hours and a clear statement that 100% of net profits fund client services.
- **Contact:** Opens with an urgent-needs callout ("If your need is urgent, please call the phone number below") linking straight to the Shelter, Food Bank, Crisis Prevention, and Street Outreach phone numbers, followed by the 911 State Ave. administration office, PO Box 1235 mailing address, and the leadership directory (moving the 19 staff headshots off the homepage and onto Contact where they belong).

## Photos and Brand Assets Used

All files come directly from `sites/lapuente/docs/photos/` and `sites/lapuente/docs/photos/brand/`, resized and compressed into `assets/` (1.1 MB total) with zero upscaling:

- `assets/hero-food-handoff.webp` (from `food-distribution-box-handoff.jpg`, 1500x1000): Volunteer handing a potato box to a neighbor at drive-up distribution.
- `assets/hero-welcome-sign.webp` (from `portrait-woman-pink-cap-welcome-sign.jpg`, 1100x1101): Smiling neighbor beside the painted "Welcome to La Puente Home" sign.
- `assets/valley-blanca-peak.webp` (from `valley-blanca-peak.jpg`, 1600x1200): Snowy Blanca Peak over golden San Luis Valley grassland.
- `assets/pals-kids-hug.webp` (from `pals-kids-face-paint-hug.jpg`, 1100x733): Two young children in face paint hugging and laughing.
- `assets/milagros-chalkboard.webp` (from `milagros-man-chalkboard.jpg`, 1100x1087): Neighbor reading the paper under the Milagros "Drink Coffee" chalkboard.
- `assets/food-bank-potatoes.webp` (from `food-bank-man-potatoes.jpg`, 1200x1217): Smiling man carrying a red mesh sack of potatoes at the Food Bank.
- `assets/americorps-members.webp` (from `americorps-two-members.jpg`, 1200x1200): Two grinning AmeriCorps members in the Shelter kitchen.
- `assets/logo-house-line.png`, `assets/favicon.png`, and four transparent program seals (`badge-community-shelter.webp`, `badge-food-bank.webp`, `badge-crisis-prevention.webp`, `badge-street-outreach.webp`).

## Judgment Calls and Suggested Edits to La Puente's Copy

### Judgment Calls

- **Primary button hierarchy:** `Donate` is the single solid button in the header (in La Puente's Apple Blossom Red `#ad4b42`) so December donors have a one-tap giving button on both desktop and phone, while `719-589-5909` (desktop) and `Get help` (phone) sit right beside it. Inside the hero Porch Signboard immediately below, `Call 719-589-5909` takes the single solid button slot in high-contrast Tulip Tree Gold (`#f1ae44` with `#3f2710` text) so a neighbor in crisis can call the 24/7 Shelter with one tap without competing with Donate.
- **Statement headlines and gift framing:** Following `docs/science-led-design.md`, headlines use clear statements ("Open 24/7 for help tonight", "Your gift meets an immediate need") rather than questions; the giving band says "Give a gift" with three concrete impact amounts and subtly highlights the mid-level $500 option; and every photo matches the copy beside it (for example, the man with a sack of potatoes beside the $500 pallet-of-potatoes gift line).
- **Date-gated Christmas Party banner:** The Community Christmas Party (December 19, 2026) appears in a single quiet strip above the footer and is automatically hidden by `script.js` on or after `2026-12-20` (backed by `[hidden] { display: none !important; }`).
- **Dignity and privacy:** Nobody in any photograph is named, zero text overlays touch any face, encampment photographs stay off the homepage, and the Spanish client quote stands alone without a portrait beside it.

### Suggested Edits for La Puente's Live Site Copy

These issues were noted in the crawl (`sites/lapuente/docs/brief.md`, section 7) and left uncorrected when quoting verbatim; La Puente may wish to update them on the live site:

1. `/programs/food-bank-network-of-the-slv`: Header box lists Alamosa Food Bank hours as `M-F: 12am - 4pm` (the pantry list below correctly says `Monday–Friday, 12pm–4pm`; this prototype uses `12pm–4pm`), and the FAQ writes `administrativehours` as one word.
2. `/donate` and `/support-us`: Spelling typos `spectific` (for `specific`) and `passsions` (for `passions`).
3. `/programs/crisis-prevention`: Heading reads `How does Crisis Prevention meed needs?` (for `meet`).
4. `/programs/community-shelter` and `/`: Mixes `Homecooked` and `Home-cooked`.
5. Home meta description: Reads `La Puente's network of programs assist` (singular subject `network` takes `assists`).
6. `/programs/rethreads`: Top hours box says `M-Th: 9:00am - 1:00pm, Sat: 10:00am-12:00pm`, while the FAQ below says `Tuesday - Saturday: 10 AM–2 PM`. Worth confirming which schedule is current.
