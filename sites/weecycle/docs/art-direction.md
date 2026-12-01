# WeeCycle art direction: Handed On

- Thread: `Elf Day: weecycle art direction` (red-team pass, separate from the build thread)
- Written: Monday, Nov 30, 2026 (America/Denver)
- Audited build: https://elf-weecycle.vercel.app/ from branch `t3/weecycle-custom-site` at `f2fa3a6`
- References: Firecrawl scan of Nov 30, 2026. First screens are in [design-references/](design-references/) (1440×900).
- Scope: direction only. The build thread implements it. Nothing in this doc is site copy. "Handed On" is the working name for the direction and never appears on the page.

The last pass removed the obvious tells. What remains is quieter and more stubborn. The site has too many WeeCycle-flavoured ornaments, and no single idea gets enough room to land. This doc cuts the ornament and gives the space to one idea: real baby gear passing from one family to the next, shown in WeeCycle's photos and stated in WeeCycle's words, at full size.

---

## 1. Audit: what is still slop

I walked every public page at 1280px and the key pages at 390px, and measured them in the browser. Each finding gives the page, the evidence and why it still reads as generic.

### 1.1 Five metaphors, none in charge

The brief justified each ornament by its own story: stitching for hand-me-down fabric, tags for donated gear, the heart for the logo. One at a time, each story holds up. On one page they stack into a theme park.

| Motif | Where | Count (dashed elements inside `main`) |
| --- | --- | --- |
| Dashed "stitching" | Header bottom on scroll, every section border, panel insets, photo insets, list markers, eyebrow prefixes, active-nav underline, icon circles, pill borders, footer top, share-image frame | Home 50, [Donate](https://elf-weecycle.vercel.app/donate/) 29, [Gear Donations](https://elf-weecycle.vercel.app/get-involved/gear-donations/) 61, [Get Help](https://elf-weecycle.vercel.app/get-help/) 32, [Partners](https://elf-weecycle.vercel.app/get-help/partners/) 79 |
| Heart | Logo, home hero mask, every interior hero mask, campaign art, path icon, stat icon, volunteer icon | One heart-masked hero on 9 of 11 pages |
| Gear tags | Hero riders (3), Our Village tiers (4), most-needed gear (5) | 12 across two pages |
| Tilted photos | Process photos ±1.5°, story photo −2°, Get Involved photos, Our Village tiers | Up to 5 rotated elements per page |
| Hard-shadow "sole" buttons and orange stickers | Every button, the path cards, Get Involved photo badges | Everywhere |

Why it fails: when everything is stitched, the stitch means nothing. A dashed line on the gear page is a border, a list bullet, a nav underline and a decoration all at once. That is filler, and filler is the tell.

### 1.2 Every interior page is the same template

[Get Help](https://elf-weecycle.vercel.app/get-help/), [Get Involved](https://elf-weecycle.vercel.app/get-involved/), [Gear Donations](https://elf-weecycle.vercel.app/get-involved/gear-donations/), [Volunteer](https://elf-weecycle.vercel.app/get-involved/volunteer/), [Donate](https://elf-weecycle.vercel.app/donate/), [About](https://elf-weecycle.vercel.app/about-us/) and [Programs](https://elf-weecycle.vercel.app/programs/) all open with the same layout. A tinted band holds the H1 on the left, a heart-masked photo sits on the right, and a 4px dashed rule runs underneath. Swap the words and you cannot tell the pages apart.

The heart mask also damages the photos:

- It crops group shots at the shoulders. On [About](https://elf-weecycle.vercel.app/about-us/) and [Get Involved](https://elf-weecycle.vercel.app/get-involved/) people are cut off at the lobes.
- On [Home](https://elf-weecycle.vercel.app/) and [Donate](https://elf-weecycle.vercel.app/donate/) the truck's "WeeCycle" lettering sits behind the subject, so the wordmark appears twice in the first screen, once in the logo and once inside the heart.
- Twice, a fresh-load screenshot caught an empty white heart before the AVIF decoded. That may be a capture artifact, but a slow phone could show the same blank shape.

### 1.3 The home page is the stock nonprofit stack

The order is hero, campaign, upcoming events, "what we do", impact band, process, testimonial, then the monthly-giving section. That makes 8 bands, each with its own background (cream, teal, cream, white, plum, cream, peach, cream). Any template marketplace sells this order.

- At 390px the home page is **11,731px** tall, about 14 phone screens.
- The first "Donate today" sits 1,457px down on a phone.
- Three hearts (logo, hero, campaign art) appear in the first two phone screens.

### 1.4 Repetitive card and list rhythms

- The process section is a numbered circle, a dashed vertical line and a tilted photo, repeated three times. That is the "how it works" timeline every SaaS page uses ([Home](https://elf-weecycle.vercel.app/), [About](https://elf-weecycle.vercel.app/about-us/)).
- The testimonial is a big quote beside a tilted photo, the stock testimonial block.
- [Get Involved](https://elf-weecycle.vercel.app/get-involved/) alternates photo and text three times (left, right, left), each photo with an orange sticker icon.
- [Volunteer](https://elf-weecycle.vercel.app/get-involved/volunteer/) has three rows, each with a dashed icon circle and the same teal "View Upcoming Shifts" button.
- [Programs](https://elf-weecycle.vercel.app/programs/) and [Donate](https://elf-weecycle.vercel.app/donate/) use dashed-circle icon badges as section openers.
- [Partners](https://elf-weecycle.vercel.app/get-help/partners/) is 77 stitched cards. At 390px it is 29,864px tall with 79 dashed elements.

### 1.5 The type scale is timid and flat

- The H1 is 80px on desktop and 44px on a phone. That is a normal hero heading, nowhere near the 120 to 180px the reference sites run at 1440.
- Every H2 is 51px whatever its job. "Give little ones a little more" (the Giving Tuesday headline), "Our Process" and "Upcoming Distribution Events" carry the same weight.
- The best content on the site, 7,112,288 diapers, is set at 61px, smaller than the H1.
- Catamaran is loaded as a variable font (100 to 900, 36 KB), but the site only uses 800 and 900. The axis that makes the font interesting is idle.
- Eyebrows (15px tracked caps after a dashed orange stitch) still label 12 sections. They are template chrome.

### 1.6 Calls to action sprawl, and two pages have none

- Home has 16 links in `main` covering 11 different actions. "Donate Gear" and "Donate Time" each appear twice, plus "Donate today", "Join Our Village", four tier tags, "More ways to give", "Distribution Calendar", "Find a partner" and "About Our Programs". The header adds a Donate button. No single action leads.
- [About](https://elf-weecycle.vercel.app/about-us/) and [Programs](https://elf-weecycle.vercel.app/programs/) have zero buttons. A reader who finishes WeeCycle's story has nowhere to go.

### 1.7 Off-brand color and photo reuse

- [Programs](https://elf-weecycle.vercel.app/programs/) adds a sage green family (`#eef6ee`, `#dcefdc`, `#8cc79a`, `#1f5f2c`). The partner "Accepting new clients" pill is green as well. Neither color is in the brief's palette.
- The `team-at-van` photo is the About hero and also the first process photo directly below it. `handing-diapers` is the Get Help hero and process step 3. `young-volunteers` appears on Get Involved and again as the Volunteer hero.

### 1.8 Motion is ambient, not earned

In the home hero, three SMIL gear tags circle the heart forever without any input from the visitor. It is the old "floating badges" pattern dressed in WeeCycle's colors. Tag swings and the button press-down are decoration too.

### 1.9 Share images use one template

Every share card at `/og/*.png` uses the same layout, a dashed frame, a dashed eyebrow, a heart-masked photo and the heading. It looks fine in isolation, but it carries every motif this doc removes.

---

## 2. The direction: Handed On

**WeeCycle exists so that a stroller one family outgrew becomes the stroller another family needs. The site should show that object, say the real numbers at full size, and get out of the way.**

The direction has three parts:

1. **Architectural type.** WeeCycle's own Catamaran, using the whole weight axis, sets one statement per screen at a scale where the words act as the layout.
2. **Real things as the hero.** WeeCycle's photographs of real gear and real families, uncropped by shapes, captioned like museum labels.
3. **Annotation instead of ornament.** Thin leader lines and small labels state facts from WeeCycle's content (an address, an hour, a count). They replace every tag, sticker, icon badge, eyebrow and stitch.

The core interactive moment ties these together. On the home page the visitor follows one kind of item, a stroller, from the donation pile to a family, using WeeCycle's three process steps and Taysia's own words.

Why this is inevitable for WeeCycle rather than a trend dropped on a nonprofit:

- The logo is a loop with an arrowhead, and the name is a pun on recycling. The organization's whole identity is an object travelling. The direction makes that travel the one visual idea instead of drawing it as decoration.
- WeeCycle handles physical things with specs: 2012-or-newer cribs, accident-free car seats, Preemie through 4T. Labels and specs suit them better than illustrations of community.
- The reference sites that feel like late 2026 share conviction more than any one look: one idea, huge type, real objects, almost no chrome. WeeCycle has the content for that already. It doesn't need more motifs to get there.

### 2.1 Core idea: follow one stroller

The home page's middle is one scroll-driven sequence that merges today's "Our Process", "What We Do" and the Taysia story. It replaces all three.

**Structure (desktop).** A sticky stage holds one photograph at a time on the right, about 7 of 12 columns, with no frame, mask or tilt. The left column holds the chapter title in Catamaran at display size and one sentence of WeeCycle's copy. As the visitor scrolls, the stage moves to the next chapter. The photo slides in from the left and the old one leaves to the right, in the logo arrow's direction. Thin plum leader lines draw out to two or three labels on the photo.

**Chapters.** All copy is WeeCycle's own, from `ProcessRoute.astro`, `gear.json`, `help.json`, `/donate/` and the Taysia story. The order follows the item's path. WeeCycle's own order is Partner, Collect, Distribute, so the builder should confirm the reorder with them.

| # | Title (WeeCycle's) | Photo | Sentence (verbatim, may be trimmed, never rewritten) | Labels (facts from content) |
| --- | --- | --- | --- | --- |
| 1 | We Collect | `gear-drive-strollers` (600×600, see constraints) | "WeeCycle collects new and gently used baby gear during Gear Collection events held at our Warehouse weekly." | 5590 Joliet St., Denver · Tuesdays 9 a.m. to noon · Thursdays noon to 4 p.m. |
| 2 | (continues) | `warehouse-diapers` or `sorting-clothes` | "All donated gear is carefully inspected, disinfected and cleaned for our recipient families." | Cribs: non-drop side only, 2012 or newer · Car seats: accident-free |
| 3 | We Partner | `distribution-table` or `market-families` | "WeeCycle partners with nonprofit organizations throughout the state of Colorado to distribute baby gear to families." | over 160 partner organizations statewide (from `/donate/`) |
| 4 | We Distribute | `stroller-market` | "WeeCycle distributes essential baby gear through a network of nonprofit partner organizations…" | No documentation is required. · All items are given free of charge. |
| 5 | Taysia | `toddler-wagon-diapers` | Taysia's quote, set large in Catamaran 300 | Taysia, Mobile Baby Essentials client |

**The ending is the call to action.** After chapter 5 the stage clears to paper and offers the two give actions side by side, each with one fact:

- **Donate Gear**, with the warehouse hours, linking to `/get-involved/gear-donations/`
- **Donate**, as the orange button, linking to WeeCycle's Qgiv form (`donateUrl`, or `yearEndUrl` while the campaign is on)

**Honesty rule.** The photos show different strollers. Captions and alt text must describe what is in each photo. Do not imply it is one stroller.

**Phones.** Do not use a sticky stage. Each chapter becomes one block with the photo full-width, the title at about 2.75rem and labels as a short list under the photo. Draw the leader lines only at 900px and wider. Target height for the whole sequence on a phone is about 3,000px.

**No-support and reduced motion.** Without `animation-timeline` support, or with `prefers-reduced-motion: reduce`, the chapters render as plain stacked blocks with everything visible. Nothing hides content until scroll.

**How to build it.** Use `position: sticky` plus CSS scroll-driven animations (`animation-timeline: view()`) inside `@supports` and `prefers-reduced-motion: no-preference`. No animation library, no JS scroll listeners. Keep the `vite.build.cssTarget` fix from D2 so lightningcss does not fold `view()` into the shorthand again. Lazy-load chapter photos after the first.

### 2.2 Type

One family for display, one for reading. No new fonts.

| Role | Face | Weight | Size (1440 / 390) | Tracking, leading | Use |
| --- | --- | --- | --- | --- | --- |
| Statement | Catamaran | 850 to 900 | `clamp(3.5rem, 10.5vw, 10rem)` (≈151px / 56px) | −0.045em, 0.86 | Home first screen, campaign headline, journey chapter titles |
| Figure | Catamaran | 200 → 900 (see motion) | up to `16vw` (≈230px / 62px) | −0.05em, 0.85, tabular figures | Impact numbers, Our Village amounts, event dates |
| Title | Catamaran | 800 | `clamp(2.25rem, 4.5vw, 4.5rem)` | −0.03em, 0.95 | Interior H1 second line, section titles |
| Voice | Catamaran | 300 | `clamp(1.5rem, 2.6vw, 2.5rem)` | −0.01em, 1.2 | Ledes, quotes (Taysia, Lauren) |
| Body | Atkinson Hyperlegible Next | 400 / 700 | 1.125rem / 1.0625rem | 1.6 | All running text, unchanged |
| Label | Atkinson Hyperlegible Next | 700 | 0.875rem | +0.01em, 1.3, sentence case | Annotations, captions, metadata |

Rules:

- **Light against heavy.** The contrast between Catamaran 300 (Voice) and 900 (Statement) replaces color bands and eyebrows as the way to tell sections apart. It is the one place the variable axis earns its keep.
- **Use four sizes, not seven.** Statement, Title, Voice and Body/Label. Retire `--step-1` and `--step-2` as heading sizes.
- **Keep the two-tone home statement.** "Connecting **wee ones** to baby essentials", with "wee ones" in orange-deep, is WeeCycle's own hero treatment and the logo's split. Use it once, on the home page, and nowhere else.
- **No eyebrows.** Remove every `.eyebrow`. Where a section needs wayfinding (the campaign's "This holiday season"), set it as a plain Label above the title, without the dash.
- **No all caps** outside the logo. Sentence case everywhere, as WeeCycle writes.
- **Atkinson stays** for body and labels. Parents read addresses, times and phone numbers on phones, sometimes in a second language, and Atkinson's distinct letterforms matter there.

### 2.3 Color

Paper, ink and photographs carry the site. Two accents each have one job.

| Token | Hex | Role |
| --- | --- | --- |
| Paper | `#FFF8F0` | The only background, apart from the one ink section below |
| Ink | `#2B1E36` | Text, hairlines (at 18% opacity), the numbers section background |
| Plum | `#4B3A5C` | Secondary text, leader lines, logo |
| Orange | `#EE7A10` | Fill for money actions only: header Donate, Donate today, Join Our Village. Plus "wee ones" in orange-deep `#A64B05` on the home statement. |
| Teal | `#41BCC8` | Fill for the family path only: "Find Help & Support", "Reserve a time" |
| Peach | `#F8AE6E` | The numbers on the ink section only (8.4:1 on ink) |

Rules:

- **Retire the tints.** `peach-100`, `teal-100`, `plum-100`, `plum-200`, the lavender footer and the Programs greens all go. The photos supply the color.
- **One dark moment per page at most.** On the home page that is the impact numbers on ink. Interior pages get none.
- **Orange always means give money, teal always means get help.** A visitor should learn that in one screen and never see it broken.
- **Hairlines** are `1px solid rgba(43, 30, 54, 0.18)`. No dashed border anywhere.

### 2.4 Layout

- **Grid.** 12 columns, max width 1440px, 40px gutters, margins `clamp(16px, 4vw, 64px)`. Layout is asymmetric and left-aligned. Sections are separated by space (`clamp(96px, 14vw, 200px)`), not bands, rules or stitches.
- **One idea per screen.** Each viewport-height stretch holds one statement, one image or one list, never two competing.
- **Header.** Logo left, text nav in Catamaran 600 at 1rem, one orange Donate on the right. The bar is solid paper with no rule, and a hairline appears only once scrolled. The "Preview of a volunteer-built redesign" banner stays.
- **Buttons.** Flat fill, 6px radius, 56px tall, Catamaran 800, the logo's arrowhead as the glyph. No hard shadow, no press-down, no pill.
- **One filled button per screen.** Every other action is a text link with a 2px underline.

**Home, top to bottom (6 sections, down from 8):**

1. **Statement and two doors.** "Connecting wee ones to baby essentials" at Statement size, with one uncropped WeeCycle photo set into the statement, interrupting it between lines the way the Walton and LORD screens do. Use `baby-and-mom` (1928×2560, not used elsewhere on home). Below sit WeeCycle's two doors as full-width rows: **Find Help & Support** (teal) and **Donate Gear & Get Involved** (orange), each with its one-line WeeCycle description. Type never sits on a busy part of the photo. On phones the photo follows the statement and the doors come before the photo.
2. **Campaign (CMS toggle).** "Give little ones a little more" at Statement size, WeeCycle's body copy in Voice, one orange **Donate today** to the year-end Qgiv form, and the Dec 31 line as a Label. WeeCycle's three pillar headings ("A Little More Breathing Room / Comfort / Peace of Mind") become a three-line typographic stack in Title weight, with bodies in Body underneath. Use one year-end photo (`eoy-2`, `eoy-3` or `eoy-4`) uncropped. The teal campaign heart art moves off the home page.
3. **Next distributions.** A timetable, not cards. The date is a Figure ("Dec 2"), then city and venue in Title, time in Body with tabular numerals, and the attributes ("Drive-through · First come, first serve · Food from Food Bank of the Rockies") as one Label line. Use a teal "Reserve a time" link only where one exists, and end with a text link to the full calendar. Show three rows.
4. **Follow one stroller** (section 2.1).
5. **Impact 2024.** The one ink section. The four numbers are stacked full-width at Figure size in peach, each with its label in Body beside it. The "*Some duplication of services exists" note and the annual-reports link stay as Labels. The numbers are static text in the HTML.
6. **Our Village.** WeeCycle's heading, Give Monthly with "Our Village", in Title. The four amounts become a ledger. Each row is one full-width link to the monthly Qgiv form, with "$12" at Figure size, "per month" as a Label and WeeCycle's sentence in Body. Hairlines separate rows. One orange **Join Our Village** follows, with "More ways to give" as a text link.

That removes "What We Do" (folded into the journey and the Programs page), the separate testimonial (folded into chapter 5) and the duplicate Donate Gear and Donate Time buttons. Target phone height is 7,500px or less, down from 11,731px.

**Interior page template** (replaces the tinted band with a heart):

1. The H1 at Title-to-Statement size across columns 1 to 9, then the lede in Voice. One primary action sits right under the lede, and it is the page's job:

   | Page | Primary action |
   | --- | --- |
   | Get Help | Distribution Calendar |
   | Partners | Search |
   | Get Involved | The three doors as rows: Donate Gear, Donate Time, Donate Funds |
   | Gear Donations | Warehouse hours and address as a Figure block |
   | Volunteer | View Volunteer Shifts |
   | Donate | Donate Today (orange) |
   | About | Donate or Get Involved |
   | Programs | Find Help & Support or Donate Gear |
   | Contact | Phone and email as Figures |

2. One WeeCycle photo at full content width, uncropped, with a caption under it in Label (Albers-style). No masks, no frames, no tilt.
3. Content in plain rows on hairlines. Hours, addresses, drop-off locations, accepted items and the FAQ are indexes with tabular numerals, not panels.

**Specific pages:**

- **Partners** becomes an index. The name is in Title (smaller step), then type and "Accepting new clients" as Labels in ink (not green), then the three-line description, website and phone. Hairlines replace the 77 stitched cards. Keep the D3 filter disclosure, URL state and description clamp exactly as built.
- **Gear Donations.** The accepted-items list becomes a two- or three-column index in Body (Black Dial's catalog density, in type). "Most needed" is five lines at Title size, not five tags.
- **Volunteer.** The three opportunities are rows with one shared "View Volunteer Shifts" action, not three identical teal buttons. Lauren's quote is in Voice, with her photo uncropped (no dashed circle).
- **About.** Do not repeat the process section; link to the home journey instead. Set the impact-by-year table as Figures on hairlines.
- **Programs.** Drop the green band and the dashed icon badges. The two programs are two Statement-size titles with their rows beneath.
- **Footer.** Paper, a top hairline and plain columns. Address, phone and email in Body. No lavender, no dashed seam, and no dashed circles around the social icons.
- **Share images.** Regenerate them with the Statement type, one uncropped photo and the logo. No frame, no eyebrow, no heart mask.
- **404.** Keep it. It is already close to the direction. Remove the dashed footer seam with everything else.

**Photo map.** Each photo appears once per page, and no interior hero repeats a home journey photo. A suggested map follows. The builder may swap photos if each is used once.

| Page | Hero photo |
| --- | --- |
| Home statement | `baby-and-mom` |
| Get Help | `drive-thru-distribution` |
| Partners | none (search comes first) |
| Get Involved | `volunteer-group` |
| Gear Donations | `client-by-truck` (crop away the truck lettering) or none |
| Volunteer | `young-volunteers` |
| Donate | `handing-diapers` |
| About | `team-at-van` (only here) |
| Programs | `van-market` |

### 2.5 Motion and micro-interactions

Things move only in the hand-off direction, left to right like the logo's arrow, and only because the visitor did something. Nothing loops on its own.

| Interaction | Trigger | What happens | Reduced motion |
| --- | --- | --- | --- |
| Journey chapters | Scroll | Photo enters from the left, leaves to the right; leader lines draw out (`stroke-dashoffset` on the SVG path, the only dash technique left); title weight goes 300 → 900 as its chapter becomes active | Stacked, all visible, weight 900 |
| Impact figures | Scroll into view, once | Each number's weight goes 200 → 900 over its entry range. The digits never change, so this is not a count-up. | Weight 900, no animation |
| Arrow glyph | Hover or focus on any link with an arrow | Arrowhead moves 4px right | No movement |
| Text links | Hover or focus | Underline grows left to right | Underline always shown |
| Donate button | Hover or focus | Background darkens one step; no lift, no shadow | Same, no transition |

Budget: CSS only, inside `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. Animate `transform`, `opacity` and `font-variation-settings` on one element at a time. Never animate layout. Remove the hero's SMIL script entirely.

### 2.6 Acceptance checks for the build

These are measurable, so the next review can pass or fail them:

- 0 elements with `border-style: dashed` on any page, including pseudo-elements.
- 0 heart shapes outside the logo, favicon and share-image logo.
- 0 rotated elements.
- 0 `.eyebrow` elements.
- Only the six color tokens above (plus their documented darker steps for hover and focus). No green.
- At most one filled button per viewport, apart from the header Donate and the mobile action bar.
- Home has 6 sections or fewer. Phone home height is 7,500px or less. The first Donate today on a phone sits above 1,000px when the campaign is on.
- Home statement renders at 140px or more at 1440 wide and 52px or more at 390.
- No photo repeats within a page, and no interior hero repeats a home journey photo.
- About and Programs each have one primary action.
- Mobile Lighthouse performance, accessibility and best practices stay at 90 or higher on `/`, `/donate/`, `/get-help/partners/` and `/about-us/`. CLS stays at 0 and LCP stays at 2.5 s or less.

---

## 3. References from the pack

Use these as a quality bar for restraint and conviction, not as layouts to copy. Screenshots are in [design-references/](design-references/).

| Reference | File | Take | Leave |
| --- | --- | --- | --- |
| [Walton Family Foundation, Where Opportunity Takes Root](https://opportunity.waltonfamilyfoundation.org/) | `walton.png` | Documentary photos of real people cutting through a huge statement. The home first screen. | The serif, and the collage of seven photos. WeeCycle gets one. |
| [LORD](https://www.callmelord.com/) | `lord.png` | Monumental type interlocking with a single human photograph. Small, light lines either side of the photo. | All-caps black grotesque. |
| [Josef & Anni Albers Foundation](https://www.albersfoundation.org/) | `albers.png` | One sentence, one "→ Learn more" text link, real objects with museum captions. The interior template and the caption Label. | The near-silence. WeeCycle has families to serve, so its doors stay above the fold. |
| [FinalFinal (Locomotive)](https://finalfinal-beta.vercel.app/) | `finalfinal.png` | Type that bleeds edge to edge, one unmistakable CTA. The impact figures and the campaign. | The dark, moody colour grade. |
| [Teenage Engineering](https://teenage.engineering/) | `teenage-engineering.png` | The object as hero, industrial labels on hairlines, specs as design. Journey labels, the timetable, the accepted-items index. | The black void across the whole site. |
| [Sutéra](https://www.sutera.ch/) | `sutera.png` | Leader lines annotating a single object. The journey's labels. | Monospace everywhere, the sci-fi tone. |
| [Stripe Press](https://press.stripe.com/) | `stripe-press.png` | One object staged with care, carrying the screen. The journey's sticky stage. | 3D renders. WeeCycle uses its own photos. |
| [Léo Parpeix](https://www.leoparpeix.com/) and [Made Thought](https://www.madethought.com/) | `leoparpeix.png`, `madethought.png` | Permission to leave most of a screen empty. Spacing, and a quiet header. | Emptiness on the family path, where speed matters more. |
| [The Black Dial](https://theblackdial.com/) | `black-dial.png` | A dense, even catalog with almost no type chrome. The accepted-items and partner indexes. | The dark ground. |

Also in the folder for context: `apple.png`, `linear.png`, `pentagram.png`, `studio-freight.png`, `chande.png`. I deliberately skipped JOYCO, Huxley Saga and Basement. A junkyard, a sci-fi void and a night studio are the wrong clothes for a Denver baby-gear nonprofit. I also left out the three captures that failed (Resn, Active Theory, Arc Marumo).

---

## 4. What to remove

1. Every dashed border and dashed pseudo-element: seams, panel insets, photo insets, list markers, nav underline, icon circles, pill borders, footer seam, share-image frame.
2. Heart masks on every hero (`HeartLoop.astro`, the photo and icon art in `PageHero.astro`) and the heart as an icon (path cards, stats, volunteer rows). Keep the heart only in the logo.
3. The SMIL gear-tag riders and their pause script.
4. Gear tags (`.tag`, `.tag-wrap`, the swing keyframes, `VillageTiers` tag styling, most-needed tags).
5. Rotated photos and tiers, orange sticker badges and dashed icon circles.
6. All eyebrows.
7. Tinted section bands and tints (`peach-100`, `teal-100`, `plum-100`, `plum-200`), the lavender footer, and the Programs and partner greens.
8. Hard-shadow "sole" buttons, the press-down, and pill-shaped buttons.
9. The numbered-circle process route and the tilted-photo testimonial block (both replaced by the journey). Also the zigzag photo/text rows on Get Involved.
10. Duplicate CTAs on the home page (second Donate Gear and Donate Time, "About Our Programs") and the three identical Volunteer buttons.
11. Decorative line icons inside content. Keep only functional ones: menu, search, external link, map pin if needed.
12. The current share-card template.

## 5. What the builder must keep

1. **URLs and redirects.** All 708 old paths stay mapped (28 kept, 675 301s, 5 410s). Re-run `node scripts/check-redirects.mjs https://elf-weecycle.vercel.app` after the redesign and keep **1,400 passed, 0 failed** ([redirect-check.md](redirect-check.md)). Page URLs do not change.
2. **Security fixes S1 to S12** from [security-review.md](security-review.md):
   - Git disconnected, prebuilt CLI deploys
   - OAuth unset on the demo, `public_repo` scope
   - Decap 3.18.0 vendored, admin CSP `script-src 'self'`
   - `satori` pinned, `og` out of the build
   - JSON-LD escaping
   - https-only URL validation and the donate-host allowlist
   - `local_backend` only off Vercel
   - the `path-to-regexp` override
   - host-scoped `X-Robots-Tag`
   - the HSTS cutover note

   Do not loosen the public CSP to add a font, script or animation library.
3. **Mobile PageSpeed 90 or higher.** Today it is 100 on four pages. Self-hosted fonts, the metric-matched fallback, Astro image pipeline (AVIF/WebP, eager LCP image), no animation library, CLS 0.
4. **Noindex.** `<meta name="robots" content="noindex, nofollow">` and the host-scoped `X-Robots-Tag` on `*.vercel.app`.
5. **WeeCycle's real content.** Every word, number, name and photo is WeeCycle's. New text is limited to UI labels. Do not write taglines, chapter names or section intros. The journey uses WeeCycle's process copy verbatim, and "Handed On" is not site copy.
6. **Live Qgiv donate links.** `donateUrl` https://secure.qgiv.com/for/weecycle/, `monthlyUrl` https://secure.qgiv.com/for/ourvillage/, `yearEndUrl` and the campaign button https://secure.qgiv.com/for/v5thab/. Keep the build-time host allowlist. Every Donate, Donate today and Join Our Village goes straight to Qgiv.
7. **Accessibility work already done.**
   - Peach focus rings on dark surfaces
   - Skip link
   - The partner filter disclosure, URL state and description clamp (D3)
   - The hidden "Partner organizations" H2 and H3 partner names (D11)
   - The mobile action bar labelled "Get help / Get involved"
   - `prefers-reduced-motion` handling
   - Contrast: ink on orange 5.5:1, ink on teal 6.9:1, peach on ink 8.4:1
8. **Decap CMS editability.** Every section in this doc maps to an existing collection or settings file (campaign, impact, events, partners, stories, gear, help, village, team). Do not hardcode content the CMS edits today.

## 6. Constraints and questions for WeeCycle

- `gear-drive-strollers.jpg` is 600×600, the only photo of donated gear before cleaning. It works at its native size in the journey's first chapter, not full-bleed. A higher-resolution photo of a gear drop-off would make chapter 1 much stronger.
- Home shows the 2024 impact numbers, and About shows 2025 (D13, still open). The 2024 gear figure also differs between `homeStats` (945,577) and the years table (945,576). WeeCycle should confirm which is right.
- The journey reorders WeeCycle's process to Collect, Partner, Distribute. Confirm WeeCycle is happy with that order.
