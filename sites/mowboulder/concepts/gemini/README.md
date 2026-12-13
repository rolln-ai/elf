# Meals on Wheels Boulder: The 10:45 Table (`gemini`, Gemini 4 Neon)

## The idea

**The 10:45 Table** builds Meals on Wheels of Boulder's homepage around the real rhythm of its weekday work: chef-made meals packed at 3701 Canfield Street, delivered between 10:45 a.m. and 12:45 p.m., and paired with a daily well-being check at the door. Instead of a split hero, a drawn delivery-route line, or spinning logo rings, it borrows the bold, warm color-blocking of the organization's own Canfield Street storefront and pairs large, low-vision typography with uncropped doorway photography.

## Typography

- **Display (`Bricolage Grotesque`, weights 600, 700, and 800, Google Fonts):** Chosen to echo the friendly, slightly condensed rounded humanism of the official "meals on wheels" wordmark while carrying real display presence at large sizes. It feels warm, local, and unmistakable without reading as dainty or generic.
- **Body and UI (`Atkinson Hyperlegible Next`, weights 400, 500, 600, and 700, self-hosted in `fonts/`):** Designed by the Braille Institute specifically for older and low-vision readers, with distinct letterforms (`I`, `l`, `1`, and `0`/`O`) and open counters. Because 90% of home delivery clients are 60 or older and survey respondents note eyesight limits, body copy is set at 19 px on desktop and 18 px on phones (`line-height: 1.6`), with every button, nav item, and phone link at least 48 px tall.

## Palette, role tokens, and contrast pairs

Every color comes directly from Meals on Wheels of Boulder's own stylesheet (`brief.md`, section 6). Each token has one job so colors never compete:

| Role token | Hex | Job |
| --- | --- | --- |
| `--surface-page` | `#FFFFFF` | Primary page ground, header (seamless match for the official JPEG logo), volunteer section, and footer |
| `--surface-warm` | `#EEEBE9` | Warm paper alternating bands (Kitchen to Doorstep, Eat Well Caf&eacute; and The Niche Market) |
| `--surface-ink` | `#262222` | Deep warm charcoal story surface (Daily Well-Being Check), kitchen menu board, and mobile hero CTA on amber |
| `--surface-amber` | `#E1941E` | Mobile hero copy plinth, hero action top rule, delivery window bar, well-being accent rule, and Eat Well Caf&eacute; mark |
| `--action-primary` | `#CB4828` | The one solid primary CTA fill across header and sections |
| `--action-hover` | `#A33D3D` | Hover fill for primary buttons and inline text-link color on light and warm paper grounds |
| `--accent-green` | `#27A12A` | Volunteer top rule and callout border, delivery window bar, and The Niche Market mark |
| `--ink-primary` | `#262222` | Headings and body text on white, warm paper, and amber |
| `--ink-muted` | `#6B5D5D` | Secondary labels, hours, and footer metadata |
| `--ink-on-dark` | `#FFFFFF` | Primary text on warm charcoal and orange buttons |
| `--ink-on-dark-soft` | `#EEEBE9` | Body copy and captions on warm charcoal |
| `--ink-on-dark-accent` | `#E1941E` | Headings, quote attribution, and links on warm charcoal |
| `--rule-subtle` | `#D6D3CE` | Grid dividers and header/footer hairlines |

### Checked WCAG AA contrast pairs

| Foreground | Background | Ratio | Usage |
| --- | --- | --- | --- |
| `#262222` | `#FFFFFF` | 15.74:1 | Headings, body, nav, and footer links |
| `#262222` | `#EEEBE9` | 13.26:1 | Headings and body on warm paper |
| `#262222` | `#E1941E` | 6.34:1 | Mobile hero headline, body, phone link, and charcoal CTA border on brand amber |
| `#6B5D5D` | `#FFFFFF` | 6.27:1 | Footer hours and tax ID |
| `#6B5D5D` | `#EEEBE9` | 5.28:1 | Delivery window label and venue hours on warm paper |
| `#FFFFFF` | `#CB4828` | 4.67:1 | Primary buttons (18 to 19 px bold text only, never long prose) |
| `#FFFFFF` | `#A33D3D` | 6.38:1 | Primary button hover state |
| `#A33D3D` | `#FFFFFF` | 6.38:1 | Text links on white |
| `#A33D3D` | `#EEEBE9` | 5.37:1 | Text links on warm paper (used instead of `#CB4828`, which drops to 3.94:1 on warm paper) |
| `#FFFFFF` | `#262222` | 15.74:1 | Headings, quote text, and dark-surface menu link |
| `#EEEBE9` | `#262222` | 13.26:1 | Story body, menu dishes, and photo captions on charcoal |
| `#E1941E` | `#262222` | 6.34:1 | Menu board heading, attribution, and "Ways to give" link on charcoal |

Brand green (`#27A12A`) and brand amber (`#E1941E`) never carry white text. Brand orange (`#CB4828`) is reserved for bold button labels, structural stripes, and the delivery window bar, never body text on warm paper.

## Layout and grid

Every section sits inside one `.shell` container (`max-width: 1312px`) and one shared 12-column CSS Grid (`24px` gutter on desktop, `20px` on tablet, `16px` on phones), verified with zero horizontal scroll at 1440, 1024, 768, and 390 px:

- **Header:** Official logo on the left; `Get meals` text link, `Volunteer`, `Menus`, tappable phone `(720) 780-3380`, and one solid orange `Donate` button on the right. On phones, the header keeps the logo, `Get meals`, and solid `Donate` in a single uncrowded row with 48 px tap targets.
- **Hero (desktop vs. phone):** On desktop, an 8-column headline and 4-column amber-topped action block sit directly over a flush 8-column + 4-column doorway photograph diptych (`delivery-snow-three-laughing` and `client-at-door-with-meal`). On phones, CSS order places the full-bleed snow doorway photo first with zero text over faces, directly above a solid Brand Amber (`#E1941E`) block carrying the headline, a high-contrast charcoal `Get meals` button, a large tappable `(720) 780-3380` link, and `Volunteer to drive`.
- **Kitchen to Doorstep (warm paper):** Columns 1 to 7 pair the Canfield kitchen photo flush with a warm charcoal menu board (zero seam gap) listing real December 2026 dishes and linking to English and Spanish monthly menus. Columns 8 to 12 stack three plain-language steps with visible headings (no numbered circles, no equal-width card row), aligned cleanly to the bottom of the left column.
- **Daily Well-Being Check (warm charcoal):** Columns 1 to 5 pair the December 2025 wellness-check story with Martha's real quote; columns 6 to 12 hold the living-room home-visit photo (clearly captioned so neither the story nor Martha's quote is misattributed to the people pictured) and the `2,913,275 meals` giving bar.
- **Volunteer (white):** Equal 4 + 4 + 4 architectural columns pairing the driver callout (topped with a 6 px brand-green rule) with the pickup-counter drivers and the hand-decorated lunch sacks.
- **Eat Well Caf&eacute; and The Niche Market (warm paper):** Two borderless 6-column photo features with amber and green top bars, avoiding boxed card grids.
- **Footer (white):** Topped by a 6 px three-color brand stripe, with the logo, Canfield Street address, large tappable phone number, two clean link columns covering every core page, and the quiet preview note.

## Motion and reduced motion

All motion is CSS-only, gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with `overflow: clip` (never `overflow: hidden`) on every ancestor so scroll timelines never freeze. Text never moves while a visitor reads:

1. **The 10:45 to 12:45 Delivery Window Bar (`.window-gauge-fill`):** The three-segment orange, amber, and green bar sweeps horizontally across its track (`scaleX(0.18)` to `scaleX(1)`) as the meal delivery section enters view.
2. **Well-Being Rule and Porch-Frame Aperture (`.check-rule` and `.aperture-frame`):** The amber rule draws left-to-right across the story column, and the home-visit and volunteer frames open gently via `clip-path: inset(5% 4% 5% 4% round 20px)` to `inset(0% round 16px)`.

With `prefers-reduced-motion: reduce` or in browsers without `animation-timeline: view()`, every bar, rule, and photo renders cleanly in its complete resting state with zero blank space.

## How this concept extends to inner pages

- **Meal delivery and enroll (`/meals-menus/meal-delivery/` and `/meals-menus/enroll/enroll-general/`):** Keep the large-print 12-column form with `(720) 780-3380` pinned beside the first step so anyone who prefers calling can skip the long form. Group enrollment fields into clear titled sections (Client, Emergency Contact, Dietary Needs, Sliding Scale).
- **Menus (`/meals-menus/menus/`):** Lead with large, side-by-side English and Spanish monthly PDF download buttons plus a clean, accessible HTML weekday list (using the charcoal menu-board styling from the home page) so clients with low vision do not have to pinch-zoom a PDF table.
- **Project Homecoming (`/meals-menus/project-homecoming/`):** Open on the amber "5 free meals, no strings attached" promise, plain eligibility (surgery, accident, new baby, or long-term treatment), and a short direct link to the Project Homecoming enrollment form and phone line.
- **Volunteer (`/volunteer/`):** Lead with the green top rule and the three most-needed roles (route drivers, subdrivers, and Eat Well Caf&eacute; volunteers), plain time commitments (8 stops, 1.5 to 2 hours, 10:30 a.m. to 12:30 p.m.), Volgistics signup, existing volunteer login, and Kelley's direct line (`(720) 780-3383`).
- **Give (`/give/`):** Keep Qgiv one-time and DAFpay gifts as the clear primary action, followed by Nourishing Neighbors Network recurring gifts, phone giving (`720-780-3381`), and a structured index of QCDs, stock, vehicles, property, mortgage payoff, patio bricks, and legacy gifts without three competing donation widgets on one screen.
- **Eat Well Caf&eacute; (`/eat-well-cafe-boulder-lunch/`):** Pair `cafe-volunteers` and `cafe-mural-room` with the $7.99 fixed-price lunch details, 909 Arapahoe Ave. map/parking directions, and weekly entrées.
- **The Niche Market (`/boulder-corner-niche-market/`):** Mirror the 3701 Canfield storefront palette with Think Goodness Foods quiches, soups, and fruit pies (`quiche-slice`, `fruit-pie`, `veggie-soup`), hours, and seasonal ordering links.
- **About (`/about-us/`):** Pair Francea Phillips's letter, the 1969 history, the staff of eighteen, the embedded Chris Alstrin About video, annual report PDFs (2021 to 2025), and a clean alphabetical partner list rather than a logo wall.

## Photos used

All images are verified Meals on Wheels of Boulder originals from `sites/mowboulder/docs/photos/`, resized and compressed to WebP inside `assets/` (1.15 MB total):

- `brand/logo-mowboulder.jpg` (header and footer)
- `delivery-snow-three-laughing.jpg` (hero main doorway photograph)
- `client-at-door-with-meal.jpg` (desktop hero portrait doorway photograph)
- `kitchen-loading-hot-meals.jpg` (Canfield Street kitchen and menu board)
- `visit-living-room.jpg` (daily well-being check home visit)
- `drivers-picking-up-meals.jpg` (volunteer drivers at the pickup counter)
- `happy-sacks.jpg` (hand-decorated lunch sacks)
- `cafe-volunteers.jpg` (Eat Well Caf&eacute;)
- `niche-market-storefront.jpg` (The Niche Market storefront at 3701 Canfield St.)

No stock photos, unverified portraits, or staff headshots were used, and no person in any photo is named.

## Judgment calls and suggested edits to the org's copy

- **Header phone and navigation:** Reduced seven tracked-uppercase dropdowns and an emoji menu label to three plain-language links (`Get meals`, `Volunteer`, `Menus`), a tappable phone number, and one solid `Donate` button. Secondary destinations (`Project Homecoming`, `Eat Well Caf&eacute;`, `The Niche Market`, `Ways to give`, `Events`, `About us`, `Contact`) remain one click away on the page and in the footer.
- **CTA framing:** Kept `Donate` in the header as requested for immediate clarity, and used `Give a meal gift` in the well-being section to reflect science-led gift framing.
- **Menu dish correction:** The December 2026 PDF lists `Beef & Macaroni` (Dec. 10) and `3 Bean Chili with Cornbread` (Dec. 11) as separate days; this prototype quotes `3 Bean Chili with Cornbread` accurately from the PDF.
- **Suggested edits for the live site:** Remove the broken "technical difficulties" notice on `/give/donate/` and point directly to Qgiv; replace the placeholder "Lorem ipsum" on `/volunteer/apply-to-volunteer/`; reconcile the two minor 2025 annual-report vs. impact-graphic count differences (`1,977+` vs. `1,975+` served); and remove the cookie consent banner on pages that run no ad trackers.
