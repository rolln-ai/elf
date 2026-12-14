# Pebbles, Rocks, and Boulders (opus concept, Claude Opus 5.5)

Respite Care already sorts its kids into three groups named after stones that grow: Pebbles, Rocks, and Boulders. This concept takes that naming literally. Every photo is cut as a smooth river stone, and on the page's main section the Pebble, the Rock, and the Boulder roll in and come to rest side by side on a mint riverbank, from smallest to largest, the way a child can grow up at Respite Care from 6 weeks to 18.

Open `index.html` from any static server; every URL is relative.

## Type

- **Montserrat** (display): the brand's own heading face, used in its signature play of light mixed case and heavy caps ("Specialized care for **CHILDREN WITH DEVELOPMENTAL DISABILITIES**", "Become a **RESPITE CARE VOLUNTEER**"). Kept rather than swapped because the light-and-bold caps play is the most recognizable thing on the current site after the logo.
- **Sorts Mill Goudy** (the roman voice): an open-source Goudy Old Style revival, the closest free match to the classic roman serif in the "Respite Care" wordmark. It carries the philosophy line ("a child first"), the group names, and the parent's words, the places where the org speaks most personally.
- **Mulish** (body): a plain, open sans with a geometric skeleton like Montserrat's but narrower and calmer at 17 to 18 px, so paragraphs read easily without competing with the heavy caps. The current site sets body copy in Noto Serif; with Goudy already holding the serif role, a third serif would blur the hierarchy.
- Loaded from Google Fonts with `display=swap`.

## Palette: role tokens

| Token | Hex | One job |
| --- | --- | --- |
| `--ink` | `#1D495B` | headings and text on light grounds; the deep ground (Volunteer, Enrichment, footer) |
| `--text` | `#5C615E` | body copy on white and mint |
| `--paper` | `#FFFFFF` | main ground; text on ink and on heart |
| `--meadow` | `#D1E6D5` | the hero and the riverbank; text and buttons on ink |
| `--heart` | `#AA384C` | giving only: the Donate button and the Give section |
| `--stone` | `#7B92AC` | non-text only: the ground line under each stone on phones, and stone fill before a photo loads |

Crimson is never used for anything but giving, so the eye learns that red means Donate. Slate blue carries no text at all (white on it is 3.2:1).

### Contrast pairs used (WCAG 2.x ratios, checked with the relative luminance formula)

| Foreground | Background | Ratio | Where |
| --- | --- | --- | --- |
| ink `#1D495B` | white | 9.74 | headings, header links, focus ring |
| ink `#1D495B` | mint `#D1E6D5` | 7.42 | hero headline, lede, phone link, group text, mint buttons |
| text `#5C615E` | white | 6.31 | body copy |
| text `#5C615E` | mint `#D1E6D5` | 4.81 | group descriptions on the riverbank |
| white | ink `#1D495B` | 9.74 | Volunteer, Enrichment, footer text, ink buttons |
| mint `#D1E6D5` | ink `#1D495B` | 7.42 | footer links, mint buttons on ink |
| white | heart `#AA384C` | 6.21 | Donate button, Give section text |
| heart `#AA384C` | white | 6.21 | the white Donate button inside Give |
| slate `#7B92AC` | white | 3.21 | ground line (non-text UI only, needs 3:1) |

Focus rings: 3 px ink on light grounds, 3 px white on ink and heart (9.74 and 6.21). A `forced-colors` block gives buttons and stones visible borders.

## Layout and grid

One container (`min(100% - 2 × margin, 1312px)`, margin 20 to 64 px) and one twelve-column grid (gutter 16 to 24 px) for every section at every width. Checked left and right edges at 1440, 1024, 768, and 390: every text block, stone, and band starts and ends on the same column lines (for example at 1024 every left edge is 46 px, and the right-hand blocks start at 521 or 600). The only full-bleed elements are section grounds and the Horse Camp photo, which run edge to edge on purpose.

1. **Header**: logo, the phone number (desktop), "For families" as a text link, and Donate as the one solid button. On a 390 px phone the header keeps logo, For families, and Donate, so a parent who just learned their child qualifies is one tap from the intake page, and the hero's second line is the phone number as a `tel:` link.
2. **Hero** on mint: the headline, option 1 from the brief, in the brand's light-and-bold play, with a boulder (a boy laughing in a bounce house) and a pebble (a staff member and a girl, cheek to cheek) resting together. A child first, then the embrace. On phones the stones come first and the copy sits below on solid mint; no text ever touches a photo.
3. **The gift of time** (white): their Opportunity pillar, the hours, overnights, and sliding fee, with "How our care works" and the FAQ.
4. **Volunteer** (ink), third on the page as asked.
5. **Pebbles, Rocks, and Boulders**: the philosophy line in large Goudy, then the three stones growing in size (3, 4, and 5 columns wide) sitting on one ground line, with each group's name and the org's own description below on the mint riverbank. The stones differ in width and height on purpose, so this is not a row of equal cards. On phones the stones stack, growing from 7 to 9 to 12 columns, each on its own slate ground line.
6. **Enrichment**: the Horse Camp photo full bleed, then their "Opening doors for ENRICHMENT" line on ink.
7. **Our home**: the Timnath building from the air in a wide, flat stone, then the move, the capacity, and the one-story design, with "Take a tour" (Calendly).
8. **Give** (heart): the $3 million budget line, the 80% donor share, the 50% tax credit, and one exact parent quote from the brochure, with no photo beside it.
9. **Footer**: address, phone, family portal, FAQ, jobs, and the preview note.

Visible text is about 410 words.

Buttons are shaped like smooth pebbles (asymmetric radii), one solid button per block: Donate in the header, "Start as a new family", "How our care works", "Volunteer with us", "Meet the age groups", "See our activities", "Take a tour", and Donate in Give.

## Motion

One motion, and it is the concept: **the stones roll in.** As the Pebbles, Rocks, and Boulders section scrolls into view, each stone rolls in from the right along the ground and comes to rest. The stone's outline turns 140 degrees as it travels (and travels 122% of its own width, roughly the distance a stone that size would roll), while the photo inside turns the opposite way, so every child's face stays upright the whole time. The contact shadow slides in with it and settles. On wide screens all three share one timeline, so they never cross; on phones each rolls in as it reaches the screen.

- CSS only: `animation-timeline` with a named `view-timeline` on the row (`--bank`) or on each stone (`--stone`), set in its own declaration after the `animation` shorthand.
- Gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`. Without either, the stones simply sit on the riverbank and the page is complete.
- The section uses `overflow-x: clip` (not `hidden`), so the timeline never freezes and nothing creates horizontal scroll.

## Inner pages

The same stones, grid, and roles carry through:

- **Specialized care**: the 24/7 hours and overnight care as a short day-and-night list, staff training (the brochure's list) as plain text beside one rock-shaped staff photo, and the sliding fee and accepted funding in a mint panel sized to its content.
- **Age groups**: one long riverbank. Pebbles first, with Caterpillars, Ladybugs, Bumblebees, and Butterflies as four small pebbles, then Rocks and Boulders, each with its photo stone and full description.
- **Activities**: Day Camp, Wilderness Camp, Horse Camp, and field trips, each led by a full-bleed photo with its copy below on ink.
- **Our home**: the aerial stone, the ribbon cutting, the Seeds of Gratitude wall, and the new-home video, with "Take a tour" as the one button.
- **For families**: what care is, who qualifies (6 weeks to 18, center-based), cost, then one button to the Prospective Families form and the phone number, with the FAQ below.
- **Volunteer**: the "frosting" line, the interest form as the one button, and the portal and sign-ups as text links.
- **Donate**: the Bloomerang form first, then the tax credit, Colorado Gives, Venmo, and check details.
- **Tour**: the Calendly embed under one aerial stone.

## Photos used

All from `docs/photos/`, resized to WebP (folder total about 1 MB):

- `boy-laughing-bounce-house.jpg` (hero boulder)
- `staff-hug-girl-tablet.jpg` (hero pebble)
- `staff-boy-medal.jpg` (the gift of time)
- `volunteer-two-toddlers-slide.jpg` (Volunteer)
- `toddler-red-heart.jpg` (Pebbles), `day-camp-two-friends.jpg` (Rocks), `teens-shaving-cream.jpg` (Boulders)
- `horse-camp-girl-on-horse.jpg` (Enrichment, full bleed)
- `timnath-building-aerial.jpg` (Our home)
- Logos: `RC-Logo_Color-03.png` (header), `RC-Logo_White-02.png` (footer), `zoomed-in-logo.png` (favicon), used as is.

No child is named. Every face sits inside its stone with room around it (checked at all four widths), and no text is set over any photo.

## Judgment calls

- **Why not `girl-smiling-hands.jpg`.** The current site already leads with it, and this concept needed several photos as stones, not one full-screen portrait. The hero boulder is a laughing boy, and the pebble is a staff hug, so the first screen says "child first, held close."
- **Second header slot: "For families."** The task asks for it, and it serves the most urgent visitor (a parent who just got a diagnosis or qualification). Volunteer gets its own section third on the page.
- **Headline:** brief option 1, unchanged.
- **Hero line** joins two of their phrases ("ages 6 weeks to 18" from `/contact-us` and "a home away from home ... that allows parents the opportunity to rest and rejuvenate" from `/specialized-care`).
- **Home section** turns their timeline entry ("2026: Respite Care moved into our new building in Timnath!") into a sentence starting "In 2026," and joins it to the one-story line. No square footage, per the brief.
- **Give** says "Donations qualify for the 50% Colorado Child Care Contribution Tax Credit," shortened from `/donate`'s FAQ answer.
- **Quote:** the first sentence of the brochure's parent quote, exactly as written (including the semicolon), attributed "Respite Care parent" as the brochure does.
- **Numbers:** only the $3 million budget, the 80% donor share, and the 50% credit, all from `/donate`, set as sentences, never as a stat strip.

### Suggested edits for the org

- `/programs` gives ages for Rocks and Boulders but not for Pebbles; adding "6 weeks to 5" (if right) would let the home page say it.

## Files

- `index.html`, `styles.css`, `assets/` (photos and logos)
- `concept.json`
- `screens/desktop-first.png`, `screens/desktop-full.png`, `screens/mobile-first.png`, `screens/mobile-full.png`, and `screens/shoot.mjs` (run from the repo root: `node sites/respitecare/concepts/opus/screens/shoot.mjs`; it serves the folder at a sub-path on port 47912)
