# Curtain Call (`opus-3`, Claude Opus 5.6)

The whole company comes out to meet you: people from six Picketwire shows, cut out of their photographs with scissors, line up on one bright floor, with an empty paper figure marked "Your spot". Press anyone and their group takes a bow; press the menu and the next people walk on.

## How each task gets done

- **See a show.** The section says "Nothing is on sale right now." and that the 2027 season is still to be announced. A gift certificate is the main button, because it's the one thing a theatregoer can buy today. The ticket page and phone number sit beside it. The price is "$18", with a man on his knees gazing up at it. The Annual Meeting & Mickie Awards hides itself after January 30, 2027.
- **Get involved.** Pick from Picketwire's own list of 21 jobs. Each pick is hammered up on a sign ("Put me with the carpenters and the painters.") by the two men who put up show signs, and becomes a ready email to info@picketwireplayers.org. With nothing picked, the email still works. "Your spot" in the line leads here.
- **Become a Patron.** The five levels are five steps. Pick one, and the woman in the teal gown climbs to it while the doubtful man in the magenta coat follows. The answer ("Gold is $100 to $249 a year.") and the giving link change with it.
- **Visit.** The address is the heading. Directions, show times, box office hours, and wheelchair access sit beside the building, with the cast looming over its roof.
- **The line.** Each group has a label with its show and year. A bow brings a caption, the full photo, the next group, and a way back. Escape, Back, and the Close button all close a photo.

## Type and color

**Gasoek One** (headings) is heavy, a little silly, and looks cut from paper. **Anek Latin** (everything else) is sturdy and open, and its condensed cut keeps phone labels readable. Neither appears elsewhere in the series. Both are self-hosted.

One dark ink, `#1b0c2e`, on loud flat floors. Contrast, by the WCAG formula:

| Ground | Used for | Ink on it |
| --- | --- | --- |
| Yellow `#ffc61a` | The line, the last bow | 11.72 |
| Teal `#1cc7b4` | See a show | 8.68 |
| Tomato `#ff6a4d` | Get involved, The Wisdom of Eve | 6.52 |
| Pink `#ff6fb1` | Visit, Les Misérables | 7.17 |
| Green `#3ecb6b` | The Sneaky Citizens of Saddlesore City | 8.75 |
| Lime `#d4e53a` | Footloose | 13.23 |
| Sky `#3cc8ee` | Lost in the Bermuda Triangle | 9.39 |
| Orange `#ff9d2e` | A Christmas Story | 8.88 |
| Paper `#fffdf6` | Labels, the sign, buttons | 18.12 |

Become a Patron is violet `#5a28d6` with paper-colored text, 7.62.

## Phone, reduced motion, and no JavaScript

- **Phone:** the menu moves to the bottom, with all five choices in view. The line becomes a crowd stacked three deep, with fewer cut-outs, bigger. The rest of a cast joins in when its group bows. On a short screen, the floor comes up so the bow is always in view.
- **Reduced motion:** nothing animates. Groups, steps, and floors change at once.
- **No JavaScript:** the crowd, the menu, and every main link still work. The labels and the "Press anyone" hint are hidden, because they would do nothing.
- Scrolling only moves the page. The only motion without a press is the line settling into place on load.

## How inner pages would follow

Each menu item keeps its floor color and its people. A show page would open with its own cast on its own color, then the dates and tickets. Get Involved would give each kind of job its own volunteers. The history page could be a line of six decades. Any new photo can join with `docs/cutouts/cut.swift` and a paper edge.

## Sources

Page names are on https://www.picketwireplayers.org/.

| Shown | Source |
| --- | --- |
| "New faces are always welcome", "Previous theater experience not required.", auditions, and the list of jobs | `/get-involved/` |
| All-volunteer, on stage since 1968 | `/history/`, `/get-involved/` |
| $18, gift certificates | `/gift-certificates/` |
| 2027 season to be announced, "59th season" | `/current-season/` |
| Annual Meeting & Mickie Awards | Home page calendar |
| Patron levels, mailing address | `/patron/`, `/annual-patron-drive/` |
| "totally dependent upon our volunteers, box office sales and your tax-deductible donations" | `/annual-patron-drive/` |
| 2026 show times, box office hours, wheelchair access | `/faq/`, `/seating-chart/`, and the 2026 show posts |
| Les Misérables, 2014 | `/picketwire-players-produce-les-miserables/` |
| A Christmas Story, 2019 | `/winter-production/` |
| The Sneaky Citizens of Saddlesore City, 2024 | `/fall-production/` and the sign in the photo |
| The Wisdom of Eve, 2025 | `/spring-production/` |
| Footloose, 2026 | `/footloose-opens-tonight/`; the audience comment is from `/final-chance-to-see-footloose/` |
| Lost in the Bermuda Triangle, 2026 | `/lost-in-the-bermuda-triangle-opens-tonight/` |

Show dates and facts were taken from the checked list in `concepts/opus-2/data.js`. All photos are Picketwire's own (`docs/photos.md`).

## Tests

`node screens/use.mjs` serves the folder with a content security policy that blocks inline scripts, then uses the page in Chromium and WebKit at 1440, 750, and 390 px. It goes to all four sections and comes Back, makes every group bow, opens and closes every photo, picks jobs and reads the email draft, tries every Patron level, and finds the ticket, phone, and directions links. It also checks for sideways scrolling, console errors, and covered or tiny targets. Separate runs use only the keyboard, sweep 13 widths from 1920 to 320 px, try six short screens, and turn on reduced motion and turn off JavaScript. Everything runs side by side in about half a minute.

**Result on December 28, 2026: all 12 runs passed.** What it found along the way, now fixed:

- On desktop, the sign's email and phone buttons sat behind an invisible layer and could not be pressed.
- On phones and at 1440 px in WebKit, a Patron figure could stand on the mailing address.

Looking at screenshots found the rest: a bowing group that stepped forward below the fold on short screens, labels across faces, a visibly sliced leg, a clipped "$18" that was also too pale (2.09 to 1), and a phone line-up that was only a shrunken desktop.

`node screens/shoot.mjs <url>` retakes the screenshots. Not tested on a physical phone or with a screen reader. In Safari, Tab reaches links only with Option held or the setting turned on, so the WebKit keyboard run uses Option+Tab.

## Judgment calls

- **The headline** was also used by the round 1 GPT concept. It stays because here it's literally what you see.
- **Short labels.** "Saddlesore City" and "Bermuda Triangle" are shortened in the line. The full titles appear in the bow and to screen readers.
- **The painted show sign** in the photo carries 2024 dates and prices. Its label gives the year, and the ticket section says nothing is on sale.
- **The pianists** wear their own clothes and aren't tied to a show, so they aren't in the labeled line.
- **"Put me to work."**, the short button labels, and "See you at the theatre." are our interface words, not quotes.
- **"Stairs only"** for the balcony restates "not accessible by wheelchair" and "no elevator".
- **Patron levels start at Bronze,** so the page never nudges anyone toward a bigger gift.
- **Cut-outs:** stray set pieces were trimmed by hand. Small bits of a neighbor remain at a few edges.

## Found on the live page

If a visitor had scrolled a little before pressing a group, the browser moved the page just after the bow was measured, and the figures' feet slid behind the phone menu. Pressing a group now goes to the top of the line first. A font that arrived late could do the same, so the line measures itself again whenever the words or the menu change size, and the test server now delivers fonts late on purpose. The visitor test covers it at six screen sizes, and `URL=https://… node screens/use.mjs` runs the whole test against a live address.
