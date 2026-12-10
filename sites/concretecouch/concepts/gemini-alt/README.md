# Open Shop (Gemini 4 Neon, Alternate Concept)

## The idea

This homepage treats Concrete Couch like an active community workshop and outdoor job site where anyone can pick up a tool and turn scrap into public art. It opens with a panoramic workshop photo bay (builders cutting plywood with a cordless jigsaw beside a smiling crew on a wooden scaffold) above a full-width lime workbench, then leads visitors straight into a tabular job board of upcoming builds, the Creative Builders Academy bus renovation, project pitches, Concrete Coyote Community Park, and giving.

## How it differs from the five first-round concepts

All five first-round concepts (`opus`, `fable`, `gpt`, `gemini`, and `muse`) converged on a mosaic-tile and grout visual metaphor, opened on a split-screen pink text panel beside a photo (four of five using `kids-tile-mosaic-under-tent-coyote.jpg`), and led with "We build community through creative projects." This alternate concept breaks every one of those patterns:

- **Different metaphor:** No mosaic, tile, grout, mortar, shard, or assembling-couch motif anywhere in the chrome or motion. The structural language comes from the workshop floor: heavy shop rules, a scroll-linked measuring tape, tabular job-board work tickets, a dark workshop bay, and real tool photography.
- **Different hero structure, photo, and color arrangement:** Instead of a 50/50 split with a hot-pink side panel, the hero stacks a full-width two-bay building photograph (`two-builders-jigsaw-outdoors.jpg` and `volunteers-on-scaffold-at-wall.jpg`) above a full-width solid lime (`#BADA55`) workbench. On phones (`390px`), the smiling scaffold crew leads first with zero text over faces, followed by the lime headline bench and a pinned bottom dock; the jigsaw bay drops cleanly below the fold via CSS grid order so no photo is hidden.
- **Different headline:** Uses Concrete Couch's mission opening clause from `brief.md` section 1 ("To work with kids and community groups to create public art.") paired with the rest of the mission below.
- **Different layout rhythm:** No rounded-card grids and no eyebrow label repeated over every section. Hot pink (`#FF89C2`) moves to the closing support band beside a real FAB LAB tool pegboard.

## Typography

- **Concrete Couch Regular** (self-hosted from `fonts/display-font.woff2` and `.ttf`): Used selectively as the org's own hand-cut stencil lettering in the header (`concretecouch.org`) and just two large poster stamps (`raw material` in lime blocks on dark charcoal, and `let's create!` in black blocks on hot pink). Every string is strictly lowercase and uses only supported characters so uppercase `C` never renders an accidental couch glyph and no fallback font leaks in.
- **Bricolage Grotesque** (700 and 800, Google Fonts): Warm, slightly quirky, high-impact display sans for `h1`, `h2`, and `h3`. It matches Concrete Couch's homemade personality while staying crisp and readable at phone widths.
- **IBM Plex Sans** (400, 500, 600, and 700, Google Fonts): Practical, legible body copy suited to a hands-on builders' workshop.
- **IBM Plex Mono** (500 and 600, Google Fonts): Used sparingly for concrete job-site metadata such as dates, times, and schedule stamps.

## Palette and WCAG AA contrast

Every color comes from Concrete Couch's own brand palette (`brief.md` section 5), paired for AAA contrast wherever text appears. White text is never placed on hot pink or lime.

| Foreground | Background | Ratio | Usage |
| --- | --- | --- | --- |
| Ink `#111111` | Cream `#FFF9F2` | 18.0:1 | Header, Job Board, Coyote Park band |
| Ink `#111111` | Butter `#FFF1CC` | 17.1:1 | Pitch a project band, Bus spec bar |
| Ink `#111111` | Lime `#BADA55` | 12.5:1 | Hero workbench, Lime CTA button, Sat date tag |
| Ink `#111111` | Hot Pink `#FF89C2` | 8.5:1 | Closing support band, Las Posadas date tag |
| Charcoal `#403E3D` | Cream `#FFF9F2` | 10.1:1 | Secondary descriptions, spec labels |
| Charcoal `#403E3D` | Butter `#FFF1CC` | 9.6:1 | Build captions |
| Cream `#FFF9F2` | Ink `#111111` | 18.0:1 | Primary buttons, Tue/Thu date tag |
| Cream `#FFF9F2` | Shop Dark `#1B1A19` | 16.2:1 | Raw Material workshop bay |
| Lime `#BADA55` | Shop Dark `#1B1A19` | 11.3:1 | Stencil stamp and focus outlines on dark ground |
| Cream `#FFF9F2` | Charcoal `#403E3D` | 10.1:1 | Footer text and links |

## Layout

- **Header and phone dock:** Desktop shows `Volunteer` (underlined text link) and `Donate` (solid black pill button) alongside concise section and program links. Below `1080px`, a keyboard-accessible `Menu` drawer holds navigation while a fixed bottom phone dock keeps `Volunteer` and `Donate` reachable at thumb height.
- **One solid button per block:** Each section carries one primary solid button plus one or two text links (`See what's on`, `Full calendar`, `Join Creative Builders Academy`, `Project planning sheet`, `Volunteer at the park`, and `Give a gift`).
- **Compact length:** Keeps visible copy around 425 words so a visitor grasps what Concrete Couch builds and how to join in within five seconds.

## Motion and reduced motion

All motion is CSS-only, gated behind `@media (prefers-reduced-motion: no-preference)` and `@supports (animation-timeline: scroll())` or `@supports (animation-timeline: view())`, with `animation-timeline` declared in its own rule after `animation` shorthand. Every section stays 100% visible (`opacity: 1`) without scroll-driven animation support so nothing ever disappears or clips.

1. **Pulling the measuring tape (`scroll(root block)`):** A ticked lime measuring-tape rule beneath the sticky header extends across the viewport as the visitor scrolls down the page.
2. **Job-board chalk rule and date-tag snap (`view()`):** A lime rule extends along the top of the Job Board and each work ticket's date tag slides flush against the left margin as it enters view.
3. **Raising the wall frame (`view()`):** Inspired by `raising-a-wall-frame.jpg`, the bus renovation and timber wall-raising frames tilt upright from a slight floor-plan angle (`rotateX(4deg)`) into plumb vertical alignment as they enter the viewport.
4. **Rocky Top stage settle (`view()`):** The full-width park stage panorama settles cleanly from `scale(1.05)` to `scale(1)` inside its clipped frame.

With `prefers-reduced-motion: reduce`, all four animations turn off and the page renders completely static and plumb.

## Inner pages

If this direction is chosen for the full build, the same workshop and job-board grammar extends cleanly to every core inner page:

- **Programs (`/programs`, `/programs/voluntopia`, `/programs/build-the-coyote`, `/creative-builders-academy`):** Filterable shop schedule grouped by weekly drop-in builds, youth and nature programs, and music/arts gatherings, with past dates hidden automatically by date.
- **Projects (`/projects`, `/project-planning-sheet`, `/sam-dunlap-wall-of-inspiration`, `/focus-on-the-creek`):** Project specs ledger paired with an embedded, accessible planning-sheet intake form and direct PDF download, plus rich case studies for completed community builds and the Public Art Archive link.
- **Calendar (`/calendar`):** Live chronological job board replacing the 18-row Wix widget, showing free vs. ticketed badges, locations (Coyote Park vs. Manitou Art Center vs. partner sites), and one-click RSVP links.
- **Volunteer (`/programs/voluntopia`, `/copy-of-volunteer`):** Consolidated volunteer hub covering Saturday Voluntopia, Tuesday/Thursday Build the Coyote, Creative Builders Academy, Couchella volunteers, teen summer internships (16+), and Artists in Residence, replacing template leftover text on `/copy-of-volunteer`.
- **Donate (`/donate`):** Clear split between direct one-time/monthly gifts and the seasonal GIVE! Pikes Peak campaign, explaining both paths without burying the homepage under a wall of funding text.
- **Concrete Coyote (`/contact` and park page):** Dawn-to-dusk park map, Rocky Top Main Stage and rental contact (`community@concretecouch.org`), Shooks Run access, and team roster.

## Photos used

All nine photos come directly from `sites/concretecouch/docs/photos/`, resized and WebP-compressed in `assets/` (total concept folder size well under 8 MB including screenshots):

1. `two-builders-jigsaw.webp` (from `two-builders-jigsaw-outdoors.jpg`): Hero desktop left bay and mobile follow-on photo.
2. `volunteers-scaffold.webp` (from `volunteers-on-scaffold-at-wall.jpg`): Hero desktop right bay and mobile lead photo (smiling builders on scaffold).
3. `school-bus-renovation.webp` (from `school-bus-renovation-lot.jpg`): Creative Builders Academy bus build for Food to Power.
4. `raising-wall-frame.webp` (from `raising-a-wall-frame.jpg`): Volunteers lifting a timber wall frame upright.
5. `kid-and-adult-drilling.webp` (from `kid-and-adult-drilling.jpg`): Boy and instructor marking and drilling at a workbench beside the FAB LAB banner.
6. `kid-wheelbarrow-coyote.webp` (from `kid-wheelbarrow-coyote-lot.jpg`): Girl with wheelbarrow and boy in ear protection at a miter saw in the Coyote lot.
7. `creek-tunnel-mural.webp` (from `creek-tunnel-mural-panels.jpg`): Focus on the Creek painted panels installed under the stone bridge.
8. `rocky-top-stage.webp` (from `rocky-top-stage-band-daytime.jpg`): Band playing Rocky Top Main Stage under the lime shade sails.
9. `tool-pegboard.webp` (from `tool-pegboard.jpg`): FAB LAB pegboard of pliers, wrenches, and screwdrivers on the hot-pink closing band.

No people are named on any photo, no Couchella watermarked photos are used, and `kids-tile-mosaic-under-tent-coyote.jpg` is omitted entirely.

## Judgment calls

- **Headline framing:** Selected the brief's second headline option ("To work with kids and community groups to create public art.") so the concept stands apart from all five first-round designs while still stating Concrete Couch's work in their own words.
- **Button language:** Used "Donate" in the header and mobile phone dock for instant clarity, and "Give a gift" in the closing hot-pink support band to apply science-led gift framing alongside the GIVE! Pikes Peak link.
- **Mobile photo ordering:** Used CSS grid ordering so the smiling scaffold crew always sits first on phones (zero text over faces) while the cordless jigsaw photo moves directly beneath the lime hero bench rather than being hidden on mobile.
- **Static full-page dock capture:** In `screens/shoot.mjs`, `mobile-first.png` captures the real fixed bottom phone dock on screen one, while `mobile-full.png` switches `.phone-dock` to static flow only for the stitched full-page shot so Chromium does not stamp the dock across the jigsaw photo at `y = 844px`.

## Suggested copy edits for the live site

Listed here rather than silently changed in quoted copy:

- Home page mission statement ends with an ellipsis ("...humanize our world…"); recommend ending with a period.
- Calendar intro writes "take a peak"; suggest "take a peek."
- Program pages write "Colorado Spring, CO" (missing the final "s") and Skill Share lists "1o:00 a.m." (letter "o" instead of zero); suggest correcting both.
- Projects page uses a spaced hyphen ("benches - pretty much anything creative"); this prototype uses a period to keep the sentence crisp without an em dash.
- Core Belief 1 on the live site joins "holds us together" and "but the places" with an em dash; if quoted on inner pages, split into two sentences.
- Sponsor alt text spells "Jospeh Henry Edmondson Foundation" and "Parnter Squares"; suggest fixing typos and removing placeholder Wix store items, generic blog posts (which list the wrong founding year 2004), and template placeholder text on `/copy-of-volunteer` and `/general-5`.
