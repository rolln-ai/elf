# The To-Go Box

Homepage concept for Manna, the Durango Soup Kitchen. Key `opus`, designed by Claude Opus 5.6.

## The big idea

In the lead photo, a white to-go box crosses the take-out window from one pair of hands to another, and that box becomes the one big shape on the page. Its lid lifts off a tray of Manna's own food just below the first screen, and the same box returns at the end, filled with what a gift does.

Manna's own words back it up: "We offer disposable to-go boxes and reuseable food trays" (`/take-out-meals`). The outline follows the box in the photo: a lid and a tray of equal size, a pressed panel, two closing tabs, and one large compartment beside two small ones. It appears twice and nowhere else.

## Type

- **Nunito, 800 and 900 (display).** Its round stroke ends echo Tondo, Manna's current body face, and the molded corners of the box. At Black weight and about 105 px on a laptop, it is friendly without looking childish.
- **Atkinson Hyperlegible Next, 400 and 700 (text).** The Braille Institute drew it for readers with low vision. Hours, addresses, and phone numbers matter most on this page, and its clearly different 1, l, 0, and O suit a place that calls itself "low barrier." The slashed zero is part of the typeface.

Body text is 20 px on desktop and 19 px on phones. The smallest text is 18 px, except the header links on phones 370 px wide or less, which are 16 px.

## Palette

| Role | Token | Hex |
| --- | --- | --- |
| First screen, both box sections, button on dark | `--orange` | `#FA9D1C` |
| Headline, primary button, Resource Center field | `--deep` | `#5E0A27` |
| Section headings on light grounds, $50 compartment | `--crimson` | `#970F3F` |
| Garden field, $100 compartment | `--olive` | `#4F5210` |
| Culinary and Backpack ground | `--cream` | `#FBF6EC` |
| Body text | `--ink` | `#1F1A17` |
| The box, header, Volunteer, footer | `--white` | `#FFFFFF` |
| Pressed line and wall of the box (decoration only) | `--mold` | `#E6D9C2` |

`--mold` is the only color outside the brief's palette. It is a darker cream and never carries text or meaning.

Contrast, calculated from the hex values:

| Pair | Ratio |
| --- | --- |
| Deep crimson on orange (headline) | 6.40:1 |
| Ink on orange (take-out line, orange button) | 8.13:1 |
| Deep crimson on white, and white on deep crimson | 13.56:1 |
| Ink on white | 17.24:1 |
| Orange on deep crimson (help list) | 6.40:1 |
| White on crimson, and crimson on white | 8.55:1 |
| Crimson on cream | 7.94:1 |
| Ink on cream | 16.00:1 |
| White on dark olive | 8.25:1 |

There is no white text on orange. Focus rings are deep crimson on light and orange grounds, and orange on dark grounds.

## Layout and grid

Every section uses one 12-column grid, 1440 px at most, with gutters of 64, 40, and 20 px. The gutters are grid tracks, so a photo can run to the screen edge while its inside edge stays on a column line.

1. **First screen:** white header, the hand-off photo edge to edge, then the headline on solid orange with the take-out hours, address, and phone. The photo takes whatever height the copy leaves, so both fit at 1440×900, 1280×720, and 390×844.
2. **The box:** Take-Out Meals, with Community Fridge, Resource Center, and Food Market hours in the lid, and food in the tray.
3. **Resource Center** on deep crimson.
4. **Culinary Program and Backpack Program** on cream, with photos running off opposite edges.
5. **Garden:** a full-width greenhouse photo above a dark olive field.
6. **Volunteer** on white, beside a photo of stacked to-go boxes.
7. **The box again:** what $250, $50, and $100 do.

Rounded corners belong to the box and the buttons. All other photos are square cut. The page has about 305 words, or about 360 with the header and footer.

## Motion

There is one motion. As the box scrolls in, its lid swings up from the hinge and lands behind the copy. The words never move, and they pass AA on both the orange field and the white lid.

It is CSS only, using a named `view()` timeline on the box, and gated behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. With reduced motion, or in a browser without scroll timelines, the box is simply open. There is no JavaScript.

## Inner pages

The box is kept for places where something is given. Other pages use the solid fields, large Nunito headings, and edge-running photos.

- **Take-Out Meals:** the open box at the top with window and fridge hours in the lid, then the pavilion and directions to the window.
- **Resource Center and Food Market:** hours first, then each kind of help as a plain, full-width row on deep crimson. Food Market limits and showers follow.
- **Community Kitchen and Backpack Program:** kitchen photos edge to edge. The Backpack Program gets the box, its compartments holding Manna's own list of what each backpack contains.
- **Culinary Program:** student photos lead on cream, then what graduates earn, and how to apply.
- **Garden:** dark olive with large garden photos. The 17-slide history becomes a readable page.
- **Housing and WAGEES:** quiet deep crimson and white, with no box. Closed programs and referral-only rules come first.
- **Volunteer:** the paused enrollment notice first, then what volunteers do, and who to contact.
- **Donate:** the gift box with all six amounts, the Donorbox form, the tax credit, and accepted items.
- **Our Story:** mission, vision, and values. The founding story is told quietly and word for word, with no motion and no box.
- **Events:** a dated list that clears itself when an event passes.
- **Contact:** phone, address, and directions to the window at headline size.

## Photos used

All are from `sites/manna/docs/photos/`: `takeout-window-handoff.jpg` (first screen), `holiday-meal-trays.jpg`, `bread-closeup.jpg`, `market-squash.jpg`, `resource-desk-help.jpg`, `culinary-students-kitchen.jpg`, `backpack-program-food.jpg`, `greenhouse-tomatoes.jpg`, and `market-holiday-volunteers.jpg`, plus `brand/manna-logo-horizontal.png`. No one is named or captioned, and no text sits on a photo.

## Judgment calls

- **The first-screen photo is a close crop on wide, short laptops.** The photo is 3:2 and the band is much wider, so the crop favors the three faces. The top of the volunteer's hair is cut, and only part of the meal shows. Tablets in portrait and phones show the whole hand-off.
- **The first-screen action is the linked take-out line,** not another button, so Donate stays the only solid button there.
- **Gift amounts:** $250 leads because hot meals are what the page is about. The $25 line is left out because of its typo (below).
- **The labyrinth photo is not used.** Manna's garden page says raised beds and a gazebo replaced the labyrinth in 2023.
- **The tax credit line is paraphrased** from the brief and the Donate page: "Gifts of $250 or more qualify for a 30% Colorado state income tax credit." Manna should confirm the wording.
- **Culinary Program text** joins two of Manna's sentences and trims the first to "A free 5-week job skills training program."
- **Food tray photo:** the file name says "holiday," but nothing in the photo is seasonal.

## Suggested edits for Manna

- Donate page: "$25 can provide a month of weekend of meals" has an extra "of."
- Take-Out Meals: "reuseable" should be "reusable."
- Footer: "501(c)3" is usually written "501(c)(3)." It is shown here as Manna writes it.
- The Resource Center phone number is different on `/housing` and `/resource-center`.

## Checks

At eleven widths from 320 to 2560 px, including 390, 768, 1024, 1280, and 1440, there was no horizontal scroll and axe-core 4.14.1 reported no violations. All visible links are at least 48 px tall. The lid was checked at six scroll positions at 1440 and 390 px. Testing was in Chromium with emulated screen sizes, not on physical phones or in Safari or Firefox.

To preview, open `index.html`. To retake the screenshots, run `timeout 180 node sites/manna/concepts/opus/screens/shoot.mjs` from the repo root.
