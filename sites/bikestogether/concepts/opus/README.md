# Plus (opus, Claude Opus 5.5)

Bikes Together writes its work as sums: "Bike Shop + Learning Community + Social Change," "Learn + Repair," "Donate Bikes + Bike Items," "Classes + Events," "Staff + Board." This concept takes that plus sign and makes it the one idea on the page: the headline's pluses in hot pink, and one big slanted pink plus at every place two blocks meet, drawing itself as you scroll, so the home page reads as one long sum of the shop, the classes, the new hub, and the people who give to it.

Open `index.html` from any static server (all URLs are relative). Screenshots are in `screens/`.

## Why this idea, and why it isn't one of the obvious ones

- The plus is the org's own character. It's in the tagline under their logo on the home page and /about, in most of their section names, and in their menu ("CLASSES + EVENTS," "MOVE + CAMPAIGN," "STAFF + BOARD"). It says what they do: a person plus a mechanic, a donated bike plus a rebuild, a donor's dollar plus "$2 of internally-generated revenue."
- It avoids the brief's list. No wheels, gears, or chainrings turn; nothing rides across the page; there's no route from Osage to Holden, no countdown, no garage doors, no sunburst, no tags, no pegboard, and no stats wall. The headline's three parts are not turned into three chapters or three cards: the pluses join six blocks with different content (Learn + Repair, Get a bike, Classes + Events, the Sun Valley hub, Donate Bikes + Bike Items, and the footer).
- It isn't an earlier day's device. It isn't a seam, slash, or pair (Days 9 and 14), a burst (Day 17), or a ledger rule (Day 20). The plus sits over the edge where two color fields meet, at the first column line, in the bands' padding, so it never covers text or a face.
- Brand graphics: I used none of the three wavy lines, triangles, or confetti. The plus is the tagline's own character, set in the display face and drawn as two bars, not a clip-art graphic. Their halftone plus-dot pattern is the nearest brand motif; I left the file out so the page has one plus, at scale, not a texture.

## Type

- **Display: Barlow Condensed Black Italic 900** (assigned), self-hosted from Google Fonts (SIL OFL, `fonts/OFL.txt`). It stands in for Gotham XNarrow Black Italic: heavy, narrow, slanted caps, like the booklet's headlines. It sets the h1, every section head, and the plus. Buttons and nav use Barlow Condensed Bold 700 roman, so short labels read fast.
- **Text: Barlow 400 and 600.** Barlow was drawn after California's highway signs and license plates, the lettering of streets and transportation, which fits a shop whose work is "critical transportation." Pairing the condensed display with its own regular-width family gives one voice in two widths, and Barlow's open shapes stay readable at 19 to 20 px. All running text is in sentence case, not condensed caps (one of the things broken on the current site).
- Sizes: body 20 px on desktop and 19 px on phones, line height 1.55, one measure of 34em (about 65 to 70 characters). Section heads run up to 7.5rem; the h1 up to 7.75rem.

## Palette (role tokens, one job each)

| Token | Hex | Job |
| --- | --- | --- |
| `--night` | `#000000` | Ground for the first screen, Classes + Events, and the footer (assigned first-screen color) |
| `--paper` | `#FAFAF8` | Ground for reading blocks (Learn + Repair, Donate Bikes + Bike Items) |
| `--ink` | `#000000` | Text on paper, sky, sun, and pink |
| `--light` | `#FFFFFF` | Text on night |
| `--plus` | `#FF2B93` | The plus (glyph and drawn mark) and the Donate button: the "add" color |
| `--sky` | `#00B2E4` | Ground for Get a bike |
| `--sun` | `#FFF05C` | The move and the new shop: the move line on black, the Sun Valley ground |

Deep magenta isn't needed: links are underlined in the text color, so no link relies on color alone.

Contrast pairs used (WCAG 2.x ratios, computed):

| Pair | Ratio | Where |
| --- | --- | --- |
| White on black | 21.0 | Night text, outline button, footer |
| Black on paper | 20.1 | Reading blocks |
| Black on sky blue | 8.5 | Get a bike |
| Black on sun yellow | 17.9 | Sun Valley block |
| Black on hot pink | 6.0 | Donate button text |
| Sun yellow on black | 17.9 | Move line, footer reopening line |
| Hot pink on black | 6.0 | Plus glyphs in heads on night |
| Hot pink on paper | 3.34 | Plus glyph only, inside display heads of 52 px and up (large text, 3:1) |
| White on black (solid button) | 21.0 | Learn + Repair and Get a bike buttons |
| UI: pink button on black, black border on yellow | 6.0, 17.9 | Donate button edges |
| Focus ring: sun yellow on black, black on light grounds | 17.9, 8.5 and up | `:focus-visible` |

Yellow on pink and white on pink are never used. The drawn plus between bands is decorative (`aria-hidden`). A browser check walked every visible text node at 1440, 1024, 768, and 390 and found no pair under AA; forced-colors mode draws the plus in `CanvasText`.

## Layout and grid

- One grid for every block: twelve columns inside a 1360 px container, plus two outer tracks so a photo can run to the window edge from a column line. At 1440 the content edge is 64 px and the column lines used are 64, 509, 732, and 1376 (checked in the browser); at 1024, 768, and 390 everything stacks on the same 12 columns at 58, 45, and 32 px.
- From 1100 px up, text and photos sit on columns 1 to 6 and 7 to 12. Below that, blocks stack (photo, then text) so nothing is squeezed. Classes + Events uses a subgrid so each program name and its sentence share the same lines from row to row.
- First screen (1440 × 900): the h1 on columns 1 to 6, the lead photo from column 7 to the window edge, the move line at the foot of the text column. Phone (390 × 844): header with both actions, the move line, the photo with no text on it, then the h1 and lede on black.
- Bands alternate solid fields: black, paper, sky, black, sun, paper, black. The band under the dark first screen is a paper reading block that opens with its plus and generous space, not a bright photo band (Day 17).
- Visible text in the header and main is about 408 words at 1440 (the footer's contact block isn't counted).

## Top actions and the move

- **Donate** is the one solid button in the header (hot pink, black text), to the Colorado Gives page. Pink is the color of the plus, so the only filled control up top is the "add yourself" one.
- **Get or fix a bike** is the outline control beside it, on every width, jumping to Learn + Repair (pay what you can down to $0, the `tel:` link, and /services); the next block, Get a bike, links /shop and /bike-parts.
- **The move** is one plain sun-yellow line near the top: "BT is closed for moving. We plan to re-open January 20, 2027 in our new location at 2617 W Holden Pl." (the pop-up's own words), with "Move details" to /move. No banner, pop-up, or countdown.
- **Volunteer** and **Donate a bike** are text links in the header nav (desktop), in the last block, and in the footer. The Volunteer text says applications are closed until after the move, as /engage-with-us does.
- On phones and tablets the header holds only the logo and the two actions; the full link list is in the footer. A real build would add a menu button.

## Motion

One motion, tied to the idea: each band's plus draws itself as it reaches you, the crossbar first (scaleX, `entry 0%` to `cover 30%`), then the upright (scaleY, `cover 18%` to `cover 42%`). It runs on a named `view-timeline` on the mark and is CSS only, gated by `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`; `animation-timeline` is set in its own, more specific rule after the shorthand. Only the mark moves, never text or photos. With reduced motion, or in a browser without scroll timelines, every plus is simply there, fully drawn. A browser check sampled the first plus at 0, 300, and 500 px of scroll (crossbar 0 to 0.84 to 1, upright 0 to 0.30 to 1).

## Inner pages

The same grid, faces, bands, and plus joints, with each page's own name and words as heads.

- **Learn + Repair and service:** opens on paper with "Learn + Repair," the appointment rules in plain sentences, and the call link; a plus joint leads into Professional Bike Mechanic Service, with the tune-up packages as a plain table and the e-bike note. Hours come back only when the new shop posts them.
- **Get a bike:** "All our bikes start their life as a donated bicycle" on sky blue, then Professionally Refurbished Bikes and 'As-Is' Bikes as two blocks joined by a plus. The refurb product shots link to the Wix inventory; prices stay on the org's own store because "Inventory changes daily."
- **Bike parts:** a short paper page on the self-serve bins, with `customer-laughing-parts-bins.jpg`.
- **Donate a bike:** what they accept, the e-bike disclaimer with PeopleForBikes and Call2Recycle links, and drop-off details linked to /move while the shop is closed.
- **Mechanics Classes, GEM, and Bike Repair Clinics:** one page each on black, the program name in the display face, curriculum as prose, scholarships and the gift voucher link; GEM Night's when and where; clinics with Molly's email for bookings. Dated rows hide after their date.
- **Volunteer:** "Learn what you can, share what you know!" with the closed notice up top until early 2027, then what volunteers do.
- **Donate and the New Hub campaign:** sun yellow, "Help us build a community bike hub in Sun Valley," the booklet's case in sentences (4x bigger shop, Sun Valley, the 2,600 people served in 2025), the dollar match, and Steph Frances's email for major gifts. No thermometer and no donor tiers.
- **Our Story and staff:** Park Hill, the Derailer collective, La Alma / Lincoln Park, and "Next up: Sun Valley" as bands joined by pluses; staff portraits with names and pronouns as the staff page gives them.
- **Work with us** and **Contact and the new shop:** the Flex Mechanic opening and its PDF; 2617 W Holden Pl with the phone, email, the reopening date, and the Sun Valley photo at its own size.

## Photos used

All from `sites/bikestogether/docs/photos/`, resized to WebP in `assets/` (about 1.0 MB; the whole concept folder with screenshots is about 4.2 MB).

- `class-mac-teaching.jpg` (lead, assigned): first screen; 2000 px and 1000 px versions. Faces are center and right; on desktop the crop holds every face, and on phones the photo sits above the text. Name tags are visible in the photo; nobody is named in text or alt.
- `people-repairing-bike.jpg` (Learn + Repair), `two-women-thumbs-up.jpg` (Get a bike), `class-student-at-stand.jpg` (Classes + Events, 1800 px and 900 px), `sun-valley-shop.jpg` (at its own 952 px size), `mechanic-through-spokes.jpg` (Donate Bikes + Bike Items).
- Brand: `logo-wordmark-white.png` (header) and `logo-badge-white.png` (footer), trimmed.
- None of the other keys' lead photos are used anywhere on this page. The 1024 px photos never span more than six columns at 1440 (about 650 px) and are never stretched past their own width at any size.

## Judgment calls

- No quote on the home page (assigned). Alt text describes what's in each photo and never labels anyone's gender, role in a program, or name.
- "Classes + Events" is the site's own menu label, used as the head over Mechanics Classes, Gender Equity Mechanics, and Bike Repair Clinics.
- I shortened the org's words in places: the e-bike line ends at "motors" (cut "regardless of their condition or quality"), and the clinics text ends at "your local library!"
- The only date shown is the reopening line. The New Hub Club ("in 2026") is left out, as the brief asks.
- The plus glyph in heads is enlarged (1.32em) so it reads as the idea, not as punctuation; screen readers still read "Learn plus Repair."
- The newsletter link goes to the org's home page, where the form lives; no form is embedded.

## Suggested edits for Bikes Together (shown verbatim on this page)

- "Learn + Repair is open to everyone, regardless of mechanical knowledge, bike type or ability to pay." (/services) has no serial comma: "bike type, or ability to pay."
- "Stay tuned for GEM dates for 2027 at our New location at Sun Valley!" (/community-events): "new" needn't be capitalized.
- "Our 4-part Mechanic Series" (/mechanics-classes) and "4-Part Mechanics Series" (elsewhere) name the same class two ways.
- "We plan to re-open January 20, 2027 in our new location" (pop-up): add a comma after 2027; /move spells it "reopen."
- Three reopening dates: the pop-up and /move say January 20, 2027; /contact says closed through January 20; the footer says "January or February 2027" and still lists November hours at 1060 Osage.
- From the brief's list (not shown here): "'As-Is' bikes are need a little love," "90-day warrantee," "We alo have," "found it's next home," and "Priority is giving to minorities."
