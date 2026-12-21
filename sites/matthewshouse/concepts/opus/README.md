# On Belay (opus concept, Day 21)

**The idea.** The assigned photo is The Matthews House's weekly rock climbing group: a young person high on the granite with a leader and the rest of the group at the base. The page works like a belay: the young person or parent does the climbing at their own pace, the crisis number is the fixed anchor that never moves, and each section's rope hangs slack until you arrive, then pulls taut, the way a belayer takes in slack so a slip is caught instead of becoming a fall.

The photo shows the mission in one frame: connection (the rope and the group), self-efficacy (the climber does the climbing), and independence (she is up there on her own). The campaign's own $50 gift level names "five climbing passes for our weekly rock-climbing group," so the idea comes from the org's own content, not from a list of motifs.

## Why this isn't one of the obvious moves

- **Not a path or a trail.** Each rope belongs to one heading and hangs between two bolts. No line runs from section to section, and nothing walks anywhere.
- **Not a Landing pun.** Nothing falls or lands. The motion is a rope pulling taut, not an object settling.
- **Not a siren.** The crisis number sits on a calm cream plate with two small bolt rings, the anchor of the composition, in deep navy type. There's no red and no alarm styling.
- **No tree, house, bus, route map, doors, hands, countdown, or stat wall.** The logo appears only as the org's own logo.

## Type

- **Besley** (display, 600 to 800, with italic for the one quote). It's a Clarendon revival, the warm, sturdy Western serif of mountain-town wood type, with the bracketed, open forms of their Georgia headings but much more presence at 60 px. It's heavy enough to read on a phone in the dark. No earlier Elf Day has used it.
- **Libre Franklin** (text, 400 to 700). Franklin Gothic is Clarendon's classic American partner. It's plainer and more legible than Poppins at 18 to 20 px, with open counters and a true italic. Body text is 18 px on phones and 20 px at 1440, line height 1.62, with a 64-character measure everywhere.
- Both load from Google Fonts with Georgia and Arial fallbacks.

## Palette: role tokens (one color, one job)

| Token | Hex | Job |
| --- | --- | --- |
| `--night` | `#152C3F` | Dark grounds, the Landing line, and the phone dock |
| `--navy` | `#324D62` | Headings and solid buttons on light grounds, and the bolt rings |
| `--cream` | `#F2EEDC` | The main light ground, the crisis plate, and text on night |
| `--paper` | `#FBF8F0` | The second light ground ("The Way We Help") |
| `--sage` | `#688773` | One section ground (the story), with ink text only |
| `--ink` | `#121212` | Body text on light grounds and text on orange |
| `--rope` | `#B4B500` | The rope and link underlines. As text, only on night (the quote and the $50 label) |
| `--give` | `#F25C05` | The Donate fill only, always with ink text |
| `--focus-dark` / `--focus-light` | `#FACA47` / `#152C3F` | Focus rings on dark and light grounds |

Contrast pairs used (WCAG relative luminance, computed):

| Pair | Ratio | Use |
| --- | --- | --- |
| ink on cream | 16.09:1 | body text |
| ink on paper | 17.65:1 | body text |
| navy on cream | 7.60:1 | headings, labels |
| navy on paper | 8.34:1 | headings |
| night on cream | 12.32:1 | the crisis number on the plate |
| cream on night | 12.32:1 | body text on dark |
| white on night | 14.34:1 | headings, numbers on dark |
| olive on night | 6.52:1 | the quote, the $50 label |
| white on navy | 8.85:1 | Refer or Sign Up button |
| ink on orange | 5.63:1 | Donate button text |
| ink on sage | 4.73:1 | story text (AA for body text) |
| yellow focus on night | 9.29:1 | focus ring (UI) |
| night focus on cream | 12.32:1 | focus ring (UI) |
| orange button on night | 4.31:1 | button edge against ground (UI, 3:1 needed) |

Not used as text: olive on cream (1.89:1, the rope only, as decoration), white on orange, and white on sage. Forced-colors mode puts system borders on buttons, plates, and the dock.

## Top actions and the one solid button

- **Donate** is the one solid button in the header and the phone dock: orange with ink text, in a carabiner "D" (a round spine and a flatter gate). It's the only orange element on the page.
- **Get help** is a text link in the header and an outlined button in the dock. It goes to "We're Here For You," which lists all four numbers from their "It's An Emergency" panel as `tel:` links.
- **The Landing's 970-699-3886** isn't a button, but it is always one tap away: in the header (1200 px and up, sticky), on the hero's plate, in the help section, in the footer, and in the phone dock at every scroll position below 1200 px. It always comes with "Please call for an updated shelter schedule." on the plate and with the text line in the help section.
- **Volunteer** is a text link in the header nav, the phone menu, and the Volunteer block.

Below 1200 px the header is the logo and a Menu, and the dock holds the number, Get help, and Donate. Nothing a person in crisis needs is behind the menu.

## Layout and grid

One frame for every section: 12 content columns (max 1320 px, gap 16 to 24 px, side padding 20 to 60 px) plus a full-bleed track on each side, defined once in `.frame`. Every block starts and ends on a column line. I checked the left and right edges at 1440, 1280, 1024, 768, and 390:

- At 1100 px and up, the hero is copy on columns 1 to 7 and the photo from column 8 out to the right edge, at the screen's full height.
- At 900 px and up, every section is text and photo on two column spans (1 to 5 with 7 to 12, or 1 to 7 with 8 to 12), with both sides vertically centered so neither column sits half empty.
- Below 900 px it's one column, photo first and copy below on a solid ground, with stacked photos capped at 560 px.

Sections run 5 to 10 rem apart, and section heads are 2.3 to 4.5 rem.

## Motion

One motion, and it means something: **the belayer takes in slack.** Every rope (an SVG under each section head, with a braided dash and two bolt rings) starts as a sag. A `view()` timeline draws it taut as its heading comes into view (`animation-range: entry 0% cover 55%`). The hero's rope uses `scroll(root)` and pulls taut over the first 360 px of scrolling. Only the SVG path's `d` animates: no text, photo, plate, or phone number ever moves.

The motion is gated by `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`, and `animation-timeline` is set in its own, more specific rule after the shorthand. No ancestor uses `overflow: hidden`. Without support, or with reduced motion, every rope is drawn taut and static, which is the complete design. Browsers that support scroll timelines but not the CSS `d` property (possibly Safari) also show the taut rope. There's no JavaScript on the page.

## Words

About 465 visible words in the header, main, and dock (the footer's contact block isn't counted), down from about 1,850. Every sentence is The Matthews House's own, cut but not reworded, except plain labels ("Get help," "Donate," "Menu," "Locations," "Contact") and two sentences built from their facts:

- "In 2025, The Matthews House served more than 3,600 people, including 303 youth and young adults and 835 families." The figures come from https://www.thematthewshouse.org/annual-report-2025/ ("3,600+ individuals served," "303 youth and young adults served," "835 families supported").
- The tax credit link reads "Gifts of $250 or more may qualify for a Colorado tax credit" and links to https://www.thematthewshouse.org/child-care-contribution-tax-credit/ ("$250 or more" and "may qualify," as the brief asks).

Other sources: the founding story and The Landing's first-year figure (121 young people, "Northern Colorado's first youth shelter") are from https://www.thematthewshouse.org/about-us/. "Guess what? I have a bed tonight." and its attribution, cut at the dash, are from https://www.thematthewshouse.org/shelter/. The $50 gift level and "Every gift stays right here in Northern Colorado." are from https://www.thematthewshouse.org/end-of-the-year-2026/. The phone lines are from the site's "It's An Emergency" panel and /contact/.

Section heads are their own: "We're Here For You," "A safe place to land," "The Way We Help," "The Story Behind The Matthews House," "Ways to give," and "Volunteer With The Matthews House." The program names are theirs too.

## Photos used (all from `docs/photos/`, resized to WebP in `assets/`)

| File | Source | Where |
| --- | --- | --- |
| `climbing-cliff-1200.webp`, `-800.webp` | `rock-climbing-group-cliff.jpg` (assigned lead) | Hero. Faces are never under text at any width. |
| `landing-bedroom.webp` | `landing-interior-102.jpg` | "A safe place to land," beside the bed quote. It's a room, with no person. |
| `youth-band.webp` | `youth-band-outdoors.jpg` (500 px, shown at 560 px or less) | "The Way We Help" |
| `the-house.webp` | `the-house-old-town.jpg` | Story, captioned "The House, a day shelter and resource center in Fort Collins," so it isn't read as the 2006 house |
| `girl-climbing.webp` | `girl-climbing-rock.jpg`, cropped to the square inside the site's round crop (348 px, shown at 420 px or less) | "Ways to give," beside the climbing-passes gift level |
| `tree.png`, `logo-color.png` | `brand/logo-tree-icon.png`, `brand/logo-color.png` | Header mark and footer logo |

No stock, no bus photos, and no photo of a person beside a story or quote. Nobody is named. The concept folder is about 0.9 MB.

## Inner pages (how the idea would carry)

- **Get help and The Landing (/shelter/):** the cream plate becomes the page's first screen: the number, the text line, "Free. Confidential. Available right now.," and "We welcome everyone, including LGBTQ+ youth." Their three steps ("Call or walk in," "We'll listen and learn about your situation," "We make a plan together.") each get a heading and a rope, never numbered circles. The room photos (bedroom, dining, laundry, clothing closet) sit beside the services list, and an FAQ follows.
- **Youth & Young Adult Programs:** the climbing photos lead. Connect Up and Experiential Education each get a section, and each activity (band, art, hiking and camping, rock climbing, Dungeons and Dragons) becomes a row with its own heading and a real photo where one exists.
- **Parent & Caregiver Programs:** Parent Café first (with `parent-cafe-table.jpg`), then SafeCare (the state referral link), Family to Family, Early Childhood Navigator, Justice to Community and Family, and Caring and Sharing, each as a row on the grid. "Childcare and meals are provided." stays prominent.
- **Housing:** Rapid Rehousing, Housing Vouchers, and family housing navigation as three rows, with Refer or Sign Up as the one solid button.
- **About Us and the story:** the founding story in full ("From Day One"), with Jerri Schmitz's words quoted verbatim, then staff head shots on the grid with names and titles exactly as the site gives them, then the board.
- **Our Work and the annual report:** each 2025 number in a sentence with its program, plus S.M.'s and JJ's stories with initials only, as the report gives them. No counters.
- **Volunteer:** the InitLive positions link as the solid button, the board application, and internships (Lise Harwell). The 2025 hours and volunteer counts are set as sentences.
- **Ways to give, the tax credit, and Business Membership:** Donate is always the orange D button. The four campaign gift levels are set as text with their "could"s, not as tickets. The tax credit page keeps "may qualify," and the tables stay on that page. Business tiers are a plain list, with no leaves.
- **Events and Blog:** list views with no past dates on the home page, and `[hidden]` rules tested with a moved clock.
- **Contact and locations:** the five places from the footer, each with a map link (no embeds) and only the hours the site can confirm.

## Judgment calls

- **Header logo.** The stacked logo makes the wordmark about 10 px tall in a header, so the header pairs their tree icon with "The Matthews House" set in Besley. The full logo is in the footer. A build should use a horizontal lockup from the org if one exists.
- **The mission line** in the footer uses the Oxford-comma wording from /our-work/ and the annual report, not the footer's.
- **The hero puts the crisis plate before any donor content.** Donate is in the header and the dock, so the first screen serves both audiences without a second solid button.
- **The Landing quote's attribution** is cut at their dash ("A young man on the day The Landing opened"), which avoids printing an em dash and changes no words.
- **The full-page phone and tablet screenshots** show the fixed dock once, near the top. That's how Playwright renders a fixed element in a full-page capture. On a real screen it sits at the bottom.

## Suggested edits for The Matthews House (not changed silently; none of this text is shown in the concept)

- The House's hours conflict: /contact/ says "Monday – Wednesday | 12 am – 6 pm" (12 am is surely a typo), and /shelter/ says "Mondays and Wednesdays, 12–5pm."
- The Landing: /contact/ gives drop-in hours "Sunday – Saturday | 12 – 5pm," and /shelter/ says "open *24 hours a day, 7 days a week" with "Please call for an updated shelter schedule." The concept shows only the number and the "please call" note.
- "Is the shelter be open 24/7?" (/shelter/ FAQ).
- "access  to community and connection **help find tools" (home page, a stray "**").
- /my-family/ is in the "I Want To Help" menu but returns 404.
- The footer mission drops the serial comma ("connection, self-efficacy and independence"), unlike /our-work/ and the annual report.
