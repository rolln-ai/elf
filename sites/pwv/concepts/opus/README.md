# Every Trail by Name (concept `opus`, Claude Opus 5.6)

**The big idea.** PWV looks after real places with real names, so the lettering hikers read on public-lands road signs is given to those names. Seven trail areas open into their own trails right on the homepage, and three photos carry a name plate with the trail they were taken on, linked to that trail's description.

Open `index.html`. There is no build step and no JavaScript.

## How the three tasks work

The first screen is photo, headline, then three full-width rows. Each row reads left to right as a name, one sentence, and one action, on desktop and phone.

| Row | Sentence covers | Action |
| --- | --- | --- |
| Volunteer | Apply from January, interview in March or April, train in May, patrol at least six days a year | **Put me on the list** (the one solid button) → PWV's recruitment form |
| Find a trail | Descriptions, maps, and regulations by area, with a link to trail conditions | See the trails → PWV's Trail Finder |
| Donate | 100% volunteer, no paid staff, every dollar goes toward the work | Give online → Colorado Gives |

Donate is the solid button in the header, with Join and Find a trail as text links beside it. All three show at 390 px with no menu.

Below, every section repeats the same parts in the same place: name, one sentence, and one solid action on the left, with real detail on the right. The detail changes to suit the task:

- **Become a Member:** a January to May chart of applying, interviewing, and training.
- **Find a Trail:** the seven areas as large native `<details>` rows. Opening one lists its trails with miles and PWV's hiker rating, and each trail links to its PDF. All 62 trail-description PDFs in the crawl are here (Greyrock and Greyrock Meadows share one).
- **Public Workdays:** what to expect, what to bring, and who can participate.
- **Restoration, Kids in Nature, and Your Donation Matters:** the photo and one or two short rows.

## Type

- **Overpass, 800 to 900 (assigned display face).** It is drawn from the U.S. highway sign alphabet, so it suits a page made of place names. The headline is sized by width and height (`min(7.1vw, 11.6vh)`), so a short laptop keeps the photo and all three rows.
- **Cabin, 400 to 700 (text).** A humanist sans with the same open, slightly handmade shapes as PWV's Trebuchet MS. It stays easy to read at 18 to 22 px and is soft enough not to compete with Overpass.

Body text is 20 px on desktop. The first-screen rows are 19 px, and the smallest text on a phone is 18 px.

## Palette

All from PWV's own brand colors, plus the brief's ink.

| Role | Hex | Used for |
| --- | --- | --- |
| Ground | `#F6EFDC` cream | First screen, workdays, Kids in Nature |
| Action and display | `#174314` forest | Headings, solid buttons, name plates, trail section, footer |
| Warm field | `#D4BC4E` gold | Join and Donate grounds, rules and open area on forest |
| Work field | `#8C4303` brown | Restoration |
| Text | `#252525` ink | Body copy |
| Hover | `#0B5D1E` badge green | Button hover |

Contrast, computed with the WCAG formula: forest on cream 9.89:1, ink on cream 13.36:1, white on forest 11.36:1, white on badge green 8.08:1, forest on gold 6.0:1, ink on gold 8.1:1, cream on forest 9.89:1, gold on forest 6.0:1, white on brown 7.19:1, and cream on brown (and the reverse, for its button) 6.27:1. Gold text never sits on cream or white.

Color is never the only signal: the open area also turns its chevron, links are underlined, and each bar in the chart has its months in words.

## Layout and grid

One 1440 px container with 12 columns and a 24 px gutter. Left copy takes columns 1 to 5 and detail takes 6 to 12, including the detail rows, so edges line up down the page. At 900 px and below the two sides stack. Photos have square corners, and only buttons are slightly rounded (6 px).

The lead photo is the full 2048 px panorama on desktop. At 900 px and below it switches to a tighter crop that keeps both faces and the horse. No text sits on any photo.

## Motion

Two CSS scroll motions, both behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`:

1. **The recruitment bars** extend along the months as the chart scrolls in. The text under them never moves.
2. **The creek photo** pans from the near end of the log to the crew on the far bank. On a phone this shows much more of a wide photo than a fixed crop would.

With reduced motion, or in browsers without support, the bars are full length and the photo rests on the crew.

## Inner pages

- **What We Do** (Trail Patrols, Mounted Patrols, Restoration, Kids in Nature): one page each on the same left and right grid, with one color field per program and a name plate wherever PWV names the trail in a photo.
- **Get Involved, Join, and Public Workdays:** Join leads with the January to May chart, then what members do and need. Workdays lead with the next dates and the bring list.
- **Trails and the Trail Finder:** the homepage list at full size, with filters PWV already uses (stock, bicycles, dogs off leash, kids, and winter). Each trail description becomes a web page titled with the trail's name, with its miles, rules, and map, and the PDF kept for printing.
- **Trail Conditions:** newest reports grouped by trail name, each linked to that trail's page. A plain message shows if the reporter can't load.
- **Events:** a dated list with public events first and board meetings marked.
- **Donate:** Colorado Gives first, then mail, employer matching, and the endowment.
- **About Us and History:** mission, board, and documents, with Chuck Bell's own account of 1995 on the History page.
- **Contact:** PWV's topics as a plain list of names, each with one sentence and its form.
- **Members' login:** one footer link, as here.

## Photos

`two-riders-with-horse-wide`, `patrollers-montgomery-pass`, `patrollers-talk-with-hiker`, `north-fork-workday-group`, `log-bridge-creek-wide`, `mounted-patrol-pack-horses`, `kids-in-nature-stream-net`, `bridge-little-beaver-finished`, and the badge. `kids-in-nature-stream-net` is another concept's lead photo, so it appears only far down the page here.

## Judgment calls

- **Readable names were softened** in this folder's copies: the name badges in the lead and Montgomery Pass photos, and five name labels on hard hats in the North Fork photo. The source files in `docs/photos/` still show them. `crew-lifting-rock-green-hats` and `crosscut-saw-by-river` also have readable hat names, so I left them out.
- **The North Fork photo is from a company workday** (September 29, 2025), not an open public one. The page names only the trail. Swap it if PWV has a public workday photo.
- **`patrollers-talk-with-hiker` shows an open map**, not a trash bag as `photos.md` says, so it sits in Find a Trail.
- **Word count:** 470 visible words in the main content at 1440 px. About 60 of those are the trail finder itself (seven area names and the six trails in the open area), so the copy to read is about 410.
- **Miles and ratings** come from PWV's area tables. Where a table gives several distances, the row shows the main one.
- **Founding story:** kept to one line in the footer.

## Suggested edits for PWV

- Trail numbers disagree between pages: Joe Wright is 59 on Find a Trail and 57 on the Upper Poudre table, Cameron Connection is 60 and 58, and Shipman Park is 58 and 57. Elkhorn Creek is also 57. This page leaves trail numbers off for that reason.
- Two names differ between pages: "Crosier Rainbow" and "Crosier Mountain Rainbow", and "Columbine Complex" and its longer list of loops.
- Typos in the area tables: "6.2 mils", "beond", and "mile fo Divide".
- The brief's list also applies: "over 250" and "over 300" members, "650,00 acres", "princlples", "opportunties", "aslo", and "Coloroado". None of these appear on this page.
- PWV writes "roundtrip" as one word, kept as is in the trail list.
