# In Focus

The lead photo is a child at table height, eyes just over the edge, looking hard at a clear cup. This concept takes that act of close looking as the whole design: one centered column at poster scale, with the museum's own photos shown at true size and never stretched, and each photo comes into focus as it reaches reading position, the way eyes settle on a specimen.

## The idea

WMMI is a museum of looking closely at things that work, from mineral identification in the library to a 35-ton steam engine in the hall. The page makes one commitment at full scale: huge type in solid brand color fields, then a photograph given room and shown honestly. Nothing spins, pounds, rolls, or glows. The only movement is focus itself.

This also answers a practical fact in the photo inventory: several of the best people photos are 900 to 1,200 pixels wide and would break if stretched across a 1440 pixel screen. Here the type carries the scale, and each photo is displayed at or below its native width, so a small photo is a chosen size on the grid, not a failure.

## Type

- Display: Unbounded Medium (500), as assigned, exactly as wmmi.org sets its headings, but at poster scale. It is the museum's own voice turned up, so the concept argues for keeping it rather than importing a stranger's personality. At 3.5rem the headline reads as a poster, which suits a museum whose hall is full of nameplates and machine plates.
- Text: DM Sans (400, 500, and 700), the live site's text face. It is plain, warm, and already familiar to returning visitors, and its round forms sit quietly under Unbounded's wide geometry. Keeping it also means a future build changes one thing at a time.

Body text is 19px on desktop and 18px on phones, with a 1.65 line height and a measure of about 65 characters. Headings keep `overflow-wrap: normal`, so no word ever breaks in half.

## Palette

Role tokens, so one color has one job:

| Token | Hex | Job |
| --- | --- | --- |
| `--maroon` | `#7D0C00` | Hero and header ground, primary buttons on light grounds, prices and list links on cream |
| `--deep` | `#4A0700` | The giving band ground, button hover |
| `--copper` | `#7D4500` | One band ground ("What's Mined is Yours"), links and rules on light grounds |
| `--cream` | `#E9E3B8` | Alternate ground, text and solid button on dark grounds, logo patch |
| `--ink` | `#222222` | Body text on light grounds |
| `--black` | `#231F20` | Footer ground |
| `--paper` | `#FFFFFF` | Light ground, text on maroon, deep maroon, and copper |

Contrast pairs used, from brief section 6 and checked against WCAG AA:

- White on maroon: 10.9:1. Cream on maroon: 8.4:1.
- White on deep maroon: 15.9:1. Cream on deep maroon: about 12:1.
- White on copper: 7.7:1. Copper on white: 7.7:1. Copper on cream: 5.9:1.
- Cream on logo black: 12.5:1.
- Maroon on cream: 8.4:1. Ink on white and ink on cream: above 12:1.

Maroon and copper are never set on black. The logo's black wordmark would vanish on maroon, so the logo always sits on a small cream patch, in the header and the footer alike.

## Layout and grid

One container (74rem, shared side padding) holds every section. Inside it, the whole page is one centered column: headings and text sit on a 42rem measure, photos sit wider on the same center line, and lists sit on a 52rem measure. The first screen's assigned structure (headline and photo stacked in one centered column, photo wider than the text) simply continues down the page, so there are no competing column systems and no stair-stepped edges.

Photos have square corners. Buttons are pills, one solid button per block, with text links beside them. Admission prices and program links are ruled lists, not cards.

The one solid button in the header is Museum Tickets, in cream on maroon, because most visitors come to visit. Donate is a strong underlined text link beside it. On phones both stay in the header without a menu, and the nav wraps to its own row below them. Hours and address sit in one plain line at the top of the hero.

Color does the pacing: maroon hero, cream visit, white exhibits, copper for the assigned line, cream education, white farmhouse, deep maroon giving, and a black footer. No bright photo band sits directly under the dark hero, because the lead photo is inside the maroon field and the next ground is cream.

## Motion

One motion only. Photos below the hero start slightly blurred and a touch enlarged, then come into focus as they enter, using a CSS scroll-driven animation (`animation-timeline: view()`, range entry 0% to 75%). It is set in its own declaration after the shorthand, gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, and photo wrappers use `overflow: clip` so the timeline cannot freeze. Every in-between state is just a softer photo, never a broken shape. Text never moves.

With reduced motion, or in a browser without scroll timelines, the page is complete and static, with every photo sharp. The small script only adds a cream rule under the sticky header after scrolling, and the page works without it.

## What it would do on inner pages

The system is a column, a scale, and a set of color fields, so inner pages keep the same container, measure, photo sizes, and ruled lists.

- Plan your visit and tickets: maroon first screen with hours, address, and admission as a ruled list, then the Corliss hall photo at full width and one Tickets button. No dated holiday hours.
- Exhibits and campus: one exhibit per stretch, name at poster scale, one short text, and one photo at true size, indoors on white and outdoors on cream.
- The Reynolds House: a white page with the house photo wide, the tour facts as a ruled list, and one booking button.
- Education: field trips, in-reach, out-reach and kits, STEAM Camp, and Homeschool Days each get the cream ground, one people photo at true size, and their forms as the single solid button. Lesson names become ruled lists, never cards.
- Events, lectures, and rentals: dated items in ruled lists that can hide by date, with rentals using the library, theater, hall, Hay Barn, and campus photos at true size.
- Research library: ink on white, quiet, with the stacks photo and the catalogue as the primary link.
- Donate, Membership, and Legacy gifts: deep maroon ground, one solid cream button per page, and levels as ruled price lists.
- Volunteer: cream ground with the docent photo, role names as a ruled list, and the interest form as the one button.
- Mission and history, Team, and Contact: white ground, one agreed mission wording, the history as plain text instead of lightboxes, named staff only where the site names them, and contact details in the footer pattern.

## Photos used

All from `sites/wmmi/docs/photos/`, copied into `assets/` as WebP at or below native width (assets total about 1.2 MB):

- `lead-steam-camp-glass.webp` from `steam-camp-glass.jpg` (assigned lead)
- `corliss-engine-hall.webp`
- `mine-drift.webp` (shown at its native 901 pixels or smaller)
- `gold-panning-hands.webp` (cropped above the photographer's watermark at its foot)
- `fluorescent-mineral-room.webp`
- `stamp-mill-tramway.webp`
- `steam-camp-buoyancy.webp` (cropped inside its painted white edge)
- `reynolds-house.webp`
- `docent-kids-machine-hall.webp` (shown below its native width, in the giving band)
- `logo-stacked.png` from `photos/brand/`

No one in these photos is named by the site, so no one is named or captioned with a role here. Alt text describes only what each photo shows, using exhibit names the site itself uses.

## Judgment calls and suggested edits

- The home page carries about 435 words of visible text outside the footer. To get there, some of the museum's sentences were shortened, never rewritten. The full Reynolds House register sentence, the stamp mill weather clause, and the longer Homeschool Days sentence were left for their inner pages.
- Admission is shown as a ruled price list from brief section 4, because a family deciding this week needs prices without a second click. Prices should be confirmed with the museum before any real build.
- "A different STEM or Colorado History topic each month" joins the Homeschool Days sentence with the page's monthly cadence from the brief. It is the only line assembled from two of their statements.
- Suggested edits, not fixed silently: the assigned headline and several quoted sentences miss serial commas ("historic machinery, interactive exhibits, guided tours and educational experiences", "produce, use and consume", "loud, cramped and difficult"); the site writes "Why Must We Mine??" with two question marks; "30 minute tour" wants a hyphen; and three different mission wordings appear on three pages, so the museum may want to settle on one.
- Fonts load from Google Fonts, as the live site already does. There are no other outside scripts, embeds, forms, maps, or videos, and every link points at a real destination from the brief.
