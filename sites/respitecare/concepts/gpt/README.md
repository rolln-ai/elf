# Paper Hearts

In one Respite Care photo, a toddler holds open a red paper heart that looks like the one in the logo. That shape frames a shared laugh at the top of the page, unfolds beside the care information, and reappears in the child's hands when it's time to give.

[Open the homepage](index.html) locally, with no build or account required. The [desktop](screens/desktop-first.png) and [phone](screens/mobile-first.png) captures show the first screen. See the full [desktop](screens/desktop-full.png) and [phone](screens/mobile-full.png) pages for the original craft.

## Reading the page

The staff member and child look at each other, so a family gets to see a relationship before reading about care. The headline comes straight from the [home page](../../docs/crawl/home.md). “For families” stays beside “Donate” because a parent needs the intake path as readily as a donor needs the gift form. “Get started” leads to the same new-family page. The phone number is a separate tap. Volunteer sits in the wide navigation and comes first inside the compact menu.

The horizontal logo is the original PNG. Montserrat carries the geometric headings, including the light lead-in and bold capitals for Timnath. Its medium weight keeps the small type open and makes the ages, number, and actions easy to scan together. The thick and thin strokes of Fraunces italic echo the roman lettering in the logo. Its curved ends suit the cut paper. Both fonts and their SIL Open Font Licenses are in [assets](assets/).

## Color and contrast

| Token | Color | Role |
| --- | --- | --- |
| `--paper` | #FFFFFF | Page and reversed type |
| `--ink` | #1D495B | Reading, navigation, and primary service actions |
| `--heart` | #AA384C | The heart in “care” and the giving actions |
| `--mint` | #D1E6D5 | Backing paper for care and giving |
| `--slate` | #7B92AC | Footer rule on a phone |
| `--fold` | #CF5362 | Lighter half of the decorative heart only |

WCAG relative luminance ratios, rounded to two decimals.

| Pair | Ratio | Use |
| --- | ---: | --- |
| Ink and paper | 9.74:1 | Text, icons, menu edges, buttons in either direction, focus, and hover rings |
| Ink and mint | 7.42:1 | Text, arrows, service button edge, focus, and hover rings |
| Heart and paper | 6.21:1 | Headline accent, gift button text, icon, and edge |
| Heart and mint | 4.73:1 | Gift button edge and hover ring |
| Slate and ink | 3.04:1 | Divider only |

The folds and cut edges convey no information. Keyboard focus has a separate offset outline. Increased contrast adds underlines and heavier body type. Forced colors retain button boundaries.

## Grid and motion

The shared grid has 12 content tracks and one equal margin track at each edge. The center seam divides the opening into six tracks per side. The other spreads use five tracks, one breathing space, and six tracks. The camp photos bleed to both edges in a 5/4/5 split. On phones one photo spans the top row and two share the next, with the heading below. All copy sits on solid color. The photos come first on phones.

The red hearts by the tunnel and the craft open along a central crease. The two halves rotate in opposite directions on CSS view timelines. The opening portrait stays still. Reduced motion or missing support leaves every heart fully open. The only page script closes the navigation disclosure on Escape or when the visitor moves away.

## Inner pages

| Page | How the idea continues |
| --- | --- |
| Specialized care | Put hours, overnight availability, and fees beside a staff photo. Follow with training details and intake. |
| Age groups | Use one growing cutout down the page, from Pebbles through Rocks to Boulders. Keep ages beside each name. |
| Activities | Expand the camp album into individual stories with the age and pairing details beside the photos. |
| Our home | Start with the aerial view, then move inside to the lobby and the Seeds of Gratitude wall. |
| For families | Put the prospective family form link and phone first, followed by the eligibility FAQ. |
| Volunteer | Pair a photo of a shared activity with the interest form and a quiet link for returning volunteers. |
| Donate | Open the folded heart alongside the gift form. Keep other ways to give and tax information below it. |
| Tour | Pair the timber entrance with the address and the tour calendar. |

## Sources and copy decisions

All images come from [Respite Care's photo inventory](../../docs/photos.md). The [shared laugh](assets/staff-boy-medal.webp) and [play tunnel](assets/toddler-glasses-tunnel.webp) open the page. [Horse Camp](assets/horse-camp-girl-on-horse.webp), [Summer Day Camp](assets/day-camp-two-friends.webp), and [Wilderness Camp](assets/wilderness-camp-helmet-wheelchair.webp) appear in that order. The last two images show [Timnath](assets/timnath-building-aerial.webp) and the [paper heart](assets/toddler-red-heart.webp).

- The [contact page](../../docs/crawl/contact-us.md) supplies the age range and region. I cut the phrase already in the headline.
- I shortened the [care page](../../docs/crawl/specialized-care.md) at the sliding fee explanation. Before a full build, I would ask the organization to clarify how the vacation limit relates to weekday staffing.
- I reordered the [mission page](../../docs/crawl/our-mission.md) camp names to match the pictures. Its Opportunity paragraph and the [giving page](../../docs/crawl/donate.md) supply the closing appeal.
- The [new home](../../docs/crawl/our-home.md) heading includes the town from the mission timeline. The [brochure](../../docs/crawl/digital-brochure.txt) supplies the rooms and overnight details. The conflicting building sizes stay off the page.

## Reproduce the captures

From the repository root with the pinned Node version, frozen dependencies, and Playwright Chromium installed, run `node sites/respitecare/concepts/gpt/screens/shoot.mjs`. The [script](screens/shoot.mjs) loads the local file, blocks HTTP requests, and checks headings, widths, column edges, the keyboard menu, and scroll animation progress. It visits the full page with reduced motion, decodes the images, and returns to the top before capture.

Chromium viewport checks passed at 1440, 1024, 768, 390, and 320 CSS pixels. The 390 × 844 phone viewport uses a 2× scale. These are emulated views. Setting `AXE_PATH` to a local copy of axe.min.js also runs axe at each width. It reported zero violations in this pass. External destinations were checked against the brief and left unopened.
