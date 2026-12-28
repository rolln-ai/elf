# Room in the Row

A homepage concept for the Picketwire Players (La Junta, Colorado). Elf Days, Day 28, concept key `fable`, by Claude Fable 5.2.

## The big idea

Picketwire is neighbors shoulder to shoulder: ten in a cast photo, 394 in red seats, and a bylaw that asks only "willingness to work" of the next one. So the page is built from wide, low rows of Picketwire's own people, and every row keeps one solid place open, which is where the visitor's next step sits.

The idea comes from three things on their site: the lead photo (two rows of five, shoulder to shoulder), the history page ("394 red upholstered professional theater seats"), and the Get Involved page ("New faces are always welcome"). It is not a seat map and it uses no theatre props. The only things in a row are people, a place, and the building.

## How the three tasks work

**First screen.** A solid field of Picketwire red. Under the header sits a wide crop of the 2026 cast with all ten faces, then the headline at full width ("Neighbors gathering for a night of laughter and connection"), then the plain line, then the three choices as three rows on the photo's own column lines. Each row reads left to right: a name, one sentence of how it works, and one action.

| Choice | How it works (as written on the page) | Action |
| --- | --- | --- |
| See a show | $18, online or by phone. The 2027 season is still to be announced. | Tickets (the one solid button), to `/tickets/` |
| Get on stage, or behind it | No experience needed: call the box office, or show up at any audition. | Get involved, to `/get-involved/` |
| Become a Patron | A yearly gift from $20 keeps the theatre open. | Donate, to `/donate/` |

The whole row is the tap target, not only its label. The rows are checked to fit the first screen at 1440×900, 1440×1110, 1366×768, 1280×720, 1024×768, 768×1024, 750×900, and 390×844.

**Lower on the page**, four sections use the same three parts in the same order:

1. A name, set very large (Tickets, Get Involved, Become a Patron, Our History: all Picketwire's own headings).
2. A row: photos of Picketwire's people or building, and one solid place holding one sentence, one solid button, and at most one text link.
3. The detail, in rows: how a night works, the ten jobs Picketwire is always looking for, the five Levels of Patronage, and the story of the building.

The header holds the logo, "Tickets" and "Get involved" as text links, and Donate as the one solid button, all visible at 390 px with no menu.

## Type

- **Display: Krona One** (assigned). A wide, low sans with early 20th-century poster roots, the modern cousin of the Copperplate capitals on Picketwire's current site. Its width is the point: letters stand shoulder to shoulder the way the cast does, and one line of it fills a row. It is used only large: the headline, the four section names, the three choice names, and the five Patron level names. Set in sentence case, never tracked out, never for a sentence of body text.
- **Text: Familjen Grotesk** (my pick). Krona One is wide, round, and single-weight, so it needs a partner that is narrower, upright, and has real weights. Familjen Grotesk is a plain, slightly condensed grotesk with open shapes that stays readable at 18 to 20 px, carries the bold labels Krona cannot (400 to 700), and lets the display face do the shouting. Mickie Miller-Knight's note to her actors was "you have to project to the back row", and that is the test both faces were held to: body text is 18 px on phones and 20 px on desktop, and nothing on the page is small, gray, or tracked capitals.

Both load from Google Fonts with `display=swap`. No Inter, and no system-only stack.

## Palette

Only the brand palette from brief section 6. I did not add an accent: the photos bring the blue, pink, and violet stage light, and a sixth color would be a second idea.

| Role | Token | Hex | Where |
| --- | --- | --- | --- |
| First screen, Patron section, and every open place | `--red` | `#840000` | The two Ps in the logo, and close to the auditorium's seats |
| Text, rules on light grounds, and the footer | `--black` | `#141213` | Logo and stage drapes |
| Type and buttons on red, and the Patron place | `--white` | `#FFFFFF` | Logo masks |
| Tickets and Our History ground | `--paper` | `#F7F1E8` | Warm paper |
| Get Involved ground | `--maple` | `#D9B48F` | The stage floor: the section about getting on stage stands on it |

Checked WCAG contrast pairs (all AA for normal text):

| Pair | Ratio | Used for |
| --- | --- | --- |
| White on red | 10.60:1 | First screen, Patron section, and the red places |
| Red on white | 10.60:1 | Solid buttons on red, and the Donate button in the header |
| White on red (button on white place) | 10.60:1 | Donate button in the Patron row |
| Black on white | 18.66:1 | The white place in the Patron row |
| Red on paper | 9.44:1 | Section names and fact labels |
| Black on paper | 16.61:1 | Body text |
| Red on maple | 5.49:1 | "Get Involved" (large display type) |
| Black on maple | 9.66:1 | Body text and captions on maple |
| White on black | 18.66:1 | Footer, the lead photo's caption, and button hover |

Red is never set on black. Focus rings are 3 px solid, white on red and black grounds and black on light grounds.

## Layout and grid

- One container (`min(100% - 2 × margin, 1320px)`) and one 12-column grid for every section, at every width. Margins run from 20 px (phone) to 60 px (1440).
- **The row** is the one repeated object. At 1200 px and up the open place is 3 of 12 columns with its edge on a column line and the photos take the other 9. From 900 px it is 4 columns. Below 900 px photo rows stack (photo, then the place as a bar beneath it), while the row of neighbors keeps its place beside it down to 600 px.
- The place moves along the row from section to section (right, right, left, right), the way a person can stand anywhere in a lineup. Nothing else changes.
- The first screen is a two-track grid: the photo takes whatever height the headline and the three choices leave, between a tightest crop (3.6:1 on desktop) and a loosest (2.55:1). The headline is sized by width and by viewport height (`min(100cqw / 20.7, 6.4vh, 4.25rem)`), so short laptops still show faces, headline, and all three choices. Line breaks are set by hand per width, and no heading can break inside a word.
- Photos, places, and buttons have square corners throughout. Captions sit under a row, never on a face. The one caption on a photo (the lead photo, tablet and desktop only) sits on the dark stage drapes at the top right, clear of every head.
- Below the first screen the scale stays up: section names run to 84 px, section padding to 136 px, and detail text is 20 to 23 px.

## Motion

One scroll-driven motion, invented for this page: **the line scoots over.** As the Get Involved row scrolls into view, the portraits of cast and crew stand across the full width. They then close ranks (each frame narrows, faces staying centered), and a red place opens at the end of their row with "New faces are always welcome", the button, and the phone number. It is the thing a row of neighbors does when one more person arrives.

- CSS only: a named view timeline on the row (`view-timeline-name`), `animation-timeline` in its own declaration after the `animation` shorthand, range `entry 45%` to `contain 40%`, so it finishes while the row is still in the middle of the screen.
- Text never moves. The words in the place fade in during the last third, after the place has opened, and stay put.
- Gated behind `@supports (animation-timeline: view())`, `prefers-reduced-motion: no-preference`, and 600 px and up. Everywhere else (reduced motion, browsers without scroll timelines, and phones) the row is simply drawn in its final state, place open. Ancestors use `overflow: clip`.
- Nothing animates on the first screen, so nothing can be caught mid-state on load at 1440×900 or 1440×1110. Mid-scroll states were shot at 15%, 50%, and 100% (`shoot.mjs --review <dir>`): every in-between state is a row of faces and a narrower red place.
- Hover: the arrow on a text link moves 4 px, and buttons invert to black.

I chose one motion over two. A second one would have had to be invented for its own sake.

## Inner pages

Every inner page keeps the home page's container, 12-column grid, type scale, and the row (photos plus one open place with one sentence and one action), then its detail in rows.

- **Season:** the season name very large, then one row per production (spring, summer, fall, winter) with its photo, dates, and a Tickets place. While a slot is unannounced the row says so in plain words, as the home page does.
- **A page per production:** a wide cast or stage photo, the place with dates, price, and Tickets, then the cast and crew as a lineup of names (and portraits where Picketwire has them), and the director's note.
- **Archive of shows since 1968:** decade names set large, productions as plain rows (year, title, and season), each linking to its page where one exists. Numbers stay inside sentences with their date ("169 productions since 1968 ... up to December of 2023").
- **Auditions:** the next audition as the open place (date, time, place, and what to bring), and "just show up" above the fold. Past calls below as rows.
- **Get Involved:** the home section grown up: the lineup, the ten jobs each with one sentence and who to call, committees, and the board.
- **Become a Patron:** the five levels as rows with the Donate place beside them, how to mail a check, and this year's Patrons listed by level.
- **Costume Shop:** a row of costume photos with a "Rent a costume" place (the phone number), then what is in the half-block-long costume house and what donations are welcome.
- **Seating chart and FAQ:** the seating chart as a real, labeled chart with the four wheelchair seats marked, and the box office policies as question rows.
- **Education, Our History and the founder, and the Mickie Awards:** each a name, a row, and prose at the home page's text size, with a measure of 60 to 75 characters.
- **News:** posts as rows (date, headline, and one line), newest first, with the email sign-up as the open place.
- **Contact:** address, phone, email, and box office hours as rows, and a map link.

## Photos used

All from `sites/picketwire/docs/photos/`, re-cut to WebP in `assets/` (1.3 MB for the whole folder without screenshots). Nothing is upscaled past its source size in CSS pixels.

| File | Where | Note |
| --- | --- | --- |
| `cast-pirates-and-passengers-group.jpg` | Lead photo | Lost in the Bermuda Triangle, 2026. Wide crop with all ten faces, and a separate, taller crop for phones |
| `stage-three-dancers-blue-light.jpg` | Tickets row | Footloose, July 2026. Shown at 1,008 CSS px at most (source is 1,080) |
| `portrait-leather-chair-01`, `-09`, `-07`, `-13`, `-10`, `-12` | Get Involved row | Cast and crew, September 2026. Captioned only as that. No names, no roles. Cropped above the hem so half-read shirt lettering stays out |
| `rehearsal-facing-red-seats.jpg` | Get Involved detail | Four people on stage facing the red seats |
| `orchestra-pit-two-pianists.jpg` | Become a Patron row | Not captioned, and not described as Patrons |
| `building-front.jpg`, `auditorium-from-balcony-trusses.jpg` | Our History row | Shown at 560 and 448 CSS px at most (sources are 960 and 800) |
| `brand/picketwire-badge.png` | Header and footer | 48 px and 76 px, whole, on a white disc |

No other key's lead photo is used anywhere on the page. I zoomed in on every photo for names on signs, tags, and sheets and found none.

## Judgment calls

- **The Tickets button leads to an empty ticket page today.** The brief asks for that action, so "The 2027 season is still to be announced" sits beside it on the first screen and again in the Tickets row, with gift certificates as the second action.
- **Show nights are labeled "In 2026"** because the 2027 pattern is not published.
- **The jobs list is reworded** in sentence case with Oxford commas ("Costume coordinators, tailors, and sewers"). Picketwire's list uses title case and no serial comma. The heading above it, "Previous theater experience not required", is theirs as written, including "theater".
- **The building story is paraphrased** rather than quoted in full, so the "40-year-old old structure" typo is not shown. The one direct quote ("was ceremoniously burned, on stage, in December 1986.") is verbatim.
- **The Annual Meeting & Mickie Awards line** (January 30, 2027 at 6:00 PM) is the only dated event. `main.js` hides it after 11:00 PM Mountain time that night.
- **The header and every action link go straight to picketwireplayers.org**, as the brief sets out. In the built site they would go to the new inner pages.
- **The logo sits on a small white disc.** Its red and black ring disappears on a red or black ground, and the brief says not to redraw it.
- **On phones** the lead photo runs edge to edge, its caption is hidden (the alt text carries the show and year), the row of neighbors shows three portraits, and nothing moves.
- **"Donate", not "Give a gift".** The science-led brief prefers gift framing, but the header label was assigned, and the sentence beside each Donate action says "a yearly gift".
- **Visible words:** 425 (header, first screen, four sections, footer links, and the concept note; footer contact details not counted).

## Suggested edits for Picketwire (nothing was fixed silently)

- Box office opening: the FAQ says "one week before opening night", and the Box Office Hours page says two weeks. This page uses the FAQ.
- "501(3)(c)" on Get Involved, with "501(c)3" and "501c3" elsewhere, should be "501(c)(3)". Not shown on this page.
- "40-year-old old structure" on the History page.
- Production counts differ across pages (169, "over 150", and "over 483 performances"). None is shown here.
- "theatre" and "theater" are both in use. This page uses "theatre" in its own words and leaves quotes alone.

## Files

- `index.html`, `styles.css`, and `main.js`: the page. No framework and no build step, with relative URLs only and a `noindex, nofollow` robots tag.
- `assets/`: photos (WebP) and the logo.
- `concept.json`: key, model, title, and idea.
- `screens/`: `desktop-first.png`, `desktop-full.png`, `mobile-first.png`, `mobile-full.png`, and `shoot.mjs`.

To look at it: `python3 -m http.server 47291 --bind 127.0.0.1` in this folder, then open `http://127.0.0.1:47291/`.

To reshoot, from the repo root: `timeout 240 node sites/picketwire/concepts/fable/screens/shoot.mjs`
