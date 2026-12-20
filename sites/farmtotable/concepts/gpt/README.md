# The Handoff

A volunteer reaches beyond a heart-shaped photograph to offer yellow squash, and a second set of gloved hands carries the gesture through to the food banks. The full-width harvest photograph finally pulls back far enough to see one volunteer passing cabbage to another.

## Open the concept

Open [index.html](index.html) directly or serve this directory under any static path. The page runs without a build, network requests to other sites, or JavaScript dependencies. The small [menu script](menu.js) closes the native disclosure on Escape, focus leaving the menu, or link selection. All destinations work with scripting off.

- [Donate](https://www.coloradogives.org/donate/ColoradoFarmtoTable) in the header and footer goes to general giving. Someone coming to support the farm after December 8 should have a direct, year-round option.
- [Help T.J. get a tractor](index.html#tractor) explains the purchase before the [dedicated Colorado Gives campaign](https://www.coloradogives.org/story/0w7lze). No expired match promise or deadline appears.
- [Volunteer](index.html#volunteer) lands at the shifts and packing list. One button leads to [ChaffeeVolunteers.org](https://www.chaffeevolunteers.org/agency/detail/?agency_id=121250), alongside [Spanish instructions](https://www.coloradofarmtotable.org/volunteer-spanish-language).
- [Our impact](index.html#impact) links to the specific harvest report and the [distribution partners](https://www.coloradofarmtotable.org/partners). The food banks distribute the vegetables to families.

## Type and layout

The rounded counters and heavy strokes of Wix Madefor Display echo the lettering on the seal. Sentence case lets the farm's long founding thought read as one sentence, with room around each line. Wix Madefor Text keeps the hours and equipment details legible at 18 px on phones and 20 px on a wide desktop. Both are self-hosted Latin variable WOFF2s from Google Fonts under the [SIL Open Font License](assets/OFL.txt).

Every section uses the same twelve columns within 89% of the viewport, capped at 84 rem. At 740 px and below, the grid caps at 32 rem, the image comes first, and the words sit below on solid cream. The one edge-to-edge field photograph keeps the cabbage exchange in view. The quote uses a smaller crop at the source portrait's natural scale. The table gives grid edges rounded to the nearest CSS pixel.

| Viewport | Left | Right |
| ---: | ---: | ---: |
| 1440 | 79 | 1361 |
| 1024 | 56 | 968 |
| 768 | 42 | 726 |
| 390 | 21 | 369 |

## Palette and contrast

| CSS role | Color | Job |
| --- | --- | --- |
| `--milk` | #FFF9EE | Light tint of Cream for the page and reverse display type |
| `--field` | #006A3A | Green Field for headings, actions, and the tractor appeal |
| `--ink` | #0D2120 | Dark teal for reading, focus, the menu, and the footer |
| `--gift` | #FFB84D | CFTT's giving orange on gift controls and behind the offered squash |
| `--cream` | #F0E4D8 | Volunteer information and quieter footer copy |
| `--white` | #FFFFFF | Reverse text and inner focus ring |
| `--sky` | #78B4C0 | Blue Sky behind the broccoli and on the footer rule |

These WCAG contrast ratios apply in either direction.

| Pair | Contrast | Where |
| --- | ---: | --- |
| Ink / milk | 15.96:1 | Body, nav, reverse footer heading, and focus |
| Ink / cream | 13.38:1 | Shift details, preview note, and focus |
| Ink / gift | 9.73:1 | Giving labels and icons |
| Ink / white | 16.73:1 | Footer, menu, hover, and focus |
| Field / milk | 6.42:1 | Headings, links, campaign heading, and button edges |
| Field / cream | 5.38:1 | Volunteer headings and actions |
| Field / white | 6.72:1 | Buttons, appeal copy, and focus |
| Field / gift | 3.91:1 | UI only, the Donate rim and campaign button edge |
| Sky / ink | 7.24:1 | Footer divider |

The orange header button has a green rim because orange alone against milk is 1.64:1. The tractor uses Red Dirt, deep teal, and a brighter red sampled by eye from the machinery for illustration only. No copy sits over a photograph.

## Motion and photography

Two movements use named CSS view timelines inside the motion preference and support checks. The tractor rolls 52 SVG units into place while the smaller tire turns farther than the large one. The second heart shifts behind the gloves, leaving the crowns extended toward the reader. The photographs and type hold still. Reduced motion and browsers without these timelines get the final composition immediately, with ordinary anchor jumps.

All originals are in the [local inventory](../../docs/photos.md). The two SVG clips trace parts of the actual subjects. A replacement image would need a new path. The header uses the supplied seal with its transparency intact.

| Original | Local use |
| --- | --- |
| `brand/logo-seal.png` | [Header and favicon](assets/seal.png) |
| `volunteer-holding-yellow-squash.jpg` | [Opening offer](assets/squash.webp), cropped below the heart |
| `hands-holding-broccoli-crowns.jpg` | [Our Impact](assets/broccoli.webp) |
| `harvest-crew-red-tractor-peaks.jpg` | [Wide field](assets/harvest.webp) and [phone crop source](assets/harvest-small.webp) |
| `tj-crouching-in-broccoli.jpg` | [T.J. McDaniel](assets/tj.webp) with his own words |
| `farmer-on-old-red-tractor.jpg` | Visual reference for the original inline tractor drawing. The operator is unnamed, and the drawing has no model badge. |

## Editorial decisions and suggested edits

- The headline cuts the founding sentence from [Your Gift Gets Us Moving](../../docs/crawl/post__your-gift-gets-us-moving-help-tj-get-a-tractor-for-colorado-farm-to-table.md) at “grow fresh produce” and capitalizes its opening word. The introduction rearranges the [Salida and no-cost distribution passage](../../docs/crawl/post__food-insecurity-in-colorado-why-fresh-food-matters.md) and [Harvest Circle description](../../docs/crawl/members-and-partners.md).
- The tractor heading, Massey 856, rebuild, and smaller 50 hp choice come from [T.J.'s letter](../../docs/crawl/post__t-j-needs-a-new-tractor.md). The $50,000 goal and equipment wording come from [the campaign](../../docs/crawl/post__your-gift-gets-us-moving-help-tj-get-a-tractor-for-colorado-farm-to-table.md).
- The 1996 two-acre garden, 2025 yield of 98,999 pounds, crops, 24 partners, and nine counties follow the [anniversary article](../../docs/crawl/post__cftt-celebrates-30-years-of-service.md) and [harvest report](../../docs/crawl/post__cftt-delivers-nearly-100000-pounds-of-fresh-produce-to-coloradans.md). Update the eight-county wording on About after confirmation.
- The [volunteer page](../../docs/crawl/volunteer.md) supplies the April to October season, weekday times, and supplies. The [openings page](../../docs/crawl/current-openings.md) gives the 18 to 100 age guidance and direct agency link. The packing list adds the house Oxford comma after “hat.” The short language label uses “En español.” Suggested full link correction for “Para espanol haga clic aqui” is “Para español, haga clic aquí.” Replace the retired director's signup address with the confirmed current contact.
- The closing quote follows [Meet TJ McDaniel](../../docs/crawl/post__meet-tj-mcdaniel-cftt-farm-manager-director.md) with the standalone punctuation in [the brief](../../docs/brief.md). “Are the amount and quality” stays as spoken. Confirm the spelling “McDaniel” on Team where it also says “McDaniels.”

## Extending the design

- **About and Our History** would open on the garden story, followed by the mission, awards, annual reports, and 990s in a single reading column.
- **Our Team** would pair each named portrait with its role and a short biography. Keep quotes with their speakers.
- **Our Impact** would use one gloved-hand crop, a dated harvest account, an accessible crop table, and links to distribution partners.
- **Volunteer and Spanish** would share the same shift details, eligibility, packing list, and agency link, with a persistent language switch and the appropriate document language.
- **Donate and the tractor campaign** would separate unrestricted, mailed, and equipment gifts. Keep the moving tractor with T.J.'s letter and retire the appeal when the farm confirms it is complete.
- **Harvest Circle** would describe monthly giving and its frequency before sending the donor to Colorado Gives.
- **Partners** would separate distribution sites from contributors in linked text lists.
- **Blog and newsletter** would lead with a dated field dispatch and link to signup. Use the full-width photo treatment for a crew story.
- **Contact and finding the farm** would distinguish the PO box, Hwy 291 parking, and the Smeltertown greenhouse. Keep phone, email, and directions directly actionable.

## Verification

Run the capture script from the repository root with the pinned Node version and frozen dependencies installed.

```sh
timeout 90 node sites/farmtotable/concepts/gpt/screens/shoot.mjs
```

The [capture script](screens/shoot.mjs) uses offline Playwright Chromium, checks keyboard navigation, visible action destinations, 48 px targets, grid edges, overflow, and scroll progress, and captures the first screens with motion enabled. Full pages use reduced motion, scroll through the lazy images, decode them, and return to the top. Full-length PNGs use an indexed palette for size. Phone screenshots use viewport emulation at 2x.

| Viewport | Opening | Full page |
| --- | --- | --- |
| 1440 × 900 | [Desktop](screens/desktop-first.png) | [Desktop full](screens/desktop-full.png) |
| 390 × 844 | [Mobile](screens/mobile-first.png) | [Mobile full](screens/mobile-full.png) |

Additional local checks used a nested static path in Chromium and WebKit across 28 widths from 320 to 1920 px. Axe 4.14.1 reported no violations at 320, 390, 768, 1024, and 1440 px, including a separate open-menu check at 390 px. Outbound links were compared with the supplied sources without visiting them. There was no physical-device test, form submission, or deployment.
