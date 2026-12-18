# One Brick, One Name

A homepage concept for Mt. Carmel Wellness & Community Center (Trinidad, Colorado), by Muse Wonder Full 1.0. The page is laid like the herringbone brick path in Emily's Garden, where each inscribed Legacy Brick is set by hand and turned against its neighbor, so photos and solid brand color alternate in courses down one shared grid. Like the path, the page is built from names: program names, event names, and phone numbers, set large enough for an older reader on a phone to act on in one tap.

## The idea, in brief

Mt. Carmel's strongest material is physical and specific: a sandstone church, a brick garden path that carries donors' names underfoot, and a weekly rhythm of classes that people join by phoning one number. The concept turns the path into the page structure. Sections alternate direction the way herringbone bricks do (photo left and text right, then text left and photo right), thin mortar lines divide the program rows, and one short run of drawn herringbone bricks sits between the hero and the programs. The folk dancers open the page because they are the archive's most joyful photo of people, and the brick path itself closes the giving section, where the $150 Legacy Brick is the December ask.

## Type

Jost (Google Fonts, weights 400, 500, 600, and 700) stands in for the site's Futura PT, which cannot be self-hosted in a prototype. Jost is a Futura revival, so the geometric caps, the round counters, and the even stroke carry over. It is the only face: the current site sets nearly everything in Futura, and one family keeps the page easy to scan. Body text is 19 px on desktop and 18 px on phones, with 1.55 line height. Buttons and links are at least 48 px tall.

## Palette

One color, one job. Role tokens live at the top of `style.css`.

| Token | Hex | Job | Pair checked | Contrast |
| --- | --- | --- | --- | --- |
| `--ink` | `#081B33` | Body text, footer and events ground | Ink on `--paper` | 16.1:1 |
| `--paper` | `#FBF6EC` | Page ground (the 1907 sandstone) | Navy on paper | 9.5:1 |
| `--navy` | `#2C3691` | Headings, links, hero course | White on navy; gold on navy | 10.3:1; 6.6:1 |
| `--green` | `#3B7645` | The one solid button | White on green | 5.4:1 |
| `--gold` | `#F8C683` | Fills that carry ink text (hero call, Ways to Support) | Ink on gold | 11.0:1 |
| `--brick` | `#A6402C` | Decorative joints, focus outline | Brick on paper (UI) | 5.8:1 |

Logo green `#4CA15E`, mint `#78C987`, bronze `#BC7D44`, and red `#ED1C24` appear only in the logo itself and in the decorative herringbone strip, never as text, because they fail AA at text sizes. Every text pair above clears WCAG AA. Focus is a 3 px brick outline on light grounds and a gold outline on dark ones.

## Layout and grid

Every section shares one container (1240 px maximum) and one 12 column grid, checked at 1440, 1024, 768, and 390 px. Below 900 px all courses stack to one column, photo first and copy below, so no text ever sits over a face. Color panels are sized to their content: the Ways to Support course is a single gold grid block with the portrait brick path flush to its left edge, and the two garden photos use different aspect ratios (21/10 and 3/2) so their headings start on the same line despite unequal column widths.

Donate is the solid button in the sticky header, with Classes and events as the text link beside it. It is December, and Donate is absent from the current site's header and menu, so giving gets the permanent slot. Finding a class is served even more directly: the hero's one solid button is the phone number itself, a registration strip sits under the header on phones, and every program block ends in a call link. One solid button per block, plus one or two text links, throughout.

Visible body copy is 444 words on desktop and 449 on phones. All of it is Mt. Carmel's own words, shortened by cutting, plus plain labels and the sourced phone numbers and times. The three dated events carry `data-end` attributes, and `main.js` hides each row after its date and hides the whole section when none are left. Sister Blandina Wellness Gardens shows its November to April closure next to its address.

## Motion

One motion, tied to the idea: as a photo scrolls into view, it settles a few percent down into its frame, the way a brick is tapped into its joint. It is CSS only (`animation-timeline: view()`, set in its own declaration after the shorthand), gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, and it applies to photos only, never to text someone is reading. With reduced motion, or in a browser without scroll timelines, the page is complete and still. Ancestors use `overflow: clip` so the timeline never freezes.

## Photos used

All photos are Mt. Carmel's own, from `sites/mtcarmel/docs/photos/`, copied into `assets/` and resized (2 MB total). No stock, no flyers.

- `dancers.jpg` (folklorico dancers): hero. Cropped top and bottom only on desktop so no face is clipped at any width. On phones the photo comes first, copy below on navy.
- `cooking.jpg` (kids' cooking class): Wellness Programs.
- `entrance.jpg` (entrance awning): Health Services.
- `garden-overhead.jpg` (Emily's Garden at dusk) and `blandina-statue.jpg` (Sister Blandina statue): the gardens.
- `church-front.jpg` (the 1907 church from Robinson Avenue): Our history.
- `brick-path.jpg` (the inscribed herringbone path): Ways to Support, the source of the whole layout.
- `chapel.jpg` (chapel pews and sunburst): Event Venues.
- `logo.png`: header.

No child is named, no quote sits beside a photo, and the woman in the red dress is not used. The archive is mostly places, so "lead with people" is met where the photos allow (the dancers and the cooking class) and the place carries the rest.

## Inner pages, if this concept is picked

- **Wellness Programs and the calendar:** the homepage rows expand into the full program list, one name per mortar line, each with its day, time, room, and the registration number as a `tel:` link. Past events hide by date, as the homepage script already does. No flyer images: every class becomes real text.
- **Ways to Support and Legacy Bricks:** the gold course becomes the page system. The brick path photo leads, the $150 and $175 bricks get their own rows, and the thatsmybrick link stays the order path.
- **Sponsorship:** the six levels become plain rows in their own words, one metal and one amount per line, not a card grid, ending in the existing form link.
- **Sister Blandina Wellness Gardens:** statue photo first, hours and the winter closure in the first screen, the quarter mile and one mile walks as rows, then Sister Blandina's story and portrait.
- **Emily's Garden:** the dusk overhead photo full width, then the garden's own description and the brick and plaque inscriptions.
- **Event Venues and Weddings:** each space gets one course (photo, capacity, their description), with Noreen Perri's number repeated at the foot of each. The chapel course is the template.
- **Catering:** the catering team's photo leads, with Ashley DiPaola's catering number. The existing testimonials stay text only, never beside a photo of someone else.
- **Health Services:** a short page that exists to hand off cleanly: Salud's clinic and dental numbers in the largest type on the page, the Salud lockup, and a link to saludclinic.org.
- **About and the history:** the church front, the 2006 collapse photos at their natural small size, and the full 1907 to today story in their sentences, ending with the El Pomar award and the bell tower project.
- **Our Team:** staff headshots with names and titles only where the site itself names them, in rows, with Jay Cimino's memorial entry kept as written.
- **Newsletter:** a plain list of The Beacon issues by date, linking to the existing signup page rather than posting to the list.
- **Contact:** address, office hours, and the four named contacts with their own numbers, each a `tel:` link, plus a maps link instead of an embedded map.

## Judgment calls

- **Donate over Classes as the header button**, for the reasons above. If Haydn prefers residents first, swap which one is solid; nothing else changes.
- **The headline keeps Mt. Carmel's punctuation** ("seniors, youth and everyone in between"), because quoted copy stays as written. See suggested edits.
- **The history is three sentences, not a timeline.** The collapse and the Cimino purchase carry the story on a homepage; the full account belongs on About.
- **Health Services gets one short plain sentence of mine** ("Run by Salud. Please call Salud directly.") because the site never says plainly whose clinic it is, and the brief requires the distinction.
- **No volunteer ask, no Food Box feature, and no Edmund Burke quote**, per the brief.
- **Screenshots** are in `screens/`, made by `screens/shoot.mjs` (run from the repo root). The script also prints the horizontal scroll check at four widths and the word counts quoted above.

## Suggested edits for Mt. Carmel to consider

- Add the Oxford comma to the homepage sentence: "seniors, youth, and everyone in between."
- Ziccardi Hall is called the "premiere" event space. "Premier" is the usual spelling for first in importance.
- Pick one main phone number. The footer and the contact page currently disagree, and one phone link on the live site has an extra digit.
- The garden hours on the homepage are stale ("As of July 2024 ... will be open"). The Gardens page hours are the ones used here.
- Four public pages still carry Squarespace placeholder text, and the program flyers hide every phone number inside an image. Both are worth fixing before any redesign ships.
