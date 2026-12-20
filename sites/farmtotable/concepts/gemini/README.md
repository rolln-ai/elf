# Hand to Hand (Colorado Farm to Table, Day 20)

Concept by **Gemini 4 Neon** (`gemini`).

## The idea

**Hand to Hand** frames Colorado Farm to Table around the physical relay that defines its work: donors fund the tools, one full-time farmer and nearly 100 volunteers harvest cabbage, broccoli, and squash each morning in Salida, and 24 partner food banks carry every pound straight to families across nine counties at no cost. Rather than falling back on crop furrows, mountain silhouettes, seasonal calendars, pound counters, or crate labels, the homepage pairs flat, zero-elevation brand-color slabs from Tofer Flowers' oval seal with generous rounded photography of real people at work on one unified 12-column grid.

## Why it avoids the obvious moves

- No crop-row stripes, no mountain-ridge cutouts, no April-to-October calendar, no seed-to-plate step icons, no giant 98,999 counter, no tractor thermometer, no route map, no vegetable doodles, and no kraft paper or chalkboard styling.
- Every number lives inside a real sentence from CFTT's own posts (cited below), not a stat strip.
- Every section heading uses CFTT's own words ("T.J. Needs a New Tractor", "Our Impact", "How to Volunteer with CFTT", "Our Partners").

## Typography

- **Display and headings:** `Wix Madefor Display` (Bold 700, ExtraBold 800) from Google Fonts, CFTT's actual open-source display typeface. Set in sentence case with tight tracking (`-0.02em`), `overflow-wrap: normal`, and `hyphens: none` so long words never break across lines.
- **Body and UI:** `Wix Madefor Text` (400, 500, 600, 700) from Google Fonts, sized at `19px` on desktop (`1.58` line height, `62ch` max measure) and `18px` on phones.

## Palette and WCAG AA contrast pairs

Every color has one job, taken directly from the CFTT seal and site theme:

| Role token | Brand name | Hex | Job |
| --- | --- | --- | --- |
| `--surface-canvas` | Cream | `#F0E4D8` | Primary page ground and header |
| `--surface-card` | White Cloud | `#FFFFFF` | Clean well for the static partner directory |
| `--surface-field` | Green Field | `#006A3A` | Hero mission slab |
| `--surface-dirt` | Red Dirt | `#923A22` | December tractor campaign band |
| `--surface-valley` | Deep Teal | `#285A5B` | Volunteer shift band |
| `--surface-sky` | Blue Sky | `#78B4C0` | Partner quote highlight box (dark ink only) |
| `--surface-night` | Deep Ink | `#0D2120` | Footer ground and primary dark text |
| `--action-primary` | Donate Gold | `#FFB84D` | Primary solid CTA button fill (dark ink only) |
| `--action-primary-hover` | Donate Gold (hover) | `#F2A42E` | Primary CTA hover fill (dark ink only) |
| `--accent-corn` | Yellow Corn | `#E69805` | Decorative bar under the tractor photo only |
| `--ink-muted` | Darkened Teal | `#264B4C` | Captions and quote attribution on Cream |
| `--ink-on-dark` | White Cloud | `#FFFFFF` | Primary text on dark brand bands |
| `--ink-on-dark-soft` | Cream | `#F0E4D8` | Supporting text on dark brand bands |

Checked WCAG contrast ratios:

- Deep Ink `#0D2120` on Cream `#F0E4D8`: **13.38:1** (AAA)
- Deep Ink `#0D2120` on White Cloud `#FFFFFF`: **16.73:1** (AAA)
- Deep Ink `#0D2120` on Blue Sky `#78B4C0`: **7.24:1** (AAA)
- Deep Ink `#0D2120` on Donate Gold `#FFB84D`: **9.73:1** (AAA)
- Deep Ink `#0D2120` on Donate Gold hover `#F2A42E`: **8.06:1** (AAA)
- Green Field `#006A3A` text on Cream `#F0E4D8`: **5.38:1** (AA)
- Muted Teal `#264B4C` captions on Cream `#F0E4D8`: **7.66:1** (AAA)
- White `#FFFFFF` on Green Field `#006A3A`: **6.72:1** (AA+)
- Cream `#F0E4D8` on Green Field `#006A3A`: **5.38:1** (AA)
- White `#FFFFFF` on Red Dirt `#923A22`: **7.37:1** (AAA)
- Cream `#F0E4D8` on Red Dirt `#923A22`: **5.89:1** (AA)
- White `#FFFFFF` on Deep Teal `#285A5B`: **7.77:1** (AAA)
- Cream `#F0E4D8` on Deep Teal `#285A5B`: **6.21:1** (AA)
- White `#FFFFFF` on Deep Ink `#0D2120`: **16.73:1** (AAA)
- Cream `#F0E4D8` on Deep Ink `#0D2120`: **13.38:1** (AAA)
- Donate Gold `#FFB84D` links on Deep Ink `#0D2120`: **9.73:1** (AAA)
- Donate Gold `#FFB84D` UI button contrast against Green Field (`3.91:1`), Red Dirt (`4.29:1`), and Deep Teal (`4.52:1`): all pass WCAG 3:1 UI non-text contrast.

## Layout and grid

- One container (`max-width: 1344px`) and one 12-column CSS Grid (`gap: 24px` desktop and tablet, `16px` mobile; outer gutters `48px` at `1440px`, `32px` at `1024px`, `24px` at `768px`, `16px` at `390px`) govern every section, so outer edges and internal seams share the exact same column lines across all four widths.
- **Desktop (`1440px`):** Asymmetric splits (`5/7` hero, `6/6` tractor campaign, `7/5` impact and T.J. portrait, `7/5` volunteer crew, `5/7` partners) sized directly to content height so no box is half empty and no heading sits alone over blank space.
- **Laptop/tablet (`1024px`):** Hero, volunteer, and partners balance to `6/6` so text columns stay generous.
- **Tablet and phone (`768px` and `390px`):** Single-column stack with the hero photo placed first (`order: -1`) and the solid Green Field copy slab cleanly below it, keeping text completely off faces while keeping the mission and Donate CTA inside the first mobile viewport.
- Header carries the real CFTT seal, plain nav links on desktop, and the two top actions everywhere: **Volunteer** as an underlined text link and **Donate** as a solid rounded pill button (all tap targets at least `48px`).

## Motion and reduced motion

Two CSS-only scroll-driven motions, gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with `overflow-x: clip` on ancestors and `animation-timeline` declared separately after animation properties:

1. **Open-Gate Aperture Reveal (`.reveal-frame`):** Below-the-fold photo frames widen smoothly from `inset(4% 3% 4% 3% round 28px)` to `inset(0% 0% 0% 0% round 28px)` as they enter view while the photograph settles gently from `scale(1.06)` to `scale(1)`. Text never moves.
2. **Tractor Hitch Shift (`.tractor-stage::before`):** The Yellow Corn bar beneath the tractor photograph glides horizontally (`-16px` to `+16px`) across the scroll span of the tractor section, echoing "Your gift gets us moving" without shifting any readable content.

With `prefers-reduced-motion: reduce` (or in browsers without `animation-timeline: view()`), every frame and bar renders in its crisp, fully open static resting position with zero missing content.

## How this system extends to inner pages

- **About and Our History (`/about`):** Cream canvas with Green Field opening statement covering Tony Madone Jr.'s 1996 two-acre garden, 2006 501(c)(3) registration, vision, values, awards (2005, 2008, 2017), and direct links to the 2022, 2023, and 2024 Annual Report PDFs and 2020 to 2024 Form 990s.
- **Our Team (`/team`):** 12-column portrait grid pairing named photos at native sizes (T.J. McDaniel, Kelly Church, and board members Leslee Alexander, Dan Mackeben, Patricia Murphy, Tory Stephens, Patric Hardin, and Allison Groom) without stretching small head shots.
- **Our Impact (`/impact`):** Narrative annual yield breakdown by crop (cabbage, broccoli, winter squash, summer squash) in plain prose and simple accessible tables rather than mixed-year stat strips.
- **Volunteer (`/volunteer`, `/current-openings`, `/volunteer-spanish-language`):** Deep Teal top band with direct ChaffeeVolunteers.org sign-up, shift times (7:50 AM to 11:00 AM farm, 7:30 AM greenhouse), gear list, Hwy 291 and Smeltertown addresses, and prominent mirrored Spanish guide.
- **Donate and Tractor Campaign (`/colorado-gives-day`, `/donations-appreciated`):** Red Dirt band carrying T.J.'s full November 9 letter, the six tractor gift levels ($75 to $5,000), crop impact amounts ($25 to $500), Colorado Gives links, and PO Box 826 check-mailing instructions.
- **Harvest Circle (`/members-and-partners`):** Blue Sky and Green Field framing explaining monthly giving with the official Harvest Circle logo and direct Colorado Gives recurring link.
- **Partners (`/partners`):** Clean, static multi-column index separating the 24 distribution partners, ~40 contributors, and collaborative partners (no scrolling marquee or logo wall).
- **Blog and Newsletter (`/blog`, `/newsletter-signup`):** Single-column 62ch article layout for field updates, volunteer spotlights (such as Janie Allen and James Oberheide's poem "The Farm"), and an outbound link to Mailchimp signup on preview hosts.
- **Contact and Finding the Farm (`/contact`):** Hwy 291 farm directions (across from Scanga Meat Company), 7750 C/R 150 Smeltertown greenhouse directions, clickable Google Maps link (no embedded iframe), `tel:+17192072209`, and `mailto:info@coloradofarmtotable.org`.

## Photos used and fact sources

All images come exclusively from `sites/farmtotable/docs/photos/`, resized and compressed into `assets/` (total under 1.6 MB):

- `assets/logo-seal.png` (from `brand/logo-seal.png`): header and footer brand seal.
- `assets/hero-trailer.webp` (from `volunteer-loading-red-trailer.jpg`, 1600x1067): hero photo showing an unnamed smiling volunteer beside the red wooden trailer heaped with broccoli.
- `assets/tractor-field.webp` (from `farmer-on-old-red-tractor.jpg`, 1400x1400): December tractor appeal photo (driver unnamed and tractor not labeled Massey 856 in alt text, because the photo is uncaptioned and depicts a Farmall 826).
- `assets/tj-broccoli.webp` (from `tj-crouching-in-broccoli.jpg`, native 843x1046): named portrait of T.J. McDaniel directly beside his own verbatim quote from `/post/meet-tj-mcdaniel-cftt-farm-manager-director`.
- `assets/transplanter-crew.webp` (from `transplanter-crew-1.jpg`, 1600x1200): unnamed volunteers riding the transplanter under snow-capped peaks.
- `assets/packing-cabbage.webp` (from `volunteers-packing-cabbage-bins.jpg`, native 1180x894, displayed within a 7-column frame so it never upscales): five unnamed volunteers passing freshly harvested cabbages hand to hand into harvest totes.

Key fact sources:
- 2025 harvest yield (39,756 lbs cabbage, 38,800 lbs broccoli, 15,173 lbs winter squash, 5,270 lbs summer squash, totaling 98,999 lbs), 24 distribution partners in nine counties, nearly 100 dedicated volunteers, 1996 founding by Tony Madone Jr.: `/post/cftt-celebrates-30-years-of-service` and `/post/cftt-delivers-nearly-100000-pounds-of-fresh-produce-to-coloradans`.
- 15-acre farm: `/post/recent-planting-at-colorado-farm-to-table-promises-a-bountiful-harvest-for-families-in-need`.
- $50,000 goal, 50+ year Massey 856, 50 hp replacement tractor: `/post/t-j-needs-a-new-tractor` and `/post/your-gift-gets-us-moving-help-tj-get-a-tractor-for-colorado-farm-to-table`.
- Crop gift equivalents ($25, $100, $500): `/colorado-gives-day`.
- Volunteer schedule, gear, Hwy 291 and Smeltertown addresses: `/volunteer`.
- Aubrey Tamietti quote: `/post/cftt-delivers-nearly-100000-pounds-of-fresh-produce-to-coloradans`.

## Judgment calls

- **Donate URL choice:** The header **Donate** button and the hero and tractor campaign primary buttons all point to `https://www.coloradogives.org/story/0w7lze` ("Colorado Gives Day Tractor for T.J."), because it is December, the tractor campaign page is live, and every DONATE button on CFTT's live site currently routes there. To avoid stale dates after December 8, no "today" or countdown language appears, and the tractor section also includes clear text links to general operations (`https://www.coloradogives.org/donate/ColoradoFarmtoTable`) and Harvest Circle monthly giving.
- **Header Volunteer link:** Links to `#volunteer` so first-time visitors see the shift hours, gear list, and Salida farm location before clicking out to the third-party ChaffeeVolunteers.org sign-up page.
- **No "Get help" button:** CFTT supplies partner food banks rather than serving individuals directly, so the Partners section explains that clearly and links to the full partner list instead of inventing a direct food-request flow.

## Suggested edits for Colorado Farm to Table's copy

Kept verbatim where quoted on the concept or noted from the crawl so nothing was silently changed:

- On `/volunteer`: the Spanish button reads `"Para espanol haga clic aqui"` without Spanish accents; suggested edit is `"Para español haga clic aquí"`.
- On `/about`: `"CFFT"` appears instead of `"CFTT"`, `"to continues its mission"` should read `"to continue its mission"`, and `"8 Colorado counties"` can be updated to nine counties to match the 2025 and 2026 posts.
- On the Colorado Gives banner: `"much-need new tractor"` should read `"much-needed new tractor"`.
- On `/team`: `"T.J. McDaniels"` and `"25-year history"` can be updated to `"T.J. McDaniel"` and `"30-year history"`, and `"Dan Mackenben"` checked against `"Dan Mackeben"`.
- On `/current-openings`: the fallback email still lists `laurie@coloradofarmtotable.org` after Laurie Kari's retirement; update to `info@coloradofarmtotable.org`.
