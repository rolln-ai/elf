# And Otherwise

A homepage concept for the Picketwire Players (La Junta, Colorado) by Claude Opus 5.6, for Elf Days, Day 28.

## The big idea

The 1968 bylaw invites people to "produce, direct, act and otherwise participate," and the best word in it is "otherwise": it covers sewing, hanging lights, playing piano, buying a seat, and giving $20. So the page prints that half of the sentence in Picketwire red, hands the red straight to the three things a visitor can do, and later turns the rehearsal room around until you are standing on the stage.

## How the three tasks work

The first screen is the headline, the plain line, and one band of three rows. Each row reads left to right: a name in red, one sentence, one action. The whole row is the click target, and it fills solid red on hover.

| Row | Sentence | Action |
| --- | --- | --- |
| See a show | $18, online or by phone, and the 2027 season is still to be announced | Tickets → `/tickets/` |
| Get involved | On stage or behind it, no experience needed, call or show up at an audition | Join in → `/get-involved/` |
| Become a Patron | A yearly gift from $20 keeps the theatre open | Give → `/donate/` |

"Join in" is the one solid button in the band, because it is open today and is what the headline asks. Donate is the solid button in the header. Tickets stays a text link here, because no show is on sale.

Lower down, the same three names return at full size in the same order, each with a sentence, a button, a text link, and the real detail: price, times, and address; the ten jobs; the five Patron levels. "Our History" then shows the full bylaw, so the headline's source is on the page.

## Type

- **Ultra** (display, assigned). A fat-face slab carries this much weight only when it is huge, so it is used for the headline, section names, the "$18", job names, and level names, and never for a sentence. Its slabs also echo the blocky slab lettering over Picketwire's own front door. The smallest use is the row names on phones, at 24 px.
- **Libre Franklin** (text). American jobbing printers set fat faces and gothics side by side, so the two belong together, and Franklin's plain, sturdy shapes hold up at weights 500 to 800 beside Ultra. Body text is 18 px on phones and 20 px on desktop, with 19 px in the choice rows and show details, and captions are 17 px.
- Each headline line is sized from Ultra's measured advance widths, so both lines end on the same right edge without JavaScript. `min(…cqw, …vh)` adds the height rule. Desktop breaks into two lines, 600 to 999 px into three that grow as they go, and phones into four at one size.
- Both fonts are self-hosted in `assets/fonts/` (Latin subset, 45 KB together). Both come from Google Fonts: Ultra under the Apache License, and Libre Franklin under the SIL Open Font License.

## Palette

| Token | Hex | Role |
| --- | --- | --- |
| `--paper` | `#F7F1E8` | First screen and Patron ground |
| `--black` | `#141213` | Text, thick rules, event bar, footer |
| `--red` | `#840000` | "and otherwise participate", choice names, buttons, Get involved ground |
| `--scrim` | `#8FB5A3` | The one accent, from the lit painted backdrop in the lead photo. See a show ground |
| `--maple` | `#D9B48F` | Our History ground, every second job on red |
| `--white` | `#FFFFFF` | Text on red and black |

Checked contrast:

| Pair | Ratio |
| --- | --- |
| Black on paper | 16.61:1 |
| Red on paper | 9.44:1 |
| White on red | 10.60:1 |
| Black on scrim | 8.27:1 |
| Red button edge on scrim | 4.70:1 |
| Maple on red | 5.49:1 |
| Black on maple | 9.66:1 |
| Red on maple | 5.49:1 |
| White on black | 18.66:1 |

There is no red on black anywhere.

## Layout and grid

One container (1320 px at most) and 12 columns. The choice rows split 5, 5, and 2; See a show 8 and 4; Get involved 6 and 6; Patron 7 and 5; History 5 and 7. Only two things leave the container, both of them lines of people: the lead photo and the six portraits. Corners are square throughout. Sections stack to one column below 1100 px (Get involved below 900 px).

## Motion

One scroll-driven motion, in CSS only. Beside the job list, a photo of a rehearsal seen from the red seats turns around as you read, and its other side is the same room seen from the stage: four people with scripts, facing the empty house. The panel stays pinned beside the list on wide screens and turns as it crosses the screen on narrow ones. The text never moves. The panel shrinks slightly mid-turn so it never covers its caption.

It sits behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. Otherwise both photos show in full, one above the other, which is the version in the full-page screenshots. JavaScript does one job: it hides the Annual Meeting & Mickie Awards after January 30, 2027.

## Inner pages

- **Season and productions:** the same rows, with one show per row: its name in Ultra, dates and price, and one action. Each production page leads with a full-width photo, then dates, tickets, cast, and crew. Before a season is announced, the page says so and offers gift certificates and email news.
- **Archive since 1968:** show titles as a wall of type in alternating colors, like the job list, grouped by year and searchable.
- **Auditions and Get Involved:** each job becomes a row with what it involves and how to start. Audition dates sit at the top when there are any.
- **Become a Patron:** the five levels as rows, then checks by mail, memorials, and clothing or prop donations.
- **Costume Shop:** large photos of the stock, how to rent, and the phone number.
- **Seating chart and FAQ:** a plain accessible chart, with the four wheelchair spaces and the no-elevator note first, then questions as headings.
- **Education:** current classes only, with past ones in the archive.
- **Our History and the founder:** the bylaw, the building's story, and Mickie Miller-Knight's page in Picketwire's own words.
- **Mickie Awards, news, and contact:** winners by year in rows, posts with one photo and one action each, and contact with phone, address, and box office hours first.

## Photos used

| File | Where |
| --- | --- |
| `stage-three-holding-hands-ensemble` | Lead photo (top 6 percent trimmed, with a tighter phone crop) |
| `stage-ballroom-teal-gown` | See a show |
| `rehearsal-from-the-balcony-square`, `rehearsal-facing-red-seats` | The turning room |
| `portrait-leather-chair-01`, `-09`, `-13`, `-11`, `-04`, `-03` | Cast and crew line |
| `orchestra-pit-two-pianists` | Become a Patron |
| `building-front` | Our History |
| `brand/picketwire-badge` | Header |

No one is named or given a role. None is shown larger than 1.25 times its own size at the widths in the brief.

## Judgment calls

- "Get involved" is used for the second choice instead of "Get on stage, or behind it". It matches the header and Picketwire's own page name, and its sentence opens with "On stage or behind it."
- "One room" in the rehearsal caption rests on the photo inventory and the matching red seats and stage. Picketwire should confirm it.
- The show times are labeled "In 2026" because 2027 times are not announced.
- The ten jobs keep Picketwire's wording and commas, so they have no Oxford comma. The headline and bylaw keep theirs too.
- The choice names and the section names match on purpose, so a visitor who scrolls finds the same three things.

## Suggested edits for Picketwire

Nothing here was fixed silently, and none of these errors appears on the page.

- The nonprofit status is written "501(3)(c)", "501(c)3", and "501c3" on different pages.
- The box office opens "one week before" (FAQ) or "two weeks before" (Box Office Hours) opening night, so the page leaves the hours out.
- "40-year-old old structure" on the History page repeats a word.
- The site uses both "theatre" and "theater".
- Production and performance counts differ between pages, so none is used here.

## Screenshots

From the repo root: `node sites/picketwire/concepts/opus/screens/shoot.mjs`. Add `--check` for extra widths, overflow and tap-target checks, and mid-turn frames in `/tmp/pw-opus`.
