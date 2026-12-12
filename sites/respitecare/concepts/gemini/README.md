# One Story, Every Hour (Concept: `gemini`, Gemini 4 Neon)

## The idea

"One Story, Every Hour" draws its architecture directly from two things only Respite Care owns: its brand-new 2026 Timnath home built on one story for children with mobility needs, and its 24-hour, 7-day rhythm of specialized care across Pebbles, Rocks, and Boulders. The hero leads with a real cheek-to-cheek embrace between a Child Care Specialist and a smiling child framed inside an architectural arch echoing the Timnath lobby's "Pebbles" doorway and the embracing arms of the Respite Care logo, putting people, trust, and clear parent actions first on every screen.

## Type

- **Display and UI (`Montserrat`, weights 300, 500, 600, and 700):** Keeps Respite Care's signature light-and-bold weight play ("Specialized care for **children with developmental disabilities**," "A child first, **open around the clock**") while dropping all-caps shouting so headlines stay warm, clear, and scannable.
- **Body, philosophy, and parent voice (`Source Serif 4`, optical-sized regular and italic):** Replaces Noto Serif with a sharper, warmer roman serif whose bracketed serifs and open counters echo the classic roman lettering of the Respite Care wordmark.

## Palette and contrast

Every color comes from Respite Care's own brand palette (`#1D495B`, `#AA384C`, `#D1E6D5`, and `#7B92AC`) plus warm architectural paper (`#F7F5F0`, echoing the sunlit lobby walls in Timnath) and deep teal-navy (`#143542`) for the footer base and dark hover state. Each role token has one job.

### Role tokens

| Token | Hex | Single job |
| --- | --- | --- |
| `--surface-paper` | `#F7F5F0` | Primary light page ground |
| `--surface-white` | `#FFFFFF` | Sticky header ground |
| `--surface-mint` | `#D1E6D5` | Brand mint grounds (age groups and volunteer sections) |
| `--surface-navy` | `#1D495B` | Teal-navy grounds (hero and Timnath home sections) |
| `--surface-navy-deep` | `#143542` | Footer ground and navy button hover |
| `--ink-primary` | `#1D495B` | Headings and primary links on light and mint grounds |
| `--ink-body` | `#3A4546` | Body prose on warm paper |
| `--ink-on-mint` | `#283739` | Body prose on brand mint |
| `--ink-on-navy` | `#FFFFFF` | Primary text on teal-navy grounds |
| `--ink-on-navy-soft` | `#D1E6D5` | Bold headline accents, attributions, and metadata on teal-navy grounds |
| `--action-crimson` | `#AA384C` | Primary solid CTA fill and link underline accent on light grounds |
| `--action-crimson-hover` | `#8C2B3C` | Hover state for solid crimson buttons |
| `--link-crimson-on-mint` | `#962E40` | Age-range subheads and link underlines on brand mint |
| `--accent-slate` | `#7B92AC` | Architectural arch hairline and Rocks stone silhouette only (never carries small white text) |

### Checked WCAG AA contrast pairs

| Pair | Ratio | Use |
| --- | --- | --- |
| `#FFFFFF` on `#1D495B` | 9.74:1 | Hero and New Home headlines, body, and links |
| `#D1E6D5` on `#1D495B` | 7.42:1 | Bold accent phrases, quote attribution, and impact line on navy |
| `#FFFFFF` on `#143542` | 12.98:1 | Footer links and address |
| `#D1E6D5` on `#143542` | 9.89:1 | Footer headings, phone link, and preview note |
| `#1D495B` on `#F7F5F0` | 8.94:1 | Headings and links on warm paper |
| `#3A4546` on `#F7F5F0` | 9.09:1 | Body copy on warm paper |
| `#1D495B` on `#FFFFFF` | 9.74:1 | Header navigation and "For families" link |
| `#1D495B` on `#D1E6D5` | 7.42:1 | Headings on brand mint |
| `#283739` on `#D1E6D5` | 9.43:1 | Body copy on brand mint |
| `#FFFFFF` on `#AA384C` | 6.21:1 | Primary crimson CTA buttons (Donate, Start family intake, Take a tour, Give a gift) |
| `#FFFFFF` on `#8C2B3C` | 8.31:1 | Crimson button hover state |
| `#AA384C` on `#F7F5F0` | 5.70:1 | Link hover and underline accent on warm paper |
| `#962E40` on `#D1E6D5` | 5.79:1 | Age-range labels and link accents on brand mint |
| `#7B92AC` on `#1D495B` | 3.04:1 | Non-text decorative arch hairline on teal-navy |

## Layout and grid

- **One shared container and 12-column grid:** The header, every section, and the footer sit inside `.shell` (`max-width: 1320px`, side padding `60px` on desktop, `32px` at 1024 and 768 px, and `16px` at 390 px) using `.grid-12` (`12` equal columns, `24px` gutter on desktop and `20px` on tablet). Automated checks confirm identical left and right container rails across all sections and zero horizontal overflow at `1440`, `1024`, `768`, and `390` px.
- **No card rows, no half-empty boxes:** Every section uses a distinct compositional rhythm matched to its content height: the arched split hero, the panoramic play photo above a two-column care ledger, three horizontal age-group bands for Pebbles, Rocks, and Boulders (with progressive organic stone silhouettes rather than numbered circles), an asymmetric enrichment diptych whose left and right heights align, the two-tier Timnath home and parent-voice band, and two alternating full-width split bands for Volunteer and Give a gift.
- **Phone first screen (390x844):** The sticky header keeps the logo, "For families," and the solid crimson "Donate" button visible without a menu. Below it, the arched hero photograph appears first with zero text over faces, followed immediately by the headline, "Start family intake," clickable phone link `(970) 207-9435`, and "Volunteer" on solid teal-navy.

## Motion

Two purposeful CSS-only scroll-driven motions, gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with `animation-timeline` declared in its own rule after `animation` shorthand and `overflow: clip` on ancestors so timelines never freeze:

1. **Room to Breathe (`.panoramic-wrap`):** As the full-width bowling-pins photograph enters view, its rounded frame opens gently from a 4% horizontal inset to full 12-column width while the image settles from `scale(1.05)` to `scale(1)`.
2. **Growing in Stride (`.age-photo`):** Each Pebbles, Rocks, and Boulders photograph rises gently into place (`translateY(24px)` to `0`) as visitors scroll through the age groups.

With `prefers-reduced-motion: reduce` (or browsers without CSS `view()` support), both animations are omitted completely and every photograph renders at full scale and full opacity with no blank stretches.

## How this concept extends to inner pages

- **Specialized care (`/specialized-care`):** Opens with the teal-navy split header and the 24/7 care ledger expanded into four structured bands: daily hours and school-district weather closures, overnight bedrooms and 14-day stays, Registered Nurse oversight and clinical training list, and the income-based sliding scale ($5.00 average hourly rate, CCCAP, FSSP, and Medicaid overnight rules).
- **Age groups (`/programs`):** Expands Pebbles, Rocks, and Boulders into anchored sections on brand mint and warm paper, detailing the four Pebbles rooms (Caterpillars, Ladybugs, Bumblebees, and Butterflies) and licensing structure, with one-tap navigation to intake.
- **Activities (`/activities`):** Uses the asymmetric editorial diptych rhythm for Summer Day Camp (10 weeks, 1:1 volunteers, community destinations), Horse Camp at Hearts and Horses, Wilderness Camp (ages 10 to 13, 1:1 Child Care Specialists), field trips, and Katie's Garden.
- **Our home (`/our-home`):** Leads with the Timnath aerial and Neenan Archistruction one-story story, embeds the YouTube tour video responsibly behind a click-to-load facade, highlights the Seeds of Gratitude dandelion wall, and closes with a Calendly tour link.
- **For families (`/new-families`):** Plain-language eligibility checklist (ages 6 weeks to 18, Northern Colorado, center-based care in Timnath, not in-home), direct link to the Prospective Families intake form, clickable phone `(970) 207-9435`, and links to the FAQ and Family Portal.
- **Volunteer (`/volunteer`):** Leads with the "frosting on our program" story, separates individual weekly volunteers (Bloomerang portal) from new applicants (interest form and Temporary Volunteer Form) and seasonal sign-ups (Day Camp, field trips, and garden weeding).
- **Donate (`/donatenow` and `/donate`):** Keeps the Bloomerang widget unobstructed above the fold, pairs it with the 50% Colorado Child Care Contribution Tax Credit explanation (noting stock and in-kind exclusions), Federal Tax ID `84-0840653`, Venmo `@RespiteCareInc`, Seeds of Gratitude ($1,000), and King Soopers rewards.
- **Tour (`/tour`):** Short intro with Abbi Lockner's contact (`abbi@respitecareinc.org`), Timnath address, what visitors see on a tour (single-level wings and lobby), and direct Calendly booking.

## Photos used

All 11 photographs and 3 brand marks come strictly from `sites/respitecare/docs/photos/` (no Brizy `d03-` template stock, no named children, no text over faces). Every photo is resized and compressed to WebP in `assets/` (1.93 MB total for the folder).

- `assets/staff-hug-girl-tablet.webp` (from `staff-hug-girl-tablet.jpg`): Hero arch portrait. Chosen over the current site's `girl-smiling-hands.jpg` because it shows both halves of Respite Care's promise (joyful child and trusted Child Care Specialist cheek to cheek, tablet naturally in frame) and visually mirrors the logo's embrace.
- `assets/boy-bowling-pins.webp` (from `boy-bowling-pins.jpg`): Full-width panoramic play band.
- `assets/katies-garden-group.webp` (from `katies-garden-group.jpg`): Pebbles row, showing toddlers, staff, and a child in a wheelchair under the Katie's Garden arch.
- `assets/wilderness-camp-helmet-wheelchair.webp` (from `wilderness-camp-helmet-wheelchair.jpg`): Rocks row, showing a smiling camper in a climbing helmet and wheelchair beneath pines.
- `assets/teens-shaving-cream.webp` (from `teens-shaving-cream.jpg`): Boulders row, teens and staff doing shaving-cream art together.
- `assets/horse-camp-girl-on-horse.webp` (from `horse-camp-girl-on-horse.jpg`): Primary enrichment photograph.
- `assets/girl-playground-tractor.webp` (from `girl-playground-tractor.jpg`): Secondary enrichment photograph.
- `assets/timnath-building-aerial.webp` (from `timnath-building-aerial.jpg`): New Timnath home aerial, framed cleanly on the timber gables, one-story wings, and plains.
- `assets/grand-opening-tour-lobby.webp` (from `grand-opening-tour-lobby.jpg`): Lobby tour showing the Seeds of Gratitude dandelion wall and Pebbles arch, paired beside the real parent quote so the quote is never attached to a child's portrait.
- `assets/football-volunteer-chalk.webp` (from `football-volunteer-chalk.jpg`): Volunteer split band.
- `assets/day-camp-two-friends.webp` (from `day-camp-two-friends.jpg`): Give a gift closing band.
- `assets/rc-logo-horizontal.png`, `assets/rc-logo-white.png`, and `assets/rc-mark.png`: Official logos trimmed of transparent whitespace so they align cleanly to the shared grid rail.

## Judgment calls and suggested edits for Respite Care

- **Hero photo choice:** Replaced `girl-smiling-hands.jpg` with `staff-hug-girl-tablet.jpg` so the first screen immediately communicates specialized care and warm staff trust rather than a generic child portrait, and framed it in an arch matching the Timnath building's interior doors.
- **Explicit eligibility clarity:** Added the FAQ's plain fact ("Care is at our Timnath center, not in family homes") directly in the care ledger so searching families understand center-based care right away.
- **Suggested edits to live site copy (for the org to approve during build):**
  - Reconcile conflicting annual counts across `/donate` (140 children), `/our-financials` (179 children), and the 2024-25 Impact Report (163 children, 58,032 hours, and 585 volunteers; used here).
  - Reconcile building size (`/f-a-q` still mentions the older 10,000 sq ft building; `/campaign` says 20,000 sq ft and still reads "$11.5 million" beneath "$12 Million Raised!"). Square footage was omitted on this concept.
  - Update `/specialized-care` overnight room wording ("six bedrooms... in our back wing" from the Lemay building) to match the new Timnath building, and clarify whether weeknight overnights have expanded in the new space.
  - Fix the 403 Forbidden `/our-team` link, doubled `respitecareinc.org/respitecareinc.org/` URLs, and past 2026 event links in the live navigation.
