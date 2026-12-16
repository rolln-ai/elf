# Room to Fly (opus, Claude Opus 5.5)

RMRP measures its care in space: a raptor starts in "a darkened and quiet environment" in the critical care (CC) area, moves to outdoor enclosures with "6,000 square feet of flight enclosures," and goes home to "a suitable release site that is within a 10 mile radius of the location the bird was found." The page grows the same way: the Rehabilitation rooms run from dark to open, each photo frame is wider than the last on the same grid, and a drafting dimension line labeled in RMRP's own words measures each room until the last one has no walls at all.

Open `index.html` from any static server (relative URLs only). Screens are in `screens/`; `node sites/rmrp/concepts/opus/screens/shoot.mjs` from the repo root regenerates them, serving the folder at a sub-path on purpose.

## Why this, and not the obvious moves

There is no bird silhouette, no wings spreading, no feathers, no flight path, no diamond-cropped photos, no scope circle, no sky gradient, and the three stages are never numbered. They are three rooms with RMRP's own page names as headings ("Triage," "Enclosures for Recovery," "Release"). The idea comes from the rehab pages themselves (the darkened CC room, enclosure sizes "from small, for small falcons, accipiters and owls, to large, for hawks, owls and eagles," and the 10-mile release rule) and from one of RMRP's own photos, a volunteer cleaning an owl enclosure that is literally a room with walls and a window. The dimension line is a drafting mark, not a scope, a slash, or a seam, and none of the earlier days use it.

## Type

Raleway and Open Sans, the org's own faces (brief section 6), both from Google Fonts. Raleway runs at 800 for the headline and section heads, much heavier and tighter than the current site's bold italic, so it has a point of view without leaving the brand. Raleway's default figures are old-style, so every phone number, price, and date turns on lining figures (`lnum`) to keep "970-222-0322" easy to read at a glance. Body is Open Sans at 20 px on desktop and 18 px on phones, line height 1.6, one measure of about 64 characters.

## Palette (role tokens: one color, one job)

| Token | Hex | Job |
| --- | --- | --- |
| `--ink` | `#1b1a21` | Text on light grounds (the logo's black eagle, softened) |
| `--ink-2` | `#4a4752` | Secondary text on light grounds |
| `--paper` | `#fbf7fa` | Page ground (palest logo sky) |
| `--paper-2` | `#f3ebf2` | Ambassadors ground |
| `--act` | `#005890` | Every solid action button and the 1987 Club amounts (logo foothill blue) |
| `--alert` | `#f098a0` | Raptor in distress only (logo pink peak) |
| `--night` | `#121219` | Critical care room and footer |
| `--foothill` | `#005890` | Enclosures room (white text) |
| `--haze` | `#e9dff0` | Release room, open sky (ink text) |
| `--sky` | `#779fc6` | Volunteer band, the site's header blue, dark text only |
| `--lavender` | `#be9ae2` | Events band, the site's lavender, dark text only |

Contrast pairs used (WCAG 2.x, computed):

| Pair | Ratio | Use |
| --- | --- | --- |
| `#1b1a21` on `#fbf7fa` | 16.27 | Body and headings |
| `#4a4752` on `#fbf7fa` | 8.55 | Hero lede, small labels |
| `#ffffff` on `#005890` | 7.50 | Donate, Volunteer, and other solid buttons; Enclosures room text |
| `#005890` on `#fbf7fa` | 7.07 | 1987 Club amounts |
| `#1b1a21` on `#f098a0` | 7.98 | Raptor in distress patch |
| `#ffffff` on `#1b1a21` | 17.27 | The big call button inside the patch, Gala tickets button |
| `#ffffff` on `#121219` | 18.65 | Critical care room, footer |
| `#d9d6e2` on `#121219` | 13.02 | Footer land acknowledgment and note |
| `#f098a0` on `#121219` | 8.62 | Focus ring on dark grounds (UI) |
| `#1b1a21` on `#e9dff0` | 13.38 | Release room |
| `#1b1a21` on `#779fc6` | 6.21 | Volunteer band |
| `#1b1a21` on `#be9ae2` | 7.33 | Events band |

White never sits on the header blue (2.78:1) or the lavender (2.36:1). Pink is never text on blue (3.47:1). Focus is a 3 px ring, ink on light grounds and pink on dark ones. Forced-colors mode gets borders on the buttons and the hotline patch.

## Layout and grid

One container (`min(100% - 2 × margin, 1312px)`, margin 64 px at 1440, about 46 at 1024, 34 at 768, 20 at 390) and one grid: 12 columns at 1440, 1024, and 768, and 4 at 390. Every section uses the same `.wrap`, so text, photos, and patches share column lines; I checked left and right edges at all four widths. The one exception is deliberate: the Release photo breaks out to the full viewport, because that is the point of the room.

Order, top to bottom:

1. **Header** (sticky): logo, six nav links, the Raptor Hotline as a phone link, and **Donate as the one solid button**. Donate is solid because the hotline already has its own big solid call button in the first screen's pink patch and a phone link in the sticky header at every scroll position, and in December Donate is what people look for in a header. On phones: logo, "Hotline" (tap to call), Donate, and Menu.
2. **Hero**: headline "When they cannot fly, we are ready to help them heal." (the `/help-raptors/` line, shortened by cutting "24 hours a day, every day, to do whatever it takes to," which also avoids implying the building is open around the clock), the brief's cut of the `/about/` line as the lede, and the pink **Raptor in distress?** patch with a solid "Call the Raptor Hotline 970-222-0322" button, RMRP's two first instructions, and "When to take action." Then a wide photo of a smiling staff member with a kestrel. On a phone the photo comes first, then the headline, then the patch: hotline and "When to take action" both sit inside the first 390 × 844 screen.
3. **Become a Volunteer** (second on the page), with the three tracks as links and "Volunteers must be over 18."
4. **Rehabilitation**: three rooms. Triage on near-black (4-column photo, the small dark room), Enclosures for Recovery on foothill blue (7 columns), Release on pale haze (full bleed), each with its dimension line.
5. **Help raptors in the best way for you!**: the 74-day line and The 1987 Club levels, verbatim, beside the wing-exam photo.
6. **Educational Ambassadors**: Eowyn, Tycho, and Cedar, each linked to its own page, in a 7/5 arrangement, not a card row.
7. **Events**: the Dec 20 program (hidden by `site.js` after 3:30 pm MT that day) and the 34th Annual Gala, on a subgrid so dates, text, and links line up.
8. **Footer**: hotline, office, email, mailing address, links, social, the land acknowledgment in full, and the preview note.

Visible words: about 450 on the page, plus the 101-word land acknowledgment, which I kept whole as the brief asks (551 counting everything, 403 above the footer).

## Motion

One motion, three rooms. CSS-only, gated by `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`, using a named view timeline on each room's figure:

- Triage does not move. It is the small, quiet room.
- Enclosures: as the photo scrolls in, its clipped walls slide out from 16% each side to the photo's full 7 columns, and the dimension line above it stretches with them.
- Release: the photo starts clipped exactly to the container's width, then its walls slide out to the edges of the screen; the "10 mile radius" line stretches from the container edge to the screen edge.

Only `clip-path` on the photo and the line's ends change. Text never moves, the label stays still, and nothing loops or drifts. With reduced motion, or without support, every room shows its final, open state, which is a complete static page. `animation-timeline` is set in its own, more specific rule after the shorthand, and no ancestor uses `overflow: hidden` (the body uses `overflow-x: clip`).

## Inner pages

The same grid, type scale, and rooms carry through:

- **Raptor in distress** and its three how-to pages: the pink patch becomes the page head, with the call button first; "When to Take Action" and "When to Observe" as two plain lists with RMRP's photos of real cases beside them (the upsetting ones stay here, not on the home page); handling and transporting as short plain instructions (not numbered steps), with "The center does not have staff present 24/7. Please call to have a staff member meet you at our facility." near the top. Every page in this group keeps the sticky Hotline link.
- **Rehabilitation and its stages**: each stage page opens in its own room color (night, foothill, haze) with its dimension line, so the progression reads across pages too. Research gets the haze room.
- **Educational Ambassadors and each bird's page**: the index is a 7/5 photo grid by species group; each bird's page leads with the bird's own photo and name, its story in RMRP's words, and a SOAR sponsorship link.
- **Education and program requests**: program and tour fees in plain sentences, "schedule at least 10 weeks in advance" near the request link.
- **Donate**: giving clubs, SOAR, and Watson's Wish List as sections with one solid button each; The 1987 Club levels keep the amount and benefit rows from the home page.
- **Volunteer and its three tracks**: the sky band, requirements up front, one apply button per track.
- **About and history**: the 1979 student club and the cola bottling plant on East Vine Drive told on the night ground; "At a glance" facts in sentences.
- **Events and the Gala**: the same subgrid rows, past events hidden by date; Eggstravaganza with its egg photos.
- **Contact**: hotline first, then office hours, mailing and physical addresses (with "Please do not send mail to this address").

## Photos used (all from `docs/photos/`, resized to WebP in `assets/`)

- `people-heather-flint-kestrel.jpg` (hero; person not named)
- `people-volunteer-lauren-cedar-screech-owl.jpg` (Volunteer; person and bird not named)
- `rehab-great-horned-owl-bandaged.jpg` (Triage)
- `people-volunteer-cleaning-owl-enclosure.jpg` (Enclosures for Recovery)
- `bird-red-tailed-hawk-mound.jpg` (Release; cropped above the feet)
- `people-rehab-wing-exam.jpg` (Donate)
- `bird-swainsons-hawk-eowyn.jpg`, `bird-eastern-screech-owl-tycho.jpg`, `bird-eastern-screech-owl-cedar.jpg` (Ambassadors, named as on their own pages)
- `brand/logo-dark-text.png`, `brand/logo-white-text-glow-2000.png`

## Judgment calls and suggested edits

- **RMRP has no large release photo.** The Release room uses the red-tailed hawk from `/events/`, cropped so its jesses don't show; it is outdoors but it is not a release. A real release photo (a bird leaving a hand or a box) would make the final room honest and is the single most useful photo RMRP could supply.
- The release rate conflicts across pages (75%, "80% or more," "more than 80%," "nearly 75%"). I used the `/about/` "At a glance" figure in a sentence.
- Headings are RMRP's own: "Raptor in distress?" (home page), "Become a Volunteer" and "Save lives and change lives!" (`/volunteer/`), "Rehabilitation," "Triage," "Enclosures for Recovery," and "Release" (page names; "Triage" is the first word of that page's title), "Help raptors in the best way for you!" (`/help-raptors/`), "The 1987 Club," "Educational Ambassadors," "Events," "Land Acknowledgment." Button and link labels are plain words; "Help a bird reach release" is cut from the release page's "You can help a bird reach release by clicking here to Donate."
- The gala time is written "5 to 10 p.m." (the site uses a spaced en dash); its date "Saturday, March 13" is shown as "Mar 13" plus "Saturday."
- "Our hospital never closes" was left out next to the 74-day line so a frightened finder doesn't read it as "drive over any time."
- Suggested edits for the org (from the brief): "health of of birds of prey," "semonstrated," "sponosorship," "Eggstavaganza Archive," "can can help," and "bailing twine."

No analytics, no trackers, no forms. Every link points to RMRP's real pages; phone numbers are `tel:` links. `noindex, nofollow` is set.
