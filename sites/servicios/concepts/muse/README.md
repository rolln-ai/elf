# A Book of Neighbors

This homepage is a book of neighbors on the marigold ground from Servicios' own site, where one large portrait carries each need in plain words, with their own line, the where and the when, and one action beside it. A stranger can call, donate, or volunteer from the first screen, and every chapter after that can be acted on the same way.

## Type

Two typefaces, set from the first line of CSS. Rozha One, a high-contrast display serif, sets the headline and each need. Public Sans sets everything else. Five sizes in total: one display size, then 2.4rem, 1.3rem, 1.1875rem for body text, and 1rem for notes. Space comes in multiples of 8px. Fonts load from Google Fonts, which the brief allows.

## Palette, with checked contrast

Four colors besides the photos: marigold `#E18227` as the main field, near-black ink `#211305`, maroon `#931A1D`, and cream `#FFF3D9`, with a near-white paper `#FFF9EC` for the Places section. Ratios were computed, not eyeballed:

- Ink on marigold: 6.40
- Ink on cream: 16.44, and ink on paper: 17.25
- White on maroon (every solid button, and the crisis panel): 8.73
- Maroon on cream: 7.93
- Cream on ink (the footer): 16.44

White on marigold (2.8) never appears. Maroon on marigold (3.09) never carries text.

## The signature motion

Coming into focus. Each portrait enters a little wide and soft, like a face seen across a room, then settles to its true crop and full sharpness as it reaches the middle of the screen, while its need and action settle in beside it. The motion comes from this organization's content, because the page asks you to meet people one at a time.

It is a CSS scroll-driven animation (`animation-timeline: view()`) inside `@supports`, with the sharp, final state as the default. A small script adds the same focus as a one-time transition in browsers without scroll timelines. With `prefers-reduced-motion: reduce`, without JS, or in an older browser, every portrait is sharp and still from the start. Text never fades, so it stays readable at every frame, and nothing moves on hover.

## Phone and reduced-motion behavior

One container and one 12-column grid carry the page at 1440, 1024, 768, and 390, so text, photos, and color panels share the same edges. Below 900px the grid becomes one column, the photo always comes first, and the copy sits below it on the solid ground. No text ever sits over a face.

The header stays reachable at every width. On a phone it shows the seal, the phone number, and Donate on the first row, with Get help, Places, Volunteer, and Español on a second row. The first phone screen still holds the headline, the plain line, the portrait, and all three actions.

## What inner pages would do

Each chapter becomes its own page without changing shape: the same portrait at the top, the same need as the heading, then the program's full hours, places, and forms from the brief, and the same one action. The sensitive programs keep their panels with no client photo. The community calendar, the annual reports, and the forms stay links to the live services, as they are here.

## Photos used

All photos are Servicios' own, resized to WebP at 1600px and 800px with `srcset`: `elder-cowboy-hat-portrait` (the cover), `mother-and-kids-sitting` (start with a call), `food-bank-box-held` (food and clothing), `staff-yellow-shirts-building` (counseling), `healing-fest-booth` (health coverage), `guadalupe-hoodie-peace` (work and training), `youth-conference-danza` (youth; swapped in by the kickoff thread after the original youth photo was withdrawn for a readable name), `bag-handoff-elder` (the quote), `mural-truck-comida-es-vida` (donate), and `staff-yellow-shirts-building` (volunteer), plus the seal `servicios-logo.png`. The testing, victim support, and re-entry chapters carry no client photo, by design.

## Test results

`screens/use.mjs` runs the page as a visitor in Chromium and in WebKit at 1440x900, 1280x720, 750x900, and 390x844, against a local static server. All 151 checks pass: no sideways scroll (also checked at 1024, 768, and 320), the first screen holds the headline, the plain line, and all three actions at every size, the header reaches `#places` and Back returns, the main phone, the victim support line and Quick exit, the clothing bank hours, the testing hours, the crisis lines, the donate and volunteer links, the Español link, and all five addresses are findable, the main targets are at least 44px, the keyboard reaches Donate, reduced motion leaves portraits sharp and still, and there are no console errors.

`screens/shoot.mjs` saved the first screens at 1440, 750, and 390, the full pages with reduced motion, and three frames through the focus motion. Visible prose is about 480 words, not counting addresses, hours, phone numbers, and action labels. The folder without screenshots is about 2.3 MB.

## Judgment calls

- The headline runs the full measure above the portrait instead of sitting beside it, so the cover is a title page, not a split hero. The portrait and the actions share the row below it.
- "I need a free HIV or STI test," victim support, and re-entry use solid panels with no photo, so no client is ever captioned with a sensitive service. The panels also give the book a change of pace.
- The elder on the cover is not captioned with any one service. He stands for the whole door being open, and he returns in the handoff photo beside the quote.
- Offices with no listed phone in the brief (Sheridan 140 and Commerce City) point at the main number, and Places says "Call for hours," because the site lists no office hours.
- The Spanish line under the headline is their own, word for word. Everything longer goes through the Español link.
- Map links use Google Maps search URLs for each address, so directions work without an embed.
