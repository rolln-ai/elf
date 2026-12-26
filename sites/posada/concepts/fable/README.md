# Alongside

Day 26 concept for Posada of Pueblo. Key `fable`, by Claude Fable 5.2.

Posada says it walks alongside people, and its own photographs show it: a family shoulder to shoulder in new coats, a barber beside a neighbor, a grill crew in a row, chairs lined up on a patio. So nothing on this page stands alone. Roman type is Posada and italic type is the people it walks beside, every heading stands beside its content, and the photographs close ranks as you scroll until they touch.

## Type

**DM Serif Display, Regular and Italic** (assigned). The two styles do a job each. Roman sets what Posada is and does. Italic sets who it is for, always in Posada's own words: "individuals and families" in the headline, "everyone" in the mission, "You" in "You Don't Have to Navigate This Alone", and one italic line under each program ("for families in Pueblo who have nowhere else to go"). Roman is green and italic is rust, so the pair reads as two voices on one line. DM Serif keeps the high contrast of Posada's own Playfair Display but its italic is rounder and friendlier at 30 px, which matters when the italic is carrying the people.

The headline runs at two sizes inside one `h1`. "We walk alongside" is 113 px at 1440 by 900, and the rest of Posada's sentence follows at 39 px. The big line is sized with `min(8.4vw, 12.6vh)`, so a 1280 by 720 laptop gets a smaller headline and still sees all seven faces.

**Red Hat Text** for body copy, 400, 500, and 700. Its strokes are even and its letters are open and round, which sits calmly under a serif with this much contrast. The numerals are wide and plain, and the phone number is the most important string on the page. I skipped Lato, Posada's current text face, because the Opus concept uses it at poster size. Body text is 20 px on desktop and 18 px on phones, with captions at 17 px.

Both families are self-hosted from Google Fonts files in `fonts/` (SIL Open Font License), so the page makes no outside requests.

## Palette

Posada's own colors, in solid fields with square corners. No gradients, shadows, or rounded cards.

| Role | Token | Hex |
| --- | --- | --- |
| Ground, and type on dark fields | `--cream` | `#FAF3E9` |
| Posada's voice: roman display type, rules, buttons, two fields | `--green` | `#00563F` |
| The people's voice: italic display type on cream, focus ring, one field | `--rust` | `#8B3E26` |
| Body text | `--ink` | `#3A3A3A` |
| Italic display type on green and rust | `--blush` | `#F2D2C0` |

Blush is the one color I added. It is a tint of Posada's terracotta `#C27B5D`, because terracotta itself fails as text on green (2.62) and on rust. Terracotta appears only in the logo, and slate is not used.

Contrast, measured in the browser on every text node by `tools/check.mjs`:

| Pair | Ratio | Where |
| --- | --- | --- |
| Ink on cream | 10.32 | body text |
| Green on cream | 7.93 | headline, headings, links, outline button |
| White on green | 8.74 | Donate and Call buttons |
| Rust on cream | 6.77 | italic lines, focus ring |
| Cream on green | 7.93 | mission, Get Involved, photo caption |
| Blush on green | 6.14 | "everyone" |
| Cream on rust | 6.77 | Community Events |
| Blush on rust | 5.24 | italic line under the fair's name, 31 px |
| Green on cream button | 7.93 | "Donate on Colorado Gives" on the green field |

Focus rings are 3 px, rust on cream and cream on the green and rust fields. Color never carries meaning alone. Italic and roman differ in shape as well as color.

## Layout and grid

One container, 1200 px at most, with a 12-column grid and 24 px gutters (16 px on phones). Margins are 40 px from 1000 px up, 32 px on tablets, and 20 px on phones.

- **First screen.** A single centered stack on cream, as assigned. The masthead holds the logo, "Need Housing Support? Call 719-545-8776", Volunteer (outline), and Donate (the one solid button), with the page links in a row beneath. Then the headline, then the family photo across all 12 columns, wider than the text block at every width from 600 px up. The green field starts behind the family's feet, so they stand on it.
- **Below.** Every section uses the same split. The heading takes columns 1 to 5 and its content takes columns 6 to 12. Rules are 3 px and solid.
- **Lineups.** Three photographs share one height and touch, with no gap. The fair is 6, 3, and 3 columns. The homes are 5, 3, and 4.
- **Phones.** One column. Logo and Menu, the call line, then Volunteer and Donate side by side, all above the headline. The photo runs edge to edge with its caption on green below it. No text sits over a face at any width.
- **Tablets.** One column from 600 to 999 px, with the two side photos cut to 2:1 bands.

The page is 394 words in the header and main, plus 49 in the footer.

## Motion

Two things move, and both come from "alongside."

1. **Close ranks.** As a lineup enters the screen, its outer photographs start up to 48 px apart and step inward until all three touch. It uses `animation-timeline: view()` with range `entry 0%` to `cover 48%`, moves only `translateX`, and runs on both lineups. Every in-between state is a tidy row with even gaps, so nothing looks broken mid-scroll. It runs from 600 px up, where the lineup is a single row.
2. **The call button keeps pace.** From 1000 px up, the "You Don't Have to Navigate This Alone" block is `position: sticky`. It travels beside you while you read the five programs, and stops when it meets the row of chairs. This is layout, with no animation.

The scroll animation sits behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`. Without either, the lineups are closed from the start. The sections that hold them use `overflow: clip`. Nothing moves text, and nothing animates on the first screen, so 1440 by 900 and 1440 by 1110 load in their final state.

## Inner pages

- **Programs.** One page section per program with the homepage pair as its head: the roman name, then the italic line saying who it is for. "How it works" becomes plain text beside it. The call block stays sticky on the left the whole way down.
- **Services.** Case management first, with its four bullets as sentences. Each community event gets a lineup of its own photos and Posada's description, with dates only when one is current.
- **Housing and the eight communities.** The four kinds of housing as pairs. Then each community as a row in one long index: the name in roman, its facts beside it in italic ("40 units", "secure homes for 18 seniors"), and its photo where Posada has one. All text is on the page. No flip cards.
- **About Us and History.** The mission and vision as large statements on green. History runs as prose in the content column with the years in the heading column. No timeline graphic.
- **Our Team.** Portraits in lineups that touch, staff then board, with each name and role under its own portrait and the bios as text. Map every headshot to its name from Posada's page order (the Day 25 lesson).
- **Annual Reports.** A plain list from 2025 back to 2020 that links to Posada's own PDFs, at a real `/annual-reports` path with a redirect from `/copy-of-our-team`.
- **Get Involved.** Donate, the tax credit, the four item lists as text, and volunteering, each a heading beside its content. One solid Donate button.
- **Donate.** Colorado Gives first. Then the tax credit in three sentences and Lili Avalos's contact for the certificate.
- **Contact.** The phone number, address, and hours at the top in large type, then the form.

## Photos used

All from `sites/posada/docs/photos/`, cropped by `tools/photos.mjs`. Every crop keeps the whole group in the frame.

| File | Where | Note |
| --- | --- | --- |
| `family-winter-coats-subaru.jpg` | first screen | Assigned lead. Cropped to 8:5, hats to boots. Captioned with Posada's event name only. |
| `patio-adirondack-chairs.jpg` | beside the programs | A row of chairs. From Posada's Programs page. No property named. |
| `fair-grill-crew.jpg`, `fair-haircut-sangre-tent.jpg`, `fair-haircut-under-trees.jpg` | Community Events lineup | No captions, and no roles in the alt text. |
| `rio-sacramento-apartments.jpg`, `castle-royal-units.jpg`, `sunset-senior-lawn-gazebo.jpg` | Our Communities lineup | Captioned with the three names Posada gives. |
| `stand-down-clothing-room.jpg` | Get Involved | Donated clothing and the Posada banner. |
| `brand/logo-horizontal-color.png` | masthead and footer | Trimmed, shown as supplied. |

No other key's lead photo appears anywhere on the page.

## Judgment calls

- **The headline at two sizes.** The assigned sentence is 17 words. Set at one size it either shrinks to 50 px or pushes the photo off a laptop screen. The words and their order are unchanged.
- **The call line sits in the masthead, not in the stack.** It keeps Donate, Volunteer, and Get help together at the top, and it leaves the first screen as headline and photo only.
- **The lead photo narrows on short laptop screens.** At 1280 by 720 it is 902 px wide instead of 1200, so all seven faces clear the fold. It stays wider than the headline at every size I tested.
- **Children's first names are on the Subaru sign.** They are handwritten and small, but a few are legible at desktop size. Posada publishes the photo as it is, and I did not retouch it. Posada should decide whether to keep it this large.
- **No dove photos.** They are a memorial, and another concept leads with one.
- **No staff photos.** Jolene Hausman's return gets one sentence near the foot of the page, in Posada's words, with Posada's own link label.
- **The fair has no date** and no "Join us," so the section works all year.
- **Housing has no numbers on the homepage.** The "Currently" sentence on About Us is ambiguous, so the unit counts wait for the Housing page.
- **The tablet menu button comes last in the header**, just before the links it opens. Shift+Tab from the first link returns to it, and Escape closes it. Without JavaScript the links are simply shown.

## Words I joined or trimmed

Everything on the page is Posada's. These lines are assembled from Posada's lists or cut from longer sentences.

- The italic lines are exact fragments: "for families in Pueblo who have nowhere else to go", "serving up to seven young adults ages 18-24" (Posada's en dash is kept on the page), "helps individuals and families exit homelessness quickly", "for individuals with disabilities and complex needs", "one-on-one with a dedicated case manager", and "a free community celebration featuring haircuts, food, immunizations, legal support, and family activities".
- "Housing that lasts, with support that adapts as residents' needs change." drops "Our goal is to provide".
- "Empowering clients to move forward at their own pace." is the end of a longer sentence.
- The list of communities and the volunteer skills sentence are Posada's bullet lists set as sentences.
- "Donations of 100 dollars or more may be eligible for the Homeless Contribution Tax Credit." joins Posada's bullet to its heading.
- Hours read "Monday to Friday, 9 a.m. to 1 p.m." Posada's footer has "Monday - Friday from 9 a.m.-1 p.m." with a spaced en dash.

## Suggested edits for Posada

I showed none of these slips, but the full build will meet them.

- The headline sentence on the live site ends "and a brighter future". The assignment trims it there.
- Office hours conflict: 9 a.m. to 1 p.m. in the footer, 8 a.m. to 4 p.m. on Donate. I used the footer.
- "Robert Myscofski Apartments" in the list and "Robert J. Myscofski Apartments" on its card.
- Get Involved calls the credit the "Colorado unhoused Contribution Income Tax Credit". The state's name, and Posada's own heading, is the Homeless Contribution Tax Credit.
- "1,1970 nights of hotel stays" on the home page is a malformed number.
- "pathways toward a independent tomorrow" on About Us.
- Castle Royal's text appears twice on Housing.
- The Annual Reports page lives at `/copy-of-our-team`.

## Files

- `index.html`, `styles.css`, `script.js` (the menu, 24 lines)
- `assets/` (12 WebP photos and the logo), `fonts/` (three WOFF2 files)
- `tools/photos.mjs` makes the crops. `tools/check.mjs` tests overflow at eight sizes, first-screen actions, tap targets, word breaks, word count, contrast, alt text, and the motion mid-scroll.
- `screens/shoot.mjs` and the four screenshots
- `concept.json`

Run both from the repo root:

```
timeout 180 node sites/posada/concepts/fable/screens/shoot.mjs
timeout 240 node sites/posada/concepts/fable/tools/check.mjs
```
