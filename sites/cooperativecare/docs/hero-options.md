# Hero options (v6)

> **Decided (v7):** Haydn picked **B**, now the home hero at `/` with more room to breathe ([design-review-hero-b.md](design-review-hero-b.md)). A, C, and the v5 hero are removed, and /hero-a/, /hero-b/, and /hero-c/ each answer one 301 to `/`.

Dec 4, 2026, builder thread (Claude Opus 5.5) doing its own art direction. Haydn's note on v5: "The home container still feels disconnected above the fold… that's a lot of text in the header… add in some kind of focused styling to break up the text."

## What is wrong with v5

The left column (a four-line serif H1, a 37-word mission paragraph, two buttons, a call link, and the Gives Day line) and the right column (the photo with the sign hanging under it) are two blocks of different heights that only meet at the gutter. Nothing holds them together, and the words outweigh the picture.

## The bar

Care and Share (Southern Colorado) and the Greater Boston Food Bank both lead with one short belief line, one proof, and two calls to action, all locked to the photo. Neither opens with a mission paragraph.

## Copy (shared by all three options, from PCCC's own words)

- **H1:** "**Every day**, we bring **Pueblo** closer to a better tomorrow." This is PCCC's sentence ("We do something every day that brings people closer to a better tomorrow"), trimmed and placed in Pueblo.
- **Lede:** "The **largest** non-profit emergency assistance program in southern Colorado. Food, clothing, showers and help since 1982." The first sentence is PCCC's wording; 1982 is the founding year PCCC gives on Colorado Gives.
- **Hours:** Open Monday to Thursday, 9am to 1pm · 326 West 8th Street · 719-543-7484, plus the live open or closed line.
- **Colorado Gives Day:** the verified line, which hides after Dec 8.
- **Calls to action:** Get help (primary) and Give a gift (secondary), following [cta-hierarchy.md](cta-hierarchy.md).

The full mission sentence moves out of the first screen; it is still on About.

## Emphasis: a marker on a sign

The three emphasised phrases, "Every day", "Pueblo" and "largest", get a hand-drawn underline in PCCC aqua: one slightly uneven SVG stroke under the words, like a marker pen on a notice board. It is decoration only. The words sit in `<em class="mark">`, so their emphasis does not depend on colour, and the text colour is unchanged, so contrast is unchanged. The same mark is used in all three options. No gradients, glows, or highlighter blocks.

## The three options

All three sit on the 12-column container with shared edges. All three fit the H1, lede, both calls to action, the hours, and the Gives Day line on the first screen at 1024×700 and 1440×900. The photo is PCCC's 502×927 crop, so it is never shown wider than about 500 CSS pixels and is always anchored to the top, which keeps every face whole.

- **A. Photo and a locked panel.** The photo (5 columns) and a kraft panel (7 columns) share one edge and one height, with the headline, lede, and calls to action on the panel. A slim full-width hours strip runs directly under the pair and carries the hours, the live status, the phone, and the Gives Day line. It reads like a sign bolted under a window.
- **B. Stacked editorial.** A big headline across 10 columns, the lede beside its last line, then one ruled baseline row holding the calls to action, the hours, and the Gives Day line in three aligned cells. A band of three PCCC photos (the girl with a sack, the family, and a mother and baby) runs full width under the row, framed as one strip. It is the most "newspaper", the most people-forward, and keeps the photo sharp by never stretching one image across the width.
- **C. Split, one frame.** A navy panel (7 columns) and the photo (5 columns) sit inside one 2px ink frame at equal height. The hours are a labelled row inside the panel ("Hours", "Where", "Call"), and the Gives Day line closes the panel. It is the most compact and the most "sign".

Phones: A puts the photo first, then the panel, the strip, and the Gives Day line. B puts the headline and calls to action first and the family photo after. C puts the navy panel (headline, calls to action, hours) first and the photo second, so both calls to action are on the first screen.

## How the options are shown

The options are static routes: [/hero-a/](https://cooperativecare.elf.rolln.ai/hero-a/), [/hero-b/](https://cooperativecare.elf.rolln.ai/hero-b/) and [/hero-c/](https://cooperativecare.elf.rolln.ai/hero-c/). Each is the full home page with that hero. This is more robust than `?hero=`: the HTML is static, there is no flash of the wrong layout, no script is involved, and the strict CSP stays as it is. The routes are noindexed like the rest of the demo, left out of the sitemap, and their canonical URL is `/`. The production default at `/` is still the v5 hero.

## Recommendation: A, photo and a locked panel

- **It fixes Haydn's complaint most directly.** Photo, words, and calls to action are one unit with one shared edge and one height, and the hours strip bolts under both. Nothing floats.
- **It keeps the concept.** The strip is still the sign on the door, and the kraft panel is the warmest surface on the site.
- **It leads with people.** The children are the left half of the first screen at about native resolution, so the photo stays sharp.
- **It matches the reference pattern.** Care and Share and the Greater Boston Food Bank both lock the belief line and two calls to action to one photo.

**B** is the runner-up: it has the most people (three photos) and the cleanest baseline row, but the headline sits above everything, so it reads a little more like a newspaper than a sign. **C** is the most compact, but a navy hero directly above the navy impact section makes the first two screens heavy, and its photo column is the narrowest.

## Results (deploy `dpl_DScqVHxnR158twuwbtC2iiGzQfxW`)

- **Interactions:** 83/83. For each option, at 1024×700, 1440×900, 1920×1080, 390×844, and 320×640: no text, button, or hours element touches a photo; the family photo shows every face whole; on desktop the H1, lede, both calls to action, the hours, and the Gives Day line are on the first screen; on phones both calls to action are.
- **Accessibility (axe):** 0 violations on /, /hero-a/, /hero-b/, /hero-c/, and the 11 other pages, at 390 and 1440.
- **Lighthouse (mobile):** 100 / 100 / 100 / 99 on /, A, B, and C (B has the three-photo band). Accessibility and Best practices are 100 on all four. CLS is 0 after the fallback-font `size-adjust` was measured and corrected (Besley 101%, Figtree 101%; it was 108% and 99%). The option pages score 61 for SEO, versus 69 on `/`, because their canonical deliberately points at `/`.
- **Captures:** [captures/v6/](captures/v6/): each option at 1024×700, 1440×900, and 390×844, plus `compare-1440.jpg`.
