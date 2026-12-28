# The Double P

Picketwire’s logo has two offset Ps, and each suggests a different view of the same room. The first curve frames a rehearsal from the red seats, and the second looks back at those seats from the stage.

## Try the homepage

Open [index.html](index.html) directly in Chrome. No build, account, web server, or network connection is needed to see the page. The links take you to Picketwire’s existing site, your phone or email app, Facebook, or Elf Days.

- **See a show** gives the price, how to buy, and the 2027 season status before linking to [Tickets](https://www.picketwireplayers.org/tickets/). The [box office](index.html#visit) offers a phone call, the seating chart, and gift certificates while visitors wait.
- **On stage or backstage** says how to start with no experience. The whole row links to [Get Involved](https://www.picketwireplayers.org/get-involved/). The [rehearsal section](index.html#volunteer) includes examples for people who might never think of themselves as performers.
- **Become a Patron** gives the yearly minimum and links to [Donate](https://www.picketwireplayers.org/donate/). The [five gift ranges](index.html#patrons) sit beside the story of the armrest tags.

Every row is a single link. On phones the name and arrow do the work of the repeated desktop link label. The three header links stay in view without a menu.

## Type and color

Limelight echoes the Broadway lettering on Picketwire’s building banner. The large, heavy verticals hold up beside the ballroom scene. DM Sans has open counters, a tall lowercase, and distinct numerals for reading prices, addresses, and phone numbers. Its weight changes distinguish the actions from the instructions. Both Google Fonts are self-hosted as Latin WOFF2 files from Fontsource, with the [Limelight](assets/limelight-OFL.txt) and [DM Sans](assets/dmsans-OFL.txt) licenses alongside them.

The one accent comes from the lit fold of the gown at pixel (1960, 1260) in the original ballroom photo. It carries the color of the room into the words “Arkansas Valley” and the links. The red of the seats takes over for patronage.

| Foreground and ground tokens | Use | WCAG ratio |
| --- | --- | ---: |
| White #FFFFFF and black #141213 | Opening, footer, hover, and focus | 18.66:1 |
| Blue #44D7FF and black #141213 | Title, actions, and hover | 11.02:1 |
| Black #141213 and paper #F7F1E8 | Reading, focus, and hover | 16.61:1 |
| Red #840000 and paper #F7F1E8 | Headings, links, and level rules | 9.44:1 |
| White #FFFFFF and red #840000 | Buttons, patronage, and focus | 10.60:1 |
| Blue #44D7FF and red #840000 | Gift button boundary | 6.26:1 |

Ratios use linearized sRGB relative luminance. Charcoal #3B393C only separates rows decoratively. Each link has its own visible label and a 3 px focus outline. The body uses 18 to 20 px type.

## Shape, layout, and motion

A flat left edge and a half-round right edge repeat the bowl of the P. The black panel starts under the ballroom guests’ faces and leaves the outstretched arms and gown visible. On phones the full width goes to the words, with just the top curve meeting the photo. The shared 12-column grid has a 1,560 px maximum content width. Desktop task rows use four columns for the name, six for the explanation, and two for the action. At 750 px the explanation drops under the name. On phones the explanation spans all 12 columns.

The two rehearsal photos shift across the grid like the two initials. As each enters the viewport, its right corners round into the P’s curve. Both photos stay still, so the visitor can compare the two views of the house. The view timeline only runs when supported and motion is welcome. Reduced motion and older browsers get the finished shape immediately. The logo never moves. There is no client JavaScript.

## Beyond the homepage

- **Season and productions.** Give each announced show a photo and dates, with a link to its production page. Put dates, ticket availability, and the box office first there, followed by the cast and production details. Leave unannounced slots out of the list.
- **Archive.** Index productions since 1968 by year and title. Use the production layout with photos, credits, and history in place of purchase controls.
- **Auditions and Get Involved.** Lead with where to go, what to bring, and how to call. Group the full list of jobs by the work and show the view from the stage. Give the costume shop its own rental information and call link.
- **Become a Patron.** Keep levels beside the gift action, followed by how to give by check, donate clothing, or offer props.
- **Seating chart and FAQ.** Keep the wheelchair spaces and balcony limitations beside the chart. Group policies by visitor question and keep the phone number close.
- **Education, Our History, and the founder.** Pair learning opportunities with rehearsal photography. Use the old school auditorium and its conversion to introduce the history, with Mickie Miller-Knight’s story linked from the first production.
- **Mickie Awards, news, and contact.** Keep the awards record separate from dated announcements. Expire past meeting notices, sort news by publication date, and distinguish the theatre address from the mailing address on Contact.

## Sources and decisions

All photography and the complete, uncropped PP mark come from the supplied [inventory](../../docs/photos.md). Local WebP variants retain the original aspect ratios. CSS selects the visible portion.

| Source | Where it appears |
| --- | --- |
| `brand/picketwire-pp-masks.png` | Header, footer, and favicon |
| `stage-ballroom-teal-gown.jpg` | Les Misérables, 2014, opening image |
| `rehearsal-from-the-balcony-square.jpg` | Box office, looking toward the stage |
| `rehearsal-facing-red-seats.jpg` | Get involved, facing the audience |
| `cast-pirates-and-passengers-group.jpg` | Lost in the Bermuda Triangle, 2026, closing company photo |

The [brief](../../docs/brief.md) and local crawl supply the copy. I left the meeting announcement off this evergreen version. Check the season status when updating the site. Keep the external ticket, gift, and volunteer destinations until Picketwire supplies replacements.

### Suggested edits

Reconcile the one-week and two-week box office opening notices before publishing hours. Confirm the nonprofit designation, production totals, spelling of “Allen Poe,” repeated “old” in the building history, and duplicate Vice President entry with Picketwire. None of those disputed details appears on this page.

## Checks and captures

From the repository root with Node 24, the pinned pnpm dependencies, and Chrome installed, run:

```sh
eval "$(fnm env)" && fnm use
pnpm install --frozen-lockfile
timeout 100s node sites/picketwire/concepts/gpt/screens/shoot.mjs
```

[The script](screens/shoot.mjs) opens local files in isolated Chrome contexts and checks the first screen, document width, fonts, link targets, and scroll timelines at 11 viewport sizes. It also checks keyboard focus, the skip link, and the changing photo curve on desktop and emulated mobile. Full captures use reduced motion and load all photos before returning to the top. Set `REVIEW=1` for additional local review shots. Mobile evidence uses viewport emulation at 2× scale. The external destinations are matched against the brief without visiting the live site.

[Desktop first screen](screens/desktop-first.png) · [Desktop full page](screens/desktop-full.png) · [Mobile first screen](screens/mobile-first.png) · [Mobile full page](screens/mobile-full.png)
