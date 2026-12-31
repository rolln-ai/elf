# The repair record (concept `fable`, Claude Fable 5.2)

The homepage is a record of repairs: each kind of damage to the river, how it gets fixed, and a real project, ending in the newest damage, the fall 2026 flooding. The three things a visitor can do (give to flood recovery, ask about a streambank, volunteer) sit in a work order that stays beside the record on a desktop and is on the first screen at every size.

Open `index.html` from any static server. There is no build step.

## Kind of page

A record, not a brochure. The left eight columns hold the record. The right four hold the action: first the work order ("Your part of the work"), then, lower down, each section's own slip (two ways to give, who to contact, how to join). Every colored block is a form with an ink title bar, and every record entry is the same form: an ink bar with the damage in a line, the photo, then "Repair" and "Project" rows.

The entries, in order: eroding banks, poorly functioning diversion dams and headgates, trash in the river, a watershed burned by wildfire, and a low head dam with no portage (the river safety warning, as plain text, at `#safety`). After a full-width photo of a finished reach comes the flood appeal, then landowners and irrigators, volunteers and the Water Leaders Course, and the office.

## Type

Schibsted Grotesk only, self-hosted (`fonts/`, OFL license beside it), in weights 400, 700, and 800. Four sizes and one display size: 16, 18, 22, and 28 px, and a display size that runs from 26 px on a phone to 46 px on a desktop. The logo is a heavy rounded sans, so the headings use weight 800. One spacing scale: 4, 8, 12, 16, 24, 32, 48, 72, and 112 px.

## Palette, with checked contrast

Four colors besides the photos.

| Color | Use | Contrast |
| --- | --- | --- |
| Valley sand `#EFE7D8` | The ground | |
| Their dark blue `#00315C` | Text, entry bars, the flood band | 10.72:1 on sand, 13.18:1 under white text |
| Their primary blue `#005496` | The work order, slips, buttons, links, rules | 6.31:1 on sand, 7.75:1 under white text |
| White `#FFFFFF` | Header, footer, text on blue | |

The logo's pale wave `#7898C8` is never used for text. Nothing carries meaning by color alone.

## The signature motion

The Alamosa Riparian Park "Before" and "2022" photos are the only real pair in the library, so they are the only photos that heal. As the pair crosses the screen, the planted bank of 2022 wipes in from the right over the bare bank, with a white line at the edge and a stamp on each side. Each photo has its own caption, and neither caption claims the same angle.

I kept the motion to this one pair on purpose. The brief's seed had every repair photo heal, but wiping between any other two photos would present two places as one site, and a color wipe on a single photo would be decoration. The other entries stay still.

It is CSS only: `animation-timeline` on a view timeline, inside `@supports` and `prefers-reduced-motion: no-preference`. Scrolling only ever moves the page.

## Phone and reduced motion

- **Phone:** the photo comes first, then the headline and plain line on sand, then the work order as a full-width blue block with all three actions, all inside 390 by 844. Once the work order scrolls away, a bottom bar holds Donate and Call 719.589.2230. The section links sit behind Menu below 1200 px.
- **750 px:** the same order, with Donate and the phone number in the header.
- **Reduced motion, no scroll timelines, or no JavaScript:** the two bank photos show side by side (stacked on a phone), each with its caption. Without JavaScript the section links show as a plain row and the bottom bar is always there.

## Inner pages

- **Each record entry opens a project page** in the same form: the damage, the repair, dated photos with stamps, and the partners. The duplicate and stale pages on the current site (two Teacup pages, two Five Ditches pages) merge into single entries.
- **Landowners and irrigators:** how a round of streambank work runs, what the In-Stream Infrastructure Improvement Program covers, beaver help, and the same "Who to contact" slip.
- **Give:** the flood appeal, ColoradoGives, the check address, and why unrestricted gifts matter, in their words from /support-us.
- **Volunteer and learn:** volunteer days, the Water Leaders Course, and the newsletter form.
- **River safety:** the Rio Grande Canal warning and the Del Norte boat ramp, written for boaters.
- **About:** the 2001 study, staff, board, and the planning documents in one list.

The work order stays on every page.

## Photos used

All from `sites/riogrande/docs/photos`, cropped by `screens/photos.mjs`: `willow-planting-excavator` (lead), `streambank-before` and `streambank-after` (the pair), `dozer-bank-shaping`, `diversion-whitewater`, `trash-removal-tires`, `burned-forest-west-fork`, `beaver-dam-analog-2026`, `diversion-tour`, `golden-cottonwoods-wide`, `volunteers-planting-willows`, and `staff-daniel-boyes` (a labeled staff headshot). No one else is named. The header uses a straight crop of the logo's three waves beside the set name, and the footer uses the whole lockup. Neither is redrawn.

## Test results

`timeout 420 node sites/riogrande/concepts/fable/screens/use.mjs` passes every check in Chromium and WebKit at 1440, 750, and 390, plus 1280, 1024, 768, and 320 for sideways scroll and clipped text:

- Headline, plain line, and all three actions on the first screen at 1440x900, 1280x720, 750x900, and 390x844.
- Every header link lands on its section clear of the header, and Back returns to the top. Menu opens, closes on a link, and closes on Escape.
- Donate link, phone, email, volunteer link, the river safety warning, and the office address are all found, by pointer and by keyboard, with a visible focus ring.
- The wipe follows the scroll both ways without moving the layout. Reduced motion and no JavaScript show both photos.
- No sideways scroll, no console or network errors, no target under 44 px or covered, text at 150% does not overlap, one typeface, five sizes, and four colors.

Words: about 490 in headings and prose, plus about 120 in photo captions.

## Judgment calls

- **The panel is titled "Your part of the work,"** not "Work order." The plain title says what it is for.
- **Header Donate goes straight to ColoradoGives.** "Flood recovery" in the header goes to the appeal at `#donate`.
- **On a phone the bottom bar waits** until the work order has left the screen, so the first screen is not crowded by two copies of Donate and Call.
- **Sand stays the ground on phones** too. The copy sits on solid sand below the photo, never over it, and the work order below it is solid blue.
- **I did not claim that fish and boats can pass** the rebuilt diversions. The brief's facts do not say it.
- **The trash list is quoted as written,** in quote marks, with its missing comma ("24 old cars bodies 200,000 lbs"). It belongs in suggested edits.
- **The "Project" numbers for diversions** come from /instream-infrastructure's quick facts and are listed, not combined.
- **`desktop-full.png` shows an empty right column** beside the record, because a full-page capture cannot show a sticky panel. `motion-1.png` to `motion-3.png` show the work order in place.
- **Connor Born and Seth Armentrout are not shown,** since their photos are matched to names by page order only.
- **Firefox** has no scroll timelines yet, so it shows the pair side by side.

## Suggested edits for the org

- /alamosa-wildlife-refuge: "roughly 24 old cars bodies 200,000 lbs of concrete" needs a comma and "car bodies."
- /instream-infrastructure: "for all it's users" should be "its."
- /programs-overview and /streambank-stabilization give different totals for the streambank program.
- The next volunteer day has no date anywhere on the site.
