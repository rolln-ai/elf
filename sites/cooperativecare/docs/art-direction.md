# Pueblo Cooperative Care Center art direction: The sign on the door

> Partly superseded on Dec 4, 2026. The type (Besley and Figtree) and the navy stand. Three things changed: the hours left the hero photo for a band of their own, giving is the logo teal and not the softened aqua, and the page now moves. The colours were also measured from the logo file, which this document had not done. The current design is in [directions/README.md](directions/README.md).

Elf Day 4, Dec 4, 2026. Written by the art-direction thread for the builder on `t3/day-04-cooperativecare`. The picked concept tile is [concept A](art-direction/concepts/concept-a.html) ([1440](art-direction/concepts/concept-a-1440.png), [390](art-direction/concepts/concept-a-390.png)); the two rejected ones and the reasons are in [concepts/README.md](art-direction/concepts/README.md). Tokens are in [`src/styles/tokens.css`](../src/styles/tokens.css).

## 1. Concept

A person walks up to 326 West 8th Street and needs to know two things: is it open, and will they help me. The site answers both on the first screen. A photograph of PCCC's own families leaving with groceries is the picture. PCCC's own sentence is the headline. A white sign hangs on the corner of the photograph and gives the days, the hours, the address and the phone number.

Everything else follows one rule a visitor learns once: **navy is help, aqua is giving.** The Get help button is navy in the header, the hero, the doors and the footer. The Give a gift button is aqua in the same places, and the give section is a whole field of aqua.

The current site is a 2025 one-page Elementor build with no navigation, a Colorado Gives banner where the hero should be, a cookie modal, and eight equal bordered cards. The rebuild gives it a header, pages, people, and figures.

## 2. Why this belongs to PCCC

- **Type.** The logo sets "Cooperative" in a heavy bold roman. Besley is a Clarendon: the same weight and warmth, but a slab, the letter of American post offices, union halls and church noticeboards. PCCC was started in 1982 by five churches and Colorado Fuel & Iron. A Clarendon fits a steel town's church basement better than a fashion serif or a tech grotesque.
- **Colour.** All three colours are PCCC's, as given in the brief and matched by eye to the 2018 logo (not pixel-sampled; see section 14): navy `#155475`, teal `#2E95A6`, aqua `#02D3C9`. The current site hardly uses the aqua. Here it is the colour of giving and it fills a whole section.
- **Layout.** The sign is the idea. PCCC is open four mornings a week. Hours are the most-needed fact and the easiest to miss, so they sit on the photograph, not in a footer.
- **Words.** Every headline is a sentence PCCC wrote. Sources: cooperativecare.org, and the profile PCCC wrote on Colorado Gives ("Our Impact in 2025", mission, background statement).
- **Swap test.** Move this to another food pantry and the sign has the wrong hours, the aqua is the wrong brand, and the headline is somebody else's sentence.

## 3. Colour

| Token | Hex | Job |
| --- | --- | --- |
| `--ice` | `#E8F5F5` | Page ground. A cool tint of the brand aqua. |
| `--white` | `#FFFFFF` | Header, cards, the sign, form fields. |
| `--ink` | `#0C3349` | All text, all 2px rules and edges. The logo navy taken down for AAA. |
| `--ink-2` | `#2F5063` | Captions, fine print, sources. |
| `--steel` | `#155475` | Help: the Get help button, links, the chosen state in help flows. The logo navy, unchanged. |
| `--steel-deep` | `#0E3F59` | Hover and pressed for steel. |
| `--aqua` | `#02D3C9` | Giving: the Give button and the give field. The brand aqua, unchanged. |
| `--aqua-light` | `#5FE6DF` | Hover for the Give button (it gets lighter, so contrast rises). |
| `--teal` | `#2E95A6` | Decoration only: nav hover underline, brand-tile ground with ink type. Never text on light. |
| `--kraft` | `#F3E7D3` | One job: the ground of the story block, the colour of a grocery sack. Used once per page at most. |

### Contrast pairs (WCAG 2.2, computed)

| Pair | Ratio | Level |
| --- | --- | --- |
| ink on ice | 11.87 | AAA |
| ink on white | 13.25 | AAA |
| ink on aqua | 7.04 | AAA |
| ink on aqua-light | 8.75 | AAA |
| ink on kraft | 10.84 | AAA |
| ink-2 on ice | 7.68 | AAA |
| ink-2 on white | 8.58 | AAA |
| ink-2 on kraft | 7.02 | AAA |
| white on steel | 8.21 | AAA |
| white on steel-deep | 11.21 | AAA |
| steel on ice (links) | 7.36 | AAA |
| white on ink | 13.25 | AAA |
| ink on teal (brand tile) | 3.76 | large type and graphics only |
| teal on white | 3.52 | non-text only |
| aqua on white or ice | 1.88 / 1.68 | never alone: every aqua shape on a light ground carries a 2px ink edge |
| ink-2 on aqua | 4.56 | do not use; on aqua all text is ink |

## 4. Type

| Role | Face | Licence | File |
| --- | --- | --- | --- |
| Display | Besley, variable 400 to 900, used at 700 | SIL OFL 1.1 (Owen Earl, indestructible type) | `besley.woff2`, 37 KB latin |
| Text and UI | Figtree, variable 300 to 900, used at 400, 600, 700 | SIL OFL 1.1 (Erik Kennedy) | `figtree.woff2`, 20 KB latin |

Both are self-hosted from `/fonts/` with `font-display: swap` and metric-matched fallbacks (Georgia for Besley, Arial for Figtree; the builder measures `size-adjust`). Ship the OFL text files beside them. Besley italic is not loaded. Neither face has been used on Days 1 to 3.

Do not set `font-variant-numeric: tabular-nums` on Besley: its tabular zero renders at a lighter weight in the variable file. Figures use the default numerals.

### Scale

| Token | 1440 | 390 | Use |
| --- | --- | --- | --- |
| `--t-hero` | 62/66 Besley 700, -0.015em | 33/36 | h1, home |
| `--t-figure` | 88/88 Besley 700 | 52/54 | impact figures |
| `--t-h2` | 46/50 Besley 700, -0.01em | 32/35 | section headings |
| `--t-h3` | 26/30 Besley 700 | 22/26 | door, service and sign titles |
| `--t-lede` | 21/32 Figtree 400 | 18/28 | first paragraph |
| `--t-body` | 18/28 Figtree 400 | 18/28 | body. Never under 18. |
| `--t-ui` | 17/17 Figtree 700 | 17 | buttons, nav 16/600 |
| `--t-small` | 14/20 Figtree 400 | 14/20 | captions, sources |

Headings are sentences with a full stop, set left, `text-wrap: balance`. No all-capitals, no letterspaced labels, no eyebrow lines above headings.

## 5. Space, radius, layout

- **Grid.** 12 columns, 24px gutters, 1200px content width inside a 1248px wrap. At 390: one column, 20px side padding. Everything aligns to the grid's left edge at column 1, including the logo.
- **Space ladder.** 4, 8, 12, 16, 24, 36, 56, 72, 96. Sections are 96 top and bottom at 1440, 56 at 390. Header to h1 is at least 72.
- **Radius ladder.** 0 and 6. Buttons, photos, cards, the sign and form fields are 6. Full-width fields are 0. Nothing is a pill.
- **Edges.** 2px ink. Sections that change ground are separated by a 2px ink rule. Hairlines inside lists are 1px ink.
- **No shadows, no gradients, no blur.**
- Two-up and three-up layouts stack below 1000px.

## 6. CTA rules

- Two actions, two colours, the same words everywhere: **Get help** (steel fill, white text) and **Give a gift** (aqua fill, ink text, 2px ink edge). Never "Donate" on a button; "donation" only in receipt and legal copy.
- Header: both, right-aligned, 48px tall. At 390 the header keeps Give a gift and Menu; Get help is the first item in the menu and is in the hero.
- Hero: both, 60px tall, Get help first. At 390 they sit side by side directly under the h1, above the lede, so both are inside the first 844px.
- Inside the aqua give field the Give button sits in the white card. An aqua button never sits on aqua.
- Secondary actions (Volunteer, Read the story, Call) are white with a 2px ink edge and ink text.
- Hover: lift 2px and change fill (steel to steel-deep, aqua to aqua-light, white to ice). Focus: 3px ink outline, 3px offset. Reduced motion: no lift.
- Minimum target 48×48. Button labels say what happens: "Give $50 monthly", "Call 719-543-7484".
- No arrows, no icons in buttons.

## 7. Photographs

PCCC's library is small. The rules are written around what exists.

| File | Size | Use |
| --- | --- | --- |
| `Home-Header.jpg` (kids with grocery bags) | 1056×927, white fade baked into the left third | Hero. Crop the fade out: `concepts/img/family.jpg`, 726×927. Shown at most 490px wide at 1440. Ask PCCC for the original. |
| `Food-Donations-in-Pueblo.jpg` (loading a trunk) | 1201×812 | Give section or the "Give food" door. No face, so never the hero. |
| Eight service photos | 360×180 each | Services list only, at 180×90 CSS pixels (2x sharp) or at most 360 wide. Never enlarged. |
| Logo 2018 | 1000×278 PNG | Header at 52px tall, footer at 64. Full colour on white only. Never recoloured, never a silhouette. |

- People first: the hero is always a photo with faces. No logo, banner or graphic in the hero.
- No type on a face. The sign overlaps the lower left corner of the hero photo, over hands and a box, not faces. Check the crop at every breakpoint.
- No tints, duotones, overlays or cut-outs. 6px corners.
- Every photo has real alt text and a caption or credit: "Photo: Pueblo Cooperative Care Center".
- **Brand tile.** Where a row needs media and PCCC has no photo (Volunteer door, a story with no image, Nutrition On Wheels if its thumbnail is unusable), use a tile: teal or kraft ground, 6px corner, and the row's own title or figure in Besley ink. No icons, no illustration.
- **Video.** Not in the hero. PCCC's Colorado Gives profile links one YouTube video (`watch?v=rBBydHB8YYY`); this thread could not watch it. The builder watches it and the KKTV clip. If either shows people at the center and is PCCC's to share, embed it in the story block as a click-to-load poster (no YouTube script until the click). If not, the story block uses the trunk photo.

## 8. Components

### Header

White, 84px (68 at 390), 2px ink rule beneath. Logo left at column 1. Nav: Get help, What we do, Give, Volunteer, About; Figtree 600 16px; hover is a 2px teal underline. Right: Get help and Give a gift buttons. Not sticky on desktop. At 390: logo, Give a gift, Menu (a text button, not a hamburger glyph). The menu is a full-width white panel listing the five links at 22px with the phone number and hours at the foot. No cookie modal, no accessibility overlay widget.

### People-led hero

Ice ground. Columns 1 to 6: h1 "We do something every day that brings people closer to a better tomorrow." Then the lede (PCCC's services sentence and "the largest non-profit emergency assistance program in southern Colorado"), then the two buttons. Columns 8 to 12: the portrait photo, 4:4.6. Credit under it, right-aligned.

**The sign.** White, 2px ink edge, 6px corner, 300px wide, hung 112px out over the photo's left edge and 56px up from its foot. Line 1 "Open Monday to Thursday" in Besley ink; line 2 "9am to 1pm" in Besley steel; a 2px rule; address and a tel link in Figtree. A small script may rewrite line 1 from America/Denver time: "Open now until 1pm", "Opens Monday at 9am". The static text is the fallback and is always in the HTML. "Closed on Fridays, weekends and holidays" goes on the hours page; the script must not claim "open" on a holiday it cannot know about, so it only ever says "Open now" Mon to Thu 9 to 1 and adds "except holidays".

At 390: photo first, full width, 390×300. The sign overlaps its foot by 28px, full width less 20px margins. Then h1, the two buttons, then the lede.

### Doors: help, give, volunteer

Three across on ice, stacked below 1000px. Each door is a white card with a 2px ink edge: media on top (3:2), a Besley h3 that is a sentence, one line of PCCC's own text, and a full-width button at the foot. The buttons line up across the three cards.

| Door | Media | Button |
| --- | --- | --- |
| I need help. | sacks thumbnail is too small for 3:2 at this width, so: brand tile, teal, "Monday to Thursday, 9am to 1pm" | Get help (steel) |
| I want to give. | trunk photo | Give a gift (aqua) |
| I want to volunteer. | brand tile, kraft, "Over 60 churches" (PCCC background statement) | Volunteer (white) |

The whole card is not a link; the button is. Card hover does nothing. Button hover as in section 6.

### Services (eight)

A list, not a card grid. Heading: "We offer the following types of services." Two columns of four rows at 1440, one column at 390. Each row: the service's own 360×180 photo at 180×90 with a 6px corner, the name as a Besley h3, PCCC's description in full, and a text link in steel, underlined, "How the voucher program works". 1px ink rule between rows. All eight have a photo; if one is cut, it gets a brand tile at the same 180×90.

Order: Food (Grocery Sacks), Clothing, Voucher Program, Medical Prescription Assistance, City Transportation, Hygiene Essentials, Shower Program, Nutrition On Wheels (NOW). "What to bring" facts PCCC already states (a prescription for the medication voucher, a doctor's note for diabetic vouchers, registration for showers, a phone call for NOW) are pulled out in Figtree 600 on their own line.

### Story block

Kraft ground, 2px ink rules above and below. Heading, from PCCC's background statement: "Established by five local churches and Colorado Fuel & Iron Corporation." Do not write a new headline for it. Body is the background statement, trimmed, never reworded: 1982, over 800 families (2,000 individuals), support now from over 60 churches. Media at columns 8 to 12: the vetted video poster or the trunk photo. One white button: "Read our story".

The legacy Joomla stories (Madison's Mission, Guardian Angel Rescue Mission, Belmont Peace Ambassadors, Little Caesars Love Kitchen) could not be fetched from the Wayback Machine in this thread. If the builder's crawl recovers them with photos, they go on a Stories page as dated entries with their original text, and the newest replaces the trunk photo here. A quote is only set large if PCCC published it and a named person said it.

### Impact section

Big, light, still. White ground, not a dark band, and no count-up animation. Heading: "In 2025, Cooperative Care provided 53,975 services to our community."

Below it, three figures in a row, each a Besley numeral at 88px in ink with a 2px ink rule above and one line of Figtree 600 beneath:

- **6,609** households
- **13,838** individuals
- **1,403** individuals experiencing homelessness

Then a second, smaller row at 46px: 25,382 food services; 6,339 clothing services; 4,364 hygiene and shower services; 10,988 children and youth services. Three figures lead and four support, so the eye gets the rule of three first.

Closing line, in Besley 26px: "Each service represents more than a number. It represents a life touched with compassion, a family supported during hardship, and a neighbor reminded they are not alone." PCCC wrote this with a dash after "number"; set it as PCCC wrote it. Source line: "Figures: Pueblo Cooperative Care Center, Our Impact in 2025." Do not show the $4,870,561 estimate large; it is an estimate and PCCC says so. It may appear in the body of the About page with the word "estimated".

At 390 the three figures stack at 52px, left-aligned.

### Give section

Full-width aqua field, 2px ink rules. Left, columns 1 to 6: h2 "Your gift helps us prevent hunger in Pueblo County." One line from PCCC. Then the impact ladder: a definition list of three 2025 figures, numeral in Besley 40px and what it counts beside it. PCCC publishes no per-dollar outcomes, so the ladder shows what gifts paid for last year and never says "$50 feeds a family".

Right, columns 8 to 12: a white card, 2px ink edge.

1. Frequency: two joined cells, **Monthly** chosen by default, One time.
2. Amount: four joined cells, $25, **$50** chosen, $100, Other. Besley 30px. Chosen cell is ink with white type. "Other" opens a number field in place.
3. One live sentence: "$50 a month is $600 over a year. It is the amount we suggest." The arithmetic updates. The suggested amount is the middle one, never the top.
4. The Give button, full width, its label repeating the choice: "Give $50 monthly".
5. Fine print: "You finish your gift on ColoradoGives.org." From now to Dec 8 add "Colorado Gives Day is Tuesday, December 8." as a plain sentence. No modal, no banner, no countdown.

The Colorado Gives profile showed a "$250K Match / New Recurring Donation Match / up to $100 per each donation" when fetched on Dec 4. If the builder confirms it is live, add one sentence in Figtree 700 above the button: "New monthly gifts are matched up to $100 on Colorado Gives." If it cannot be confirmed, leave it out.

The link is `https://www.coloradogives.org/donate/Pueblo-Cooperative-Care-Center`. Test whether amount and frequency can be passed. If not, the card still works as a chooser and the button says "Give monthly on Colorado Gives".

After the give card, one line with a white button: "Give food, clothing or hygiene supplies" to the in-kind page.

### Hours and location

Ice ground. Left: the sign again at full size, as a white card: days, hours, "Closed on Fridays, weekends and holidays", address, phone as a tel link, and two buttons: "Get directions" (white) and "Call 719-543-7484" (steel). Right, columns 7 to 12: a static map image linked to the map app, with alt text giving the address. No embedded map script. If PCCC has a photo of the building, it replaces the map and the address is set in Besley under it.

### Footer

Ink ground, white text, the one dark surface on the site. Logo on a white 6px plate at 64px. Three columns: Get help (hours, address, phone), Give (Colorado Gives link, in-kind), About (story, contact, email). The two buttons repeat, in their colours. "This institution is an equal opportunity provider." with the USDA statement link, in full, 14px. Credit the previous site's donor, Pueblo Web Design, if PCCC wants it kept. The contact form lives on the Contact page, with a honeypot and server-side check in place of reCAPTCHA.

## 9. Motion

- **Hero photo:** on first paint the image settles from scale 1.04 to 1 over 900ms, ease-out, inside its clipped frame. Once.
- **The sign:** drops 8px and fades in 250ms after the photo settles. Once.
- **Impact figures:** the 2px rule above each figure draws left to right over 500ms when the row first enters the viewport, staggered 80ms. The numerals do not count.
- **Buttons:** 150ms lift and fill change.
- Nothing is tied to scroll position. No parallax, no marquees, no carousels.
- `prefers-reduced-motion: reduce`: all of the above are off and everything is in its final state.
- No motion may delay LCP: the hero image is in the HTML with `fetchpriority="high"`, and the settle is a transform on an already-painted image.

## 10. Accessibility and speed

- Body text is AAA on every ground (section 3). Text is never set on a photograph.
- One h1 per page; headings in order; landmarks; a skip link.
- The frequency and amount choosers are real radio groups; the summary sentence is `aria-live="polite"`.
- The sign's live status is text, not colour.
- Focus is always a 3px ink outline; on ink ground it is white.
- Phone numbers are tel links. Address links to maps.
- Two font files, 57 KB together, preloaded. Hero image as AVIF and WebP at 490 and 980 wide. Service thumbnails lazy. No third-party script on the home page. Target: mobile Lighthouse 95 or better in all four categories.

## 11. Science-led check

| Principle (`docs/research/science-led-design-principles.md`) | Here |
| --- | --- |
| 1. Real people, genuine smiles | Hero is PCCC's photo of laughing children with their groceries. |
| 2. Concrete impact of a gift | PCCC has no per-gift outcome, so the give block shows what gifts paid for in 2025 and real arithmetic. Ask PCCC for one true "$X provides Y". |
| 3. "Gift", not "Donate" | Every button says "Give a gift". |
| 5. Precise numbers | 53,975; 6,609; 13,838; 1,403. Never rounded. |
| 8. Three related claims | Three lead figures; three doors. |
| 9. Rounded buttons and frames | 6px corners on buttons and photos. |
| 13. Statement headlines | Every heading is a statement with a full stop. |
| 14. Recommend the middle gift | $50 of $25/$50/$100 is pre-chosen and named as suggested. |

## 12. AI-slop audit

The 16-item check is in [concepts/README.md](art-direction/concepts/README.md); all clear. Against `BUILD_STANDARD.md`: no purple or blue gradient, no glass, no centred hero with three icon cards (the doors have media and are below a left-set, photo-led hero), no emoji or checkmark lists, no Inter, no sparkles, no stock copy, no uniform soft-shadow cards, no invented testimonial or figure, and every motion is about this page's photo, sign and figures.

Watch points for the design review:

- White cards with a 2px ink edge can turn into a card grid if used for everything. They are for: the sign, the three doors, the give card, the hours card. Services, stories and impact are not cards.
- Aqua is loud. One aqua field per page, and aqua buttons. Nothing else.
- The hero photo is low resolution. Do not enlarge it past 490 CSS pixels.

## 13. How this differs from Days 1 to 3

Cool ice and aqua grounds (not paper, stucco or white). Navy and aqua (not plum and orange, crimson and green, or teal ink and gold). A Clarendon slab with Figtree (not Bricolage, Newsreader, Source Serif or their text faces). A photo with a sign hung on it (not path cards, a stucco split or a newspaper front page). A light, still impact section (not EFAA's dark count-up band). A segmented amount bar on an aqua field (not EFAA's ledger rows). No video hero.

## 14. Notes for the builder

- Copy the two font files from `docs/art-direction/concepts/fonts/` to `public/fonts/` and add the OFL texts.
- Pages: Home, Get help (hours, what to bring, each service anchored), What we do, Give, Give goods, Volunteer, About (story, 2025 impact), Contact. Keep `/` anchors from the old one-pager working.
- Confirm with PCCC before launch: the hero photo's consent is current (it shows children), the 2025 figures may be shown on the site, the match, and the holiday closures.
- Confirm the three hex values against the logo file when cutting the favicon; the tokens use the values in the brief and the current site CSS.
- Do not quote the Caring for Colorado article. Its figures and Stephanie Walker's line are not PCCC-published.
