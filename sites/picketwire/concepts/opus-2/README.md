# Every show (opus-2)

A wall of every Picketwire show we could find, newest first, each one a button. Haydn found the first version "REALLY hard to use", so this version drops the scroll-driven photo openings and hover pop-ups, and makes everything something you press.

## How it works

- **The menu** (Past shows, Tickets, Get involved, Become a Patron, and Visit) stays along the top, or under the thumb on phones, and shows where you are.
- **The wall:** press any of the 80 titles to see when it ran, a line about it, photos where Picketwire has them, and the page it came from. Small pictures mark the six shows with photos.
- **Finding a show:** filter by years, by photos, or type part of a title. The wall resets to fill the width.
- **Inside a show:** Earlier, Later, Close, Escape, arrow keys, and the browser's Back button all work, and each show has its own address.
- **Get involved:** pick jobs, and the email button writes a draft that names them.
- **Tickets:** says plainly that nothing is on sale, and adds up a gift certificate at $18 a ticket.
- **Without scripts** every section and link still works. The wall asks for JavaScript.

## Look

Archivo is the only typeface, in six widths and weights so that neighbors read apart. One flat page color and one ink (`#17063F`). The page starts pink (`#FF5FB0`, 6.63:1) and takes the stage-light color of the last photo show opened (all 6.63:1 or better).

## Tested

`screens/use.mjs` uses the page the way a visitor would, in Chromium and in WebKit (Safari's engine), at 1440, 1280, 1024, 750, 390, and 320 px, by click or by tap: find out about tickets, pick jobs and check the email, pick a Patron level, open an answer, search for a show, go back, page through photos, and use the menu by keyboard (Chromium only). It also opens all 80 shows and checks for sideways scrolling, cut-off text, and targets under 44 px. An axe scan runs separately. Phones are emulated, not physical.

Run it with `python3 -m http.server 8828` in `sites/picketwire`, then `node sites/picketwire/concepts/opus-2/screens/use.mjs KEY chromium http://127.0.0.1:8828` from the repo root, with `opus-2` or `astra-2` as KEY.

## Facts

Tickets, jobs, levels, hours, access, and age guidance come from `docs/brief.md` and `docs/crawl/pages/` (gift-certificates, faq, get-involved, patron, seating-chart, and costume-shop). Show dates and one-line facts are in `data.js`, and each show links to the Picketwire page it came from. The email button only opens the visitor's own mail app with a draft. Nothing is sent or stored.

## Judgment calls

- The list isn't complete, and the page says so. "Year unknown" holds six shows staged before July 2014 and one with no year given.
- 110 in the Shade rests on a nearly empty page dated 1979, and its entry says so.
- Canceled shows are left out: Chess (2020), the 2020 run of Elf, and A Walk in the Woods (2025).
- Picketwire's Got Talent has a photo we don't show, because it is of one young performer alone.
- Photos are never enlarged past their size or cropped in the viewer.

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
