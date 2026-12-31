# Hands on the river (concept `muse`)

The page is a roster of the people who restore the Rio Grande: volunteers, crews, landowners and irrigators, beavers with help, students and Water Leaders, and the five staff in Alamosa. Every row carries what that group does in the organization's own words, one photo, and the one way to join them, while a large Donate panel for flood recovery sits directly under the headline so the most urgent ask is never buried.

## How the page is organized

One shared 12-column grid inside one 1240 px container. The hero sits on their primary blue: the assigned headline, "A healthier, more resilient river," the plain line, and their Spanish line in smaller type with `lang="es"`. Under the headline, the Donate panel (white, 7 columns) has the one solid button, and the landowner and volunteer actions sit beside it as two plain sentences in white type, each ending in a text link. The lead photo, `volunteers-planting-willows`, runs the full width of the grid below the actions, so at 1440x900 the three actions and the top of the photo share the first screen.

Below that, each roster row uses the same column lines at every width: the group's name in 3 columns, its photo in 5, and its words plus the way in in 4. Seth Armentrout's quote appears once, credited, with his labeled staff photo. The donate section repeats the full flood recovery paragraph with both real ways to give, ColoradoGives and a check by mail. The Rio Grande Canal low head dam warning sits in plain text next to the office contact block, under its own heading, so a boater scanning for it can find it.

## Type

One typeface: Hanken Grotesk, self-hosted as WOFF2 in three weights (400, 600, 800) with its OFL license in `fonts/`. It is the warm, sturdy option from the brief's suggestions, and its heavy weight sits comfortably next to the heavy rounded sans in their logo. Four sizes plus one display size: display (clamp, up to 76 px), headings 32 px, lead lines 21 px, body 18 px, and small text 15 px. One spacing scale built on 8 px steps. Paragraph text in the main column comes to 465 words by the counter in `screens/use.mjs`, against the brief's about 450.

## Palette, with checked contrast

Four colors besides the photos, all from the brief:

- Primary blue `#005496`, the ground for the hero and the quote band. White on it is 7.75:1.
- Dark blue `#00315C`, the text color on white (13.18:1) and on sand (10.72:1).
- White, for panels and the roster ground. The primary blue on white is 7.75:1.
- Sand `#EFE7D8`, used once, under the donate section, and as hairlines in the contact list. The primary blue on sand is 6.31:1.

Ratios were recomputed from the hex values with the WCAG relative luminance formula and match the brief's checked figures. The logo's pale wave `#7898C8` appears only inside the logo images, never as text.

## Signature motion: set and tamped

Planting a willow cutting means pressing it down into the bank and tamping the soil around it. As each roster row crosses the screen, its photo settles downward into its frame and finishes with one small extra dip, the tamp, while a short blue stem beside the group's name stands up from the baseline. Text never moves, so nothing is unreadable at any frame.

It runs on CSS scroll-driven animations (`animation-timeline: view()`, inside `@supports`, with the timeline in its own higher-specificity rule per the Day 8 lesson about minifiers). The resting CSS state is the finished state. A small script, `site.js`, covers browsers without scroll timelines: only after checking that support is missing and that reduced motion is off does it add a class and watch rows with an IntersectionObserver. With `prefers-reduced-motion: reduce`, without JavaScript, or in an older browser, every photo is in place and every stem is standing from the start.

## Phone and reduced-motion behavior

The phone version is its own layout, not a squeeze. The sticky header keeps the Donate button and the phone number visible without opening anything. The headline, plain line, Donate panel, and both side sentences all fit the 390x844 first screen; their Spanish line moves below the actions at that width so the actions win the space, and the lead photo follows at a 4:3 crop. In each roster row the photo comes first and the words below it, so no text ever sits over a face. At 750 px the Donate panel spans the grid and the two side sentences sit side by side under it. Reduced motion also turns off smooth scrolling.

## What inner pages would do

The roster row is the reusable unit. A Landowners page would open with the landowners row pattern and then carry one row per offer: streambank restoration, diversion and headgate work, and beaver conflict help, each ending in the same phone call. A Volunteer page would lead with the volunteers row and add rows for the Alamosa refuge work and wet meadow monitoring, each ending in the same email. Project pages would keep the blue ground for the title block, then alternate full-width photos with short text on the same grid, and a Staff and board page would extend the staff row into the full labeled list. Header, footer, type, and the set-and-tamped photo motion carry over unchanged.

## Photos used

All from `sites/riogrande/docs/photos/`, copied and resized to 1600 px and 800 px WebP by `screens/prep-images.mjs`, served with `srcset`. Credit line in the footer.

- `volunteers-planting-willows`, the lead photo.
- `volunteers-bank-planting`, Volunteers.
- `willow-planting-excavator`, Crews.
- `canal-gate-crew`, Landowners and irrigators.
- `beaver-dam-analog-2026`, Beavers, with help.
- `water-leaders-guides`, Students and Water Leaders.
- `staff-team-river-snow`, Five staff in Alamosa. The people are not named in the caption or alt text, since the org does not label this photo.
- `staff-seth-armentrout`, beside his quote. He is one of the four labeled staff headshots.

The header waves are a straight crop of the org's own `rghrp-logo.png` (nothing redrawn), with the name set in Hanken Grotesk beside it. The full lockup appears in the footer.

## Test results

`screens/use.mjs` runs in Chromium (Chrome channel) and WebKit at 1440x900, 750x900, and 390x844. All checks pass in both engines:

- One `h1`, `lang="en"`, `lang="es"` on the Spanish line, alt text on every image, no broken images, and no em dashes in the rendered text.
- First screen at all three sizes holds the headline, the plain line, the Donate button, the landowner call link, and the volunteer email link. The same fit was spot-checked at 1280x720.
- The ColoradoGives, `tel:`, and `mailto:` links carry the exact addresses from the brief. The safety warning, the office address, and Seth's quote (exactly once) are present.
- Header links reach `#work`, `#landowners`, and `#volunteer`, and Back returns from each. A keyboard pass tabs from the skip link to the Volunteer nav link and follows it. In WebKit the focus is set directly, because Safari tabs to links only when the user enables that setting.
- No horizontal scroll at 1440, 1280, 1024, 768, 750, 390, or 320, and no element sticks out past the viewport.
- No block-level link target under 44 px tall, and no console errors.
- With reduced motion, photos and stems compute to their final transform with no animation running.

`screens/shoot.mjs` produced the seven required screenshots. I read every one of them, including the two full-page shots, before finishing.

## Judgment calls

- The donate section repeats the flood paragraph in full, while the hero panel carries only its closing sentence. The hero stays short enough for the first screen, and anyone who scrolls for detail gets the org's complete words.
- Two roster sentences are tightened assemblies of brief facts rather than verbatim quotes (the crews sentence drops the list of structure types, and the Water Leaders sentence shortens the course goal). Everything in quotation marks or presented as their line is word for word. One suggested correction for the org, noted in the brief: their "for all it's users" on the instream infrastructure page, which this page does not quote.
- On phones, the "Or give by check" line inside the hero panel is hidden. The check instructions are in the donate section, and the space buys the volunteer action a place on the first screen.
- On phones, the Contact header link is hidden. The same contact block is one tap away through the staff row and sits above the footer, and the phone number takes its slot in the header.
- The header Donate button goes straight to ColoradoGives, like the hero button, rather than to the `#donate` section, because a person who taps Donate usually wants to give, not to read.
- The beaver row carries the West Fork Complex fire sentence, since wet meadow and beaver work is where the watershed stewardship story is most visible on this page.
