# Each weekday

Concept `fable` for Meals on Wheels Boulder (Elf Days, Day 13), by Claude Fable 5.2.

## The idea

Meals on Wheels of Boulder comes to the door "each weekday," and its own printed menu is already a Monday to Friday grid, so the homepage is that grid: five columns, one per weekday, with this week's real dishes on top and five neighbors at five doors underneath. The same five columns carry the rest of the page, and the daily well-being check is drawn as five plate rings from the logo that close one weekday at a time.

Why it is not one of the three obvious moves: there is no route line, no full-screen plate, and nothing spins. The rings draw closed and stay still, the way a week of visits adds up. The first screen is also not a split hero with a shaped photo: it is a full-width headline over a week of doorsteps.

## Type

- **Display: Signika 700** (self-hosted variable font, SIL Open Font License). It was drawn for signs and wayfinding, and its soft terminals and open counters sit very close to the logo's rounded humanist wordmark. I rendered it next to the logo before choosing it over Baloo 2, Capriola, and Fredoka, which read as children's faces.
- **Body: Atkinson Hyperlegible Next 400 to 700** (self-hosted variable font, SIL Open Font License). The Braille Institute made it for readers with low vision: every letter is drawn to be told apart from its neighbors. That is the right job for an audience where "90% of our home delivery clients are 60 years old or older."
- **Numerals come from Signika everywhere.** Atkinson's zero has a slash, which is odd in a phone number for someone who has never seen one. A third `@font-face` with `unicode-range: U+0030-0039` swaps in Signika's open digits, so (720) 780-3380 reads the same in a heading and in a sentence.
- Sizes: body 18 px on phones, 19 px on tablets, 20 px on desktop, line height 1.55. Nothing is set smaller than 17 px, nothing is in tracked caps, and no text is lighter than weight 400.

## Palette

The org's five colors, named for the logo's three rings and given one job each.

| Role token | Color | Job |
| --- | --- | --- |
| `--action` (the plate) | orange `#CB4828` | Every solid button, every link underline, the hero and closing bands, the five plate rings |
| `--menu` (the fork) | amber `#E1941E` | The weekday headers of the kitchen's menu, and nothing else |
| `--volunteer` (the wheel) | green `#27A12A` | The Volunteer section, and nothing else |
| `--ink` | warm charcoal `#262222` | All body text, the daily check section, the footer, and "Today" |
| `--ink-soft` | warm taupe `#6B5D5D` | Declared for inner pages; the home page does not use it |
| `--paper`, `--surface` | `#EEEBE9`, white | Grounds |

Contrast pairs used on the page (WCAG 2.1, computed):

| Pair | Ratio | Where |
| --- | --- | --- |
| Charcoal on white | 15.74:1 | Body text, headings |
| Charcoal on paper | 13.26:1 | Menu section, café and market |
| White on charcoal | 15.74:1 | Daily check section, footer, "Today" header |
| Charcoal on amber | 6.34:1 | Weekday headers |
| White on orange | 4.67:1 | Headline (58 px bold), one 16-word sentence at 21 px bold, buttons, the closing number. No long body copy sits on orange. |
| Charcoal on green | 4.66:1 | Volunteer heading and copy, set at weight 500 or heavier |
| White on charcoal (button on green) | 15.74:1 | Volunteer button |
| Charcoal on white (button on orange) | 15.74:1 | "Get meals" and "Ways to give" buttons |
| Orange on white, UI | 4.67:1 | Link underlines, the triple rule |
| Orange on paper, UI | 3.94:1 | Link underlines only; link text there stays charcoal |
| Orange on charcoal, UI | 3.37:1 | The plate rings, the Donate button's edge |
| White on green, UI | 3.38:1 | The clock's track |

Links are never orange text. They are bold charcoal (or white on dark grounds) with a thick underline, so nothing depends on color alone. "Today" is marked with the word, not only the dark header. A `forced-colors` block keeps borders and strokes visible in high-contrast mode.

## Layout and grid

One container (max 1280 px) and one ten-column grid for every section. Two columns make one weekday, and every block edge lands on a weekday line. At 1440 px the only left edges on the page are 80, 602, and 862 px, and the only right edges are 578, 838, and 1360 px (measured in the browser). Blocks split 2 days to 3 days or 3 days to 2 days, never at an arbitrary inset, and no color patch has inner padding that would pull text off a line: color runs as full-width bands instead.

- 1440 and 1024: the five weekday columns, side by side.
- 768: the same five columns, narrower, with the date under the day name.
- 390: the week turns into five rows (photo at left, day and dish at right). The first screen is the photo first, then the headline on solid orange, then a slim dock with Call, Get meals, and Donate.

The dish sits above each photo, under the day name, so it reads as a column header. It is never a caption under a person.

## Motion

Two scroll-tied drawings, both built from the logo's rings. Neither moves text or photos.

1. **Five plates close, Monday to Friday** (the daily well-being check). Each ring is the logo's plate, three concentric strokes, and they draw closed one after another as the section scrolls in.
2. **Two hours sweep around a clock** (Volunteer). A clock face marks 10:30 a.m. to 12:30 p.m., the length of a delivery route, next to "Whether you can give two hours or ten hours a week, we need you!"

Both are CSS only (`animation-timeline` on a named view timeline, set after the `animation` shorthand), inside `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`. With reduced motion, or in a browser without scroll timelines, the rings and the two-hour arc are simply drawn complete. I sampled both animations in Chrome while scrolling and they run from empty to complete.

One small script (`main.js`, no libraries) opens the phone menu and fills the week from the December 2026 menu: it shows the current week in Mountain Time, marks today, and says "Next week's menu" on a weekend. Without JavaScript the page shows the week of December 14 as plain HTML.

## Inner pages

- **Meal delivery and enroll:** the same week grid as a page header, then the delivery window, the sliding scale, and the phone number at this size, with the enroll form broken into short steps and the phone offered at every step.
- **Menus:** the whole month as the five-column grid, in English and Spanish with one switch, today marked, printable on one page, with the PDF as a download.
- **Project Homecoming:** five plate rings for the "5 free meals," drawn the same way as the weekday rings, and a short form.
- **Volunteer:** each role placed on the clock face by its real hours (7:30 to 9:30 prep, 9:30 to 11:30 packing, 10:30 to 12:30 routes), on green, with the sign-up link at the top.
- **Give:** orange, one Donate button, then the other ways to give as a plain list (recurring, IRA, stock, vehicle, bricks) with the patio brick photo.
- **Eat Well Café and The Niche Market:** each gets its own logo, its hours on the same Monday to Friday row (both are weekday places), and its own food photos.
- **About:** the history since 1969 and the 2025 story in full, staff headshots, and the reports.

## Photos used

All from `docs/photos/`, cropped and saved as WebP in `assets/` (about 0.9 MB in all).

| File here | Source photo | Where |
| --- | --- | --- |
| `door-1.webp` | `client-at-door-with-meal.jpg` | Week, column 1 |
| `door-2.webp` | `delivery-doorway-sack.jpg` (cropped so the masked volunteer is out of frame) | Week, column 2 |
| `door-3.webp` | `delivery-snow-three-laughing.jpg` | Week, column 3 |
| `door-4.webp` | `driver-car-meal-bag.jpg` | Week, column 4 |
| `door-5.webp` | `client-smiling-on-porch.jpg` | Week, column 5 |
| `at-the-door.webp` | `delivery-door-tray-trio.jpg` | Phone first screen; Get meals on wider screens |
| `drivers.webp` | `drivers-picking-up-meals.jpg` | Volunteer |
| `cafe.webp` | `cafe-table-two-diners.jpg` | Eat Well Café |
| `quiche.webp` | `quiche-slice.jpg` | The Niche Market |
| `living-room.webp` | `visit-living-room.jpg` | Full-bleed, above the closing band |
| `logo-mowboulder.png` | `brand/logo-mowboulder.jpg` | Header, unaltered apart from size |

Nobody is named, no text sits on a photo, and no crop cuts through a face.

## Judgment calls

- **Weekdays are not photo captions.** The five photos sit in weekday columns, but nothing says a photo was taken on that day.
- **The 2025 story has no photo.** "Our driver noticed she wasn't coming to the door." sits under the rings on charcoal. The living-room photo is two sections away, so it can't be read as her.
- **The story is cut, not rewritten.** Two sentences between "Our driver noticed she wasn't coming to the door." and "Client Services decided to contact..." are left out, and the link goes to the full post.
- **Menu data starts at December 14.** In the PDF text, December 10 and 11 could be read as "Beef & Macaroni" and "3 Bean Chili with Cornbread" or as one dish, so earlier weeks are left out. "No Home Delivery, Christmas" has a comma added.
- **Small edits for the house rules.** The delivery window uses the org's FAQ wording ("between 10:45 a.m. and 12:45 p.m.") since it has no dash. Hours are written "Monday to Friday, 11 am to 1 pm." The volunteer need ("*Drivers *Subdrivers * Eat Well Café volunteers") is set as a sentence. "2,913,275 Meals since 1969!" is set as "2,913,275 meals since 1969" with its source, the 2025 Annual Report.
- **No newsletter form** on the preview (Day 11 lesson). The header nav is five links; Events, Contact, the café, and the market are linked in the page.
- **The green band is loud on purpose.** It is the brand's own green, and it holds only large or medium-weight charcoal text.
- **Screenshots were taken on Sunday, December 13,** so the heading reads "Next week's menu." `screens/desktop-weekday.png` sets the browser clock to Monday, December 14, 11:15 a.m. Mountain to show the "Today" marker.

## Suggested edits to the org's copy

- The Meal Delivery page's meta description says "weekdays between 11:00am - 12:30pm," while the page says 10:45 a.m. to 12:45 p.m. One of them is out of date.
- "Good nutrition and a daily well check ... help maintain health and fosters continued independent living" (`/meals-menus/`): "fosters" should be "foster." I did not use the sentence.
- Meal counts differ from page to page (2.5 million, 2.6 million, 2.9 million, and 2,913,275). I used the 2025 Annual Report's figure.

## Not done

- Checked in Chrome only (Playwright). Firefox and Safari without scroll timelines get the static page by design, but I did not open them.
- No automated accessibility scan (axe) was run. Headings, alt text, focus states, tap targets (all 48 px or taller at 390 px), contrast, and keyboard access to the menu button were checked by script and by hand.

## Run it

Any static server, any sub-path. Screenshots: `node sites/mowboulder/concepts/fable/screens/shoot.mjs` from the repo root.
