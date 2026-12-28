# Set Boxes: a homepage concept for the Picketwire Players

## The big idea

In the first photo, about twenty-five young cast members stand, sit, and kneel on plain wooden set boxes, the blocks that become a staircase, a table, or a rooftop whenever the company moves them. This page is built the same way, from solid, flush blocks on the maple stage floor, so the layout itself says that Picketwire is made by neighbors who build, carry, and rearrange things together.

## How the three tasks work

The headline, the plain line, and the three choices all sit on the maple first screen, and the lead photo stands on the bottom edge of that screen at full container width.

1. **See a show.** The widest block (5 of 12 columns) names the task, says that tickets are $18 online or by phone, and says plainly that the 2027 season is still to be announced, so nobody follows a button to an empty page expecting a show. One solid red Tickets button goes to the ticket page, and one text link calls 719-384-8320. Lower down, the Tickets section adds show times, box office hours, main-floor access, and gift certificates as the useful action while nothing is on sale.
2. **Get on stage, or behind it.** The middle block (4 columns) uses Picketwire's own sentence, "Previous theater experience not required," plus the two real ways in: call the box office, or show up at any audition. Lower down, Get Involved lists the jobs Picketwire is always looking for, gives the only membership requirement ("willingness to work"), and notes that there are no dues.
3. **Become a Patron.** The narrowest block (3 columns) says that a yearly gift from $20 keeps the theatre open and links to the donate page. Lower down, the red Become a Patron section lists all five Levels of Patronage with their ranges and the drive dates.

The three blocks abut each other with no gaps, sit on one shared baseline, and differ in width, ground, and top edge color, so they read as three boxes on one floor rather than three matching cards. On phones they stack into compact full-width blocks, and the headline, the plain line, all three choices, and the faces at the top of the photo still fit the first screen.

## Type

- **Caprasimo** (Google Fonts) sets the headline and section headings at large sizes only. It is a soft, fat old-style serif in the Cooper Black family, which matches printed matter from the years Picketwire began (1968) and gives the page warmth without costume or pastiche. It never sets sentences.
- **Libre Franklin** (Google Fonts) sets all text, labels, and buttons. It is a Franklin Gothic revival, an American newspaper and poster face that stays plain and highly legible at 18 px on phones and 19 to 20 px on desktop, with generous line height. Its sturdy, workmanlike voice suits an all-volunteer company better than a neutral interface face, and it keeps task sentences easy to scan beside Caprasimo's flavor.

## Palette

Role tokens, each with one job:

| Token | Hex | Job |
| --- | --- | --- |
| `--maple` | `#D9B48F` | First-screen floor (header and hero ground) |
| `--paper` | `#F7F1E8` | Page ground and light blocks |
| `--red` | `#840000` | Primary buttons, links on light grounds, and the Patron section ground |
| `--ink` | `#141213` | Body text, headings, and rules on light grounds |
| `--charcoal` | `#3B393C` | Footer ground |
| `--teal` | `#145757` | One accent from stage light, used for the third box edge and the Mickie Awards band |
| `--white` | `#FFFFFF` | Light blocks and text on dark grounds |

Checked contrast pairs (computed from the hex values, WCAG AA needs 4.5:1 for text and 3:1 for UI):

- Ink on maple: 9.66:1. Red on maple: 5.49:1 (links and edges only, never body sentences).
- White on red: 10.60:1. Red on white: 10.60:1. Red on paper: 9.44:1.
- Ink on paper: 16.61:1. White on charcoal: 11.44:1.
- White on teal: 8.30:1. Teal on white: 8.30:1. Teal on paper: 7.39:1.

Red text never appears on black or charcoal. Buttons are solid red with white text on light grounds, and solid white with red or teal text on the red and teal grounds.

## Layout and grid

Every section shares one container (`1240px` maximum) and one 12-column grid with 24 px gutters, checked at 1440, 1280, 1024, 768, 750, and 390 px. Content pairs split 6 and 6, or 7 and 5, and stack full width below 1020 px, so no column is left half empty and no edge stair-steps. Blocks are square-cornered like set boxes, while buttons use a 12 px radius so the one action in each block stays easy to find and tap (at least 52 px tall). Display headings size with width and viewport height (`clamp()` with a `vh` term), never break inside a word, and leave room for the choices and faces on 1440 by 900 and 1280 by 720 laptops. Photos carry the page at container width, show cleanly with captions on solid ground, and never carry text over a face.

## Motion

Two small CSS scroll-driven motions, both invented for set boxes and both gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with `animation-timeline` in its own declaration after the `animation` shorthand and `overflow: clip` on photo ancestors:

1. **Boxes settle.** Each large photo eases from 1.06 scale to 1 as it enters, as if a set piece has been set down into place.
2. **Edges are laid.** The thick red box edge above each section heading grows from the left as the section arrives, like the top edge of a box being placed.

With reduced motion, or in a browser without scroll timelines, the page is fully static and complete: photos sit at natural scale and edges sit at full width. No motion moves text that someone is reading.

## What this would do on inner pages

The block system extends by giving every inner page the same parts: a Caprasimo title on a solid ground, one plain sentence, one solid action, and flush photo and text blocks on the shared grid.

- **Season page:** four flush blocks in spring, summer, fall, and winter order, each with the show name, dates, and a Tickets button, and an honest "to be announced" block while a slot is empty.
- **Page per production:** one large production photo at container width, then cast and crew names in plain columns, performance dates and times, the $18 price, and one Tickets button, with past shows keeping the photo and cast as the record.
- **Archive of shows since 1968:** year blocks in reverse order with show names only, linking to production pages where photos and casts exist, and counts stated inside sentences with their dates.
- **Auditions:** the next audition date as the first block, what to prepare in one sentence, and the box office phone as the action, hiding automatically once the date passes.
- **Get Involved:** the always-looking-for list grouped by stage, music, making, and front of house, each group ending in the same call or show-up action.
- **Become a Patron:** the five levels as full-width rows with amounts, the drive dates, the mailing address for checks, and one donate button.
- **Costume shop:** rental categories in plain rows with the phone number as the only action, since rentals start with a call.
- **Seating chart and FAQ:** the chart as a large, labeled image with a text description of sections, prices, and the four wheelchair seats, followed by box office hours, access, and policies in question blocks.
- **Education:** each offering as a block with its name, one sentence, and a call or email action, using rehearsal photos rather than stock images.
- **Our History and the founder:** building and stage photos at container width with short dated paragraphs, and a separate founder page for Mickie Miller-Knight with her story in Picketwire's words.
- **Mickie Awards:** the next ceremony date first while it is upcoming, then past years as simple name lists.
- **News:** dated posts in plain stacked blocks, newest first, with no carousel.
- **Contact:** address, mailing address, phone, and email as large tap targets, with directions as text first.

## Photos used

All photos are Picketwire's own, copied from `sites/picketwire/docs/photos/` into `assets/` as WebP at or below native size (never upscaled past display size). No one is named, no photo is cropped to a single child, and show captions give the production and year only where the inventory sources them.

- `cast-first-rehearsal-young-company.jpg` (Matilda the Musical, 2022), the assigned lead photo, as `hero-1600.webp` and `hero-900.webp`.
- `rehearsal-facing-red-seats.jpg` beside Tickets, as `rehearsal-seats-900.webp`.
- `stage-three-holding-hands-ensemble.jpg` (Les Misérables, 2014) as the full-width divider, as `ensemble-1600.webp`.
- `orchestra-pit-two-pianists.jpg` beside Get Involved, as `orchestra-1200.webp`.
- `portrait-leather-chair-01.jpg`, `portrait-leather-chair-04.jpg`, `portrait-leather-chair-07.jpg`, and `portrait-leather-chair-11.jpg` as the unnamed portrait row, at 560 px each.
- `building-front.jpg` beside Our History, as `building-900.webp`.
- `stage-ballroom-teal-gown.jpg` (2014) beside Costume Shop, as `ballroom-1200.webp`, captioned without naming a production the inventory does not confirm beyond the year and gallery.
- `brand/picketwire-badge.png` as the header logo, shown small and uncropped.

## Judgment calls and suggested edits

Judgment calls:

- Total visible homepage text is about 421 words before the footer contact block, counted from the rendered header and main content.
- The Annual Meeting and Mickie Awards band (January 30, 2027 at 6:00 PM) hides itself with a few lines of JavaScript after 7:00 PM that evening, and the page stays complete without it.
- Audience quotes from Footloose were left off the homepage to keep the word count and to avoid placing a quote beside a photo of someone who did not say it. They would suit the Tickets inner page with their credit line.
- Production counts (169 productions and related totals) were left off the homepage because the sources disagree (see below). History copy uses only the building, seats, and founder facts that agree across sources.

Suggested edits for Picketwire (never fixed silently in quotations; homepage copy avoids the disputed lines):

- The nonprofit status appears as "501(3)(c)", "501(c)3", and "501c3" in different places. One correct form, "501(c)(3)", would help donors.
- Box office opening is "one week before" opening night in the FAQ and "two weeks before" in Box Office Hours. This concept follows the FAQ wording from the shared brief.
- Production totals appear as 169 productions, "over 150", and "over 483 performances" in different places, with different dates.
- History copy includes "40-year-old old structure" and a reference to "Allen Poe", and the current Vice President appears twice in board listings.
- Typing note for this concept only: the jobs list joins two source list items per line (for example, directors and musical directors) to save space, without changing any job name beyond capitalization and joining words.
