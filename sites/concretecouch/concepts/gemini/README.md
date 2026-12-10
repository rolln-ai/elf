# Pressed in Place (Concrete Couch Homepage Concept)

**Concept key:** `gemini`
**Model:** Gemini 4 Neon
**Title:** Pressed in Place

## The idea

Inspired by Concrete Couch's hand-set mosaic walls, the homepage arranges candid photography of Colorado Springs neighbors building together alongside solid slabs of hot pink, lime, and butter inside deep charcoal mortar seams. As visitors scroll, photographic tiles seat into the mortar bed, a trowel bar sweeps across the park seam, and the winged couch glides across the horizon into the giving band.

## Typography

- **Brand cut-paper display:** `Concrete Couch Regular` (self-hosted from `docs/photos/brand/display-font.woff2` and `.ttf`), used strictly for the header wordmark (`concretecouch.org`) and four short display stamps (`let's create together!`, `our work`, `the coyote`, and `give a gift`). Because uppercase `C` draws the winged couch glyph and the font lacks digits and most symbols, every string set in this face is typed in lowercase and uses only supported letters plus `.`, `'`, and `!`.
- **Headlines and controls:** `Bricolage Grotesque` (weights 600, 700, and 800 via Google Fonts). "Bricolage" literally means making things out of whatever raw materials are at hand, directly echoing Concrete Couch's core belief that "Junk is just raw material waiting for an idea." Its warm, sculptural forms carry high energy without reading like a neutral editorial serif or a generic SaaS sans.
- **Body and schedule copy:** `Jost` (weights 400, 500, 600, and 700 via Google Fonts), a geometric sans closely related to the Futura LT Book already used on concretecouch.org, chosen for legibility in schedule rows, captions, and compact mobile blocks.

## Palette and contrast

All colors come directly from Concrete Couch's live brand palette, paired against ink black (`#141312`), mortar (`#1C1A19`), charcoal (`#403E3D`), and cream (`#FFF9F2`). White text is never set on hot pink or lime.

| Foreground | Background | Ratio | WCAG level | Where used |
| --- | --- | --- | --- | --- |
| `#141312` (ink) | `#FF89C2` (hot pink) | 8.6:1 | AAA | Hero copy slab, giving slab, Las Posadas date badge |
| `#141312` (ink) | `#BADA55` (lime) | 12.4:1 | AAA | Concrete Coyote Park slab, Pitch a Project tile, button hover |
| `#141312` (ink) | `#FFF9F2` (cream) | 17.8:1 | AAA | Header, What's On band, Miss June tile caption, mobile dock |
| `#141312` (ink) | `#FFF1CC` (butter) | 16.5:1 | AAA | Mosaic intro slab, project captions, Beliefs band |
| `#403E3D` (charcoal) | `#FFF9F2` (cream) | 10.1:1 | AAA | Schedule descriptions, date note |
| `#403E3D` (charcoal) | `#FFF1CC` (butter) | 9.3:1 | AAA | Pathway descriptions |
| `#FFF9F2` (cream) | `#141312` (ink) | 17.8:1 | AAA | Solid primary buttons |
| `#FFF9F2` (cream) | `#1C1A19` (mortar) | 16.6:1 | AAA | Footer body and links |
| `#BADA55` (lime) | `#1C1A19` (mortar) | 11.6:1 | AAA | Footer org title, preview link, focus rings on dark ground |
| `#FF89C2` (hot pink) | `#1C1A19` (mortar) | 8.1:1 | AAA | Footer column headings |

## Layout

- **First screen (1440x900 and 390x844):** Replaces the live site's text-heavy GIVE! appeal with a smiling group of kids and a volunteer sorting mosaic stones and tiles at Concrete Coyote. On desktop, the photo and hot-pink headline slab sit side by side inside a dark mortar frame. On phones, the photo renders first with zero text over faces, the hot-pink slab sits directly underneath, and a sticky bottom dock keeps Volunteer (text link) and Donate (solid button) reachable at all times.
- **Word count and density:** 444 rendered visible words total, making Concrete Couch's mission and top actions (See what's on, Volunteer, Pitch a project, and Donate) clear within five seconds.
- **What's On schedule ledger:** Condenses the live site's 18-row event widget into four real upcoming gatherings captured on Dec 10, 2026 (Voluntopia, Creative Builders Academy, Las Posadas, and Music Jam), paired with a Rocky Top Main Stage photo and a link to the full calendar.
- **Interlocking mosaic wall:** Asymmetric running-bond rows (`1.42fr / 0.88fr` over `0.92fr / 1.38fr`) showcase the Sam Dunlap Wall of Inspiration, Miss June's portrait tile with her handwritten words, Focus on the Creek, and a lime Pitch Us a Project tile. All rows stack cleanly into one column at 1100 px and below.
- **Concrete Coyote Park and Beliefs:** Gives the almost-8-acre park its own lime feature with address and dawn-to-dusk hours, followed by a wide frieze of the literal mosaic couch sculpture, two selected core beliefs rather than seven equal cards, and compact links to Creative Builders Academy, Summer Camp Internships, and Artist in Residency.
- **Clear giving band:** Solves the live site's unexplained split between the Wix donation form and the GIVE! Pikes Peak campaign by presenting one primary direct Donate button alongside an explicit text link and one-line explanation for the seasonal GIVE! campaign.

## Motion and reduced motion

All motion is CSS-only using `animation-timeline: view()` and `animation-timeline: scroll(root block)`, declared after each `animation` shorthand and nested inside `@media (prefers-reduced-motion: no-preference)` and `@supports (animation-timeline: view())`:

1. **Header grout progress bar:** A 4 px lime seam along the bottom edge of the sticky header tracks document scroll progress (`scroll(root block)`).
2. **Mosaic tile seating:** Each project tile gently seats from `scale(0.98)` to `scale(1)` while its inner photograph settles from `scale(1.06)` to `scale(1)` as it enters view, keeping outer mortar seams flush and opacity at 1 at all times.
3. **Trowel grout-line wipe:** The dark accent bar beneath the Concrete Coyote Park heading wipes horizontally from left to right as the park slab enters view.
4. **Cut-paper stamp press:** Display stamps in `Concrete Couch Regular` press gently into place as their sections arrive.
5. **Flying couch rail:** The winged couch SVG glides across the cream transition strip above the giving band as readers scroll into it.

With `prefers-reduced-motion: reduce` or in browsers without scroll-driven animation support, smooth scrolling is disabled and every tile, stamp, rule, and graphic renders static in its final settled state with full visibility.

## Inner pages plan

- **Programs (`/programs`):** Opens with a quick weekly rhythm strip (Tuesdays and Thursdays Build the Coyote, Tuesdays Music Jam, Wednesdays FAB LAB, Thursdays Dancelympics, Saturdays Voluntopia and Skill Share, Sundays Coyoetry), then groups programs into three plain bands (Build & Restore, Make & Learn, Music & Movement) with real park photos, times, and direct RSVP or email links.
- **Projects (`/projects`):** Features the Sam Dunlap Wall of Inspiration, Focus on the Creek, and proposed Ivywild Bear Sculpture in the same interlocking mortar layout, followed by a simple 3-step "How a project happens" guide (free initial planning meeting, community build, public installation), the interactive Project Planning Sheet form, and the Public Art Archive link.
- **Calendar (`/calendar`):** Replaces the infinite Wix list with filterable category chips (Volunteer, Build, Music & Art, Family) on cream, hiding past events automatically by date while keeping the "Most listings are free, all-ages" promise and park booking email up top.
- **Volunteer (`/programs/voluntopia` and `/volunteer`):** Brings Voluntopia, Build the Coyote, community service hours, teen internships (ages 16+), and Couchella volunteer shifts onto one clear hub with day, time, address, waiver link, and `community@concretecouch.org`.
- **Donate (`/donate`):** Presents one clear giving form (one-time, monthly, or yearly) alongside a seasonal callout explaining when to use GIVE! Pikes Peak, plus materials donation guidelines routed to `community@concretecouch.org`.
- **Concrete Coyote (`/coyote-park`):** Dedicated place guide with dawn-to-dusk hours, directions to 1100 S. Royer St., Rocky Top Main Stage booking info, Shooks Run access, and a clean map embed.

## Photos used

Every photo is resized and compressed to WebP from `sites/concretecouch/docs/photos/` (total assets folder 3.24 MB). No Couchella photos, stock templates, or AI images are used.

| Local asset | Original file in `docs/photos/` | Role |
| --- | --- | --- |
| `assets/hero-kids-mosaic.webp` | `kids-tile-mosaic-under-tent-coyote.jpg` | Hero photo tile (people and smiles first) |
| `assets/rocky-top-stage.webp` | `rocky-top-stage-band-daytime.jpg` | What's On stage photo |
| `assets/wall-of-inspiration-crew.webp` | `volunteers-and-dog-at-mosaic-wall.jpg` | Sam Dunlap Wall of Inspiration tile |
| `assets/miss-june-tile.webp` | `miss-june-portrait-tile.jpg` | Miss June portrait tile paired with her handwritten quote |
| `assets/focus-on-the-creek.webp` | `creek-tunnel-mural-panels.jpg` | Focus on the Creek mural tile |
| `assets/builders-jigsaw.webp` | `two-builders-jigsaw-outdoors.jpg` | Pitch a Project and builders tile |
| `assets/coyote-mosaic-teaching.webp` | `teacher-and-kids-at-mosaic-wall.jpg` | Concrete Coyote Park top diptych photo |
| `assets/coyote-sign-hoops.webp` | `concrete-coyote-mosaic-sign-hoops.jpg` | Concrete Coyote Park tiled sign photo |
| `assets/mosaic-couch.webp` | `mosaic-couch-sculpture.jpg` | Full-width mosaic couch frieze above Beliefs |
| `assets/scaffold-volunteers.webp` | `volunteers-on-scaffold-at-wall.jpg` | Beliefs section volunteer crew photo |
| `assets/coyote-wheelbarrow.webp` | `kid-wheelbarrow-coyote-lot.jpg` | Giving band photo tile |
| `assets/flying-couch.svg` | `brand/flying-couch.svg` | Header mark and scroll glider |

## Judgment calls and suggested edits

- **Skipping the goose cutout on the pink gradient:** The current homepage leads with the mosaic goose cutout over a hot-pink gradient, which is also the most obvious first move for a redesign. Leading instead with real smiling people sorting mosaic stones (`kids-tile-mosaic-under-tent-coyote.jpg`) honors science-led design rule 1 ("lead with people") while the solid hot-pink slab, `Concrete Couch Regular` display font, winged couch mark, and literal mosaic couch frieze preserve 100% of Concrete Couch's visual identity.
- **Two beliefs instead of seven:** Core Beliefs #3 ("Junk is just raw material waiting for an idea.") and #6 ("People who feel valued contribute more.") best capture Concrete Couch's craft and community spirit without bloating the homepage or creating a seven-card grid. The remaining five belong on an About or Values section of an inner page.
- **Donate button label vs. gift copy:** The header and mobile dock use "Donate" so donors scanning for the standard action find it immediately, while the closing band uses gift-centered framing ("give a gift" and "Your gifts fund...") drawn from their own `/donate` page.
- **Suggested copy edits for the organization (spotted in the crawl, not silently altered in quotes):**
  - Calendar intro: change "take a peak" to "take a peek."
  - Program pages: change "Colorado Spring, CO" to "Colorado Springs, CO."
  - Sustainability Skill Share: change "1o:00 a.m." to "10:00 a.m."
  - Sponsor logo alt text: change "Jospeh" to "Joseph."
  - Juneteenth page: fill in or remove the placeholder "grant from _____."
  - Core Belief #1 (if placed on an inner page): replace the em dash in the first sentence ("It's what holds us together" / "but the places where community happens are disappearing.") with a period or comma, or lead with the second sentence.
  - Retire leftover template and placeholder pages (`/general-5`, `/copy-of-volunteer`, `/inquiry-services-page`, placeholder Wix store mugs, and generic blog posts citing 2004 instead of 2003).
