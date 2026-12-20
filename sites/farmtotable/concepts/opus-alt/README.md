# More (opus-alt, Claude Opus 5.5, Day 20 round 2)

**The idea.** Colorado Farm to Table already has a three-part promise, "Grow More. Give More. Feed More.", and this homepage is built on it: after the hero, each of those three phrases is set as wide as the grid allows, in its own seal color, and opens one chapter (Grow for volunteering, Give for the tractor campaign, and Feed for the partners the food goes to). The one motion is the tagline's own word: each phrase widens from Archivo's narrowest width to its widest as it scrolls in, so "More." literally takes more room.

Open `index.html` from any static server. It uses relative URLs only.

## Why this and not round 1 again

- **First screen shape.** No text beside a photo. A full-bleed photo runs edge to edge under the header, and the headline sits below it on a full-width Red Dirt band. On desktop that band holds a two-line headline across the whole grid, the sub line on the left, and Donate and Volunteer on the right. On phones it is the same order: photo first, then the copy on solid Red Dirt.
- **Different photos.** The hero is `broccoli-harvest-snowy-peak.jpg` (three volunteers in broccoli, snow on the peaks behind, which suits December). None of round 1's heroes appear, and the yellow squash T-shirt photo isn't used anywhere.
- **Different headline.** "Growing healthy food for Coloradans in need." is CFTT's own page title (brief section 2, option 4), set in sentence case without changing a word. The sub line is option 2 shortened: "A volunteer-powered nonprofit farm in Salida that grows fresh produce for distribution to food banks throughout Colorado." Together they cover what CFTT does, where, and for whom.
- **Different palette lead.** Red Dirt leads (hero band, Feed heading, Feed button), deep teal carries the Grow chapter, and Yellow Corn carries the Give chapter as a full ground with dark text. Green Field and Blue Sky appear only in the seal.
- **Different type.** Round 1 all used Wix Madefor Display. This uses a wide, heavy grotesque (below).
- **No cutouts, no broken frames, no held-out or handoff gesture, no hearts, no ledger rules.** Photos sit whole, edge to edge, and never move.
- **The avoid list.** The tagline is CFTT's own words, not a seed-to-plate journey: the three chapters are not numbered steps, and nothing grows, sprouts, or counts up. There are no crop rows, ridge lines, sunrises, maps, counters, progress bars, crates, or calendars. The widening word is a type motion; it doesn't reuse Day 8's word light-up (which recolored reading text), Day 16's widening rooms (which widened sections), or any earlier day's motif.

## Type

- **Display: Archivo** (Google Fonts, SIL OFL), variable width 62% to 125% and weight 500 to 900. Wix Madefor Display has no width axis, and the concept's one motion needs one. Archivo is a sturdy grotesque whose expanded cut has the broad, flat-sided capitals of the seal's ring lettering and the hood badges on the farm's red tractors. Weights: the tagline phrases at 900 and 125% width, the headline at 800 and 116%, section heads at 800 and 112%.
- **Text: Wix Madefor Text**, the partner of CFTT's brand display face, so the brand's family is still in the page. Body is 20 px on desktop and 18 px on phones, line height 1.6, one measure of about 62 characters.
- Big headings never break inside a word (`overflow-wrap: normal` on headings; the tagline is `nowrap` on wide screens and stacks one word per line on phones).

## Palette

Role tokens (in `styles.css`). Each color has one job:

| Token | Hex | Job |
| --- | --- | --- |
| `--ground` | `#F0E4D8` Cream | page and header ground, Feed chapter ground |
| `--ink` | `#0D2120` | text on Cream and Yellow Corn, footer ground, Give button fill |
| `--red-dirt` | `#923A22` Red Dirt | hero band, Feed heading, Feed button |
| `--teal` | `#285A5B` deep teal | Grow chapter ground |
| `--corn` | `#E69805` Yellow Corn | Donate fill, Give chapter ground, Grow heading |
| `--on-dark` | `#F0E4D8` Cream | text on Red Dirt, teal, and the footer |

Contrast pairs used, checked with the WCAG formula:

| Foreground on ground | Ratio | Used for |
| --- | --- | --- |
| ink on Cream | 13.38:1 | body text, header, Feed text |
| Cream on Red Dirt | 5.89:1 | hero headline and text, Feed button label |
| Red Dirt on Cream | 5.89:1 | "Feed More." heading |
| Cream on teal | 6.21:1 | Grow chapter text |
| Yellow Corn on teal | 3.28:1 | "Grow More." only, at 54 px and up (large text, AA needs 3:1); also the focus ring there (UI, 3:1) |
| ink on Yellow Corn | 7.06:1 | every Donate button label, Give chapter text |
| Yellow Corn on ink | 7.06:1 | "Donate to the tractor" button label |
| Cream on ink | 13.38:1 | footer |
| Yellow Corn on Red Dirt | 3.11:1 | focus ring and Donate edge in the hero (UI, 3:1) |

White text never sits on Yellow Corn, Blue Sky, or Green Energy. The header Donate gets a 2 px ink border because Yellow Corn against Cream is only 1.90:1. Focus is a 3 px outline whose color changes with the ground (`--focus`). Color never carries meaning on its own; every link is underlined. A `forced-colors` rule gives buttons a system border.

## Layout and grid

One container (1312 px max, side padding 20 to 64 px) and one twelve-column grid (four columns under 760 px) for every section, header, and footer. Each chapter has the same order: tagline phrase across the full grid, a full-bleed photo, then the body on columns 1 to 6 and 8 to 12 (in Give, T.J.'s photo on 1 to 5 and the text on 7 to 12). Text, buttons, and the phrase all start on the same left column line at 1440, 1024, 768, and 390. Section spacing is up to 8.5rem, and section heads run up to 2.6rem, so the page below the fold keeps the first screen's scale. No horizontal scroll at 1440, 1024, 768, or 390 (checked with `scrollWidth - innerWidth = 0`). Visible text is about 326 words, not counting the footer.

## Motion

One scroll-driven motion, CSS only: each `.more` phrase animates `font-stretch` from 62% to 125% on a `view()` timeline, from `entry 10%` to `cover 42%`, so it reaches full width before it reaches the middle of the screen and is still while you read it. It is gated behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`, with `animation-timeline` in its own later rule. Ancestors use `overflow: clip`, not `hidden`. Without it (reduced motion, or a browser without scroll timelines), the phrases sit at full width, which is the designed static state. Photos never move. A sampled check at 1440, 1024, 768, and 390 read 62%, 88%, 117%, 125%, and 125% as "Grow More." scrolled up the screen.

## Donate links

- **Header, hero, and Give chapter: the tractor campaign**, https://www.coloradogives.org/story/0w7lze. It is CFTT's current ask, it's what every Donate button on their site uses, and the page takes gifts after Colorado Gives Day. The copy never says "today" or counts down. When the campaign closes, swap these to https://www.coloradogives.org/donate/ColoradoFarmtoTable.
- Monthly giving links the Harvest Circle page (/members-and-partners), and the mailing address is in the Give chapter.
- Volunteer in the header jumps to the Grow chapter, whose button goes to the ChaffeeVolunteers.org agency page, with the Spanish page beside it.

## Inner pages

Every inner page opens on a full-bleed photo and its own wide heading on one of the four grounds, then the same twelve-column body. The widening motion runs only on the homepage's three tagline phrases, and inner pages keep their headings still.

- **About and Our History** (Red Dirt): the mission and vision, Tony Madone Jr.'s 1996 garden, the 2006 nonprofit date, the awards as a plain list, and the annual reports and 990s as linked rows.
- **Our Team** (Cream): T.J. first with his three photos and his quotes, then Kelly Church, and the board as small head shots on the grid.
- **Our Impact** (Cream): the 2025 harvest as sentences from the 30 years post, with a source line under each, instead of the current mixed-year stat strip.
- **Volunteer and the Spanish page** (teal): one page with the what-to-expect details, the farm and greenhouse locations with a map link, and the ChaffeeVolunteers.org button. The Spanish page is the same layout, with `lang="es"`. This drops the "Since you've already signed up" step.
- **Donate and the tractor campaign** (Yellow Corn): T.J.'s letter in full beside his photo, the campaign's own gift levels as a plain list, Harvest Circle, and checks by mail.
- **Harvest Circle** (Yellow Corn): the monthly giving line and its Colorado Gives link.
- **Partners** (Red Dirt): the distribution partners by county as a static alphabetical list, never a logo wall, plus the Aubrey Tamietti quote without a photo.
- **Blog and newsletter** (Cream): post titles as a list on the grid, with a link out to the newsletter signup page (no embedded form).
- **Contact and finding the farm** (ink footer ground): address, phone, email, the Hwy 291 and Smeltertown directions, and a map link.

## Photos used

All from `sites/farmtotable/docs/photos/`, resized to WebP in `assets/` (1000 and 2000 px for full-bleed; the folder is about 2.5 MB):

- `broccoli-harvest-snowy-peak.jpg` (hero): unnamed volunteers, alt text says volunteers.
- `transplanter-crew-1.jpg` (Grow): volunteers on the transplanter in June.
- `red-tractor-cabbage-field.jpg` (Give): the old red tractor and trailer, no one named.
- `tj-crouching-in-broccoli.jpg` (Give): T.J. McDaniel, named as the site names him, with his own quote beside it.
- `harvest-crew-red-tractor-peaks.jpg` (Feed): the harvest crew, no quote beside it.
- `brand/logo-seal.png`, trimmed, in the header and footer.

No text sits over any photo. No one pictured is shown as a recipient.

## Sources for words and facts

- Headline: the home page title. Sub line: /members-and-partners.
- "In 1996, career farmer Tony Madone Jr. planted a two-acre garden in Salida and donated every harvest to those in need.": /post/cftt-celebrates-30-years-of-service.
- Staff, shifts, what to bring, "It's easy to lend a hand. No experience required!", and "We harvest in the morning...": /volunteer.
- Campaign sentence and $50,000: /post/your-gift-gets-us-moving-help-tj-get-a-tractor-for-colorado-farm-to-table. The Massey 856 and the T.J. quote: /post/t-j-needs-a-new-tractor (November 9, 2026).
- Harvest Circle line: /members-and-partners. Mailing address: /donations-appreciated.
- 98,999 pounds in 2025, and 24 partners in nine counties: /post/cftt-celebrates-30-years-of-service.
- Footer legal line, address, phone, and email: the site footer. Farm and greenhouse directions: /volunteer.

## Judgment calls

- **Arranged wording** (shortened or rejoined, no facts changed): "Today, with only one full-time farmer..." joins two /volunteer sentences; "Farm shifts run 7:50 to 11:00 AM, Monday to Friday, April to October" rejoins the shift and season lines; "Bring work gloves, a water bottle, a hat, and sunscreen" shortens their sentence and adds the Oxford comma; "This is Colorado Farm to Table's first-ever tractor and equipment campaign..." changes "is launching" now that the launch is past; "The farm's Massey 856 is more than 50 years old and needs another engine rebuild" restates T.J.'s "over its 50+ years and is needing another engine rebuild"; "In 2025, the farm yielded 98,999 pounds of cabbage, broccoli, and squash" shortens the four-crop sentence.
- The tagline phrases are used as h2 headings. "How to Volunteer with CFTT," "T.J. Needs a New Tractor," and "Our Partners" are CFTT's own headings and titles. Footer labels ("Contact," "The Farm," "More") are plain one-word labels; "More" is the site's own menu label.
- No events, dates, or gleaning day are shown, since the site has no 2026 dates.
- No hunger statistic, no Larry Martinez quote (its "past 3 years" is stale).

## Suggested edits for CFTT (not shown on this page, or shown as written)

- The footer line is shown as written: "501 (c)(3) non-profit" would usually be "501(c)(3) nonprofit."
- The Spanish volunteer button reads "Para espanol haga clic aqui"; it should be "Para español, haga clic aquí." This page links it as "En español."
- T.J.'s letter ends "the proper tools for job" (missing "the"); not quoted here.
- /volunteer lists "a hat and some sunscreen" without a serial comma; shortened here.

## Unfinished or unchecked

- Checked only in Chromium (Playwright). Browsers without scroll timelines get the static full-width phrases by design, but I didn't open Safari or Firefox.
- No automated axe run; headings, alt text, focus, `lang`, and contrast were checked by hand and by script.
