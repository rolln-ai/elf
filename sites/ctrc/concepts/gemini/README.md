# Colorado Therapeutic Riding Center: "In Stride" (`gemini`)

## Big idea

"In Stride" takes its rhythm from the horse's three-dimensional stride and the team walking alongside every rider. It opens with an edge-to-edge band of rider Abigail and her volunteers across the top of a Warm Paper first screen, then moves deliberately through bold, full-bleed CTRC brand color fields so families, volunteers, and donors each land in their own unmistakable place.

## Type

- **Display:** `Fraunces` (700 to 900, variable optical serif with `SOFT` set to 50 and `opsz` 72, loaded from Google Fonts). Its warm, rounded terminals counterpoint CTRC's chunky blue geometric-and-slab wordmark while giving display headlines friendly authority at poster scale.
- **Body and UI:** `Atkinson Hyperlegible Next` (400 to 700, loaded from Google Fonts). Designed by the Braille Institute specifically to maximize character distinction for low-vision readers, it directly honors CTRC's community of riders with disabilities (including visual impairment and cognitive or developmental disabilities) while remaining clear at 18 px on phones and 19 px on desktop.
- **Scale and safety:** The `<h1>` sizes with both viewport width and viewport height (`clamp(1.625rem, min(2.9vw, 4.3vh), 2.75rem)`) so the full-bleed top band, full headline, address/phone line, and primary button all fit above the fold on 1440x900, 1280x720, and 390x844 screens. Headings use `overflow-wrap: normal` so no heading ever breaks mid-word.

## Palette and WCAG AA contrast verification

Every section uses a single solid field from CTRC's brand palette, with one color owning one clear role. Zero white text sits on Sky Blue (`#6EC1E4`) or Meadow Green (`#A0CE4E`), and zero Meadow Green text sits on white or Warm Paper.

| Role | Foreground | Background | Ratio | Standard |
| --- | --- | --- | --- | --- |
| First-screen display heading and nav | CTRC Blue `#105378` | Warm Paper `#FAF9F5` | 7.88:1 | AAA |
| First-screen body and address | Ink `#1D252C` | Warm Paper `#FAF9F5` | 14.73:1 | AAA |
| Primary solid button (Header, Hero, Volunteer) | White `#FFFFFF` | CTRC Blue `#105378` | 8.30:1 | AAA |
| Header Volunteer outline control | CTRC Blue `#105378` | Warm Paper `#FAF9F5` | 7.88:1 | AAA |
| Programs headings and copy | White `#FFFFFF` | CTRC Blue `#105378` | 8.30:1 | AAA |
| Programs secondary text and links | Ice Tint `#E3F2FA` | CTRC Blue `#105378` | 7.25:1 | AAA |
| Programs primary button ("Ride with us") | Ink `#1D252C` | Meadow Green `#A0CE4E` | 8.45:1 | AAA |
| Gift section heading and amounts | Deep Blue `#0A3650` | Meadow Green `#A0CE4E` | 6.90:1 | AA / AAA large |
| Gift section body and links | Ink `#1D252C` | Meadow Green `#A0CE4E` | 8.45:1 | AAA |
| Featured $500 gift row and primary button | White `#FFFFFF` | Deep Blue `#0A3650` | 12.68:1 | AAA |
| Featured $500 gift amount | Meadow Green `#A0CE4E` | Deep Blue `#0A3650` | 6.90:1 | AA / AAA large |
| Volunteer heading | CTRC Blue `#105378` | Ice Tint `#E3F2FA` | 7.25:1 | AAA |
| Volunteer quote and body copy | Ink `#1D252C` | Ice Tint `#E3F2FA` | 13.56:1 | AAA |
| Sanctuary headings and body | White `#FFFFFF` | Deep Blue `#0A3650` | 12.68:1 | AAA |
| Sanctuary accent links | Sky Blue `#6EC1E4` | Deep Blue `#0A3650` | 6.29:1 | AA |
| Sanctuary primary button ("Meet the Herd") | Ink `#1D252C` | Sky Blue `#6EC1E4` | 7.69:1 | AAA |
| Footer headings | Meadow Green `#A0CE4E` | Charcoal `#282A2B` | 7.85:1 | AAA |
| Footer links and address | White `#FFFFFF` / Ice Tint `#E3F2FA` | Charcoal `#282A2B` | 14.42:1 / 12.60:1 | AAA |

## Layout and 12-column grid

- Every section aligns to one shared 1320 px container and 12-column grid with matching outer gutters across 1440, 1280, 1024, 768, and 390 px viewports.
- **First-screen framing math:** `abigail-riding-1.jpg` is 1500x1200 (5:4), and its three smiling faces span from 6% (top of Abigail's helmet) to 70% (bottom of the right volunteer's chin), which is 765 px vertically across 1500 px wide. Placed alone across a 1440 px viewport at 420 px tall, `object-fit: cover` would inevitably slice either Abigail's helmet or a volunteer's face. To keep the edge-to-edge full-bleed top band at both 1440x900 and 1280x720 without cropping a single face, desktop pairs `abigail-riding-1.jpg` (left) beside its exact companion frame from the same ride, `abigail-riding-2.jpg` (right, showing Abigail, her horse, and her full volunteer team). Both photos are cleanly pre-cropped above the lower corner watermarks. On phones (below 768 px), `abigail-riding-1.jpg` runs full-bleed alone at its natural 1500:1040 cropped aspect, placing Warm Paper copy cleanly below the image with zero text over faces.
- **No 3-card row or stat strip:** Programs sit as a full-width three-row stride index on CTRC Blue, and gift amounts sit as a three-row ledger on Meadow Green with the mid-level $500 gift highlighted in Deep Blue (following science-led mid-tier framing and concrete impact).
- **Always-visible top actions:** The sticky header keeps "Give a gift" (solid CTRC Blue button) and "Volunteer" (CTRC Blue outline pill) visible at both desktop and 390 px phone widths without opening a menu, with 48 px minimum tap targets throughout.

## Motion and reduced-motion behavior

All motion is CSS-only, gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with `animation-timeline` declared in its own rule after the `animation` shorthand and `overflow: clip` on all ancestors:

1. **Top stride rail (`scroll(root block)`):** A 3 px Meadow Green rule along the bottom edge of the header grows from left to right as the visitor moves down the page.
2. **Hero exit settle (`view()`, `exit 0%` to `exit 100%`):** As the top Abigail band scrolls out of view, the photographs deepen gently from `scale(1)` to `scale(1.06)` inside their clipped frames.
3. **Photo stride step (`view()`, `entry 0%` to `cover 26%`):** Program and sanctuary photographs gently step into full frame (`scale(0.96)` and `clip-path: inset(4% 0 0 0)` to `scale(1)` and `inset(0)`) while staying 100% opaque so mid-scroll and 1440x1110 captures never show blank boxes or half-drawn shapes.

Text never moves on scroll. Under `prefers-reduced-motion: reduce` (or browsers without scroll-driven animations), every photograph renders at full scale and full frame immediately with zero motion.

## Inner pages in the full build

- **Programs (Therapeutic Horsemanship, Equine Assisted Therapy, Equine Assisted Mental Health):** Carry forward the CTRC Blue full-bleed opening header with honest eligibility (age minimums, 200 lb mounted limit, Ground Lessons alternative), followed by Warm Paper session details, fee tables, and PATH Intl. / AHA credentials on the shared 12-column grid.
- **Become a Participant (`/rider/`):** Four plain horizontal intake steps on Warm Paper (Contact Us, Submit Paperwork, Evaluation, Register) with clear headings and direct links to the JotForm Participant Application, paired with the honest eligibility callout in Ice Tint.
- **Become a Volunteer (`/become-a-volunteer/`):** Opens on Ice Tint with Sarah's portrait and quote, followed by plain role lists (sidewalking, horse leading, Barn Buddy, turnout/mucking, facility, office, events), age/screening rules, NeonCRM Volunteer Application link, Sterling Volunteers link, and a CMS-driven Upcoming Training Dates section that hides past dates automatically.
- **Meet the Herd (`/meettheherd/`) and Retired Horse Sanctuary (`/retired-horse-sanctuary/`):** Deep Blue opening spread with a structured 12-column herd directory on Warm Paper where every horse portrait pairs with verified breed, DOB, size, story, and Horse Hero sponsor link (no cropped cubby thumbnails).
- **Be a Horse Hero (`/horsehero/`) and Donate (`/becomeasupporter/`):** Meadow Green concrete gift ledger (Deep Blue and Ink type) paired with the four Horse Hero sponsorship tiers ($200/month, $300/month, $500/month, $12,000/year), highlighting the mid-level Care Companion or Equine Guardian tier cleanly, plus NeonCRM Donate link and check-mailing address.
- **Stories from the Saddle (`/stories-from-the-saddle/`):** Warm Paper editorial index pairing Zachary, Pat, Keldon, Sarah, and Dot strictly with their own verified photographs and verbatim quotes.
- **About / History (`/about/`, `/history-of-ctrc/`):** Warm Paper narrative covering 1980 founding, 1982 PATH Intl. Premier Accreditation, 2007 to 2010 Children's Hospital Colorado / CU / NIH autism research, and the 39-acre Longmont farm.
- **Contact (`/contact/`):** Warm Paper 12-column layout with street address (`11968 Mineral Road, Longmont, CO 80504`), phone `(303) 652-9131`, office hours, direct email links (`volunteer@ctrcinc.org`, `development@ctrcinc.org`), and directions link (no embedded map tracker).

## Photos used

All images come from `sites/ctrc/docs/photos/` and `sites/ctrc/docs/photos/brand/`, resized and compressed to WebP in `assets/` (1.43 MB total):

- `assets/logo.png` (from `brand/logo.png`)
- `assets/abigail-hero-1.webp` (from `abigail-riding-1.jpg`, bottom corner watermarks cropped cleanly)
- `assets/abigail-hero-2.webp` (from `abigail-riding-2.jpg`, bottom corner watermarks cropped cleanly)
- `assets/lesson-arena-team.webp` (from `lesson-arena-team-1.jpg`, bottom corner watermarks cropped cleanly)
- `assets/abraham-speech.webp` (from `abraham-speech-2.jpg`, bottom corner watermarks cropped cleanly)
- `assets/keldon-pasture-hug.webp` (from `keldon-pasture-hug.jpg`, paired with Keldon's real story)
- `assets/sarah-grooming-magic.webp` (from `sarah-grooming-magic.jpg`, paired strictly with Sarah's quote)
- `assets/herd-bubba-saunder.webp` (from `herd-bubba-saunder.jpg`)
- `assets/sanctuary-saunder.webp` (from `sanctuary-saunder.jpg`, paired strictly with Saunder's caption)

## Judgment calls and suggested edits for CTRC

- **Headline kept verbatim:** The assigned headline ("Our EAAT services include therapeutic riding, equine-assisted therapy, ground lessons, and specialized ASD and sibling services.") uses the acronym "EAAT" without spelling it out first. Suggested edit for CTRC: consider spelling out "Equine Assisted Activities and Therapies" or using plain words like "Our equine-assisted services include..." for first-time parents.
- **Location direction mismatch on live site:** `/about/` says "southeast Longmont" while `/contact/` says "southwest Longmont". This concept uses the exact street address (`11968 Mineral Road, Longmont, CO 80504`); suggested edit is to standardize on southwest Longmont across both pages.
- **Other live-site typos spotted in the crawl (kept out of homepage, flagged for full build):**
  - Homepage "Ride With Us" card says "We invite you grab life by the reins and Donate for Roses." (missing "to" and stray campaign phrase).
  - `/about/` mission has an extra comma after "and" ("physical, psychological, and, social well-being").
  - `/horsehero/` spells Platinum as "PLATNIUM" ("STABLEMATES PLATNIUM GUARDIAN").
  - `/retired-horse-sanctuary/` spells Norwegian as "Norweigan" under Saunder's profile and duplicates "that that" in the GFAS quote.
