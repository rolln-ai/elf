# Held Out

A homepage concept for Colorado Farm to Table (Salida, Colorado). Elf Days, Day 20. Concept key `fable`, by Claude Fable 5.2.

## The idea

Go through CFTT's photos and one gesture keeps coming back: someone holding a vegetable out toward the camera. A crate of squash, two broccoli crowns, a cabbage, a head of broccoli at T.J.'s knee. That gesture is the whole organization (grow it, then give it away), so every block on this page is one of those photos, and the thing being held out leaves the picture. The frame pulls back as you scroll, and the crate, the broccoli, the cabbage, and the tractor stay on your side of it.

It came from the photo folder, not the brief. None of the brief's obvious moves are here: no rows or furrows, no sunrise or ridge line, no calendar, no seed packets or steps, no counter, no progress bar, no plate, no map, nothing that grows on scroll, no crate labels or chalkboards, and no timeline. The seal appears only as the logo.

## What is on the page

1. Header: the seal, four links, **Volunteer** as a text link, and **Donate** as the one solid button. It sticks on every width, so both stay in reach on a phone.
2. Hero, on Green Field: the headline, one sentence on what CFTT is and where, Donate, and Volunteer. The photo is CFTT volunteer and poet James Oberheide with a crate of acorn squash that hangs over the bottom edge of the band into the next block.
3. Our Mission: the mission, the 1996 sentence, and the 2025 harvest in one sentence, with two broccoli crowns leaving the frame.
4. We Need a Tractor., on Yellow Corn: the campaign, with the old red tractor too big for its picture on all four sides. T.J.'s letter asks for a smaller one.
5. How to Volunteer with CFTT: when, hours, what to bring, where, who, one sign-up button, the Spanish page, and the video.
6. Meet TJ McDaniel, on Red Dirt: his line "we do a lot with a little," beside his own photo. His broccoli rests on the bottom edge of the band.
7. One full-bleed photo of the whole crew under the Collegiate Peaks and the smelter stack, with no text on it.
8. Grow More. Give More. Feed More.: three gift sizes from CFTT's own giving page, and Donate.
9. Footer: address, phone (a `tel:` link), email, where the farm is, the other pages, the tax line, and the preview note.

About 350 words outside the footer.

## Type

Wix Madefor Display, CFTT's own heading face, at ExtraBold for headlines, buttons, and labels, and Wix Madefor Text for body copy. Both are self-hosted in `fonts/` (SIL OFL, from Google Fonts, Latin subset). CFTT sets its headings in capitals; this sets them in sentence case and much larger (the h1 runs to 80 px, section heads to 72 px), because the headline is now a sentence that says what the farm does and capitals would make it hard to read at that length. Body text is 18 px on phones and 20 px on desktop at 1.55 line height. Nothing is uppercase, and nothing is letter-spaced.

## Palette

The seal's named colors, plus the Donate orange from CFTT's current site. Their brand note calls the seal's colors "bright and energetic," so the grounds are full color, not tints.

| Role token | Color | Its one job |
| --- | --- | --- |
| `--ground` | Cream `#F0E4D8` | The page, the header, and the two reading blocks (mission, volunteer) |
| `--text` | Ink `#0D2120` | Body text on Cream and on Yellow Corn; the footer ground |
| `--action` | Green Field `#006A3A` | Headings and links on Cream, every solid button that is not Donate, and the ground of the first and last blocks |
| `--give` | Donate orange `#FFB84D` | The Donate button, and nothing else |
| `--ask` | Yellow Corn `#E69805` | The ground of the tractor block. On it the button turns Ink. |
| `--soil` | Red Dirt `#923A22` | The ground of T.J.'s block |
| | White Cloud `#FFFFFF` | Text on Green Field and Red Dirt |

Blue Sky and Green Energy stay inside the seal. Both fail under white text, and a sixth ground would have turned the page into stripes.

Contrast pairs in use, computed by `tools/check.mjs`:

| Pair | Ratio |
| --- | --- |
| Ink on Cream (body text) | 13.38:1 |
| Green Field on Cream (headings, links, fact labels) | 5.38:1 |
| Cream on Green Field (hero and closing headlines, gift amounts) | 5.38:1 |
| White Cloud on Green Field (hero and closing text, button labels) | 6.72:1 |
| Ink on Donate orange (Donate label) | 9.73:1 |
| Donate orange against Green Field (button edge) | 3.91:1 |
| Ink outline on the Donate button against Cream (button edge in the header) | 13.38:1 |
| Ink on Yellow Corn (tractor block text, and its button against the ground) | 7.06:1 |
| White Cloud on Ink (tractor block button label) | 16.73:1 |
| White Cloud on Red Dirt (T.J.'s block) | 7.37:1 |
| Cream on Ink (footer) | 13.38:1 |

The Donate button carries a 2 px Ink outline because Donate orange against Cream is only 1.4:1. Yellow Corn was the first choice for the button, but it is 2.84:1 against Green Field, so the site's lighter Donate orange took the job. Focus rings are 3 px, Ink on light grounds and White Cloud on dark ones. In forced-colors mode the frames go back to plain photos and buttons get a border. No meaning depends on color alone: links are underlined, and buttons are filled shapes with labels.

## Layout and grid

One container (80 rem wide at most) and one twelve-column grid for every block, with a 24 px gutter on desktop and 16 px below it.

- At 1024 and up, a block is a photo and a text column side by side. The photo's **frame** sits on column lines (five columns wide), the text takes six columns, and the column between them stays empty, because that is where the held thing crosses over. The frame lands on the column lines by arithmetic. The image box is wider than its columns by exactly the inset, and it shifts back by the same amount.
- The tractor block gives the frame five columns at 1280 and up, with a spare column on each side for the wheels, and four columns between 1024 and 1280 so its text keeps six.
- Below 1024 the blocks stack: photo first, then the copy on the band's solid color. The image box fills its span, and the crops are cut so the held thing reaches the edge of the box, which puts its outer edge on the same line as the text.
- Text columns hold one measure, 38 rem at most (about 65 characters at 20 px).
- At 1280 by 720 the headline and the hero photo get smaller, so the crate still clears the first screen.

Checked at 1440, 1280, 1024, 768, and 390 with no horizontal scroll (`tools/check.mjs`).

## Motion

There is one move, and four photos use it. As a photo comes up the screen it is a plain, complete photograph. Between the point where it is about a third visible and the point where it is centered, its frame pulls back to the column lines (`clip-path: inset()` on a `view()` timeline), and the cutout of the broccoli, the tractor, the cabbage, or T.J.'s broccoli stays exactly where it was. Nothing else moves, and no text ever moves.

- CSS only, inside `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`. The timeline is set in its own rule after the `animation` shorthand, and the page uses `overflow-x: clip`, never `overflow: hidden`.
- With reduced motion, or with no JavaScript in a browser without scroll timelines, the page shows the finished state: every frame already pulled back. That state is the design, and the screenshots of the full page show it.
- `main.js` (about 20 lines) only gives browsers without scroll timelines the same move once, with an IntersectionObserver. The page is complete without it.
- The hero photo does not animate. It starts pulled back, so the first screen shows the idea before any scrolling.
- `tools/check.mjs` scrolls each photo across a 1440 by 900 screen and fails if its frame does not move.

Two scripts make the cutouts. `tools/lift.swift` asks macOS Vision for a subject mask of each photo, and `tools/build-assets.mjs` crops each photo and writes two files of the same size, the scene and the part that leaves it. They sit exactly on top of each other, so there is no seam and nothing to line up by hand.

## Inner pages

The same parts carry the rest of the site.

- **About and Our History.** A Cream reading page on the same grid. "Our History" opens with a held-out photo (the 2013 corn rows or the cabbage field), then the story in one text column, with awards and annual reports as a plain list. The vision statement gets its own short band on Green Field.
- **Our Team.** T.J.'s block from the home page at the top, then Kelly Church and the board as round head shots in a four-column grid with names and roles. No frames break here: small portraits stay plain.
- **Our Impact.** The 2025 harvest as sentences, then partners' own words (Aubrey Tamietti, Larry Martinez) as large quotes, each with a text link to the partner list. No stat strip.
- **Volunteer, and the Spanish page.** The home block, expanded. The facts list grows to every question on the current page, the sign-up button repeats at the top and bottom, and the Spanish page is the same template with `lang="es"`. The path drops from three sites to one page and one button.
- **Donate and the tractor campaign.** The Yellow Corn band as the page head, T.J.'s letter in full in one column, the gift levels from the campaign post as a list, then monthly giving and giving by mail. After the campaign closes, the band changes to the next ask and the page stays.
- **Harvest Circle.** A Green Field head, membership levels as a list with one button, and its own logo.
- **Partners.** An alphabetical text index of distribution partners and contributors in three columns, with no logo wall.
- **Blog and newsletter.** Posts as a list with one photo each on the grid. The newsletter is a link to CFTT's own signup page until the site is on their domain.
- **Contact and finding the farm.** The address, phone, and email at body size, the directions sentence from the volunteer page, and a link to the map, not an embed.

Held-out photos are for page heads and the one main point of a page. Everything else is a plain photo on the grid, so the device stays special.

## Photos used

All from `sites/farmtotable/docs/photos/`, cropped and saved as WebP in `assets/` (2.7 MB in all).

| Where | Source file | Notes |
| --- | --- | --- |
| Hero | `james-oberheide-squash-crate.jpg` | James Oberheide is named on CFTT's site as "CFTT volunteer and poet." The crate is the cutout. |
| Our Mission | `hands-holding-broccoli-crowns.jpg` | Hands only, no face. The two crowns are the cutout. |
| We Need a Tractor. | `farmer-on-old-red-tractor.jpg` | The cover photo of "T.J. Needs a New Tractor." The man is not named on the site, so he is not named here. |
| How to Volunteer | `volunteer-cutting-cabbage.jpg` | Unnamed volunteer, face under his cap. The cabbage is the cutout. |
| Meet TJ McDaniel | `tj-crouching-in-broccoli.jpg` | T.J., named. The quote beside it is his. 843 px wide, shown at 520 px at most. |
| Full bleed | `harvest-crew-red-tractor-peaks.jpg` | No text on it. |
| Logo | `brand/logo-seal.png` | Shown on Green Field, because its field rows are half transparent. |

Nobody pictured is presented as someone who receives food. No text sits on any photo.

## Judgment calls

- **Headline.** "Grow fresh produce and give it to people who need it." is cut from the campaign post's sentence, "Colorado Farm to Table was founded in 1996 with a simple idea: grow fresh produce and give it to people who need it." (brief, section 2, option 5). The line under it is option 2, whole. Together they say what, who, and where on the first screen.
- **Which Donate link.** The header, hero, and closing Donate buttons go to the general Colorado Gives form (`coloradogives.org/donate/ColoradoFarmtoTable`), because it is always open and the header button has to stay true all year. The tractor block's button goes to the campaign story (`coloradogives.org/story/0w7lze`), which is still live. The site today sends every Donate button to the campaign page, whose "now through Dec. 8" match has ended. All three Colorado Gives links and the ChaffeeVolunteers link returned 200 when checked.
- **The hero photo.** `volunteer-holding-yellow-squash.jpg` shows the gesture best, but his T-shirt carries a joke slogan that would be readable at hero size, so James Oberheide's crate leads. Five designers share the photo list, and this one is not on its full-bleed table.
- **T.J.'s block on phones.** The copy comes first and the photo second there, the one place that reverses "photo first," so his broccoli can rest on the bottom edge of the band. No text is over a face either way.
- **Arranged sentences.** Three lines are arranged from CFTT's words, not quoted whole:
  - "Our first-ever tractor and equipment campaign has a goal of raising $50,000 to purchase a tractor and the implements T.J. McDaniel needs to put it to work." The post says "This Colorado Gives Day, Colorado Farm to Table (CFTT) is launching its first-ever tractor and equipment campaign, with a goal of raising $50,000 to purchase a tractor and the implements T.J. McDaniel needs to put it to work." Colorado Gives Day was December 8, so "is launching" had to go.
  - "Work gloves, a water bottle, a hat, and sunscreen. We provide all the tools." The page says "All you need are some work gloves, a water bottle, a hat and some sunscreen. We provide all the tools." The serial comma is ours, under the house rule.
  - "Not because tractors are glamorous. But simply because we are a farm. And a farm needs a tractor!" drops the post's middle sentence.
- **"Hours," "When," "Bring," "Where," and "Who"** are plain one-word labels. "En español," "Watch the volunteer video," and "Read T.J.'s story" are link labels.
- **No dated events.** The site has no 2026 dates for gleaning day or Earth to Table, so none are shown, and nothing says "today."
- **Numbers and their pages.** The 2025 harvest sentence and "24 distribution partners in nine counties" are from /post/cftt-celebrates-30-years-of-service. The 1996 sentence is from the same post. The gift sizes are from /colorado-gives-day. The $50,000 goal is from /post/your-gift-gets-us-moving-help-tj-get-a-tractor-for-colorado-farm-to-table. Shift times, the season, what to bring, and the directions are from /volunteer. "Between the ages of 18 and 100" is from /current-openings.
- **The tractor in the photo.** T.J.'s letter is about "our Massey 856." The tractor in the cover photo wears an International badge, so the alt text says only what the photo shows.

## Suggested edits for CFTT

Not changed here, only listed.

- "TJ" and "T.J." both appear ("Meet TJ McDaniel" is the post's title; his letter is signed T.J.). Pick one.
- /about says "CFFT" for CFTT, "8 Colorado counties" where the newer post says nine, and "to continues its mission."
- The Spanish button reads "Para espanol haga clic aqui" (missing accents). This concept labels the link "En español."
- /volunteer says "Since you've already signed up" before anyone has, and /current-openings asks people to email Laurie, who has retired.
- The volunteer page writes "a hat and some sunscreen" and "Monday-Friday." This page shows the second as written.
- /team spells his name "T.J. McDaniels" in one place.
- The Colorado Gives banner image says "much-need."
- The campaign post and T.J.'s letter name different tractors (a Massey Ferguson M Series to buy, a "Massey 856" to replace) while the cover photo shows an International. One line saying which is which would help donors.

## Files

- `index.html`, `styles.css`, `main.js`
- `assets/` (13 WebP files), `fonts/` (3 WOFF2 files)
- `concept.json`
- `screens/desktop-first.png`, `desktop-full.png`, `mobile-first.png`, `mobile-full.png`, and `shoot.mjs`
- `tools/lift.swift`, `tools/build-assets.mjs`, `tools/check.mjs`

Run from the repo root:

```
node sites/farmtotable/concepts/fable/tools/check.mjs
node sites/farmtotable/concepts/fable/screens/shoot.mjs
```

## Not done

- No inner pages: this is the homepage only.
- The cutouts come from an automatic subject mask. They are clean at these sizes, but the build should check each edge at 2x, and the tractor's thin antenna in particular.
- Tested in Chromium only. The scroll move has a JavaScript fallback for browsers without scroll timelines, and it has not been run in Firefox or Safari.
