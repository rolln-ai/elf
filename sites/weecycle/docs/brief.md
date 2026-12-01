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
- Fonts are self-hosted, open source (SIL OFL) and subset with fonttools: Bricolage Grotesque (63.5 KB) and Atkinson Hyperlegible Next (18.7 KB). The CSP stays `font-src 'self'`. Images run through Astro's pipeline to AVIF/WebP at responsive sizes.

## Design rationale (current: art-direction.md as amended by art-direction-type-balance.md and art-direction-modernization.md)

**Dec 1 modernization pass.** [art-direction-modernization.md](art-direction-modernization.md) wins wherever it disagrees with what follows: photos bleed to the screen edge, a kraft band per page and one ink band on home, a digits-only narrow Bricolage cut for dates and figures, the next distribution in the hero, a 160px impact count-up, a scroll-drifting wall of all 77 partners, a journey step rail, and scroll-linked motion with view transitions. Results: [art-direction-modernization-build-notes.md](art-direction-modernization-build-notes.md).


On Nov 30, 2026 an art-direction pass ([art-direction.md](art-direction.md), "Handed On") replaced the first design system, which leaned on hand-me-down ornament. On Dec 1, after Haydn's review ("does not look good... more balanced, and more modern fonts"), a second pass ([art-direction-type-balance.md](art-direction-type-balance.md)) kept the ideas and fixed the scale and weight. The current site follows both, with the Dec 1 document winning where they disagree. Build notes: [art-direction-type-balance-build-notes.md](art-direction-type-balance-build-notes.md).

The idea: WeeCycle exists so that a stroller one family outgrew becomes the stroller another family needs. The site shows that in WeeCycle's own photos, states the real numbers plainly, and otherwise gets out of the way.

### Type

- **Bricolage Grotesque** for display and headings. Its optical-size axis tightens the letters at 80px and opens them at 22px, so one family covers the H1 down to the H3 at weights 400 to 600. Nothing on the site is heavier than 600.
- **Atkinson Hyperlegible Next** for text, labels, buttons and nav. WeeCycle already chose Atkinson; the Next release is the redrawn version with a variable weight axis. Parents read addresses, times and phone numbers on phones, sometimes in a second language.
- Eight sizes: Display (80/45), H1 (56/36), H2 (48/32), H3 (28/22), Lede (24/19), Body (18/17), Small (15) and Label (14). Impact figures are 96/56 at weight 500. No eyebrows, no all caps, and no weight animation.
- "Connecting / wee ones to / baby essentials" is WeeCycle's own hero line, set in three lines, all ink. "wee ones" is no longer orange, because orange means money.

### Color

Six tokens. Paper `#FFF8F0` is the background, ink `#2B1E36` the text, and plum `#4B3A5C` the secondary text. Orange `#EE7A10` fills only money actions (header Donate, Donate today, Donate, Join Our Village, the funds chip on Get Involved). Teal `#41BCC8` marks only the family path (the help door's rule and chip, Distribution Calendar, Get help). Ink fills only buttons and chips: the default button, the Get Involved door's chip, the phone bar's "Get involved", the partner filter's checked segment, and the demo-note strip. Peach `#F8AE6E` is now only the focus ring on the ink demo note. No color block is wider than a button, apart from the demo note.

### Layout

- A 12-column grid (1312px content at 1440, 32px gutters), with space between sections instead of colored bands. Section titles sit in columns 1 to 4 and content in 6 to 12.
- Home: a 7/5 hero (headline, mission sentence and two paper doors on the left; the baby-and-mom photo filling columns 8 to 12 at 4:5); the holiday campaign; the next distributions; the journey; the 2024 impact figures as a paper 2×2 ledger; and Our Village as a ledger.
- Interior heroes pick their layout from the photo: portrait photos get the 7/5 split, landscape photos a title row then a 21:9 photo, and pages without a photo a title with an optional aside (Contact's details).
- Photos are cropped to their frame, never through a face (an `object-position` per photo), and keep plain museum-label captions.
- Buttons are flat, 6px radius, 48px tall, in Atkinson Next 600, with the logo's arrowhead as the glyph. Text links have a full 2px underline.

### The journey ("follow one stroller")

On the home page, WeeCycle's own process sentences run in the order an item travels: We Collect, then the cleaning sentence, then We Partner, then We Distribute. Taysia's words follow, then Donate Gear and Donate. WeeCycle lists its steps as Partner, Collect, Distribute; the reorder is flagged for WeeCycle to confirm. Nothing is pinned onto the photos: each chapter's facts (the warehouse address and hours, the crib and car seat rules, "Over 160 partner organizations statewide", "No documentation is required." and "All items are given free of charge.") sit as a hairline list under its sentence, read from the CMS settings. Every photo fills the same square frame.

### Motion

Things move left to right, like the logo's arrow, and only in response to the visitor. On wide screens the journey's photos share one sticky square frame, and each enters from the left and leaves to the right (4%) as its chapter scrolls by. Arrowheads nudge 4px on hover, and door rules thicken from 3 to 6px. All scroll motion is CSS scroll-driven animation inside `@supports` and `prefers-reduced-motion: no-preference`. Nothing loops, and without support or with reduced motion everything is simply visible and stacked.

## Earlier slop audit (Nov 30, 2026)

The first design system was audited once against Haydn's banned-pattern list (gradients, glow blobs, glassmorphism, stock skeletons, checkmark bullets, card grids, generic motion). Those fixes were then superseded by the art direction above, which removed the remaining ornament as well.

## Pages (URL parity with weecycle.org for an easy cutover)

`/`, `/get-help/`, `/get-help/distribution-calendar/`, `/get-help/partners/`, `/get-involved/`, `/get-involved/gear-donations/`, `/get-involved/volunteer/`, `/donate/`, `/about-us/`, `/programs/`, `/contact/`, `/partner-login/`, `/weecycle-used-car-seat/`, `/admin/`. Every other old URL is mapped in [url-map.csv](url-map.csv) and checked in [redirect-check.md](redirect-check.md).

Payments, volunteer sign-up and event reservations stay on the systems WeeCycle already uses (Bloomerang and the food-bank reservation links). The site links to them and does not replace them.
