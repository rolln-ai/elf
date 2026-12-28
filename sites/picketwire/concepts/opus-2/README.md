# Every show (opus-2)

The page is one long sentence of every Picketwire show we could find in their own pages, from "Laura of the Shadows" in June 1968 to "Lost in the Bermuda Triangle" in November 2026, and it is set like a raked house: the oldest shows are small at the back, the newest are huge at the front, and the next line is 2027, still open. Boxed titles open onto the stage and fill the screen with that production, and the sentence carries on into what 2027 needs.

There is no header, hero, photo at rest, card, or column. Every line of the page touches both edges.

## How each task gets done

All three are filled ink words inside the same run, on the first screen at every size listed below.

| Task | First screen | Further down |
| --- | --- | --- |
| See a show | "See a show", with "$18, online or by phone. Nothing is on sale yet." beside it and "2027, still to be announced" just before it | "It needs an audience." The price, the four seasons, the gift certificate, why nothing is on sale, and "Check for tickets" |
| Get on stage, or behind it | The largest line on phones and tablets, with the phone number and "just show up at any audition" | "2027 needs", then 21 jobs from Picketwire's own list, then "willingness to work." |
| Become a Patron | "From $20 a year." | "It needs Patrons." All five levels, ending on $20 |

- **A solid word goes somewhere. A boxed title opens. An underlined word is a link.** The run says "Boxed titles open." as its first words.
- "2027" in the run jumps past the shows. A skip link does the same for keyboards.
- The Annual Meeting & Mickie Awards line removes itself after January 30, 2027.

## The openings

- **Scroll:** the wall holds still while each boxed title grows from its own box to the full viewport and closes again, in order. It follows the scroll both ways. Nothing plays by itself.
- **Point:** rest on a boxed title for about a sixth of a second.
- **Tap, click, Enter, or Space:** the production stays open, with "Back to every show" and "Next" at the bottom, under the thumb. Swiping sideways also moves between shows. Escape, a tap on the photo, or a scroll closes it.
- **Keyboard focus** opens it too. Escape closes it and leaves focus on the title.
- The page keeps the light of the last show opened.
- **Phones:** scrolling alone opens every photo. A Christmas Story uses the upright lamp photo.
- **Reduced motion:** no pinned wall and no growing. Titles open at once, on tap or Enter only.
- **Without JavaScript:** the page is a wrapped paragraph. Every task works, and boxed titles link to their photos.

## Type

Archivo, self-hosted (SIL Open Font License, `assets/archivo-OFL.txt`), is the only typeface. It is a plain grotesque with a wide range: 62 to 125 percent width and 100 to 900 weight. Each title gets one of six widths and weights, so neighbors read as separate voices without a table or bullets. `main.js` measures the words and sets every row to the exact width of the screen.

## Color

One flat color and one ink (`#17063F`, the violet-black of the stage). Checked contrast with the ink:

| Page | Hex | From | Ratio |
| --- | --- | --- | --- |
| Start | `#FF5FB0` | The magenta coat and pink wash | 6.63:1 |
| Les Miserables | `#19C8D8` | The teal gown | 9.08:1 |
| A Christmas Story | `#B08CFF` | The violet wash | 7.09:1 |
| Matilda the Musical | `#FFC233` | A yellow T-shirt and the stage floor | 11.48:1 |
| The Wisdom of Eve | `#DAD6EA` | The black and white photos | 13.04:1 |
| Footloose | `#6F9BFF` | The blue stage light | 6.88:1 |
| Lost in the Bermuda Triangle | `#4CC3FF` | The blue tropical shirt | 9.31:1 |

The logo keeps its own colors.

## Checked

- In Chrome at 1920, 1440, 1280, 1024, 768, 750, 720, 390, 375, and 320 px wide: no horizontal scroll and no clipped lines.
- The full wall, including all three tasks, fits the first screen at 1920×1080, 1440×900, 1280×800, 1280×720, 1024×768, 768×1024, 750×950, 750×1334, 390×844, and 375×667, within 5 px. On smaller screens it scrolls normally and does not pin.
- Hover, click, next, Escape, focus, Enter, tap, and back were run by script. Phones were emulated, not physical.
- About 310 words of visible prose, not counting titles. The page weighs about 1.3 MB, and photos load only as they are needed.

## How inner pages would follow

Each page is another run that ends in something to do. A show page is its title at full width, then the cast, crew, and dates as a crowd of names, with its photos behind boxed words. History is this same list with the stories opened up. Get involved starts from the jobs run. Tickets, when a season is on sale, puts the new titles at the front of the wall, where 2027 is now, with dates in the run.

## Judgment calls

- **The list isn't complete, and the page says so.** Picketwire counted 169 productions through December 2023. The page has 80 entries and 76 different titles.
- **Order.** Dated shows run in year order. Undated ones sit where the source allows: six before July 2014, and the Spelling Bee before February 2022. The page shows only the years it can support.
- **"Again"** marks a second production of the same title.
- **Canceled shows are left out:** Chess (2020), the 2020 run of Elf, and A Walk in the Woods (2025).
- **Concerts and variety shows count.** Coming Home, the Valentine Variety Show, 50 Fabulous Years, and All Together Now! were all sold as Picketwire shows.
- **110 in the Shade** rests on thin evidence: an otherwise empty page dated July 26, 1979.
- **A Christmas Story** opens as well as the five shows the brief names, because `photos.md` sources both photos to it.
- **Picketwire's Got Talent** has a sourced photo but doesn't open. It shows one young performer alone.
- **Footloose repeats.** The file is 1080×606, too small to fill a desktop screen honestly, so it tiles like a chorus line and is never enlarged.
- **Matilda** is stacked in two overlapping halves on tall screens, so the whole company stays in view and no child is cropped out alone.
- **"2027 needs"** is ours. Picketwire's words are "always looking for".
- The smallest titles on a phone are about 15 px. All prose is 18 px or more.
- Full-page screenshots use reduced motion, because the pinned wall would leave its scroll distance blank.

## Sources: facts

| Fact | Source |
| --- | --- |
| All-volunteer, on stage since 1968 | `docs/brief.md`, `crawl/pages/history.md` |
| $18, online or by phone, four shows a year | `crawl/pages/gift-certificates.md`, `docs/brief.md` section 3 |
| 2027 season still to be announced | `crawl/pages/current-season.md` |
| No experience needed, box office or any audition, no dues, "willingness to work", the jobs | `crawl/pages/get-involved.md` |
| Patron levels | `crawl/pages/patron.md`, `docs/brief.md` section 3 |
| Runs on volunteers, box office sales, and gifts | `crawl/pages/annual-patron-drive.md` |
| Annual Meeting & Mickie Awards | `crawl/pages/welcome.md` |
| 169 productions through December 2023 | `docs/brief.md` section 4 |
| Address, phone, email, Facebook | `docs/brief.md` section 5 |
| Photos and their shows | `docs/photos.md` |

## Sources: titles

Files are in `docs/crawl/pages/` (p) and `docs/crawl/posts/` (s).

| Title | Year | Source |
| --- | --- | --- |
| Laura of the Shadows | 1968 | p history |
| Guys and Dolls | 1971 | p history |
| Sound of Music | 1974 | p history |
| Show Boat | 1975 | p history |
| The Lion in Winter | 1977 | p history |
| Fiddler on the Roof | 1977 | p history |
| 110 in the Shade | 1979 | s 101-in-the-shade (page date only) |
| On Golden Pond | 1981 | p history |
| A Man For All Seasons | 1983 | p history |
| My Fair Lady | 1983 | s may-time-excitement |
| Death of a Salesman | 1985 | p history |
| Carnival | 1985 | s the-music-of-the-night |
| Nunsense | 1991 | s goheen-to-bring-new-twist-to-picketwire-classic |
| Nunsense II, The Second Coming | 1995 | s goheen-to-bring-new-twist-to-picketwire-classic |
| Carousel | 1997 | p committees |
| Moon Over Buffalo | 1997 | s the-music-of-the-night |
| Fiddler on the Roof, again | 1998 | p history |
| Biloxi Blues | 2000 | p history |
| Nunsense Jamboree | 2000 | s goheen-to-bring-new-twist-to-picketwire-classic |
| Grace and Gloria | 2003 | p history |
| State Fair | 2005 | p history |
| Cat on a Hot Tin Roof | 2005 | p history, p committees |
| Deadwood Dick | 2006 | p committees |
| Arsenic and Old Lace | before July 2014 | s picketwire-players-produce-les-miserables |
| Sylvia | before July 2014 | s picketwire-players-produce-les-miserables |
| Sweeney Todd | before July 2014 | s picketwire-players-produce-les-miserables |
| The Producers | before July 2014 | s picketwire-players-produce-les-miserables |
| 9 to 5 | before July 2014 | s picketwire-players-produce-les-miserables |
| Urinetown: The Musical | before July 2014 | s picketwire-players-produce-les-miserables |
| The Lion in Winter, again | 2012 | p committees |
| Of Mice and Men | 2013 | s murder-mystery-at-the-murder-mystery-opens-in-three-weeks |
| Noises Off | 2014 | s may-22nd-23rd-24th-noises-off-directed-by-corey-higgs |
| Les Miserables | 2014 | s picketwire-players-produce-les-miserables |
| Coming Home | 2014 | s coming-home-musical-concert-september-12th |
| Murder Mystery at the Murder Mystery | 2014 | s murder-mystery-opens-this-week-at-picketwire |
| Yes, Virginia, There is a Santa Claus | 2014 | s yes-virginia-based-on-true-events |
| Valentine Variety Show | 2015 | s get-your-tickets-for-the-3rd-annual-valentine-variety-show |
| Steel Magnolias | 2015 | s tickets-on-sale-now-for-steel-magnolias |
| Into the Woods | 2015 | s magic-comes-to-picketwire-this-summer |
| On Golden Pond, again | 2016 | s on-golden-pond-april-21-22-23 |
| The Legend of Sleepy Hollow | 2016 | s picktwire-players-perform-the-legend-of-sleepy-hollow |
| Make Me an Instrument | 2016 | s make-me-an-instrument-december-1-2-3 |
| The 25th Annual Putnam County Spelling Bee | no year given | p committees |
| The Great Gatsby | 2017 | s 2017-season-starts-strong-with-the-great-gatsby |
| Bonnie and Clyde | 2017 | s bonnie-and-clyde-starts |
| A Christmas Carol | 2017 | s december-is-here |
| The Odd Couple: Female Version | 2018 | s the-odd-couple-closes |
| 50 Fabulous Years | 2018 | s opening-weekend |
| My Fair Lady, again | 2018 | s cast-of-my-fair-lady-dancing-all-night |
| Dracula | 2018 | s prepare-for-dracula |
| Nuncrackers | 2018 | s goheen-to-bring-new-twist-to-picketwire-classic |
| Picketwire’s Got Talent | 2019 | p spring-production |
| Mamma Mia! | 2019 | p summer-production |
| The Crucible | 2019 | p fall-production |
| A Christmas Story | 2019 | p winter-production |
| The 39 Steps | 2020 | p spring-production, s the-39-steps-opens-thursday |
| Nightfall with Edgar Allan Poe | 2020 | p fall-production |
| Drinking Habits | 2021 | p spring-production |
| Picketwire’s Masked Singer | 2021 | p summer-production |
| All Together Now! | 2021 | s all-together-now |
| Almost, Maine | 2022 | p spring-production |
| Matilda the Musical | 2022 | p summer-production |
| The Haunting of Hill House | 2022 | p fall-production |
| Elf the Musical | 2022 | s tickets-now-on-sale-for-elf-the-musical |
| Next to Normal | 2023 | p spring-production |
| The Play that Goes Wrong | 2023 | p summer-production |
| Jekyll & Hyde the Musical | 2023 | p fall-production |
| Peter Pan | 2023 | p winter-production |
| The Underpants | 2024 | p spring-production |
| Oklahoma! | 2024 | s oklahoma-opens-tonight |
| The Sneaky Citizens of Saddlesore City | 2024 | p fall-production |
| Picketwire’s Masked Singer: Christmas Edition | 2024 | p winter-production |
| The Wisdom of Eve | 2025 | p spring-production |
| Anastasia the Musical | 2025 | p summer-production |
| The Little Town of Christmas | 2025 | p winter-production |
| The Best Christmas Pageant Ever | 2025 | p winter-production |
| Come From Away | 2026 | s come-from-away-opens-tonight |
| Footloose | 2026 | s footloose-opens-tonight |
| Fahrenheit 451 | 2026 | s fahrenheit-451-opens-tonight |
| Lost in the Bermuda Triangle | 2026 | s lost-in-the-bermuda-triangle-opens-tonight |
