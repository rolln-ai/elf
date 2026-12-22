# Bikes Together: Four-Ink Register (`gemini` / Gemini 4 Neon)

## The idea

Bikes Together's own brand palette (hot pink, sun yellow, sky blue, and black on warm paper) is already a four-ink community print shop register. This concept commits to those solid color fields at poster scale on one shared 12-column grid, leading with Bikes Together's real mechanics and neighbors and replacing the live site's moving pop-up with immediate paths to donate, fix a bike at Learn + Repair, or get a bike.

## Typography

- **Display face:** `Anybody` (Google Fonts variable font, Black Italic 900, condensed `wdth` 66 for display heads and `wdth` 68 for subheadings). It carries the same heavy, forward-leaning energy as Bikes Together's licensed Gotham XNarrow Black Italic while staying crisp in sentence case so multi-word headlines scan quickly.
- **Body face:** `Hanken Grotesk` (Google Fonts, weights 400 to 700). It pairs an open, grounded humanist sans with sturdy numerals (`$0`, `2,600`, `2027`, `2617`) that hold up at 18 px on phones and 19 to 20 px on desktop without feeling generic or dainty.
- **Reading hygiene:** Running copy stays in sentence case (breaking the live site's all-caps paragraphs), uses a single body measure under 60 characters, and sets `overflow-wrap: normal` on headings so large display words never split across lines.

## Palette, role tokens, and WCAG AA contrast

Every color comes directly from Bikes Together's Wix palette and New Hub Campaign booklet (`brief.md`, section 6). Each token has one job:

| Token | Hex | Role |
| --- | --- | --- |
| `--pink` | `#FF2B93` | First-screen ground (assigned), header bar, yellow-band display register shadow, dark-footer preview link |
| `--yellow` | `#FFF05C` | Classes and community band ground, Donate button text on black, display register shadow on pink, paper, and blue |
| `--blue` | `#00B2E4` | Sun Valley New Hub band ground |
| `--paper` | `#FAFAF8` | Warm booklet paper ground for Shop Floor and Donate Bikes / Volunteer bands, body ink on black footer |
| `--ink` | `#000000` | Primary text on all bright and light grounds, structural 2.5 px rules, photo borders, solid buttons, footer ground |
| `--ink-soft` | `#1F1F1D` | Secondary explanatory lines on warm paper |
| `--magenta` | `#B00D5D` | Hover accent for links and dark buttons on warm paper |

Checked text and UI contrast pairs (all pass WCAG AA; yellow text on pink and white text on pink, yellow, or blue are never used):

- `#000000` on `#FF2B93` (hero, header nav, move line, outline Learn + Repair button): **6.0:1** (AA)
- `#FFF05C` on `#000000` (header Donate button, Sun Valley and Classes primary buttons, footer headings): **17.9:1** (AAA)
- `#000000` on `#FAFAF8` (Shop Floor and Donate Bikes / Volunteer bands): **20.1:1** (AAA)
- `#1F1F1D` on `#FAFAF8` (secondary notes on warm paper): **15.9:1** (AAA)
- `#B00D5D` on `#FAFAF8` (warm paper link hover): **6.6:1** (AA)
- `#000000` on `#FFF05C` (Classes and Community band): **17.9:1** (AAA)
- `#000000` on `#00B2E4` (Sun Valley New Hub band): **8.5:1** (AAA)
- `#FAFAF8` on `#000000` (dark primary buttons and footer body copy): **20.1:1** (AAA)
- `#FF2B93` on `#000000` (footer Elf Days link): **6.0:1** (AA)

## Layout, grid, and top actions

- **One shared 12-column grid:** Every band, header, reopening strip, photo frame, program list, and footer shares `.wrap` (`max-width: 1344px`, gutters of `48px` at 1440, `32px` at 1024, `24px` at 768, and `16px` at 390) and 12 equal columns on desktop. Below `960px`, splits stack into a single column with photography placed first so text never sits over faces or crowds narrow columns.
- **No half-empty boxes:** Each photo and text column is proportioned to match its partner's natural height (6/6 in the hero and Sun Valley bands, 7/5 in Learn + Repair, 5/7 in Get a bike and Donate Bikes / Volunteer, and 7/5 with two stacked photos beside the three-item classes index).
- **Top actions and the one solid header button:** `Donate` (`https://www.coloradogives.org/organization/bikestogether`) is the single solid button in the header (black fill with sun yellow ink) because December year-end giving and the $300,000 New Hub Campaign are time-sensitive, while `Learn + Repair` (outlined pill button on hot pink), `Get a bike`, and `(720) 403-8757` (`tel:`) sit immediately below the headline on the first screen without opening a menu.
- **The move:** One plain line directly beneath the header bar states that the shop is closed for the move and plans to reopen January 20, 2027, at 2617 W Holden Pl, with a link to `/move`. No pop-up, no countdown, and no Street View tile.

## Motion and reduced motion

All motion is CSS-only (`animation-timeline: view()`), declared separately after `animation` shorthands, using `overflow: clip` on ancestors so scroll timelines never freeze, and gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`:

1. **Screenprint ink registration:** Below-the-fold display headings start with a wider offset print shadow (`11px 7px 0`) as they enter the bottom edge of the viewport and snap into crisp `3px 3px 0` (or `4px 4px 0`) registration before reaching reading height. The letterforms themselves never move.
2. **Photo shutter reveal:** Below-the-fold photographs open cleanly along their bottom edge (`inset(0 0 12% 0 round 20px)` to `inset(0 0 0 0 round 20px)`) as they enter view.
3. **Single brand wave and 1x to 4x Sun Valley floor bar:** Bikes Together's real three-color wave (`squiggles-three-color.png`) is used once, at full container width on a black threshold strip entering `Next up: Sun Valley`, drawing left-to-right on scroll while the sun-yellow bar beneath the heading scales from `0.25` to `1` to represent moving into a shop four times bigger.

With `prefers-reduced-motion: reduce` (or without scroll-timeline support), every heading, photo, wave, and scale bar renders immediately in its finished registered state with zero blank stretches.

## Inner pages plan

- **Learn + Repair and service (`/services`):** Warm paper ground with two clear bands: Learn + Repair first (1:1 with a mechanic, pay what you can down to $0, phone appointment schedule once reopened, and `(720) 403-8757`), followed by Professional Bike Mechanic Service tune-up tiers ($90, $130, $220), a-la-carte repairs, the plain no e-bike service note, and Colin Alber's email.
- **Get a bike (`/shop`):** Warm paper ground introducing Professionally Refurbished Bikes (30+ year build, 90-day warranty, proceeds fund community access) and 'As-Is' bikes ($25 to $300 suggested, flexible), followed by a daily-changing inventory gallery that links clearly to Learn + Repair for no- or low-cost bikes.
- **Bike parts (`/bike-parts`):** Warm paper band highlighting new parts, special orders, and the self-serve used-parts bins organized by bike anatomy.
- **Donate a bike (`/donate-a-bike`):** Hot pink header intro paired with warm paper logistics (green bike rack drop-off, tax receipt, clear e-bike/battery/motor exclusion with links to PeopleForBikes and Call2Recycle).
- **Mechanics Classes (`/mechanics-classes`):** Sun yellow chapter header introducing the 4-Part Mechanics Series curriculum, accessibility details (chairs, ADA bathroom, HEPA filter, gloves, aprons), scholarships, the $300 gift voucher link, and a clean early-2027 notice replacing stale 2026 dates.
- **GEM (`/community-events`):** Sun yellow and warm paper layout clearly defining who GEM serves, monthly free drop-in GEM Nights, affinity 4-Part classes, and 2027 Sun Valley schedule updates.
- **Bike Repair Clinics (`/copy-of-gem-community-events`):** Sky blue accent band showing library and neighborhood clinics, priority neighborhoods (Lincoln/La Alma, Sun Valley, Westwood), and Molly Delandsheer's booking email.
- **Volunteer (`/engage-with-us`):** Honest top status noting applications are closed until early 2027 after the move, followed by what volunteers do, benefits, and a check-back reminder (no live link to the closed form).
- **Donate and the New Hub campaign (`/donate`, `/move`):** Sky blue campaign feature pairing the $300,000 Sun Valley goal, the $2 internal revenue match, Colorado Gives CTA, New Hub booklet PDF, EIN `26-3672109`, mailing info, and Steph Frances's contact for major gifts.
- **Our Story and staff (`/about`, `/staff-board`):** Warm paper narrative tracing Park Hill Bike Club, The Bike Depot, Derailer Bicycle Collective, Mariposa, and Sun Valley, plus the 2025 Program Impacts PDF, press list, and staff portraits with stated pronouns.
- **Work with us (`/work-with-us`):** Clean warm paper job listing for the Flex Mechanic role and linked job description PDF.
- **Contact and the new shop (`/contact`):** Single source of truth for `2617 W Holden Pl, Denver, CO 80204`, the January 20, 2027 reopening line, `(720) 403-8757`, `info@bikestogether.org`, and Bike Streets low-stress bike routing once updated for Holden Place.

## Photos and facts used

All photos come from `sites/bikestogether/docs/photos/` (copied and resized into `assets/`, total folder size well under 8 MB):

- `assets/hero-around-stand.jpg` (from `class-around-stand.jpg`, our assigned sibling of `class-around-stand-home.jpg`, 1600x1066): chosen in its 3:2 frame so all six participants, both mechanics, and the overhead tire racks stay visible while balancing the desktop hero height.
- `assets/learn-repair.jpg` (from `people-repairing-bike.jpg`, 1024x768): Learn + Repair spread.
- `assets/get-a-bike.jpg` (from `two-women-thumbs-up.jpg`, 1024x768): Get a bike spread.
- `assets/gem-wheel.jpg` (from `gem-red-beanie-wheel.jpg`, 1024x768): Classes and GEM band.
- `assets/clinic-joy.jpg` (from `kids-arms-up-clinic.jpg`, 1024x768): Classes and Repair Clinics band.
- `assets/sun-valley-youth.jpg` (from `kid-bmx-with-mechanic.jpg`, 1024x768): Next up: Sun Valley band (the booklet's own Campaign Progress + Plan photo).
- `assets/parts-bins-smile.jpg` (from `customer-laughing-parts-bins.jpg`, 834x768): Donate Bikes and Volunteering band.
- `assets/logo-badge-black.png`, `assets/logo-badge-white.png`, and `assets/squiggles-three-color.png` (from `photos/brand/`).

Facts cited by source:

- 2,600 people served in 2025, 40 to 50% turned away from Learn + Repair due to space, 4x bigger shop at 2617 W Holden Place, and $300,000 New Hub Campaign goal: New Hub Campaign Booklet (`brief.md`, section 4).
- $2 internal revenue match for every $1 donated and EIN `26-3672109`: `/donate`.
- About 1,700 bikes donated and almost 26 tons diverted from the landfill each year: `/donate-a-bike` and 2025 Program Impacts sheet.
- 86 active volunteers contributing over 2,600 hours in 2025: 2025 Program Impacts sheet (`brief.md`, section 4).
- Volunteer applications closed until early 2027: `/engage-with-us`.
- Reopening January 20, 2027, at 2617 W Holden Pl: home pop-up and `/move`.

## Judgment calls and suggested edits for Bikes Together

- **No Street View building image:** `sun-valley-shop.jpg` still shows a faint Google Street View watermark (`© 2025 Google`) and is only 952x390, so the Sun Valley section leads with `kid-bmx-with-mechanic.jpg` instead.
- **Consistent reopening date:** The live site lists three dates (`January 20, 2027` on the pop-up and `/move`, closed through `January 20, 2027` on `/contact`, and `January or February 2027` in the footer alongside stale November 2026 Mariposa hours). Suggested edit: align `/contact` and the global footer to January 20, 2027, and remove the expired November hours.
- **Mailing address check:** `/donate` still lists `1060 Osage St` as the mailing address; confirm whether checks should move to `2617 W Holden Pl` once reopened.
- **Copy edits noticed in the crawl:** On `/shop`, "'As-Is' bikes are need a little love" -> "'As-Is' bikes need a little love" and "90-day warrantee" -> "90-day warranty"; on `/services`, adding the Oxford comma in "mechanical knowledge, bike type, or ability to pay"; on `/bike-parts`, "We alo have" -> "We also have"; on `/about`, "found it's next home" -> "found its next home".
