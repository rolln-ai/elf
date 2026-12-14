# Pebbles, Rocks, and Boulders

Concept `fable` for Respite Care (Elf Days, Day 12), by Claude Fable 5.2.

## The idea

Respite Care already names its kids Pebbles, Rocks, and Boulders, so the homepage is built from stones: the first screen is a cairn of three photos (a toddler, two school-age friends, and teens), and every photo of a person after it sits in a river-stone shape. Kids grow up here from six weeks to eighteen, and the org just grew into a home that serves three times as many children, so the one thing that moves on the page is growth: a pebble grows into a rock and then a boulder as you scroll.

The swap test: no other nonprofit calls its age groups Pebbles, Rocks, and Boulders, and the cairn only makes sense with three groups that get bigger. It also gives a parent a quick, useful answer ("my eight-year-old is a Rock").

## Why not the smiling-girl hero

`girl-smiling-hands.jpg` is not on this page. The current site already leads with it, and one portrait says "one child." The cairn shows three ages on the first screen, which is the point of the concept: there is a place here for a baby, a ten-year-old, and a teen.

## Type

- **Montserrat** (variable, 300 to 800, self-hosted) for headings, buttons, and body. It is the brand's display face, and the brand's signature is light sentence case beside bold caps ("Providing **PEACE OF MIND**"). Every heading here keeps that play. In the headline the bold word is CHILDREN: "Specialized care for **CHILDREN** with developmental disabilities." That is the org's philosophy ("a child with a disability is a child first") and the People First Language on its training list, said with weight alone.
- **Marcellus** (self-hosted) for the second voice: the promise under the headline, the program names under each age group, the parent's words, and the address. It is a roman face with classical proportions, close in feeling to the "Respite Care" wordmark in the logo, which the current site never echoes.
- Body copy stays in Montserrat at weight 500, 17 to 18 px, line height 1.6. The page has about 420 visible words (412 on a phone, where the nav is hidden) in short paragraphs, so a third face for body text would add noise without adding legibility.

## Palette: role tokens

All five are the org's own colors (brief, section 6). One color, one job.

| Token | Hex | Job |
| --- | --- | --- |
| `--paper` | `#FFFFFF` | page ground |
| `--rest` | `#D1E6D5` (mint) | resting ground: hero, age groups, giving |
| `--ink` | `#1D495B` (teal-navy) | all text on light grounds; the deep ground (new home, footer) |
| `--heart` | `#AA384C` (crimson) | actions only: solid buttons and the underline on text links |
| `--stone` | `#7B92AC` (slate blue) | decoration only: a stone before its photo arrives. Never text. |

Contrast pairs used (computed, WCAG 2):

| Pair | Ratio | Where |
| --- | --- | --- |
| ink on paper | 9.74 | headings and body |
| ink on rest | 7.42 | hero, age groups, giving |
| white on ink | 9.74 | new home text, footer |
| white on heart | 6.21 | button labels |
| white on the pressed button `#8C2C3E` | 8.25 | button hover |
| heart on paper | 6.21 | button edge and link underline on white (UI, needs 3) |
| heart on rest | 4.73 | button edge and link underline on mint (UI, needs 3) |
| rest on ink | 7.42 | link underline on the deep ground |
| white ring on ink | 9.74 | the "Take a tour" button on navy: crimson on navy is only 1.57, so that button carries a 2 px white ring |
| stone on rest | 2.44 | decoration only (the pebble a photo grows from); carries no meaning |

Text links are bold ink with a crimson underline, so no link depends on color alone. Focus is a 3 px ink outline on light grounds and white on deep ones. Buttons get a visible border in forced-colors mode.

## Layout and grid

- One container (`.wrap`: up to 1312 px, side padding 64, 40, or 16 px) and one twelve-column grid (gap 24, 20, or 12 px) for every section, header and footer included. Full-bleed is used only for the two rectangular photos (the bowling pins and the building).
- The age groups are three, four, and five columns wide (3 + 4 + 5 = 12), sitting on one ground line, with each group's text under its own stone on the same column lines. That is the growth, drawn on the grid, and it is why they are not three equal cards.
- The cairn fills columns 8 to 12 and ends on the grid's right edge. On a short window it scales down so the whole cairn stays on the first screen.
- No color boxes hold text except the full-width bands, so nothing is half empty. Where a heading sat beside a taller column (the new home), the heading took the first paragraph with it.
- Phones: photo first, copy below on solid mint. No text sits over any photo anywhere on the page. Stones on a phone are six, nine, and twelve columns wide.
- Checked at 1440, 1024, 768, and 390: `scrollWidth - innerWidth` is 0 at each.

## Motion

Two scroll-driven motions, both the same verb (grow), CSS only (`animation-timeline`), inside `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`.

1. **A pebble grows into a boulder.** At 1000 px wide and 800 px tall or more, the age-group section holds still while you scroll: three identical slate pebbles sit on the ground line, then the first becomes the Pebbles photo, the second grows on into Rocks, and the third into Boulders, each with its text arriving as it lands. On phones and small windows each stone simply grows as it enters the screen.
2. **The new home grows.** The aerial photo of the Timnath building arrives as a boulder on the navy ground and grows to the full width of the page, next to the line "We now have the ability to serve up to three times as many children at one time."

With reduced motion, or in a browser without scroll timelines, nothing is pinned or hidden: the page is the static layout in `screens/desktop-full.png`. Timelines are set in longhand, and stones use `overflow: clip`, so neither Day 8 nor Day 11's bug applies. Nothing else on the page moves.

## Inner pages

- **Age groups:** the cairn becomes the page's index. Each group gets its own stone-led section (Pebbles with its four early childhood groups: Caterpillars, Ladybugs, Bumblebees, and Butterflies), and the page a parent lands on from "my child is 8."
- **Specialized care:** one boulder photo, then the facts a parent checks (hours, overnight stays, the 3:1 goal, training overseen by a Registered Nurse, the sliding fee scale, and vouchers) as plain text on the grid, ending in "New families start here" and the phone number.
- **For families:** the intake form link first, the phone number beside it, then the FAQ. Enrolled families get the Family portal link in the same place on every page.
- **Activities:** Day Camp, Wilderness Camp, Horse Camp, and field trips, each led by its own photo in a stone, sized by how much there is to say (not a card row).
- **Our home:** the aerial photo full-bleed, the ribbon cutting, the lobby with the Seeds of Gratitude wall, and "Take a tour."
- **Volunteer:** the interest form as the one solid button, then the sign-ups (Day Camp, field trips, and garden weeding) as a short list.
- **Donate:** the toddler with the red paper heart, the gift form, and the 50% Colorado Child Care Contribution Tax Credit explained in one short block. Crimson stays the color of giving on every page.
- **Tour:** the Calendly link and the lobby photo.
- A small cairn mark (three stacked stones) could sit beside the page title on each inner page, with the stone for that page's age group filled in where it applies.

## Photos used (all from `docs/photos/`, resized to WebP)

| File | Where |
| --- | --- |
| `toddler-glasses-tunnel` | hero cairn, the pebble |
| `day-camp-two-friends` | hero cairn, the rock |
| `teens-shaving-cream` | hero cairn, the boulder |
| `boy-bowling-pins` | full-bleed photo under the hero |
| `staff-hug-girl-tablet` | A home away from home |
| `toddler-yellow-tunnel`, `horse-camp-boy-helmet`, `teen-girl-on-lawn` | Pebbles, Rocks, and Boulders |
| `horse-camp-girl-on-horse`, `wilderness-camp-helmet-wheelchair` | Enrichment |
| `football-volunteer-bubbles` | Volunteer |
| `timnath-building-aerial` | the new home, full-bleed |
| `toddler-red-heart` | giving (the logo's red heart, in a child's hands) |

Logos: the horizontal color logo in the header and the stacked white logo in the footer, trimmed and resized only. No child is named, no caption quotes anyone beside a child, and wheelchairs, helmets, and glasses stay in frame without being the subject.

## Judgment calls

- **Header:** Donate is the one solid button; "For families" (to `/new-families`) is the text link beside it, on phones too. I chose the family path over Volunteer for the second slot because a parent who has just learned their child qualifies is the visitor with the least time. Volunteer is a text link on the first screen and has its own block.
- **One tap for a new parent:** the hero's solid button is "New families start here," with "Call (970) 207-9435" beside it as a `tel:` link.
- **Photos and age groups:** the photos beside Pebbles, Rocks, and Boulders were chosen by apparent age (a toddler, a school-age rider, and a teen). I don't know which group each child is in, and nothing on the page says so. Respite Care should confirm or swap them.
- **The cairn is mine, the stones are theirs.** The org never calls anything a cairn, and the word does not appear on the page. Stacking their three groups is a picture, not a claim.
- **No numbers strip.** The only figures are in their own sentences: "$3 Million," "More than 80%," "up to 14 days," and "three times as many children."
- **No newsletter form** on the preview (Day 11 lesson). It would link to their own sign-up page in the build.
- **Pinned section:** the age-group section pins only on wide, tall windows, so a short laptop window never gets a stage taller than its screen.
- **No JavaScript.** The page needs none.

## Copy: their words, cut but not rewritten

- Headline: "Specialized care for children with developmental disabilities" (home hero subhead).
- Promise: "Respite Care gives the gift of time to families. Time to work, run errands, or even just time to take a nap." Cut from the Opportunity pillar ("pursue educational opportunities," removed for length).
- "A home away from home," the three care paragraphs, and the fee line are from `/specialized-care`, each cut at a sentence end. The fee sentence stops before "with an average hourly rate of only $5.00 per hour per child."
- Age-group lines are from `/programs`, cut to their lists. "We separate our kiddos into three groups" is theirs.
- "Opening doors for ENRICHMENT" is the current home slide's heading; "Become a RESPITE CARE VOLUNTEER" is the `/volunteer` heading; "HOW CAN YOU HELP?" is the current home page's heading; "we are officially home" is from `/our-home`.
- The parent quote is the first sentence of the brochure's quote, exact, attributed "Respite Care parent."
- Labels I wrote: "New families start here," "For families," "Donate," "Volunteer," "Take a tour," "Join our team," and the nav items.

Suggested edits for the org to decide (nothing was changed):

- `/programs` writes "ages 6–12" and "ages 13–18" while `/contact-us` writes "6 weeks to 18 years old." Pick one style.
- "$3 Million" is capitalized on `/donate`. Kept as written.
- The brochure writes "Respite Care Parent" and the home page "Respite Care parent." This page uses the lowercase form.

## Files

- `index.html`, `styles.css`
- `fonts/` (Montserrat variable and Marcellus, latin subsets, SIL Open Font License)
- `assets/` (15 WebP photos, two logo PNGs, and the favicon; about 1.8 MB)
- `screens/` (`desktop-first.png`, `desktop-full.png`, `mobile-first.png`, `mobile-full.png`, and `shoot.mjs`)
- `concept.json`

Run the screenshots from the repo root: `node sites/respitecare/concepts/fable/screens/shoot.mjs`. The script serves the folder from a sub-path, so it also proves every URL is relative.
