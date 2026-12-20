# A Lot with a Little

A homepage concept for Colorado Farm to Table (Salida, Colorado). Elf Days, Day 20, round 2. Concept key `fable-alt`, by Claude Fable 5.2.

## The idea

T.J. McDaniel says of the farm, "Thanks to our volunteers, we do a lot with a little," and the giving page says the same thing to donors: "It only takes a little to make a big impact." So everything on this page comes in two sizes and nothing in between. Type is either a headline or plain text, and each photo is either the size of a word, set inside the headline, or as wide as the page.

The idea came from the crawl and the photo folder. A third of CFTT's photos are under 800 px wide, and the rest are 2,400 px field photos. Here the small ones are shown at the size of a word, where they stay sharp, and the big ones run wall to wall.

## How it differs from round 1

- **No cutouts and no frames.** No photo is cut, masked to a subject, or boxed. A photo is a rounded chip in a line of type, or a full-width band with square corners.
- **No held-out gesture, no hearts, no ledger.**
- **A different first screen.** Round 1 opened on a text block beside one photo. This opens on two full-width lines of headline with two word-sized photos in them, one sentence and the Donate button, then a wall-to-wall photo of a dozen volunteers. On a phone the wall photo comes first, and the copy sits below it on solid Red Dirt.
- **A different headline.** "Growing healthy food for Coloradans in need." is the home page's own title ("Growing Healthy Food for Coloradans in Need"), set in sentence case. No round 1 concept used it.
- **A different palette.** Red Dirt is the whole page. Round 1 led with Green Field on Cream.
- **Different photos.** `volunteer-holding-yellow-squash.jpg` isn't used, and the lead photo is `harvest-crew-red-tractor-peaks.jpg`, which no round 1 concept led with.
- It also stays off the brief's obvious moves (no rows, sunrise, ridge line, calendar, seed packets, counter, progress bar, plate, map, growing plants, crate labels, or timeline) and off earlier days' motifs.

## What is on the page

1. Header, sticky at every width: the seal, three links, **Volunteer** as a text link, and **Donate** as the one solid button.
2. Hero: the headline with two chips (hands setting a seedling, a pile of broccoli crowns), CFTT's one-sentence description, Donate, Volunteer, and the harvest crew wall to wall.
3. Our Mission: the mission, the 1996 sentence, the 2025 harvest in one sentence, and the partners sentence, over a wall of cabbages going into a harvest tote.
4. We Need a Tractor., on Yellow Corn: the campaign's own words, one sentence from T.J.'s letter, the $50,000 goal in a sentence, and the old red tractor wall to wall.
5. Meet TJ McDaniel: his line, at headline size, in Yellow Corn. It is the only block without a wall photo, because the line is the big thing.
6. How to Volunteer with CFTT: the volunteer page's own questions and answers, one sign-up button, the Spanish page, and the video.
7. Grow More. Give More. Feed More.: "It only takes a little to make a big impact." and three gift sizes from the giving page, with Donate and Harvest Circle.
8. Footer, on Cream: address, phone (a `tel:` link), email, where the farm and greenhouse are, the other pages, the tax line, and the preview note.

401 visible words outside the footer (counted by `tools/check.mjs`).

## Type

Wix Madefor Display ExtraBold, CFTT's own heading face, and Wix Madefor Text for body copy. Both are self-hosted in `fonts/` (SIL OFL, Latin subset, from Google Fonts). There are two sizes. Display is one scale for the h1 (94 px at 1440, so its first line fits the grid), every h2, and T.J.'s line (99 px at 1440), and 42 px on a phone, with `overflow-wrap: normal` so no word breaks. Text is 20 px on desktop and 18 px on phones at 1.55 line height, with ledes one step up. The gift sizes are the only in-between size, at 36 px. CFTT sets headings in capitals; these are set as the site words them, without the capitals, because they are much larger here. Nothing is uppercase or letter-spaced.

## Palette and roles

| Token | Color | Job |
| --- | --- | --- |
| `--ground` | Red Dirt `#923A22` | the page |
| `--on-ground` | Cream `#F0E4D8` | all type on the page, and the plain button |
| `--said` | Yellow Corn `#E69805` | T.J.'s line, at display size only |
| `--ask` | Yellow Corn `#E69805` | the tractor band |
| `--on-ask` | Ink `#0D2120` | all type on the tractor band |
| `--action` | Donate orange `#FFB84D` | the Donate button and the volunteer sign-up button |
| `--on-action` | Ink `#0D2120` | their labels |
| `--paper` | Cream `#F0E4D8` | the footer |
| `--on-paper` | Ink `#0D2120` | footer type |
| `--paper-link` | Green Field `#006A3A` | footer links |

Green Field, Blue Sky, and Green Energy come from the photos, not from fills: against a Red Dirt page the fields and skies read brighter than they do on Cream.

Contrast pairs in use (`tools/check.mjs` computes them and fails below 4.5:1 for text or 3:1 for large text and UI):

| Pair | Contrast |
| --- | --- |
| Cream on Red Dirt (all type on the page; focus ring) | 5.89:1 |
| Yellow Corn on Red Dirt (T.J.'s line, 42 to 99 px ExtraBold, large text only) | 3.11:1 |
| Ink on Donate orange (Donate and sign-up labels) | 9.73:1 |
| Donate orange on Red Dirt (button edge, UI) | 4.29:1 |
| Red Dirt on Cream (plain button label) | 5.89:1 |
| Ink on Yellow Corn (tractor band type; focus ring) | 7.06:1 |
| White Cloud on Red Dirt (tractor band button label) | 7.37:1 |
| Red Dirt on Yellow Corn (tractor band button edge, UI) | 3.11:1 |
| Ink on Cream (footer type) | 13.38:1 |
| Green Field on Cream (footer links) | 5.38:1 |

No color carries meaning by itself: links are underlined, and buttons are solid shapes with labels. In forced colors the buttons get a border.

## Layout and grid

One container (90rem, with a gutter of 5.5vw) and one twelve-column grid for every block. Every block has the same three parts in the same order: the headline across all twelve columns, a row with copy in columns 1 to 7 and the actions in columns 9 to 12, then a wall photo from edge to edge of the window. The headline, the copy, and the footer share one left edge: 79 px at 1440, 70 at 1280, 56 at 1024, 42 at 768, and 21 at 390 (`tools/check.mjs` checks it). Below 960 px the row stacks. Below 768 px the wall photo moves above its headline, so a phone shows the photo first and the copy on solid color.

Walls use fixed aspect ratios (16:7, 12:5, 16:9, and 2:1 on desktop, 3:2 and 4:3 on phones) with a focal point for each photo, so no face is cut at any width and nothing depends on the window's height. No text sits on any photo.

## Motion

One motion, CSS only. In his tractor letter T.J. writes that with a smaller tractor "we can also use it during harvest without doing 'wheelies' when the picking box is loaded." The photo of the old red tractor comes into view tipped 3 degrees nose up and settles level as you scroll to it. The frame doesn't move, drop, or change size; the picture tips inside it. It uses `animation-timeline: view()` behind `@supports` and `prefers-reduced-motion: no-preference`, with the timeline in its own rule after the shorthand and `overflow: clip` on the frame. With reduced motion, or without support, the photo is level and the page is complete. No text moves.

## Inner pages

The same two sizes carry every page: a display headline with one chip, a row of text and one button, and one wall.

- **About and Our History:** "Our History" with a chip of young corn; the 1996 and 2006 sentences, the awards as sentences, and the annual reports as a plain list. Wall: the crew under the mountains.
- **Our Team:** the head shots are 216 to 1,000 px, so each person is a chip beside their name at display size, with their role and biography in text. No grid of cards.
- **Our Impact:** the 2025 harvest in sentences, crop by crop, with a chip per crop (cabbage, broccoli, acorn squash), and the two partner quotes at text size with their names. Replaces the stat strip.
- **Volunteer, and the Spanish page:** the home block in full, with every question from the volunteer page, the greenhouse shift, and the sign-up button repeated at the end. The Spanish page is the same layout in Spanish.
- **Donate and the tractor campaign:** the Yellow Corn band becomes the page: T.J.'s letter in full at text size, the gift levels as display lines, one button to the campaign, and the mail address.
- **Harvest Circle:** the Harvest Circle mark as the chip, monthly giving in text, and one button.
- **Partners:** distribution partners as a plain alphabetical list in two columns, contributors below. No logo wall.
- **Blog and newsletter:** each post is its title at half display size with its cover photo as a chip; the newsletter is a link to CFTT's own sign-up page.
- **Contact and finding the farm:** address, phone, and email at display size, the two sets of directions in text, a map link, and the red tractor in the cabbage field as the wall.

## Photos used

All from `sites/farmtotable/docs/photos/`, resized by `tools/build-assets.mjs` (the assets are about 3 MB).

Walls: `harvest-crew-red-tractor-peaks.jpg` (hero), `cabbages-in-harvest-box.jpg` (Our Mission), `farmer-on-old-red-tractor.jpg` (tractor), `broccoli-harvest-snowy-peak.jpg` (volunteer), `crew-in-field-under-mountains.jpg` (closing).

Chips: `hands-transplanting-seedlings.jpg`, `broccoli-crowns-pile.jpg`, `cabbage-head-closeup.jpg`, `tj-beside-new-red-tractor.jpg`, `tj-greenhouse-seedling-tray.jpg`, `volunteer-harvesting-cabbage.jpg`, `acorn-squash-bin-mountains.jpg`. Brand: `brand/logo-seal.png`.

Nobody is named except T.J., whose chip sits in the heading that names him. The man on the old tractor isn't named. No photo suggests anyone pictured receives food.

## Sources for the numbers

- 1996, two-acre garden, and the 2025 pounds: /post/cftt-celebrates-30-years-of-service.
- 24 distribution partners in nine counties: the same post (the About page still says 8).
- $50,000 goal: /post/your-gift-gets-us-moving-help-tj-get-a-tractor-for-colorado-farm-to-table.
- Gift sizes and "It only takes a little to make a big impact.": /colorado-gives-day.
- Shift times, months, and what to bring: /volunteer.

## Judgment calls

- **Donate goes to general giving** (https://www.coloradogives.org/donate/ColoradoFarmtoTable) in the header, the hero, and the closing block, because Colorado Gives Day has passed and that page is always open. The tractor band has its own button to the campaign page (https://www.coloradogives.org/story/0w7lze).
- **The chips sit inside CFTT's headings.** They add pictures between words and change no word, weight, or emphasis. They are decorative (`aria-hidden`), so a screen reader hears the heading as CFTT wrote it. Each wall photo has full alt text.
- **T.J.'s wheelie sentence sits above the tractor photo.** The man in that photo isn't captioned on the site, so he isn't named here. CFTT runs the same photo at the top of T.J.'s letter, which is why the two are together.
- **Headline case.** The page title is in title case on the site; it is in sentence case here, with a period, because it reads as a sentence at this size.
- **Shortened by cutting:** "Seasonal farm operations begin in April and end in October" (the sentence goes on), "Farm shifts start at 7:50 AM and end at 11:00 AM Monday-Friday" (it opens "To avoid high temperatures,"), and "Currently, CFTT works closely with 24 distribution partners in nine counties throughout Colorado" (it goes on to list them).
- **"En español"** is a plain label of mine for the Spanish page link.
- **One motion only.** Day 18's lesson was that stacked motifs read as slop, so the page has one device (two sizes) and one motion.
- No JavaScript: there is no dated event to hide and nothing to toggle.

## Suggested edits for CFTT

- T.J.'s letter calls the old tractor "our Massey 856." The tractor in the letter's own photo is badged International, Farmall 826. Worth a check before the model number is repeated. This page doesn't print it.
- The Spanish button reads "Para espanol haga clic aqui" (missing accents: "Para español haga clic aquí").
- "a hat and some sunscreen" and "Monday-Friday" are shown as CFTT wrote them.
- T.J.'s title varies: "Farm Manager and Director" (team page), "Farm Manager & Director" (post title), and "Farm Manager" (his letter). This page uses the team page's wording under his line and the letter's under the letter.
- The site writes both "TJ" and "T.J." The heading "Meet TJ McDaniel" is the post's title; text uses "T.J." as the newer posts do.
- The About page still says 8 counties; the 30 years post says nine.

## Checks

`node sites/farmtotable/concepts/fable-alt/tools/check.mjs` (from the repo root) checks the contrast pairs, horizontal overflow, tap targets, text sizes, the shared left edge, and display lines at 1440, 1280, 1024, 768, and 390, plus one h1, alt text, the word count, relative URLs, the tractor motion, and the punctuation rules. Screenshots: `node sites/farmtotable/concepts/fable-alt/screens/shoot.mjs`.

## Not done

- Tested in Chromium only. Safari and Firefox without scroll-driven animation support get the static page by design.
- No physical phone test; 390 px is viewport emulation.
