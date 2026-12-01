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
- Fonts are self-hosted. Images run through Astro's pipeline to AVIF/WebP at responsive sizes.

## Design rationale

Every visual choice below comes from something WeeCycle already has: its logo, its own website, its photos, or the things it handles every day (donated gear, tags, baby clothes). If a choice could be moved onto another nonprofit's site without anyone noticing, it doesn't belong here.

### Type

- Headings use **Catamaran**, the typeface weecycle.org already uses for its headings, including the two-tone "Connecting / wee ones" hero. It is set heavy (800 to 900) and tight, which carries the rounded, friendly weight of the WeeCycle wordmark.
- The home H1 keeps WeeCycle's own two-tone treatment: plum, with "wee ones" in orange. That is how their logo splits "Wee" and "Cycle" and how their current hero reads.
- Body copy is **Atkinson Hyperlegible Next**. The family path is read by parents on phones, often in a hurry, and some read English as a second language. Atkinson was designed for low-vision legibility and keeps similar letters (I, l, 1; O, 0) distinct, which matters for addresses, times and phone numbers.

### Color

- Plum `#73627E` and orange `#EE7A10` are sampled from the logo. Deep plum `#4B3A5C` and ink `#2B1E36` are darker steps of the same plum for text.
- Peach `#F8AE6E` is the baby's face in the logo mark.
- Teal `#41BCC8` comes from WeeCycle's 2026 holiday campaign art (the teal heart with two hands), and it appears where the campaign appears.
- Everything is flat fills on a warm cream paper `#FFF8F0`. No gradients, glows or blobs.
- Orange buttons carry dark ink text, not white, to pass contrast (5.5:1).

### Layout and surfaces

- The two paths come first: "Find Help & Support" and "Donate Gear & Get Involved", WeeCycle's own button labels, as big teal and orange blocks. On phones a sticky "Get help / Give" bar keeps both one tap away.
- **Stitched seams instead of floating cards.** Panels are flat with a dashed seam inset from the edge, the way a onesie or a baby blanket is stitched. Lists that would otherwise be grids of identical cards (ways to give, volunteer shifts, programs, drop-off locations) are ruled rows separated by that same seam. This ties back to the gently used clothing and textile recycling WeeCycle runs.
- **Gear tags.** Monthly gift amounts ($12, $25, $50, $100) and the "items we need most" list are drawn as paper hang tags with a punched hole and a string, like the tags on donated strollers and cribs. They swing a little when you hover or focus them.
- **The logo heart as a frame.** Hero and page-header photos are masked to the heart from the WeeCycle logo. The heart's line, plum with an orange arrowhead, is drawn around them.
- **The process is a route, not three icon cards.** "We Partner, We Collect, We Distribute" sits on one stitched seam with WeeCycle's own photo of each step.

### Graphics

- One custom line-icon set (crib, stroller, car seat, bottle, diaper, onesie, truck, hands) drawn in the logo's stroke style: round caps, plum line, orange accent.
- WeeCycle's own campaign art (the teal heart with hands) is cropped from their 2026 year-end header and used in the campaign band.
- WeeCycle's own photos throughout. No stock, no 3D, no abstract illustration.

### Motion

Motion is used only where it shows what WeeCycle does.

- **Gear travels along the logo.** In the home hero, three gear tags (stroller, crib, car seat) ride the heart line from the bottom point, over the top and down to the orange arrowhead, then fade. Gear moving from one family to the next is the whole idea of WeeCycle.
- **The process seam stitches itself in** as the "Our Process" route scrolls into view (CSS scroll-driven animation).
- **Gear tags swing** on hover or focus.
- Buttons press down onto a hard plum edge.
- Removed after the slop audit: fade-up-on-scroll reveals, count-up numbers, orbiting icon badges, a morphing blob, dashed "orb" circles and a wavy footer divider.
- `prefers-reduced-motion` stops all of it, including the SMIL animation in the hero (paused by script). The hero also pauses when the tab is hidden. No animation library, and nothing blocks first paint.

## Slop audit (Nov 30, 2026)

Audited against Haydn's banned-pattern list before the design review re-check.

| Pattern | Found | Fixed by |
| --- | --- | --- |
| Gradients, glowing blobs | Peach radial glow behind the hero; gradient interior headers | Flat cream and flat tone fills |
| Glassmorphism | Translucent blurred header | Solid cream header with a seam when scrolled |
| Stock skeleton, identical card grids | Three centered icon steps; six identical "more ways" cards; three shift cards; three program cards | Process route with photos; ruled rows |
| Checkmark bullets | Check-circle list markers | Short orange stitch marker |
| Default card look | Uniform rounded cards with soft shadows everywhere | Stitched panels, rows, gear tags; no drop shadows |
| Generic motion, orbiting rings | Fade-up reveals, count-up stats, orbiting badges on a dotted ring, morphing blob | Gear along the logo heart; stitching seam; swinging tags |
| Floating orbs | Dashed circles in section corners | Removed |
| Typeface with no tie to the org | Fraunces | Catamaran, from weecycle.org |
| Em-dash prose | Em dashes added to WeeCycle copy and titles | Restored their punctuation; titles use a pipe or colon |
| Share images | Peach glow and double ring | Logo heart mask and line |

No emoji bullets, sparkles, stock "empower/unlock" copy, fake stats or 3D illustration were found. All numbers, quotes and names are WeeCycle's.

## Pages (URL parity with weecycle.org for an easy cutover)

`/`, `/get-help/`, `/get-help/distribution-calendar/`, `/get-help/partners/`, `/get-involved/`, `/get-involved/gear-donations/`, `/get-involved/volunteer/`, `/donate/`, `/about-us/`, `/programs/`, `/contact/`, `/partner-login/`, `/weecycle-used-car-seat/`, `/admin/`. Every other old URL is mapped in [url-map.csv](url-map.csv) and checked in [redirect-check.md](redirect-check.md).

Payments, volunteer sign-up and event reservations stay on the systems WeeCycle already uses (Bloomerang and the food-bank reservation links). The site links to them and does not replace them.
