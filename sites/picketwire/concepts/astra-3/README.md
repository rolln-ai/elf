# The house on San Juan

Take the front wall off the brick auditorium and you can see a show coming together, all the way from the prop barn to the piano. Choose a room and its lights come up beside a photograph and the thing you came to do.

## Try it

Open [the house](index.html) in a browser. No account or build is needed. The menu stays above the drawing. Each whole room is a link with its name and a plus sign. Inside a room, a strip of small drawings leads straight to any other room. All rooms, Home, Escape, and browser Back give visitors ways out.

- [See a show](index.html#shows) opens the box office. Nothing is on sale. The panel explains the 2027 announcement, the $18 price, [online ticketing](https://www.picketwireplayers.org/tickets/), phone reservations, the four 2026 shows, and [gift certificates](https://www.picketwireplayers.org/gift-certificates/).
- [Get involved](index.html#join) opens the stage. The pit, booth, costume house, and barn lead to the same jobs with photographs and information specific to each room. All 21 jobs are in view, and any combination can be chosen. The selection becomes an editable email draft to info@picketwireplayers.org. The visitor can also call or [read the volunteer page](https://www.picketwireplayers.org/get-involved/).
- [Become a Patron](index.html#give) opens the seats and balcony. Choose one of five yearly levels to see the range to enter on [Picketwire’s donation page](https://www.picketwireplayers.org/donate/). The visitor enters the actual amount there.
- [Visit](index.html#visit) opens the front doors. The panel gives the address, [directions](https://www.google.com/maps/dir/?api=1&destination=802+San+Juan+Ave%2C+La+Junta%2C+CO+81050), the 2026 show times, wheelchair information, and the box office number.

## Drawing and type

The arched lettering, brick, trusses, sconces, rounded proscenium, and red seats come from the building photographs. The SVG in [index.html](index.html) uses repeated pieces for seats, clothes, beams, and people. The dancers, seascape, sleeping patron, cat, and arrangement of rooms are inventions for this drawing. The stage scene depicts no particular production. The drawing brings separate buildings together and makes no claim about the floor plan. The leg lamp and pirate hats refer to props and costumes in Picketwire’s photographs.

The broad ends of Corben echo the curved sign over the front doors. Winky Sans keeps the menu, room names, and 19 px reading text compact. Both [Corben](assets/corben-license.txt) and [Winky Sans](assets/winkysans-license.txt) are local Latin WOFF2 files from Fontsource under the SIL Open Font License.

| Use | Foreground / background | WCAG contrast |
| --- | --- | --- |
| Menu | #FFF4D7 / #142E48 | 12.66:1 |
| Title against the ink edge | #FFDB70 / #18233B | 11.63:1 |
| Room signs and panel | #18233B / #FFF4D7 | 14.28:1 |
| Main action | #FFFFFF / #105A5B | 7.97:1 |
| Chosen jobs and gifts | #18233B / #FFDF83 | 12.02:1 |
| Panel link on hover | #922B23 / #FFF4D7 | 7.40:1 |
| Drawing note | #F6D59D / #18334A | 9.26:1 |
| Footer | #FFF4D7 / #10283D | 13.76:1 |

I also sampled the sky under the introduction with the text hidden in Chromium and WebKit at 18 widths from 320 through 1920 px. The lowest measured ratio for #FFF9E7 was 5.27:1.

At 750 px, the stage, pit, and auditorium span both wings. At 680 px and below the house becomes one stack. The pit has a closer arrangement of musicians and the seats use a closer view. The photograph follows the task on phones. Reduced motion removes the zoom, door movement, piano playing, seat folding, moving flat, and incidental motion. The light board shows a static color change. Without JavaScript, native anchors lead to all four sections, the whole job list shows, and visitors can type their choices into the linked email themselves.

An inner page would keep the menu and the return link, reuse one room and a matching photograph, and give the reading column to the show, audition, or access details. The four addresses describe tasks. Browser history remembers which room opened a task, while a shared link opens its default room.

## Sources

All copy and imagery were checked against the supplied archive. The concept reflects the December 28, 2026 snapshot.

- [Round 3 brief](../../docs/concept-tasks/round-3/astra-3.md) and [shared brief, sections 3 through 6](../../docs/brief.md) supply the introduction, volunteer status, contact details, ticket availability, historic performance schedule, and concept credit.
- [History](../../docs/crawl/pages/history.md) covers 1968, the former school auditorium, 394 seats with donor tags, and the Big Red Barn. [Costume Shop](../../docs/crawl/pages/costume-shop.md) describes the half-block house.
- [Current season](../../docs/crawl/pages/current-season.md), [tickets](../../docs/crawl/pages/tickets.md), [gift certificates](../../docs/crawl/pages/gift-certificates.md), and [FAQ](../../docs/crawl/pages/faq.md) cover the announcement, online and phone sales, prices, and gift use. [Footloose dates](../../docs/crawl/posts/footloose-opens-tonight.md) illustrate the 2026 hours.
- [Get Involved](../../docs/crawl/pages/get-involved.md) supplies the audition advice and exact experience language. The [checked job list](../opus-2/data.js) separates the grouped occupations for selection. [Patron](../../docs/crawl/pages/patron.md) and [Donate](../../docs/crawl/pages/donate.md) cover the five levels and gift destination.
- [Seating chart](../../docs/crawl/pages/seating-chart.md) and [FAQ](../../docs/crawl/pages/faq.md) give the four wheelchair spaces, main floor access, balcony restriction, and lack of an elevator.
- [Photo inventory](../../docs/photos.md) and [originals](../../docs/photos/) supply the unchanged badge and eight photographs. The files for lobby, stage, seats, front, pit, booth, costumes, and barn respectively use stage-ballroom-teal-gown, rehearsal-facing-red-seats, auditorium-from-balcony-trusses, building-front, orchestra-pit-two-pianists, stage-three-dancers-blue-light, cast-pirates-and-passengers-group, and set-strike-on-stage. The booth, lobby, costume, and barn photographs show the work on stage or in costume. The photograph of the entrance shows the building itself.

## Second pass (Claude Opus 5.6)

GPT-6.3 Astra made the idea, the drawing, and the build. A second pass by Claude Opus 5.6 changed the opened rooms: the evening sky stays behind them, the job list no longer hides in a toggle, the strip of rooms is new, and the 2026 shows are named. The home page now says "Choose a room to go inside" under the introduction, and the house sizes itself to fit short laptop screens.

## Verification

With the repository dependencies installed, run these commands from this directory. Keep the server running in a separate terminal.

```sh
python3 -m http.server 8734 --bind 127.0.0.1
```

```sh
node screens/use.mjs
node screens/shoot.mjs
```

Both scripts accept a URL environment variable for a different local server. [Visitor test](screens/use.mjs) passed all 18 runs on the final pass. In each engine, Chromium and WebKit, it exercised the following.

- At 1440, 750, and 390 px, use the menu, go Back, open and close every room, walk from room to room with the strip and come all the way back, choose orchestra musicians and rehearsal pianists, inspect the draft, choose Gold, and check the external destinations and direct links. The smaller sizes use emulated touch.
- At 750 px, repeat with keyboard only and reduced motion, using Tab in Chromium and Option+Tab for links in Mac WebKit. Escape returns to the house.
- At 1280, 1024, 768, and 320 px, check layout. At 320 px, also navigate with JavaScript disabled.
- Inspect visible headings, page overflow, sticky menu position, 44 px targets including input labels, hit testing, asset failures, and console errors. No remaining failures. These are browser tests on emulated viewports. No physical devices, live checkouts, sent messages, or production transactions were involved.

The first captures showed an overgrown Stage sign and a clipped pit sign at 750 px. I corrected the anchors, recomposed the smaller pit and seats, separated the dancers from the ladder, moved stars off the introduction, and brought the stage into the lighting view. Testing also caught fragment links landing below the illustration and the moving drawing briefly intercepting controls. I fixed both and checked the resulting views.

[Capture script](screens/shoot.mjs) produces [desktop](screens/desktop-first.png), [full desktop](screens/desktop-full.png), [phone](screens/mobile-first.png), [full phone](screens/mobile-full.png), [box office](screens/state-lobby.png), [piano and email draft](screens/state-pit.png), and [Gold selection](screens/state-seats.png).
