# WeeCycle rebuild brief

Elf Day, day one (Tuesday Dec 1, 2026, Giving Tuesday). Build thread: `Elf Day: weecycle`.

## What the current site gets wrong

- The homepage H1 reads "Connectingwee onesto baby essentials" to screen readers, crawlers and link previews, because the two-tone heading widget drops its spaces. "WhatWe Do" and "WeeCycle'sImpact 2024:A Year in Review" have the same bug.
- An Elementor placeholder H2, "Add Your Heading Text Here", is still in the page above the holiday campaign.
- Every impact counter is "0" in the HTML until a scroll-triggered script animates it. The monthly giving amounts show "$ 0" the same way.
- The two real paths (I need help, I want to give) compete with a long mega-menu, a holiday promo and a newsletter strip.

## Stack

- Astro 7 with static output, deployed on Vercel. Pages are prerendered HTML. The only server code is the CMS sign-in (two functions) and five tiny 410 responses for retired URLs.
- Decap CMS (open source, git-based) at `/admin`. Content lives in the repo as Markdown and JSON files covering the holiday campaign, impact numbers, distribution events, the partner directory, stories, gear hours and drop-off locations, the FAQ and the team. No database and no license fee.
- Auth is GitHub OAuth through the site's own `/api/auth` and `/api/callback` functions. Editors are GitHub collaborators on WeeCycle's repo, so WeeCycle controls who can publish.
- Fonts are self-hosted (Catamaran variable, Atkinson Hyperlegible Next). Images run through Astro's pipeline to AVIF/WebP at responsive sizes.

## Design rationale (current: the art direction in art-direction.md)

On Nov 30, 2026 a separate art-direction pass ([art-direction.md](art-direction.md)) replaced the first design system. That system leaned on hand-me-down ornament: stitched dashed seams, gear tags, heart-masked photos, a looping hero and eyebrows. The current site follows the art direction. Its working name never appears on the site.

The idea: WeeCycle exists so that a stroller one family outgrew becomes the stroller another family needs. The site shows that object in WeeCycle's own photos, states the real numbers at full size, and otherwise gets out of the way.

### Type

- **Catamaran** is the face weecycle.org already uses. The site uses its whole weight axis. Statements are 900 at `clamp(3.5rem, 10.5vw, 10rem)` (151px at 1440, 56px at 390). Ledes and quotes are 300, and that contrast between light and heavy replaces color bands and eyebrows as the way to tell sections apart. Impact figures run up to 16vw.
- Four sizes: Statement, Title, Voice and Body/Label. No eyebrows and no all caps.
- **Atkinson Hyperlegible Next** stays for body text and labels. Parents read addresses, times and phone numbers on phones, sometimes in a second language.
- "Connecting **wee ones** to baby essentials", with "wee ones" in orange-deep, is WeeCycle's own two-tone hero. It appears once, on the home page.

### Color

Six tokens. Paper `#FFF8F0` is the background, ink `#2B1E36` the text, and plum `#4B3A5C` the secondary text and leader lines. Orange `#EE7A10` fills only money actions (header Donate, Donate today, Donate, Join Our Village). The "Donate Gear & Get Involved" door is ink, and the phone bar's "Get involved" is paper, because Get Involved covers gear and time as well as money (Haydn's call on design review D8). Teal `#41BCC8` fills only the family path (Find Help & Support, Distribution Calendar, Get help). Peach `#F8AE6E` colors only the impact numbers on the one ink section. No tints, no green, and no dashed lines. Hairlines are `1px solid rgba(43, 30, 54, 0.18)`.

### Layout

- An asymmetric 12-column grid, with space between sections instead of colored bands.
- Home has 6 sections: the statement with one uncropped photo set into it and WeeCycle's two doors; the holiday campaign; a timetable of the next distributions; the journey (below); the 2024 impact figures on ink; and Our Village as a ledger.
- Interior pages share one template: a big H1, a Voice lede, one primary action, then one uncropped photo with a museum-label caption. Everything else is rows on hairlines: the events timetable, the partner index, the accepted-items catalog, the impact table and the ledger.
- Buttons are flat, 6px radius, 56px tall, in Catamaran 800, with the logo's arrowhead as the glyph. There is one filled button per screen; everything else is a text link with a 2px underline.

### The journey ("follow one stroller")

On the home page, WeeCycle's own process sentences run in the order an item travels: We Collect, then the cleaning sentence, then We Partner, then We Distribute. Taysia's words follow, then Donate Gear and Donate. WeeCycle lists its steps as Partner, Collect, Distribute; the reorder is flagged for WeeCycle to confirm. Thin plum leader lines label each photo with facts the site already states: the warehouse address and hours, the crib and car seat rules, "Over 160 partner organizations statewide", "No documentation is required." and "All items are given free of charge." The labels come from the CMS settings (site, gear, help), so they update with the content. Captions describe each photo; nothing implies the photos show one stroller.

### Motion

Things move left to right, like the logo's arrow, and only in response to the visitor. On wide screens the journey's photos share one fixed frame. Each enters from the left and leaves to the right as its chapter scrolls by, leader lines draw out, and chapter titles go from weight 300 to 900. Impact figures go from 200 to 900 as they scroll in, but the digits never count. Arrowheads nudge 4px on hover. Text links are fully underlined at rest, because phones have no hover, and the underline thickens on hover. All of it is CSS scroll-driven animation inside `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. Nothing loops, and without support or with reduced motion everything is simply visible and stacked.

## Earlier slop audit (Nov 30, 2026)

The first design system was audited once against Haydn's banned-pattern list (gradients, glow blobs, glassmorphism, stock skeletons, checkmark bullets, card grids, generic motion). Those fixes were then superseded by the art direction above, which removed the remaining ornament as well.

## Pages (URL parity with weecycle.org for an easy cutover)

`/`, `/get-help/`, `/get-help/distribution-calendar/`, `/get-help/partners/`, `/get-involved/`, `/get-involved/gear-donations/`, `/get-involved/volunteer/`, `/donate/`, `/about-us/`, `/programs/`, `/contact/`, `/partner-login/`, `/weecycle-used-car-seat/`, `/admin/`. Every other old URL is mapped in [url-map.csv](url-map.csv) and checked in [redirect-check.md](redirect-check.md).

Payments, volunteer sign-up and event reservations stay on the systems WeeCycle already uses (Bloomerang and the food-bank reservation links). The site links to them and does not replace them.
