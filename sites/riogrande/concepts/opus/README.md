# The river year (concept `opus`, Claude Opus 5.6)

The page is an almanac: its twelve columns are the twelve months, and each season's name and text sit under the month where they begin, below the river as it looks at that time of year. Each season holds the work done then and one real way to help with it.

Open `index.html` through any static server. There is no build step and no JavaScript.

## Type

One typeface, M PLUS Rounded 1c, in weights 500 and 800, self-hosted with its license in `fonts/`. Its heavy rounded letters echo the logo. There are four sizes plus one display size (at 1440: 16, 19, 26, 36, and 56 px), and one spacing scale (8, 16, 24, 40, 72, and 120 px). Both step down on smaller screens. Body text never goes below 18 px. Captions, month names, header links, and the contact links on phones are 14 to 16 px.

## Palette and checked contrast

| Pair | Ratio |
| --- | --- |
| Deep river blue `#00315C` on snow `#F7F9FB` (text) | 12.48:1 |
| Primary blue `#005496` on snow (links) | 7.35:1 |
| White on `#005496` (the solid button) | 7.75:1 |
| White on `#00315C` (landowners section) | 13.18:1 |
| `#00315C` on ice `#D3E1EF` (footer) | 9.90:1 |

Ice is a pale tint of their blue. It is the empty part of the month rule, the frost behind the photos, and the footer.

## Signature motion

- **Months fill.** A rule from January to December stays under the header. Each month fills as its season crosses the middle of the screen, using CSS named view timelines.
- **Photos thaw.** Each photo comes in frosted, pale and cold like the hoarfrost river at the top, and warms to full color before it is centered. The first draft only went gray to color. Letting the pale blue through made it look like frost.
- With reduced motion, or in a browser without scroll timelines, the whole rule is filled and every photo is in full color from the start.
- Nothing is pinned except the header, and nothing changes the scroll.

## Phone and tablet

- **Phone:** the frosted trees come first, then the headline and all three actions, within 390x844. Donate and the phone number stay in the header. Months become single letters.
- **750 px:** the photo still wraps the corner of the action list. Below, text keeps the left half until fall, when it moves to the right half. Season names line up with their months only at 900 px and wider.
- **Short laptops (1280x720):** a tighter scale keeps all three actions on the first screen.

## What inner pages would do

- **Projects:** one page per project, filed by season, with status (planned, under way, or complete), place, partners, and photos.
- **Landowners:** how a bank, a diversion, or a beaver problem gets handled, from first call to planting.
- **Volunteer:** the next date once they post one, with what to bring.
- **Give:** online, by check, and what the money covers.
- **River safety:** the canal dam and the public access points, written for boaters.

The month rule would stay on every page and mark the months that page is about.

## Photos used

`frosty-river` (lead), `staff-team-river-snow`, `aerial-meander-billings`, `water-leaders-guides`, `aerial-meander-green`, `mountain-meadow-meander` (900 px and wider only), `beaver-dam-analog-2026`, `burned-forest-west-fork`, `autumn-river-willows`, `volunteers-planting-willows`, `diversion-whitewater`, `alamosa-aerial`, `fly-fishing-conejos-wide`, `willow-planting-excavator`, `diversion-tour`, and `winter-aerial`. The header uses the logo's own waves, cropped from the PNG. The full logo is in the contact section.

## Test results

Run from the repo root. Each takes under a minute, and the two browsers can run side by side.

    timeout 60 node sites/riogrande/concepts/opus/screens/use.mjs chrome
    timeout 60 node sites/riogrande/concepts/opus/screens/use.mjs webkit
    timeout 60 node sites/riogrande/concepts/opus/screens/shoot.mjs

- Chrome: 227 of 227 checks passed. WebKit: 223 of 223 passed.
- Widths: 1440, 1280, 1024, 768, 750, 390, and 320. No sideways scroll and no console errors.
- Covered: header links and Back, every action uncovered, 44 px targets (except links inside a sentence), first-screen content (not checked at 1024 or 320), page height through a full scroll, the thaw, the months, and reduced motion. The keyboard path ran in Chrome.
- Not done: an axe scan (it isn't installed here), a screen reader pass, and a physical phone.
- Words: 378 of prose, or 588 counting headings, link labels, captions, and the season index. The contact list is not counted.

## Judgment calls

- **April to August for the field season is mine.** The site says "the 2025 field season" without months. The page never states the months in words, but the rule fills them. Ask the org.
- **"This winter" is a dated heading.** It fits the flood appeal now and needs changing in spring.
- **"Any season"** covers landowners and boater safety, because the site gives them no season. December fills as those sections pass.
- **Planned dates are in the past tense** ("was scheduled for fall 2026," "was expected to begin in fall 2026"), because fall 2026 is over and the site doesn't say what happened.
- **Water Leaders dates and the last Rio Reels date are left out.** Both have passed.
- **No photo is presented as a dated event it doesn't show.** The willow planting photo sits by the fall 2023 volunteer day, so its caption says it is Phase 5.
- **`diversion-tour`** is captioned only as a visit to the Rio Grande Canal. Confirm with the org whether it shows the low head dam itself.
- **Donate is the only solid button.** It appears in the header, the action list, and the flood section.
