# The Ribbon Hem

The striped hems of Mt. Carmel’s folklórico dancers sweep into the class calendar and return as a gift ribbon around the Legacy Bricks in Emily’s Garden. On a phone the dancers come together above the invitation, leaving a clear space for the cost, the audience, and the number to call.

[Open the homepage](index.html) · [Desktop](screens/desktop-first.png) · [Phone](screens/mobile-first.png) · [Full desktop](screens/desktop-full.png) · [Full phone](screens/mobile-full.png)

## How a resident uses it

**Classes and events** gets the solid header button because a resident looking for a class needs the full calendar immediately. **Donate** goes straight to DonorSnap beside it, including on the smallest layout. The gold phone link is the only button under the headline. The dark outline makes its boundary clear on the pale page.

Each [event row](index.html#classes) shows the date, name, time, cost, and room. Tap the row or press Enter or Space to get the full date, registration call, and source page. The four examples are a selection, and the full calendar remains one tap away. All four explicitly direct registration to (719) 845-4838. Some other classes name Sam McDonald at a different number. A production calendar should store the phone number with the individual event.

The [office](index.html#visit) and [Salud](index.html#health) have distinct addresses and phone links. The [December gift](index.html#bricks) shows what the two prices buy and where the brick goes. DonorSnap, the brick store, the map, and all other outside destinations are links only. No live requests, form submissions, or embeds are needed to see the page.

## Type, grid, and motion

Jost is an open stand-in for Futura PT. Its single-storey letters and broad geometric forms let the headline hold its own between the two skirts. The same variable font sets the calendar, phone numbers, and 18 to 20 px body copy. The only script is in the original logo. The self-hosted Latin file and [SIL license](assets/jost-license.txt) come from the repository’s existing Jost distribution.

One 12-column grid caps at 81rem. At widths of 1440, 1024, 768, and 390 px, every container starts about 80, 57, 43, and 22 px from the edge, respectively. The headline takes the middle six columns on wide screens. The schedule spans all twelve. The campus photograph bleeds across the viewport above the directory. Each directory entry and the garden story use the same column starts. Text has a 65ch ceiling, and sections use 4 to 8rem of breathing room. At 52rem and below, the dancers move above the headline, the times sit below the event names, and the directory stacks. Short phones use three headline lines and leave the location to Visit.

The stripes are strokes of the same SVG path, so the whole hem bends together as the calendar enters view. A second path curls around the garden photographs like ribbon around a present. Both use CSS view timelines, and neither moves text, faces, or controls. Reduced motion and browsers without timeline support get the finished curves immediately. Forced colors removes decorative trim. JavaScript handles menu dismissal and event expiry only.

## Palette

| Token | Color | Job |
| --- | --- | --- |
| paper | `#FFF8E9` | A pale tint of the logo gold under the photographs and directory |
| ink | `#081B33` | Reading text, phone outline, and dark interaction states |
| navy | `#2C3691` | Headings, links, calendar field, and primary actions |
| white | `#FFFFFF` | Reversed type and the open menu surface |
| leaf | `#3B7645` | Location link and dark stitching |
| gold | `#F8C683` | Registration, dates, disclosure signs, and giving |
| mint | `#78C987` | Cost, room, and row divisions |
| grass | `#4CA15E` | Ribbon and footer rule |
| poppy | `#ED1C24` | Heart and the thin stripe from the logo’s red “Your” |

WCAG relative luminance checks, rounded to two decimals. Pairs work in either direction.

| Text or control pair | Ratio |
| --- | ---: |
| Ink and paper | 16.34:1 |
| Navy and paper | 9.72:1 |
| Leaf and paper | 5.14:1 |
| Ink and white | 17.29:1 |
| Navy and white | 10.28:1 |
| Ink and gold | 11.03:1 |
| Navy and gold | 6.56:1 |
| Navy and mint | 5.14:1 |
| Grass on paper, decorative rule | 3.02:1 |
| Poppy on paper, decorative heart | 4.14:1 |

The gold call control has an ink border. Keyboard focus uses a dark outline and a white surround for visibility on both dark and light sections. The ornamental stripes carry no instructions. Calendar rows use visible plus and minus signs and native disclosure state.

## Photography and copy

All source images are in the [Mt. Carmel archive](../../docs/photos.md). The archive offers very few usable portraits of participants. We can lead with real people, but the photographs cannot illustrate every class. There are no substitute stock portraits or flyers.

- **folklorico-dancers.jpg** supplies the entire opening scene. Two hand-traced SVG clips use one 1431 px WebP. The wide composition gives the performers room around the type. On phones they return to the relative positions in the source photo. The group has one accessible description, and no children are identified.
- **campus-aerial.jpg** shows Robinson Avenue and the tower at the Visit section. **emilys-garden-overhead.jpg** and **legacy-brick-path.jpg** take the eye from the garden to the actual inscriptions. The photographs are compressed WebPs. **brand/mt-carmel-logo.png** is unchanged.

The headline cuts the opening words of the [homepage’s wellness description](../../docs/crawl/index.md). The serial comma after “youth” is the sole punctuation suggestion in that line. The [brick prices](../../docs/crawl/waystosupport.md), [office details](../../docs/crawl/contact.md), [clinic](../../docs/crawl/physical-health.md), and [dentist](../../docs/crawl/dental-health.md) follow their dedicated pages. The [brief](../../docs/brief.md) resolves the conflicting main phone numbers in favor of Contact. Confirm the alternate footer number before a full build. No partnership year is needed.

The agenda draws from [Yoga](../../docs/crawl/event-calendar__yoga-santosha-finding-your-practice-3.md), [Ziccardi Strings](../../docs/crawl/event-calendar__ziccardi-strings-youth-orchestra-2027.md), [Toddler & Me](../../docs/crawl/event-calendar__toddler-amp-me-paint-class-5.md), and [Veteran’s Paint & Social](../../docs/crawl/event-calendar__veterans-paint-amp-social-2.md). Titles are shortened, times and ranges use “to,” and labels use sentence case. The final date controls when each example vanishes, using the published end time in Trinidad. With JavaScript off or after the last class, the calendar and wellness links remain available without stale listings.

## Extending the idea

| Page | Treatment |
| --- | --- |
| Wellness Programs and calendar | Expand the schedule into a chronological list with dates, cost, eligibility, room, and the correct registration contact. Keep those details as searchable text. |
| Ways to Support and Legacy Bricks | Keep the two brick prices together beside the path detail. Give general donations and brick orders their own destinations. |
| Sponsorship | Put the level, amount, and published benefits in a comparison table with an accessible stacked view and Ashley’s contact. |
| Sister Blandina Wellness Gardens | Lead with the downtown address and November to April closure. Let the trim follow the walks below the garden photograph. |
| Emily’s Garden | Open with the lamps at dusk. Follow the curve of the brick path into the memorial and ordering information. |
| Event Venues and Weddings | Show the rooms at useful scale. Pair each capacity with its seating arrangement and the correct booking contact. |
| Catering | Open with the actual kitchen team, then distinguish on-site and off-campus service. Link the catering line directly. |
| Health Services | Put Salud’s name, street address, and direct number beside each service. Keep medical and dental appointments separate from class registration. |
| About and history | Use the archive photographs at their native scale beside the church and music hall accounts. Return to a present-day view of Ziccardi Hall. |
| Our Team | Set each named staff portrait with the published role, direct line, and email. Keep the founder’s memorial separate. |
| Newsletter | Lead with the latest issue of The Beacon and a link to sign up. Index older issues by date. |
| Contact | Repeat the Visit directory, hours, and map link, then connect inquiries to the appropriate staff member. |

## Reproduction and checks

Open `index.html` directly or serve this folder at any path. There is no build step. From the repository root, with Node 24 and the pinned pnpm dependencies installed, run `node sites/mtcarmel/concepts/gpt/screens/shoot.mjs`. The [capture script](screens/shoot.mjs) fixes only its browser clock to December 18, 2026, for repeatable event examples. It saves lossless PNGs at 1440 × 900 and 390 × 844 (2× phone output). For full captures it requests reduced motion, scrolls through the page, decodes the images, and returns to the top.

Checked Chromium and WebKit layouts from 320 through 1920 px, including the four requested grid widths. Checked keyboard use, 48 px targets, expiry across the first and last sessions, and the two animation timelines with motion on and off. Axe found no WCAG A or AA violations in the open and closed states at 390 and 1440 px. Phone checks use viewport emulation. The external links were checked against local sources only.
