# The noon window (opus, Claude Opus 5.5)

Meals on Wheels of Boulder keeps a promise on a clock: a chef-made meal and a warm "hello" at the door every weekday between 10:45 a.m. and 12:45 p.m., and clients name that reliability as the thing they value ("Their reliability in almost every kind of weather," 2025 client survey). So the page is built on that clock and that week: a plate drawn from the logo's ring becomes a clock whose fork hand sweeps the delivery window as you scroll, the morning is told by the hour (7:30, 10:30, 10:45 to 12:45), and this week's real dishes from their December menu sit on a five-weekday grid that is also the page's grid.

Open `index.html` from any static server (it uses relative URLs only). Add `?date=2026-12-16` to see the menu as it looks on another December day, with "Today" marked.

## Why it is not one of the obvious moves

- **Not a route line.** Nothing is drawn down the page. The only motion is a clock hand that moves through a fixed two-hour arc and stops.
- **Not spinning rings.** The logo's rings never turn. One ring (the plate) is redrawn as a clock face; its hand is a fork, the logo's other shape, and it points at the time.
- **Not a top-down plate.** The food appears only as the names of real dishes. The photos are people.
- **Not a split hero with a shaped photo.** The first screen stacks a full-bleed rectangular photo over a solid amber band, on desktop and phone alike, so text never touches a face.

## Type

- **Display: Baloo 2** (600 and 800, self-hosted). A rounded humanist sans with soft terminals, closer to the logo's rounded wordmark than Heebo, and warm and heavy enough to read at a glance on a phone. It also has plain, open numerals, which matters on a page whose headings are times and a phone number.
- **Body: Atkinson Hyperlegible Next** (400 and 700, self-hosted). Drawn by the Braille Institute for low-vision readers, with distinct letterforms (I, l, and 1; O and 0 with its slashed zero) for an audience where "90% of our home delivery clients are 60 years old or older." Body text is 18 px on phones and 20 px on desktop, line height 1.6. The smallest text is the 16 px bold "Today" tag on the menu; everything else, including the header nav, the header phone label, and the footer note, is 18 px or larger.
- No uppercase tracked labels anywhere. Times are set as big Baloo numerals on a soft chip, the only repeated device.

## Palette and role tokens

Brand colors from the theme stylesheet, each given one job (`styles.css`, `:root`):

| Token | Color | Job |
| --- | --- | --- |
| `--text` | charcoal `#262222` | all text, and every primary button that isn't a gift (Start meals, Volunteer, Call) |
| `--ground` / `--ground-alt` | white / paper `#EEEBE9` | page grounds |
| `--noon` | amber `#E1941E` | the delivery window: the hero band, the menu band, the 10:45 time chip; always under charcoal text |
| `--give` | orange `#CB4828` | giving only: Donate buttons, the Give band, the plate rings, link underlines on white |
| `--now` | green `#27A12A` | now and today: the window arc on the clock and the "Today" tag on the menu; charcoal text only |
| `--night` | charcoal | the story band and footer, under white and amber text |
| `--text-quiet` | taupe `#6B5D5D` | the one small note ("Weekdays, 9 a.m. to 2 p.m.") and the header phone label, on white or paper only |

Contrast pairs used (WCAG 2.x ratios, computed):

| Pair | Ratio | Use |
| --- | --- | --- |
| charcoal on white | 15.74 | body text |
| charcoal on paper | 13.26 | "who it's for" band |
| charcoal on amber | 6.34 | hero and menu bands, body and headings |
| white on charcoal | 15.74 | story band, footer, dark buttons |
| amber on charcoal | 6.34 | story heading, footer headings, focus ring on dark |
| white on orange | 4.67 | Donate button text, Give band heading and its 20 to 24 px lead only |
| charcoal on green | 4.66 | "Today" tag |
| taupe on white / paper | 6.27 / 5.28 | small notes |
| charcoal button on orange (UI) | 3.37 | Donate button inside the Give band |
| orange underline on white / paper (UI) | 4.67 / 3.94 | link underlines (on amber the underline switches to charcoal, since orange on amber is 1.88) |
| green arc on white plate (graphic) | 3.38 | delivery window on the clock (the caption also says it in words) |
| orange rings on white plate (graphic) | 4.67 | decorative plate rim |

Focus: a 3 px charcoal outline with a 3 px offset everywhere, amber on the dark bands. Forced colors get button borders and a system-colored window arc. No meaning is carried by color alone: the window is labeled in text, "Today" is a word, and links are underlined.

## Layout and grid

One grid for every section: a full-bleed track on each side and **ten columns, two per weekday** (max content width 1320 px, 24 px gutters on desktop, 16 px on phones). The menu's five days each take exactly two columns, so the week and the page share their lines. Every block starts and ends on a column line: on desktop the content uses the outer edges (60 px and 1380 px at 1440) and the column-5 and column-7 lines, checked at 1440, 1024, 768, and 390 with a script that prints each block's left and right edge. Bleeds go all the way to the viewport (hero photo, Give photo), with no slim gaps where a color meets a photo. Below 960 px everything stacks in the same container, photo first.

Page order, with the top tasks in reach on the first screen:

1. Header: logo, four nav links (from 1200 px), the phone number with "Start meals" (from 960 px), "Get meals" as a text link, and Donate as the one solid button. On phones a charcoal call bar above the header makes "(720) 780-3380" one tap, and the sticky header keeps Get meals and Donate.
2. Hero: full-bleed photo, then the amber band with the h1 (brief option 1, cut as suggested), Start meals, the call link, and the plate clock.
3. From our kitchen to your door: 7:30 a.m. (the kitchen), 10:30 a.m. (drivers head out, with the Volunteer button), and 10:45 a.m. to 12:45 p.m. (the meal and the hello). Volunteer is the second block on the page.
4. Together, we save lives: the 2025 wellness-check story, quoted exactly, on charcoal, with no photo beside it.
5. Regardless of age or income: sliding scale, a big Call button, enroll online, and Project Homecoming.
6. On the menu: this week's five dishes (live from the December menu by date) and a link to the English and Spanish menus.
7. Eat well. Shop for good.: the Eat Well Café and The Niche Market as two entries beside one photo, not two cards.
8. Give: the orange band, Donate, and Other ways to give, with the hand-decorated lunch sacks running to the edge.
9. Footer: address, phone, email, links, and the preview note.

Visible words: about 455 at 1440 (counted from `document.body.innerText`), including the footer.

## Motion

One motion, CSS only: the plate clock's fork hand sweeps from 10:45 to 12:45 and the green window arc fills behind it.

- Desktop: tied to the first 440 px of page scroll (`animation-timeline: scroll(root)`), since the clock is on the first screen. On load the hand points at 10:45 with the window empty; by the time the hero has scrolled away, it is 12:45 and the window is full.
- Phone and tablet: tied to the clock's own view timeline (`view-timeline-name: --plate`, range `contain 10%` to `contain 85%`), so the sweep happens while the clock is on screen.
- Only the hand and the arc move. No text, photo, or layout moves.
- Gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`. `animation-timeline` is set in its own, more specific rule after the `animation` shorthand. No ancestor uses `overflow: hidden` (the body uses `overflow-x: clip`). Verified by sampling the hand's computed rotation while scrolling at 1440 and 390.
- Without support or with reduced motion: a still clock, hand at noon, window fully drawn. The page is complete without the motion.

## Inner pages (how the idea carries)

- **Meal delivery and enroll:** opens on the plate clock and the window, then "How to start" as three plain rows: call (big number, "9 a.m. to 2 p.m."), enroll online (the existing form, linked), and what happens next. The sliding scale is stated up top, so cost never blocks the call.
- **Menus:** the whole month as the org's own five-weekday calendar on the ten-column grid, today marked in green, holidays called out, with the English and Spanish PDFs and "Tasty Tidbits" as plain links.
- **Project Homecoming:** "your road to recovery" told as the first five weekdays home, five meals on the week grid, then the short form.
- **Volunteer:** the morning schedule as the page itself (7:30 sides and sacks, 8:00 dishwashing, 9:30 packers, 10:30 runners and drivers), each role with its time, age rule, and commitment, and "Currently we really need" drivers at the top.
- **Give:** the orange band carries the page: Donate, the Nourishing Neighbors Network (monthly), then the other ways (QCDs, stock, vehicles, bricks, legacy) as a readable list, not cards.
- **Eat Well Café:** "11 a.m. to 1 p.m." on the same clock, today's lunch, the $7.99 meal, and the address with a map link.
- **The Niche Market:** pies, quiche, and soup with their own photos, "100% of proceeds," and hours (9 a.m. to 6 p.m. weekdays) on the clock.
- **About:** since 1969, the mission, staff, and the annual reports, with the story band as its center.

## Photos used (all from `docs/photos/`, resized to WebP)

| File | Where |
| --- | --- |
| `delivery-snow-three-laughing` | hero (1000 and 2000 px) |
| `morning-crew-packing` | 7:30 a.m. |
| `drivers-picking-up-meals` | 10:30 a.m. |
| `visit-living-room` | 10:45 a.m. to 12:45 p.m. |
| `client-at-door-with-meal` | Regardless of age or income |
| `cafe-group-lunch` | Eat Well Café and The Niche Market |
| `happy-sacks` | Give |
| `brand/logo-mowboulder.jpg` | header (resized to 480 px, kept on white as supplied) |

No stock or unverified photos, no one is named, no text sits over any face, and the 2025 story has no photo beside it. The page's assets and fonts are about 1.5 MB; with the four screenshots the folder is about 6 MB.

## Judgment calls and suggested edits

- **Headline:** brief option 1, cut as the brief allows: "Fresh, nutritious meals and a daily well-being check, regardless of age or income."
- **Short labels I wrote:** button and link text, section titles ("From our kitchen to your door," "On the menu," "Home from the hospital?"), and step headings ("The kitchen gets cooking," "Drivers head out," "A hot meal and a hello"). Everything else is the org's own words, shortened.
- **Times:** 7:30 a.m. is the start of Early Morning Food Preparation and 10:30 a.m. the route drivers' start (`/volunteer/`); 10:45 a.m. to 12:45 p.m. is the delivery window (`/meals-menus/meal-delivery/`). The org gives the driver route as 10:30 to 12:30 and the window as 10:45 to 12:45; both are kept where they belong. Suggest they agree on one window across pages.
- **Menu reading:** the menu text puts "Beef & Macaroni" on Thursday, Dec. 10 and "3 Bean Chili with Cornbread" on Friday, Dec. 11 (the brief reads them as one dish). I followed the column positions in the PDF text. The menu script falls back to the static week of Dec. 14 outside December 2026; a real build would load each month's menu.
- **The story:** quoted from `/2026/01/our-impact-for-2025/`. I shortened "Client Services decided to contact the City of Boulder Police for a non-emergency wellness check" to "Client Services asked the police for a wellness check," and added "2025" to "Just before Christmas."
- **Café:** "Monday - Friday, 11am - 1pm" became "weekdays from 11 a.m. to 1 p.m." in house style.
- **Suggested edits for the org:** `/meals-menus/` reads "Good nutrition and a daily well check ... help maintain health and fosters continued independent living" ("fosters" should be "foster"). The `/give/donate/` page still says the online form has "technical difficulties"; every Donate link here goes straight to Qgiv. `/volunteer/apply-to-volunteer/` still has placeholder Latin.
- **Newsletter:** left out of this prototype (Day 11 lesson); the build should link out to their Constant Contact signup.
- **Not done:** the About video and sponsor logos are left for inner pages; the home page stays under the word budget without them.

## Revision after review (Dec 13)

Haydn liked the header but found everything below it compact and sloppy. The header and hero are unchanged. Below them:

- **Type and rhythm.** Body text is 19 px on phones and 22 px on desktop, section titles go up to 68 px, and every section uses the same, larger vertical spacing.
- **The morning is a timetable.** The zig-zag of photos and floating text is gone. Each hour is one row under a heavy rule: the time in large numerals (columns 1 to 3), the words (4 to 6), and the photo (7 to 10), all sharing a top edge. The 10:45 to 12:45 row's rule is amber, tying it to the clock.
- **The story** is one left-aligned column on the night band, with the officer's words set one sentence per line.
- **Regardless of age or income.** The photo and the words now share a top edge.
- **The menu** has bigger dish names and more room in each weekday.
- **Café and market** are a five-and-five split, each led by its own photo. The market uses the org's own storefront photo (`niche-market-storefront.jpg` from the shared inventory).
