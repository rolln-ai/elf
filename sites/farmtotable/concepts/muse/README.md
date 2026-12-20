# On the List

Colorado Farm to Table sells nothing, and yet it keeps careful books: 98,999 pounds in 2025, counted crop by crop, and food pantries write before the seeds are in the soil "making sure we are on the list." This concept keeps the homepage like that ledger, with a ruled margin down every sheet, figures set in a mono face and totaled with the accountant's double rule, and the partner food banks entered by name, one ruled line each.

## Type

Headings and buttons use Wix Madefor Display (700 and 800), the organization's own display face, so the page keeps the current site's voice at a larger and calmer scale. Body text uses Wix Madefor Text at 20 px on desktop and 18 px on phones, with a 1.6 line height and a measure of about 65 characters. Figures, and only figures, use IBM Plex Mono (600), because a ledger entry should look entered, not decorated. Fonts load from Google Fonts, and the page falls back to system faces without them.

## Palette

One color has one job:

| Token | Hex | Job |
| --- | --- | --- |
| `--paper` (Cream) | `#F0E4D8` | page ground |
| `--cloud` (White Cloud) | `#FFFFFF` | ledger sheets and the header |
| `--ink` | `#0D2120` | text on light grounds, and the footer ground |
| `--field` (Green Field) | `#006A3A` | links on white, the Volunteer button, and the closing band |
| `--teal` | `#285A5B` | the partners sheet |
| `--dirt` (Red Dirt) | `#923A22` | the Donate button, the ledger margin rule, and the focus ring on light grounds |
| `--corn` (Yellow Corn) | `#E69805` | the tractor sheet, and the Donate button on the closing band, always with dark text |
| `--sky` (Blue Sky) | `#78B4C0` | the T.J. sheet, always with dark text |

Text and UI pairs checked (every text pair passes WCAG AA at 4.5:1 or better):

| Pair | Contrast |
| --- | --- |
| ink on Cream | 13.38:1 |
| ink on white | 16.73:1 |
| white on Green Field | 6.72:1 |
| white on deep teal | 7.77:1 |
| white on Red Dirt (Donate) | 7.37:1 |
| ink on Blue Sky | 7.24:1 |
| ink on Yellow Corn | 7.06:1 |
| Green Field links on white | 6.72:1 |
| white on ink (footer) | 16.73:1 |
| Red Dirt focus ring on white (UI) | 7.37:1 |

Focus rings switch to white on the dark sheets and the footer, and to ink on the corn and sky sheets, so the ring stays visible on every ground.

## Layout and grid

Every section sits in one container (1240 px at most, 24 px gutters, 16 px on phones) and on one 12-column grid with 24 px gaps, so text, photos, and color sheets share the same column lines at 1440, 1024, 768, and 390. Each sheet carries the same red double margin rule at the same offset, and its padding clears that rule, so the rule reads as one book under the whole page. Copy and photo pairs split 6 and 6, the closing splits 5 and 7, and the partners ledger runs full width in two ruled columns. Sheets are sized to their content, and photos use fixed aspect ratios on the grid, so no patch is half empty. Below 820 px the grid becomes one column, and below 560 px the hero turns into a solid Green Field sheet with the photo first and the copy below it, so no text ever sits over a face.

## Motion

There is one motion, and it belongs to the ledger. As a figure (98,999 pounds, $50,000, $50, 7:50 AM, and the words "at no cost") or a partner row scrolls into view, its rule is drawn from left to right, the way an entry is ruled off and totaled. It is CSS only, using `animation-timeline: view()` set in its own declaration after the shorthand, gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, and ancestors use `overflow: clip`. With reduced motion, or in a browser without scroll-driven animations, every rule is simply present from the start, and the page is complete and still. Nothing moves text while it is being read, and there is no JavaScript.

## Donate and Volunteer

The header holds Volunteer as a text link and Donate as the one solid button, and both stay visible on a 390 px phone because the header sticks. Every Donate button goes to the Colorado Gives tractor story (https://www.coloradogives.org/story/0w7lze), because it is December, every DONATE button on the current site already points there, and the campaign gives a donor one concrete thing to fund. The general ColoradoGives.org page and Harvest Circle monthly giving sit beside it as text links in the tractor sheet, and the general donate page is linked again in the footer. Volunteer buttons go to the ChaffeeVolunteers.org agency page, with the Spanish-language volunteer page as a text link.

## Inner pages

- **About and Our History:** the same white sheets, with the 1996 garden and the 2006 nonprofit registration as ledger entries in prose, the awards as ruled rows, and the annual reports and 990s as a plain linked list. The margin rule and the mono figures for report years carry over without a timeline graphic.
- **Our Team:** one sheet per person group, with T.J.'s portrait at the size used here and board head shots small, each name and role entered like a ledger line. No equal-width card row.
- **Our Impact:** each year's pounds stay in sentences, as on this page, with the double rule under each figure. The mixed-year stat strip on the current /impact page does not return.
- **Volunteer and the Spanish page:** the volunteer sheet from this page becomes the whole page, with shifts, what to bring, and where the farm is as ruled entries, one solid button to ChaffeeVolunteers.org, and the same layout in Spanish.
- **Donate and the tractor campaign:** the corn sheet becomes the campaign page ground, with T.J.'s tractor letter in full, the gift levels as ruled entries with mono figures, and one Donate button. No progress bar or thermometer.
- **Harvest Circle:** a sky sheet, with monthly giving explained in their words and the membership levels as ledger rows.
- **Partners:** the teal ledger at full length, all 24 distribution partners and the contributors in ruled columns, with the county sentence at the top.
- **Blog and newsletter:** post titles and dates as ruled rows on a white sheet, newest first, with the newsletter signup linked out to their own page, never embedded.
- **Contact and finding the farm:** the footer contact block as a sheet, with the Hwy 291 and Smeltertown directions in their words, the Google Maps link as a text link, and the phone as a `tel:` link.

## Photos used

All from `sites/farmtotable/docs/photos/`, copied into `assets/` as WebP (the seal stays PNG), 1.3 MB in total:

| File on the page | Source photo | Notes |
| --- | --- | --- |
| `assets/hero-squash.webp` (1200 px) | `volunteer-holding-yellow-squash.jpg` | An unnamed volunteer, grinning, holding yellow squash. He leads because the page should open on a person and a genuine smile, and because the wide harvest scenes are the likelier picks tonight. |
| `assets/hands-broccoli.webp` (1400 px) | `hands-holding-broccoli-crowns.jpg` | Hands and broccoli, no face, beside Our Mission. |
| `assets/tj-broccoli.webp` (843 px) | `tj-crouching-in-broccoli.jpg` | T.J. McDaniel, named by the site, shown at about half the sheet width so the 843 px source is never stretched. His quote sits beside his own photo. |
| `assets/old-red-tractor.webp` (1400 px) | `farmer-on-old-red-tractor.jpg` | The cover of "T.J. Needs a New Tractor." The man is not captioned by the site, so the caption and alt text name nobody. |
| `assets/packing-cabbage.webp` (1180 px) | `volunteers-packing-cabbage-bins.jpg` | Unnamed volunteers packing cabbage, shown at about half width. |
| `assets/cabbages-box.webp` (1600 px) | `cabbages-in-harvest-box.jpg` | Hands laying cabbage in a harvest tote, beside the closing tagline. |
| `assets/logo-seal.png` (288 px) | `brand/logo-seal.png` | The seal, shown small in the header on white, since the file sits on white. |

Nobody pictured is presented as a recipient of food, and no quote sits beside a photo of someone who did not say it. Aubrey Tamietti's quote sits in the partners ledger with no photo beside it.

## Words and numbers

The page holds 439 words of visible text in the main content, by a browser count. Every heading is the organization's own: the headline is brief option 3 with "We" added as the brief allows, and the section headings are "Our Mission," "Meet TJ McDaniel," "Your Gift Gets Us Moving," "How to Volunteer with CFTT," "Our Partners," and the home page tagline "Grow More. Give More. Feed More." Numbers sit in sentences, with sources: 98,999 pounds in 2025 (the 30 years post and the November 14, 2025 post), 24 distribution partners in nine counties (the 30 years post), nearly 100 dedicated volunteers (the 30 years post), the 15-acre farm (the June 2024 planting post), the $50,000 tractor goal (the October 29, 2026 campaign post), the 50 hp tractor and the 50+ year Massey 856 (T.J.'s November 9, 2026 letter, quoted by cutting), "$50 yields 25 pounds of donated produce" (/colorado-gives-day), and the 7:50 AM shift (/volunteer). The crop sentence on Our Mission keeps the em dash from /about, because it is their punctuation in their words.

## Judgment calls

- The hero figure sentence names only the 2025 pounds, and the partner sentence carries the 24 partners and nine counties, so the same numbers do not appear twice and the page stays under the word limit.
- Six of the 24 partners are entered in the ledger, with a link to the full list, so the rows stay readable on a phone. Their capitalization matches the partner list as given in the brief, including "Care And Share Food Bank" and "Food Bank Of The Rockies."
- The county sentence is verbatim from the 30 years post, including "San Luis Valley" inside a list of counties. It is listed below as a suggested edit rather than changed silently.
- The Spanish volunteer link is labeled in plain English ("Spanish-language volunteer page") instead of repeating the site's "Para espanol haga clic aqui," and the accents are listed below as a suggested edit.
- "CFTT is raising $50,000" shortens the campaign post's sentence by cutting, and "April to October" shortens the volunteer page's season sentence the same way.
- No event is shown, because the site lists no 2026 dates for Earth to Table or gleaning day, and no script was needed to hide one.

## Suggested edits for the organization

- /about says "CFFT" once, where CFTT is meant.
- The Colorado Gives banner says "a much-need new tractor," where "much-needed" is meant.
- The volunteer Spanish link, "Para espanol haga clic aqui," is missing its accents (español, aquí).
- The 30 years post lists "San Luis Valley" among nine counties, and the valley is a region of several counties, so the sentence would read better as "nine counties and the San Luis Valley" or with the valley's counties named.
- /about still says 8 Colorado counties and "1 in 7," while newer pages say nine counties, so the older page could be brought in line.
- The team page calls T.J. "the second farmer in Colorado Farm to Table's 25-year history" and spells him "T.J. McDaniels" once, and the organization turned 30 in 2026.
- The tractor sheet here drops the em dashes from the site's gift levels, per the brief, and the "$50 yields 25 pounds" line needs no dash.

## Checks run

Served from a sub-path with relative URLs only, the page was checked in Chromium at 1440, 1024, 768, and 390: `document.documentElement.scrollWidth` equals `innerWidth` at all four, no element extends past the viewport, one `h1`, alt text on every image, no console errors, and Donate and Volunteer both visible in the header at 390. Screenshots are in `screens/`, made by `screens/shoot.mjs` from the repo root.
