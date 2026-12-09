# Roice-Hurst Humane Society: "Out in the Valley" (Gemini 4 Neon, second concept)

## The idea

Roice-Hurst Humane Society does not live only behind kennel walls; since 1963, it has lived out across Grand Junction, Fruita, Palisade, and Mesa and Delta Counties, from vineyard adoption booths under red shade sails to Monday Pop-Up Pack Walks and the front door at 362 28 Road. This concept leads with a full-bleed Grand Valley panorama stacked above a bold deep red poster band, then moves through urgent family lifelines, a scroll-drawn 1963-to-2025 campus timeline, weekly shelter and trail visits, and golden-hour giving for Jake's Fund and kitten season.

## Typography

- **Display, headings, navigation, and buttons:** Montserrat (weights 700, 800, and 900, self-hosted in `fonts/`), preserving Roice-Hurst's display identity with poster-weight presence.
- **Body copy and metadata:** Plus Jakarta Sans (weights 400, 500, 600, and 700, self-hosted in `fonts/`), bringing crisp modern legibility across light, teal, navy, and red surfaces.
- **Headline choice:** Uses Option 2 from `brief.md` section 1 as the single `<h1>` ("Help pets stay happy, healthy, and united with the families who love them."), keeping every section under 450 visible words total (444 words including header and footer, 372 words in `<main>`).

## Palette and contrast

Built strictly from Roice-Hurst's own brand colors (deep red `#a02f36`, brand navy `#0f3580`, and soft teal `#82c0c7`) with sunlit Western Slope daylight (`#faf7f2`) and warm sand (`#f3ede3`). Deep red leads the first screen, soft teal wash opens the family support showcase, and brand navy anchors the 1963-to-2025 campus timeline and footer. Verified WCAG contrast pairs:

| Foreground | Background | Ratio | Usage |
| --- | --- | --- | --- |
| `#ffffff` | `#a02f36` (Deep Red) | 7.11:1 (AAA) | Hero headline, schedule text, and links |
| `#a02f36` (Deep Red) | `#ffffff` (White) | 7.11:1 (AAA) | Hero primary button and phone dock Donate CTA |
| `#ffffff` | `#0f3580` (Brand Navy) | 11.41:1 (AAA) | Header Donate CTA, 1963 timeline band, and footer |
| `#a8dee4` (Light Teal) | `#0f3580` (Brand Navy) | 7.80:1 (AAA) | Milestone headings and secondary links on navy |
| `#0f3580` (Brand Navy) | `#e3f1f3` (Soft Teal Wash) | 9.85:1 (AAA) | Section accents and stray-dog notice links |
| `#172742` (Body Ink) | `#faf7f2` (Daylight) | 14.01:1 (AAA) | Body copy on light daylight bands |
| `#172742` (Body Ink) | `#ffffff` (White) | 14.90:1 (AAA) | Lifeline cards, clinic strip, and Jake's Fund card |
| `#3c4e6b` (Muted Ink) | `#ffffff` (White) | 8.40:1 (AAA) | Secondary descriptions and photo captions |
| `#ffffff` | `#0a2252` (Deep Shelter Navy) | 15.40:1 (AAA) | Footer base and preview notice |

## Layout

1. **Header and navy mobile phone dock:** A 6 px deep red top stripe echoes the vineyard shade sails above a clean white header with the wordmark, `Adopt`, `Get help`, `Pack Walks`, and one solid Brand Navy `Donate` button. On phones, a compact top bar with a keyboard-accessible `Menu` drawer pairs with a fixed deep navy bottom dock holding white `Adopt` and crisp white/red `Donate`.
2. **Full-bleed panorama + deep red poster hero:** At 1440 px, the Grand Valley vineyard adoption booth with red shade sails, mesas, staff, and branded clinic van stretches edge to edge above a full-width deep red (`#a02f36`) canopy holding the headline, hours, `See available pets`, and `Get help for your pet`. At 390 px, the unobstructed panorama sits on top and the solid red block sits cleanly below, keeping all copy off photos and faces.
3. **Keep your pet at home (asymmetric lifeline showcase on soft teal wash):** A solid navy feature block topped with Amber Dawson and Big Rufus sits beside a two-tier support layout: two urgent red-accented lifelines (`Pet Pantry` and `Crisis Boarding`), a compact three-part preventive clinic bar (`Low-Cost Vaccines`, `Spay/Neuter Help`, and `Behavior Counseling`), and the Mesa County Animal Services stray dog notice (`970-242-6707`).
4. **From a 1963 chicken coop to today's campus (navy timeline band):** Opens with the real 362 28 Road entrance photo above a scroll-drawn teal timeline highlighting `1963`, `Every year`, and `In 2025` (with exact numbers from the brief inline, never as a stat strip).
5. **At the shelter and out on the trail:** Pairs Tuesday to Sunday adoption hours, fee package details, and CEO Zebulon Miracle's quote (`Sábados en Español`) with Caitlyn Murphy and Spoinkey, followed by Monday Pop-Up Pack Walks in Fruita, Palisade, and Grand Junction alongside candid summer kiddie-pool and golden-hour concert photography.
6. **Jake's Fund and kitten season:** A golden-hour sunset pond photograph beside a deep-red-capped white giving card with a newborn bottle-baby kitten inset (`close to $1,000` per litter), primary `Give a gift` button, Jake's Fund link, and wish list link.
7. **Visit strip and footer:** A practical four-column Grand Junction and Delta County visit strip sits over a compact deep navy footer with the required quiet preview notice linking to `https://elf.rolln.ai/`.

## Motion and reduced motion

All motion is pure CSS (`animation-timeline: view()`), gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with `animation-timeline` declared separately after every `animation` shorthand:

- **1963-to-2025 timeline draw:** The soft teal progress bar (`timeline-fill`) draws horizontally across the navy history band (`scaleX(0)` to `scaleX(1)`) as the section enters view.
- **Horizon elevation settle:** The wide 362 28 Road entrance and sunset pond photographs glide gently upward from a slight inset scale (`translateY(28px) scale(0.96)`) into full focus.
- **Valley trail stagger:** The three historical milestones and the two outdoor community photographs (`valley-kiddie-pool.webp` and `valley-concert-collie.webp`) rise into position at stepped offsets (`34px` and `54px`), echoing stepping out onto the trail.

With `prefers-reduced-motion: reduce` or in browsers without scroll-driven animations, all elements render immediately in their final, full-opacity static layout.

## Inner pages direction

- **Adopt (`/adopt/`):** Keep the red poster header rhythm, separate Grand Junction shelter, foster, and J&M Aquatics locations clearly above the Shelterluv embed, present dog and cat fee tables with the 50% second-kitten discount, and call out Pets for Patriots and the leash/carrier reminder.
- **Get help (`/programs/` and program pages):** Mirror the two-tier urgent lifelines (Pet Pantry, Crisis Boarding) plus preventive clinic strip (Vaccines via ClinicHQ, Spay/Neuter vouchers, Behavior Counseling at `/programs/behavior/`), state plainly that Homeward Hounds is paused, and keep the Mesa County Animal Services stray dog phone number prominent.
- **Volunteer and foster (`/volunteer/`, `/foster/`, `/packwalk/`):** Lead with outdoor valley photos (kiddie pool, concert, Leonard with Jack), list the weekly Monday Pack Walk locations, clearly present the four volunteer onboarding steps with headings, include Junior Volunteers (12 to 15 with chaperone) and the Hiking Program, and link Better Impact directly.
- **Donate (`/donate/`):** Lead with the golden-hour card layout and gift framing, embed the Neon CRM form alongside Jake's Fund, bottle-baby kitten season costs, check mailing address (`PO Box 4040, Grand Junction, CO 81502`), corporate support, Legacy Circle, and corrected Smart Giving and wish list links.

## Photos used

All photographs are local WebP copies from `sites/roicehurst/docs/photos/` (none reuse Leigh Ashman and Rune):

- `hero-vineyard-valley.webp` (`corporate-vineyard-adoption-event-booth.jpg`): Full-bleed hero panorama under red shade sails in the Grand Valley.
- `programs-amber-rufus.webp` (`staff-amber-dawson-and-big-rufus.jpg`): Amber Dawson and Big Rufus in the yard for the Animal Resource Center feature block.
- `campus-front-door.webp` (`campus-shelter-front-entrance.jpg`): Front entrance and red sign at 362 28 Road for the 1963-to-today band.
- `adopt-caitlyn-spoinkey.webp` (`staff-caitlyn-murphy-and-spoinkey.jpg`): Caitlyn Murphy, RVT, holding Spoinkey in the Adopt block.
- `valley-kiddie-pool.webp` (`volunteer-girl-and-dog-at-kiddie-pool.jpg`): Young volunteer with a black shelter dog in a blue kiddie pool.
- `valley-concert-collie.webp` (`corporate-concert-crowd-with-border-collie.jpeg`): Golden-hour outdoor benefit concert with a border collie.
- `give-sunset-pond.webp` (`legacy-white-dog-at-sunset-pond.jpg`): Small white dog in a red harness beside a sunset pond for Jake's Fund giving.
- `give-kitten-hands.webp` (`donate-newborn-kitten-in-gloved-hands.jpg`): Newborn tabby kitten cradled in gloved hands for the bottle-baby kitten callout.
- Brand marks: `rh-wordmark.png`, `rh-face-logo.png`, and `favicon.png` from `docs/photos/brand/`.

## Judgment calls and suggested edits to org copy

- **Headline wording:** Set Option 2 from `brief.md` section 1 from `"Help pets..."` onward (`"Help pets stay happy, healthy, and united with the families who love them."`), as permitted in the brief, so the first screen states what Roice-Hurst does immediately.
- **Consistent hours and active links:** Standardizes shelter hours to Tuesday to Sunday, 12 to 4 p.m. (closed Mondays), omits paused Homeward Hounds from active homepage programs, and links Behavior Counseling to its working `/programs/behavior/` page rather than the live homepage's 404 link.
- **Gift framing:** Uses `Donate` in the header and mobile dock for instant navigation clarity while using `Give a gift` on the primary giving CTA to follow science-led gift framing.
- **Typos noted for a full rebuild:** `"initatives"`, `"approprate"`, `"neighboorhood"`, and `"Don't's"` from the brief remain flagged for suggested edits during handoff.
