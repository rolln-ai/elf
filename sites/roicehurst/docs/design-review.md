# Design review: Roice-Hurst Humane Society

- Reviewer thread: `Elf Day: roicehurst design review` (Claude Opus 5.5, a separate red-team pass on branch `t3/day-09-roicehurst-design-review`). The Science-led check and Brand rationale below are the builder's own account; the reviewer's notes on each follow them.
- Preview URL: https://roicehurst.elf.rolln.ai/ (same deployment as https://elf-roicehurst.vercel.app/), built from `bc8cae1`.
- Old site compared: https://rhhumanesociety.org/ (down on Dec 9, 2026, and not loaded for this review; crawl in `docs/crawl/`, photos in `docs/photos/`)
- Day 8 compared for resemblance only: https://fullcircle.elf.rolln.ai/
- Reviewed at: 2026-12-09, about 2:40 PM (America/Denver)
- Status: open. 2 high, 7 medium, and 7 low findings filed for the build thread.

## Scope

Visuals and brand fit, UX (including mobile), calls to action, accessibility, motion, how titles, headings, and share imagery show up in the design, and an AI-slop audit against `BUILD_STANDARD.md` ("No AI-slop design").

How it was reviewed: headless Chromium (Playwright 1.65.1 from the repo root) against the live preview. The home page was captured at 1440 x 900 and 390 x 844 with motion on, one frame about every half screen of scroll, so mid-animation states are visible, then again full page with `prefers-reduced-motion: reduce`, and at 1024 and 768 for the tablet stack. 26 inner pages were captured full page at both widths. Separate probes checked keyboard focus order, the menu, 320 px reflow, overflow at 390, heading outlines, meta and share tags, `X-Robots-Tag`, color contrast, and the copy rules across all 145 pages in the sitemap.

Pages reviewed (all returned 200 unless noted): [home](https://roicehurst.elf.rolln.ai/), [adopt](https://roicehurst.elf.rolln.ai/adopt/), [programs](https://roicehurst.elf.rolln.ai/programs/), [pet pantry](https://roicehurst.elf.rolln.ai/programs/petpantry/), [crisis](https://roicehurst.elf.rolln.ai/programs/crisis/), [vaccine clinic](https://roicehurst.elf.rolln.ai/programs/low-cost-vaccination-clinic/), [spay/neuter](https://roicehurst.elf.rolln.ai/programs/spayneuter/), [behavior](https://roicehurst.elf.rolln.ai/programs/behavior/), [Homeward Hounds](https://roicehurst.elf.rolln.ai/programs/homewardhounds/), [rehome](https://roicehurst.elf.rolln.ai/rehome/), [lost](https://roicehurst.elf.rolln.ai/resources/lost/), [found](https://roicehurst.elf.rolln.ai/resources/found/), [volunteer](https://roicehurst.elf.rolln.ai/volunteer/), [foster](https://roicehurst.elf.rolln.ai/foster/), [pack walks](https://roicehurst.elf.rolln.ai/packwalk/), [donate](https://roicehurst.elf.rolln.ai/donate/), [about](https://roicehurst.elf.rolln.ai/about/), [staff](https://roicehurst.elf.rolln.ai/about/staff/), [campus](https://roicehurst.elf.rolln.ai/campus/), [contact](https://roicehurst.elf.rolln.ai/about/contact/), [calendar](https://roicehurst.elf.rolln.ai/calendar/), [Spanish Saturdays](https://roicehurst.elf.rolln.ai/spanishsaturdays/), [blog](https://roicehurst.elf.rolln.ai/resources/blog/), [a blog post](https://roicehurst.elf.rolln.ai/4th-of-july-prepare-for-your-pets-safety/), [happy tails](https://roicehurst.elf.rolln.ai/happytails/), [404](https://roicehurst.elf.rolln.ai/nope-not-here/) (404), and [/checkout/](https://roicehurst.elf.rolln.ai/checkout/) (410).

Evidence is in [`design-review-evidence/`](design-review-evidence/) (compressed JPEG, about 2.4 MB in all).

## Verdict

The Ampersand survived the slop pass. The idea is specific to Roice-Hurst: their staff page pairs every person with a pet, and the site turns that into a split photo, a red "&" clasp, and name pills that meet. Montserrat, the brand navy and red, and the one italic "and" give it a real typographic voice, and it looks nothing like Day 8. The home page is 450 words, its purpose is clear in five seconds, the copy is theirs, and the reduced-motion page is whole and calm.

Two things hold it back. One is a phone bug on Contact that hides the address, email, and hours (D1). The other is that the middle of the home page fell into a new template: four of its six sections are the same "rounded photo card on the spine, copy on one side, small aside on the other" module at the same size (D2). The build task asked for photos larger and bleeding off an edge. That didn't happen past the hero. The inner pages share a second template whose text column sits at the left with the right half of the screen empty (D4).

## Findings

| ID | Severity (high/med/low) | Area | Finding | Recommendation | Resolution |
| --- | --- | --- | --- | --- | --- |
| D1 | high | [Contact](https://roicehurst.elf.rolln.ai/about/contact/), 390 (and 320) | The Grand Junction Facility and Admin Offices tables run off the right edge and are clipped. The table measures 625 px wide inside a 390 px screen, so the address, phone, email, and hours are cut mid-word ("362 28 Road,", "Open Tuesday-Sunday from 12p"). `.fees td` has `white-space: nowrap`. The page reports no sideways scroll because the overflow is hidden, which is why the builder's check missed it. Evidence: `contact-390-table-clipped.jpg`. | Let `.fees td` wrap on phones, or stack each label over its value below about 600 px. Recheck the Adopt fee tables after the change. | |
| D2 | high | [Home](https://roicehurst.elf.rolln.ai/), 1440 | The middle of the home page is one module used four times. Help, Adopt, Volunteer, and Give are each a 550 to 630 px rounded photo card on the center line, with copy in a 300 px column on one side and a smaller aside on the other, flipped once. Each has the same 28 px corners, the same clasp, the same pill, and the same caption under it. The zigzag is gone, but a three-column version of it took its place, and it defines the page. The task's "photos larger and bleeding off an edge" and "not every photo needs a rounded card frame" only happen in the hero and Visit. Evidence: `home-1440-reduced-full.jpg`, `home-1440-motion-scroll-1.jpg`. | Break the module at least twice. For example, let the Adopt pair bleed off the left edge at about 60 to 70 vw with its copy overlapping the sand, and run the Give pair full-bleed on red with no frame. Keep the rounded card for one or two pairs. Vary the scale so one section is clearly the big one. | |
| D3 | medium | Home, 1440 | Dead space in the trio columns. "Rehoming help" and "Lost or found a pet" float halfway down a 337 px column beside a 650 px photo, with about 400 px of empty sand above them. The Volunteer notes and Jake's Fund sit in 15 px text in the same way. This fails the "balance, no dead gaps in a column" check and makes the asides easy to miss. Evidence: `home-1440-motion-scroll-1.jpg` (frames y1215 and y1620), `home-1440-motion-scroll-2.jpg`. | Pin the asides to the photo's top or bottom edge, or move them under the copy so the column reads as one group. Bring the aside text up to the 17 px body size. | |
| D4 | medium | Inner pages, 1440 | Every inner page uses one template: navy head, a centered rounded photo half on the navy, then a 736 px prose column at x = 149 with about 550 px of empty page to its right for the rest of the page. On long pages ([Adopt](https://roicehurst.elf.rolln.ai/adopt/), [Volunteer](https://roicehurst.elf.rolln.ai/volunteer/), [Foster](https://roicehurst.elf.rolln.ai/foster/), [Found](https://roicehurst.elf.rolln.ai/resources/found/), [About](https://roicehurst.elf.rolln.ai/about/), blog posts) the page reads as a left-leaning document with a blank right half. Evidence: `inner-1440-*.jpg`. | Use the right side: put the page's form box, the contact facts, or the "&" block beside the prose and make it sticky, or center the measure under the centered head photo so the page has one axis, as the home page does. | |
| D5 | medium | Home Adopt, [Adopt](https://roicehurst.elf.rolln.ai/adopt/), [About staff](https://roicehurst.elf.rolln.ai/about/staff/), 390 and 1440, motion on | The Aubrey Romero and Andy photo has no gap between person and pet. Andy sits in front of Aubrey, so the center seam runs through Aubrey's head and face while the halves are apart. At 390 the red stem crosses her face, and the two halves of her face sit 24 px out of level. The rationale promises photos "cropped so the gap between person and pet sits at the center". This one can't be. Evidence: `home-390-motion-scroll-1.jpg` (frame y2280), `home-1440-hero-join-and-aubrey-seam.jpg`. | Don't split this photo. Show it whole with the joined pill, or move the seam onto a pair photo with a real gap. Check every pair photo against this rule. Killian, Amber, Leigh, and the volunteer are fine. | |
| D6 | medium | [Staff](https://roicehurst.elf.rolln.ai/about/staff/), 1440 and 390 | The "wall of pairs" is a uniform three-column card grid, and 14 of its 20 tiles are flat navy and teal blocks that repeat the name printed under them. It reads as a grid of empty image slots, close to the banned "identical card grids", and the long bios run in small type under each card, leaving ragged gaps between rows. At 390 the page is 13,600 px tall. | List people without a photo as a typographic "Name & Pet" roll, like the home page, and give the six photos a larger, varied layout. Put bios behind each name, or set them at body size in one column. | |
| D7 | medium | "&" blocks on [Lost](https://roicehurst.elf.rolln.ai/resources/lost/), [Adopt](https://roicehurst.elf.rolln.ai/adopt/) fees, [Volunteer](https://roicehurst.elf.rolln.ai/volunteer/), [Behavior](https://roicehurst.elf.rolln.ai/programs/behavior/), [Contact](https://roicehurst.elf.rolln.ai/about/contact/), home Visit and leash, 1440 | The left side of every "&" block sets multi-line body text right-aligned, with a ragged left edge. That is hard to read past two lines: the Mesa County dog instructions, the dog license note under the fees, the Junior Volunteer rules, and the Behavior challenge lists are all 4 to 10 lines. | Mirror the headings if you like, but set body text flush left within the left column, with the column itself pushed against the spine. | |
| D8 | medium | [Volunteer](https://roicehurst.elf.rolln.ai/volunteer/), [Foster](https://roicehurst.elf.rolln.ai/foster/), 1440 and 390 | Volunteer repeats "Junior Volunteer Program" and "Hiking Program" as H2s twice, once in the prose and again in the "&" block below, with the same text. The "Volunteer Application" block ends in two stacked solid navy buttons, and Foster ends with two solid buttons ("Foster Application", "Volunteer Portal"). The standard is one solid button per block. | Keep each program once. Make the second action in each pair a text link. | |
| D9 | medium | Home hero, 1440, motion on | The hero's name pills finish meeting out of sight. At 120 px of scroll the pills are 28 px out of level. By 330 px they reach the bottom of the sticky header, and the join completes at 46 vh (about 414 px) behind the header. On desktop you see the split, never the meeting, which is the point of the motion. On phones the pills sit at the photo's foot and are seen to join. Evidence: `home-1440-hero-join-and-aubrey-seam.jpg`. | Finish the hero join by about 25 to 30 vh, or put the hero pills at the photo's foot on desktop too. | |
| D10 | low | Home "Meet the team", 1440 | Only two of the six names have a photo pill (Juniper and Spoinkey), each 60 x 33 px. Two pills out of six reads as broken rather than intended. They're hidden on phones. | Give every name a pill or none. If only two staff have pair photos, drop the pills here. | |
| D11 | low | [Homeward Hounds](https://roicehurst.elf.rolln.ai/programs/homewardhounds/) | The status badge sits inside the H1 with no separator, so the heading's accessible name is "Homeward HoundsCurrently unavailable" (and the page `h1` text reads the same). | Move the badge out of the H1, or add a visually hidden separator (", ") before it. | |
| D12 | low | Home Visit, 1440 and 390 | The one beat shared with Day 8 is the closing: a full-bleed photo of the building with a pale card overlapping its lower edge that holds the address and hours, right before the footer. The execution differs (two sides meeting across the spine, a clasp on the seam), and the build task asked for it, so this is a note, not a fail. Evidence: `day8-vs-day9-1440.jpg`. | Keep it, but consider letting the two sides slide over the photo itself, or ending on the face-mark join instead of a card, so the last screen doesn't echo Full Circle. | |
| D13 | low | [Pet Pantry](https://roicehurst.elf.rolln.ai/programs/petpantry/), [Behavior](https://roicehurst.elf.rolln.ai/programs/behavior/), blog posts, 404, 410 | These page heads have no photo at all, while the other program pages have one. Pet Pantry is the page for people in a hard month, and it opens on a plain navy block. The 404 and 410 pages are text on paper. | Use one of their own photos on Pet Pantry and Behavior (a pet with a person where one exists). On 404 and 410, the face-mark join would make the page feel like the same site. | |
| D14 | low | Site-wide, reduced motion | `.btn:hover` lifts 2 px and the `.note` arrow slides 5 px on hover even with `prefers-reduced-motion: reduce`. They're small, but they're the only motion left on the reduced page. | Wrap the two hover transforms in `prefers-reduced-motion: no-preference`. | |
| D15 | low | Share images | Every page shares the same `og.jpg` (Killian and Cypher). It's a good, custom card, but a donor sharing Donate or a reader sharing a post gets the home card. | Optional: a second card for Donate (Leigh and Rune) and Adopt, built by the same `og.mjs`. | |
| D16 | low | Pair name pills, home and inner pages | Pill order follows the photo, so it reads "Big Rufus & Amber Dawson" and "Andy & Aubrey Romero" (pet first) beside "Killian Odom & Cypher" (person first), while the team roll and staff headings are always "Name & Pet". | Fine to keep if the pill must ride its half. Otherwise flip those two photos so the person is on the left. | |

AI-slop hits go in this table too. A banned pattern that defines the page (the first screen, a page's main element, or a system used everywhere) is high. One that shows up in a single section is medium.

## AI-slop audit

Checked on the running preview at 1440 and 390.

| Banned pattern | Verdict (pass/hit) | Where | Finding |
| --- | --- | --- | --- |
| Generic purple, blue, or indigo gradients and glowing blobs | pass | Flat brand navy, red, teal, sand, and paper. No gradients | |
| Glassmorphism as the default layout (frosted panels, blur, translucent stacked cards) | pass | None | |
| Stock landing skeleton (centered hero, three icon feature cards, CTA band) | pass | No icon cards. The hero is left-aligned copy over a full-bleed pair | |
| Emoji or checkmark bullet lists | pass | The leash uses red rings on a line. Prose lists use plain bullets | |
| Inter, or system fonts only, with no typographic point of view | pass | Montserrat (their wordmark face) plus a Playfair Display Black Italic subset for "&" and "and" only | |
| Gratuitous sparkles or stars, floating-orb backgrounds | pass | None | |
| Stock marketing copy, em-dash-heavy prose, or invented copy | pass | No em dashes or spaced en dashes in any of the 145 sitemap pages. Headlines and body are their words | |
| Default shadcn/Tailwind looks (uniform rounded cards with soft shadows, identical card grids, SaaS-starter chrome) | hit | Home: the same rounded photo card module four times. Staff: a uniform three-column card grid with placeholder tiles | [D2](#findings), [D6](#findings) |
| Fake testimonials or stats, abstract 3D illustrations | pass | The impact numbers on About and Campus are theirs, in a sentence. No stat strip | |
| Animation unrelated to the organization (generic fades, orbiting rings, particle fields) | pass | Every motion is two halves meeting: photos, name pills, the "Not only / but keep them there" lines, the Visit sides, and the footer face mark | |
| Uppercase, letter-spaced eyebrow labels over every section | pass | The small parent link over inner H1s is sentence case | |
| Numbered 01 to 04 circles or rings | pass | Volunteer and Foster steps are "Step 1" headings in plain type | |
| Rows of equal-width text cards, and paired pill buttons in every section | partial hit | Most blocks have one solid button. Volunteer and Foster end with two stacked solid buttons | [D8](#findings) |
| Ledes or intros wrapped in quote marks | pass | None | |
| Wordy home page (over about 450 words, or purpose unclear in five seconds) | pass | 450 words of visible text, header, footer, and preview note included. Purpose is clear from the H1 and the "nonprofit animal shelter and adoption center" line | |

### The standing checks

| Check | Desktop | Phone | Note |
| --- | --- | --- | --- |
| Nothing generic or "AI future" left over | partial | pass | D2, D4 |
| Balance and modern type, no dead gaps in a column | fail | pass | D3, D4 |
| Every step in a process has its own visible heading | pass | pass | Volunteer and Foster steps, the five programs on the leash |
| No drifting or auto-scrolling marquees | pass | pass | None |
| Generous spacing, especially header to first heading | pass | pass | |
| Phone first screen not jammed, path cards stack below 1100 px | n/a | pass | Photo first, headline at about 34 px on solid navy, one white button. The trio stacks at 1024 and 768 (`home-1024-768-reduced.jpg`) |
| Captions, crossfades, and scroll-linked photos never overlap | pass | pass | Only one caption per pair. The pair role caption sits clear of the pill in every frame |
| Accent marks never recolor the type they decorate | pass | pass | There are no underline accents. The teal "and" is the word's own face and color, and it is static |

## Science-led check

The builder's table, kept as written. The reviewer's notes follow it.

| Rule | Status | Where | Note |
| --- | --- | --- | --- |
| 1. Lead with real people and genuine smiles | met (builder's view) | Home first screen: Killian Odom, smiling, with Cypher. Each section after it pairs a named staff member or a volunteer with a pet. Inner pages open on a person and pet pair where Roice-Hurst has one (Adopt, Get help, Volunteer, Donate, About, Careers, Pack Walks) | Roice-Hurst has six staff photos with a pet and two volunteer photos. Pages without a fitting pair use one of their pet photos |
| 2. Concrete impact of one gift | not applied | Donate | Roice-Hurst publishes no per-gift outcome. The closest is "Raising just one litter of bottle baby kittens from birth to adoption can cost close to $1,000" on Kitten Season, which stays there. Nothing was invented |
| 3. "Gift," not "Donate" | partly met | The Donate page's main button is their own "Make Your Gift". The header and dock say "Donate" | The task fixes the header labels at Donate and Adopt |
| 5. Precise numbers | met | About and Animal Care Campus: "729 pets adopted, 874 spay/neuter surgeries performed on-site, 38,385 volunteer hours, 1,279 owned pets vaccinated, 1,156 Pet Pantry uses, and 1,039 nights of crisis boarding provided", in their sentence | No stat counters. The home page uses no numbers beyond "1963", "38 years", and "30 days", all theirs |
| 8. Three related claims | met | Home: "stay happy, healthy, and united with the families who love them" (their words) | |
| 9. Rounded buttons and photo frames | met | Pill buttons, 28 px photo corners, round "&" clasp, round name tags | |
| 13. Statement headlines | met | "Promoting bonds between pets and their people." "Not only find loving homes for pets, but keep them there." "Add a member to the family." "Get warm fuzzies." | All four are Roice-Hurst's own lines |
| 15. Who it is (and isn't) for | met | Lost and Found: stray dogs go to Mesa County Animal Services. Homeward Hounds: "Currently unavailable". Delta: sheltering is now Second Chance Humane Society. Volunteer: ages 12 to 15 need a chaperone | Their words in each case |
| 17. Words match the picture | met (builder's view) | A name tag appears only on a photo of that person and that pet. Give on red shows Leigh Ashman, who runs fundraising. Visit shows the front entrance. The Pancake aside shows Pancake and his adopter | |
| 16. Explicit recurring gift | met | Donate: "Set a Recurring Donation" is its own side of the "&" block, beside "Donate Supplies" | |

Reviewer's notes:

- **Rule 1, confirmed on the home page.** The first screen on both widths is Killian's genuine, eyes-creased smile beside Cypher, and every later section is a named person with their pet. On inner pages it's partial: Pet Pantry, Behavior, Lost, Found, Contact (the building), Campus (the clinic truck), Crisis and Foster (pets only), and blog posts open without a person (D13). That matches what Roice-Hurst has, so it's acceptable, but Pet Pantry and Behavior could borrow a pair.
- **Rule 17, one exception.** The Aubrey and Andy split cuts through Aubrey while the halves are apart (D5), so the picture briefly stops matching the "pet and person" words.
- **Rule 3** stays partly met, as the builder says. The Give section button on the home page also says "Donate". Their own "Make Your Gift" could be the home button without changing the header.
- Rules 2, 5, 8, 13, 15, and 16: agreed. Nothing was invented to satisfy a rule.

## Brand rationale

A short, specific reason for each choice, tied to this organization's identity, audience, content, and imagery. Apply the swap test: if a choice could move onto a generic SaaS site or another nonprofit's site without anyone noticing, it fails. Change it, or say why it stays.

- **Type:** Montserrat is the typeface in Roice-Hurst's own wordmark, so the whole site is set in it (self-hosted, variable weight). The one other face is an italic Playfair Display, used only for the joining word: the "&" in the clasp and the team roll, and "and" in the two headlines. It marks the bond the mission is about. Swap test: on another site the italic "and" would be decoration. Here it is the sentence "pets *and* their people".
- **Color:** Their brand navy (`#0f3580`), brand red (`#a02f36`), and the pale teal from their materials, on a warm paper ground. Red is kept for joining and acting: the seam, the clasp, the leash, the Donate button, and the Give section. Navy carries text and the mission.
- **Layout:** One center line runs down the home page. Each person and pet photo is split on it and closes on it. The five programs hang from it as a red leash with a ring at the end. The team roll, the "&" blocks on inner pages (dog fees & cat fees, lost & found, mission & vision), and the Visit block (history & today's hours) all face each other across the same line. The idea comes from their staff page, which lists every person with a pet. Swap test: a food bank or a museum has no reason to split a photo between two subjects.
- **Illustration and imagery:** No illustration. Their own photos, cropped so the gap between person and pet sits at the center. Their face mark (a lowercase r and h that make half a cat and half a dog) is the footer mark, and its two halves join there. A pet is named only where their site names it in that photo.
- **Motion:** Everything that moves is two halves meeting: a photo closing at its seam, the two halves of "Not only find loving homes for pets, / but keep them there." arriving from each side, name tags sliding together, the face mark joining. It is CSS scroll-driven animation inside `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. Without either, the page shows whole photos and still text, and that is the designed default.
- **Style-board idea:** none taken. The Day 8 direction was to give each site its own layout, so this one has no stacking cards, no arched frames, and no drifting photos.

Reviewer's swap test:

- **Type: passes.** The italic "and" is the only flourish, and it carries the mission's own word.
- **Color: passes.** Red is reserved for joining and acting, and that holds on every page I checked.
- **Layout: passes in idea, fails in practice in one place.** The spine, the leash, and the "&" blocks are specific to this org. The repeated trio module that hangs off the spine (D2), and the inner-page template with a left-pinned column (D4), would move to any nonprofit unchanged. Fix those and the claim holds.
- **Imagery: mostly passes.** The rule "cropped so the gap sits at the center" fails for Aubrey and Andy (D5). One small arched-top frame is on the home page (the Pancake aside), which the rationale says the site doesn't use. It's minor and doesn't echo Day 8's layout.
- **Motion: passes.** It's custom to this org and could not be dropped onto Day 8 or the hub. On the phone home page I saw no overlaps, no two captions at once, and no halves left out of register at rest. The only problems are where the hero join happens (D9) and the Aubrey seam (D5).
- **Resemblance to Day 8: passes.** Full Circle is a serif, photo-led page with stacked color cards and drifting rows. This is a sans, spine-led page with split pairs. The only shared beat is the building-photo closing card (D12).

## Accessibility notes

- **Keyboard and focus:** the first Tab reaches "Skip to content" (to `#main`). Focus is a 3 px white outline plus a 7 px navy ring, visible on white, sand, navy, and red. The Menu is a `<details>` that opens with Enter and closes with Escape. Tab order follows the visual order.
- **Headings:** one H1 per page on every page checked. Two issues: Volunteer repeats two H2s (D8), and the Homeward Hounds H1 runs its badge into the name (D11). Adopt goes H2 "Our Adoption Fees", then H3, then H2 "Dog Adoption Fees" and "Cat Adoption Fees". That reads fine but could be H3s under "Our Adoption Fees".
- **Contrast (computed):** teal "and" on navy 5.6:1 (at display size), body ink on the teal band 6.8:1, red on sand 6.2:1, white on red 7.1:1, the soft caption ink on sand 7.6:1. The red note arrows on teal are 3.5:1 and are decorative.
- **Alt text:** descriptive and specific. Animals are named only where the source names them. The second half of each split photo is `aria-hidden` with empty alt, so screen readers hear each photo once. The face mark has a good `role="img"` label.
- **Language:** Spanish text on Calendar, Spanish Saturdays, and the Visit line is marked `lang="es"`.
- **Zoom and reflow:** no sideways scroll at 320 px on Home, Adopt, Donate, Staff, or Contact. But Contact hides clipped content at 390 and 320 (D1).
- **Text size:** body is 17 to 18 px. The home asides and notes are 15 px (D3).
- **Reduced motion:** with `reduce`, every pair is whole, the clasps are upright, the leash is full, and nothing moves on scroll. Two small hover moves remain (D14).
- **Embeds:** the Shelterluv embed is lazy-loaded and fills in when scrolled to. It is 1500 px tall on desktop, with its own white panel.

## Motion and aliveness

It feels custom and alive without being noisy. The one motif (two halves meeting) runs through photos, pills, headings, the Visit block, and the footer face mark, and it's quiet enough that the page never feels busy. The mid-animation frames at 390 and 1440 showed no overlapping captions, no text over faces on phones, and no stuck states. The "Not only find loving / but keep them there." halves briefly push the first word off the left edge at 1440 ("lot only find loving" at 405 px of scroll). That's brief, and it resolves as it should.

What to change: the hero join should finish in view on desktop (D9), and the Aubrey photo shouldn't be split (D5). Separately from motion, the home page needs one section with real scale contrast (D2) to feel as alive at rest as it does in motion.

SEO and share, as they show in the design: unique titles and descriptions on every page checked (Adopt: "Adoption fees range from $85 to $300."), canonical, `noindex, nofollow` meta, and `X-Robots-Tag: noindex, nofollow` on both hosts. AnimalShelter and NGO JSON-LD. The share card is custom and on brand (Killian and Cypher with the clasp, 1200 x 630, with alt text), and it's used on every page (D15).

## Fixes made

(For the build thread.)

## Remaining / deferred

(For the build thread. Don't ship with D1 or D2 open.)
