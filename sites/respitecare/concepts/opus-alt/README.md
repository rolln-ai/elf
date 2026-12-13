# Painted Edges (opus-alt, Claude Opus 5.5)

Respite Care's own site already joins its sections with white brush-stroke edges, and its photos are full of kids in motion. This concept lets the widest, liveliest photos run full bleed from edge to edge, never cut into shapes, and joins every section to the next with a hand-painted brush edge in the brand's colors that paints itself across the page in one pass as you scroll.

This is the second-round alternative. The first five concepts all opened on "Specialized care for children with developmental disabilities" in a left-text, right-photo split hero with the photo cut into a stone, heart, egg, or arch. This one has no split hero, no shaped photos, and no stone metaphor.

## First screen

- **Desktop:** the bowling-pins photo (a boy laughing on the gym floor among bright pins) runs the full width under the header. Below it, a solid crimson band whose painted top edge cuts up into the photo, across the floor and pins only, never a face. The headline sits on that band: "Respite Care gives **THE GIFT OF TIME** to families." (brief section 2, option 3, the Opportunity pillar). Beside it, option 2 as the subhead: "A home away from home for children with developmental disabilities that allows parents the opportunity to rest and rejuvenate." Then "Start as a new family" and "Call (970) 207-9435". It all fits in 1440 × 900.
- **Phone:** the same photo first (cropped to keep the boy's face), then the copy on solid crimson below it, with the button and the phone link inside the first screen. No text ever sits on a photo.

Why the bowling photo and not `girl-smiling-hands.jpg`: it is the widest, loudest shot the org owns (2000 × 946), it shows a kid having fun rather than posing, and it is not what the current site or the first five concepts lead with.

## Type

- **Montserrat** (Google Fonts), the brand's own display face, in its signature light-and-bold-caps play at a big scale: light 300 lead-ins ("Respite Care gives," "Open," "Become a," "Opening doors for") and 800 caps for the payload ("THE GIFT OF TIME," "24 HOURS, 7 DAYS A WEEK," "RESPITE CARE VOLUNTEER," "ENRICHMENT"). Three of those headings are the org's own: "Opening Doors for ENRICHMENT" (home slide) and "Become a RESPITE CARE VOLUNTEER" (`/volunteer`).
- **Noto Serif** for body text. It is the body face on the live site, so the serif voice stays familiar to families, and it carries some of the logo's roman-serif feeling. The logo itself appears as the org's PNG (header in color, footer in white), never restyled.
- Buttons are Montserrat 800 caps on a slightly hand-cut shape, like a swatch of paint.

## Palette: role tokens (one color, one job)

| Token | Hex | Job |
| --- | --- | --- |
| `--paint` | `#AA384C` crimson | The paint that leads: hero and Donate bands, primary buttons on white |
| `--paper` | `#FFFFFF` white | Ground, text on crimson and teal-navy, buttons on dark bands |
| `--ink` | `#1D495B` teal-navy | All text on light grounds, the Enrichment band, the footer |
| `--relief` | `#D1E6D5` mint | The Volunteer band, as relief, and nothing else |

Slate blue `#7B92AC` is not used: white on it is only 3.2:1 and the page didn't need a fifth color.

Contrast pairs the CSS uses (computed with the WCAG formula):

| Pair | Ratio | Where |
| --- | --- | --- |
| white on crimson | 6.21:1 | hero and Donate text, Donate header button text |
| crimson on white | 6.21:1 | white buttons on crimson bands, "Take a tour," quote attribution |
| teal-navy on white | 9.74:1 | header, Care section text |
| white on teal-navy | 9.74:1 | Enrichment band, footer, Volunteer button text |
| teal-navy on mint | 7.42:1 | Volunteer band text |
| Focus rings | 6.21 to 9.74:1 | white rings on crimson and teal-navy, teal-navy on mint, crimson on white (UI minimum 3:1) |

Nothing carries meaning by color alone. In forced-colors mode the painted edges are hidden and buttons get a system border.

## Layout and grid

One container (1312 px max plus a fluid gutter of 20 to 64 px) and one 12-column grid for every section, header, and footer. At 1440 every text block starts on column line 1 (64 px) and the second columns start on columns 7, 8, or 9 of the same grid; at 1024 and 768 the second columns move to column 8 or stack; at 390 everything is one column on the 20 px gutter. Photos are true full bleed. Each color band is sized to its content (no fixed heights), so there are no half-empty patches. Checked at 1440, 1024, 768, and 390 with no horizontal scroll.

Order: hero (bowling, crimson) → Care (white) → Horse Camp photo → Volunteer (mint) → Wilderness Camp photo → Enrichment (teal-navy) → playground tractor photo → Donate and the new home (crimson) → footer (teal-navy). Volunteer is the third block, and it's also in the header nav.

## The painted edges and the one motion

Every edge is an inline SVG brush stroke generated once from a seed (no two alike): a ragged dry-brush boundary with bristle hairs, broken drag streaks above it, and a few dry gaps in the paint. The color is always the next section's, so each band looks as if it were painted onto the photo above it. Where a face sits near an edge (the rider's helmet at Horse Camp, the volunteers' faces below her, the girl's hands in the tractor photo), the stroke thins there, like a brush lifting off the paper, so paint never lands on a face.

**The motion:** the edge where a color band meets the photo above it (Volunteer, Enrichment, and Donate) paints itself across the page from left to right, in one brush pass, as it scrolls into view. It's CSS only: a registered `--pass` percentage drives a feathered `mask-image` gradient, run on `animation-timeline: view()` from `entry 0%` to `cover 48%`. The timeline sits in its own rule after the `animation` shorthand, and no ancestor uses `overflow: hidden` (body uses `overflow-x: clip`). It's gated behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. Without either, every edge is simply fully painted, and the page is complete and static. The hero edge and the edges that point down into photos never move. That's one motion, used three times, always meaning "a new section begins."

## Inner pages

The same system: each page opens on its own widest photo, full bleed, with its title in light-and-bold caps on a band of its color, and the brush edge cut into the photo.

- **Specialized care:** white band, with hours, overnight care, the 3:1 staffing goal, training, and the sliding fee scale as plain sections, each joined by a white edge.
- **Age groups:** one photo per group with Pebbles (Caterpillars, Ladybugs, Bumblebees, and Butterflies), Rocks, and Boulders as named sections in type, not as stone shapes.
- **Activities:** Day Camp, Wilderness Camp, Field Trips, and in-house visitors, each a full-bleed photo with a teal-navy band.
- **Our home:** the aerial photo of the Timnath building, the one-story design, and the Seeds of Gratitude wall.
- **For families:** crimson band, with how to start, the intake form, the phone number, the FAQ, and the tour, as one ordered path with a heading for each step.
- **Volunteer:** mint band, with the interest form, portal, and sign-ups.
- **Donate:** crimson band, with the Bloomerang form, the tax credit, and other ways to give.
- **Tour:** a short page with the Calendly link and the lobby photo.

## Photos used

All four are the org's own, resized and saved as WebP at 1000 and 2000 px wide (the assets folder is under 1 MB, and the whole concept folder is about 7.5 MB with screenshots):

- `boy-bowling-pins.jpg`: the hero, full frame.
- `horse-camp-girl-on-horse.jpg`: cropped to the top 1150 px, which keeps the rider and the volunteers' faces and leaves out a volunteer's printed name badge.
- `wilderness-camp-helmet-wheelchair.jpg`: cropped to 2000 × 1000. The wheelchair stays in frame as an ordinary part of the day. The subject is the laugh.
- `girl-playground-tractor.jpg`: full frame.

No child or adult is named anywhere. Alt text describes what each photo shows.

## Copy, sources, and judgment calls

Every line is the org's own, shortened by cutting only:

- Headline: Opportunity pillar. Subhead: `/specialized-care`, first sentence, without "Respite Care is." The ages line is from `/contact-us`.
- Care: `/specialized-care` (hours, overnight care, staff training, sliding fee scale). "at Respite Care" is cut from the staff sentence.
- Quote: the brochure's parent line, quoted exactly and attributed "Respite Care parent," placed beside text, not beside a photo of a child.
- Volunteer: `/volunteer` ("One of the most valuable gifts you can give: YOUR TIME," and the one-on-one connection sentence without its "While staff focus on..." opening).
- Enrichment: the Enrichment pillar, and the Wilderness Camp sentence from `/activities`.
- Donate: `/donate` ($3 Million, 80%) and `/tax-credit`. New home: the `/our-mission` 2026 timeline line, with "2026" set as a label.
- Visible text is 367 words.

Suggested edits for the org (not made here): the volunteer page calls volunteers the "frosting" in quote marks. It's charming and could be a pull line on the Volunteer page. The `/donate` and Impact Report counts disagree (see brief section 4). This page uses no counts, only the budget share.

## Files

`index.html`, `styles.css`, `assets/` (four photos at two sizes, two logos, and a favicon), `concept.json`, and `screens/` (four PNGs plus `shoot.mjs`). Run `node sites/respitecare/concepts/opus-alt/screens/shoot.mjs` from the repo root. It serves the folder at a sub-path, captures the four screenshots (full pages with reduced motion), and prints the horizontal-overflow check at 1440 and 390.

The brush paths were generated once by a small seeded script and are inlined in `index.html` as static SVG. There's no build step, and the page needs no JavaScript.
