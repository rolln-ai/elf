# Inside the Hub

A mechanic holds up a rear hub, and a drawing in the headline lets you see what the class can see. Further down, the parts slide onto the axle as Bikes Together asks Denver to help build its Community Bike Hub.

## Try it

Open [index.html](index.html) locally, or serve the folder at any static path. No account, build, or network connection is required to view it. The program, giving, and contact links go to real destinations.

- [Desktop first screen](screens/desktop-first.png) and [full page](screens/desktop-full.png)
- [Phone first screen](screens/mobile-first.png) and [full page](screens/mobile-full.png)

Open Classes + events and use Enter or Space on each program. Its own photograph should appear. Scroll towards the campaign in a browser with CSS view timelines to see the assembly. The full-page pictures show the reduced-motion design.

## The shop on the first screen

Donate is the only solid header button. A December donor can get to [Colorado Gives](https://www.coloradogives.org/organization/bikestogether) in one click. Get a bike and Learn + Repair are large, underlined links, with the cost of working with a mechanic immediately below. The yellow line carries the closure, planned reopening, address, and telephone link. Short phones get the telephone link in the header too.

The navigation opens in the flow of the page. Escape closes it and returns focus to Menu. Without JavaScript all the navigation links stay visible. Native disclosures handle the programs. The first one starts open so someone can see what the class covers before visiting the registration site.

## Lettering and print

[Archivo Black Italic](https://fonts.google.com/specimen/Archivo) at width 62 gives the assigned headline the compact, leaning capitals of the shop’s Gotham XNarrow. The last line picks up the campaign booklet’s offset printing in hot pink. [DM Sans](https://fonts.google.com/specimen/DM+Sans) keeps the numbers in the address and telephone link distinct and lets Emily’s long sentence sound conversational. Both fonts are local, with their SIL licenses in [fonts](fonts/).

| Token | Use | Measured contrast |
| --- | --- | --- |
| `--paper` #FAFAF8 | Page ground and reverse lettering | Black on paper and paper on black 20.09:1 |
| `--ink` #000000 | Lettering, focus, controls, and footer | Black against every light field 6.02:1 or better |
| `--pink` #FF2B93 | Giving, including the campaign field and the print behind “social change” | Black on pink 6.02:1, pink button against paper 3.34:1 |
| `--yellow` #FFF05C | Shop status | Black on yellow 17.87:1 |
| `--blue` #00B2E4 | Teaching | Black on blue 8.49:1 |

Arrows, the phone, link underlines, disclosure marks, and outlines use the text colors. The campaign button reverses to paper on black, then black on paper on hover. Its outline stays black on pink. The diagram uses the same inks decoratively. The information in the drawing is also available in the photograph’s alternative text and the campaign heading.

## Grid and motion

Every section uses the same 90% wrapper, capped at 1520 px. The twelve tracks share a gutter that grows from 16 to 34 px. On wide screens the photo and copy each take six tracks. At 960 px the lower sections stack, and at 736 px the lead photo comes above the headline. Body copy tops out at 64ch, with 18 px text on phones and 19 to 20 px on larger screens. The page opens with about 220 visible words before the footer.

| Width | Outer edges, rounded to pixels | Interior edges |
| --- | --- | --- |
| 1440 | 72 and 1368 | 706 and 734 |
| 1024 | 51 and 973 | 502 and 522 |
| 768 | 38 and 730 | 376 and 392 in the opening, then full width within the grid |
| 390 | 20 and 371 | One stack |

The inline SVG is an original schematic based on the item being taught. The first drawing is assembled. In the second, a CSS view timeline slides the locknut, cone, bearings, axle, and freehub body into place along one axis. The text and photos stay still. Browsers without support and people who prefer reduced motion get the exploded view with its assembly guide. No brand ornament competes with the drawing. The chainring badges stay still.

## How this extends to inner pages

| Page | First thing to show |
| --- | --- |
| Learn + Repair and service | Lead with the telephone appointment link and pay scale. Give professional service its own heading, assessment information, and e-bike limitation. |
| Get a bike | Distinguish refurbished and 'As-Is' bikes. Put the no-cost Learn + Repair path above the current inventory. |
| Bike parts | Show the actual bins, how the self-serve area works, and how to order new parts. Use a component drawing for orientation. |
| Donate a bike | Put accepted items, excluded electric equipment, and current drop-off arrangements together. |
| Mechanics Classes | Use the blue field for class photos, the hands-on curriculum, scholarships, language options, registration, and gift vouchers. |
| Gender Equity Mechanics | Start with who the night is for and the GEM wheel photo. Show confirmed dates only. |
| Bike Repair Clinics | Open with the clinic photo and tune-up offer. Separate attending from requesting a clinic. |
| Volunteer | Show application status before the work descriptions. Keep the form off the page while applications are closed. |
| Donate and the New Hub campaign | Keep the assembly here. Explain the need for space, link the booklet, and retain one giving destination. |
| Our Story and staff | Show Park Hill history in the shop’s own pictures. Pair staff portraits with verified names, roles, and pronouns. |
| Work with us | Lead with current openings and accessible job details, followed by the original files. |
| Contact and the new shop | Lead with the yellow status line and a call link. Show the Sun Valley facade, address, and confirmed hours once available. |

## Photography and editorial decisions

All five photographs and both badges come from the [local inventory](../../docs/photos.md). The photo files keep their original stems as WebP.

- [juan-hub-lesson.jpg](../../docs/photos/juan-hub-lesson.jpg) opens on the mechanic, the part, and the people watching. No name is inferred.
- [two-women-thumbs-up.jpg](../../docs/photos/two-women-thumbs-up.jpg) shows the shop experience.
- [class-student-at-stand.jpg](../../docs/photos/class-student-at-stand.jpg), [gem-red-beanie-wheel.jpg](../../docs/photos/gem-red-beanie-wheel.jpg), and [kids-arms-up-clinic.jpg](../../docs/photos/kids-arms-up-clinic.jpg) illustrate their respective programs.
- The black and white logo badges come from the booklet traces in [brand](../../docs/photos/brand/). Photo credits for the professional shoot are recorded in the inventory.

The headline comes from the [home description](../../docs/crawl/page--home.md). The [shop](../../docs/crawl/page--shop.md) and [service](../../docs/crawl/page--services.md) pages supply the donated-bike description, 1:1 instruction, $0 floor, appointment requirement, and phone. The [classes page](../../docs/crawl/page--mechanics-classes.md) supplies the series name and Emily’s words. I stopped at “my friends' kids' bikes...” as permitted, omitting the ending with “etc” and the emoji. Her quote has its own paper field, without a portrait.

The [GEM](../../docs/crawl/page--community-events.md) and [clinic](../../docs/crawl/page--copy-of-gem-community-events.md) pages supply the program descriptions and 10-minute offer. The 40-50% appointment shortfall is from “Landscape & Opportunity” in the [campaign booklet](https://www.bikestogether.org/_files/ugd/a5dbb0_7b9d8e31364943ca9d20911970dc156a.pdf), reproduced in [brief section 4](../../docs/brief.md). I cut the opening “Simultaneously,” and capitalized the first remaining word. Revisit that figure when the new shop opens.

**Suggested edits.** Reconcile the [contact page](../../docs/crawl/page--contact.md) and stale footer with the home notice and [move page](../../docs/crawl/page--move.md). This concept uses the planned January 20, 2027 reopening at 2617 W Holden Pl and omits the old hours. The address and phone come from Contact. The [volunteer link](https://www.bikestogether.org/engage-with-us) points to the application closure notice. The newsletter link goes to the official homepage with its existing signup form. No dated classes, old inventory prices, live forms, or tracking are embedded.

## Reproduce the checks

From the repository root, with the pinned Node version and root dependencies installed, run the following in the foreground.

```sh
timeout 180 node sites/bikestogether/concepts/gpt/screens/shoot.mjs
```

The script checks Chromium at 1440, 1024, 768, 390, 375, and 320 px, including grid edges, horizontal overflow, targets of at least 48 px, keyboard actions, and image changes. It samples the locknut at three scroll positions, then switches to reduced motion, scrolls through the images, and returns to the top. The 390 × 844 first screen uses 2× emulation. Full pages use CSS pixels. These are browser checks, with no physical-device testing.

Optional `AXE_PATH` points to a local copy of axe.min.js. The WCAG A and AA checks returned no violations on the 1440 and 390 px opening states. Optional `TABLET_CHECK=1` writes extra review images for the other widths. Only the four requested PNGs are included here. Live destinations were checked against the supplied crawl without contacting the organization.
