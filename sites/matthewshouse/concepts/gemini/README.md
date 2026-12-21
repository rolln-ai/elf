# In Your Corner: Homepage Concept for The Matthews House

## The idea

**In Your Corner** anchors every real Matthews House photograph onto a solid brand-color architectural corner block aligned to one shared 12-column grid, echoing the calm, solid rooms of The Landing and the steady presence of staff and volunteers. On every screen, a young person in crisis finds The Landing's 24/7 phone number one tap away without opening a menu, while a December donor sees concrete gift impact in under five seconds.

## Type

- **Display headings: Fraunces** (Google Fonts, variable optical size with `SOFT: 50, WONK: 0`, weights 600 and 700; fallback `Georgia, "Times New Roman", serif`). The current site pairs Georgia display headings with a book-serif wordmark. Fraunces carries that warm, human serif tradition forward with generous counters and sturdy strokes that hold their own on both Deep Navy and Cream without slipping into fragile hairline editorial styling.
- **Body and interface: Plus Jakarta Sans** (Google Fonts, weights 400, 500, 600, and 700; fallback system sans). It honors the geometric warmth of the site's Poppins while giving 18px mobile and 19px desktop body text cleaner rhythm, an open x-height, and tabular numerals (`font-variant-numeric: tabular-nums`) for phone numbers and dollar figures.

## Palette, role tokens, and verified contrast

Every color comes directly from The Matthews House's Elementor palette (`brief.md`, section 6) and the sampled logo PNG (`#B4B500` olive tree and `#324D62` navy wordmark). Each token has one clear job. Because brand orange (`#F25C05`), olive (`#B4B500`), yellow (`#FACA47`), and sage (`#688773`) fail WCAG AA under white text, they carry dark `#121212` ink or act strictly as structural fills.

| Token | Hex | Role | Checked pair | Contrast | WCAG |
| --- | --- | --- | --- | --- | --- |
| `--surface-cream` | `#F2EEDC` | Primary page canvas | `#121212` body on `#F2EEDC` | 16.09:1 | AAA |
| `--surface-cream` | `#F2EEDC` | Primary page canvas | `#152C3F` headings on `#F2EEDC` | 12.32:1 | AAA |
| `--surface-cream` | `#F2EEDC` | Primary page canvas | `#324D62` links on `#F2EEDC` | 7.60:1 | AAA |
| `--surface-paper` | `#FBF8F0` | Giving section canvas & phone link plate | `#121212` body on `#FBF8F0` | 17.65:1 | AAA |
| `--surface-paper` | `#FBF8F0` | Giving section canvas & phone link plate | `#152C3F` headings on `#FBF8F0` | 13.52:1 | AAA |
| `--surface-mist` | `#D2D9D3` | Volunteer section canvas | `#121212` body on `#D2D9D3` | 13.03:1 | AAA |
| `--surface-mist` | `#D2D9D3` | Volunteer section canvas | `#152C3F` headings on `#D2D9D3` | 9.98:1 | AAA |
| `--surface-deep` | `#152C3F` | Crisis bar, The Landing, mobile hero copy, footer, phone dock | `#FBF8F0` text on `#152C3F` | 13.52:1 | AAA |
| `--surface-deep` | `#152C3F` | Crisis bar, The Landing, footer, phone dock | `#D2D9D3` muted text on `#152C3F` | 10.02:1 | AAA |
| `--surface-deep` | `#152C3F` | Crisis bar, The Landing, footer, phone dock | `#FACA47` phone links on `#152C3F` | 10.17:1 | AAA |
| `--surface-navy` | `#324D62` | Mobile crisis plate, button hover, volunteer corner anchor | `#FBF8F0` text on `#324D62` | 8.34:1 | AAA |
| `--accent-orange` | `#F25C05` | Single solid **Donate** / **Give a gift** button & corner anchor | `#121212` bold text on `#F25C05` | 5.63:1 | AA |
| `--accent-yellow` | `#FACA47` | Calm 24/7 shelter callout accent & Call button on dark | `#121212` bold text on `#FACA47` | 12.14:1 | AAA |
| `--accent-olive` | `#B4B500` | Structural corner anchor & mid-gift border (decorative only) | `#121212` if text ever added | 8.52:1 | AAA |
| `--accent-sage` | `#688773` | Structural corner anchor on bedroom photo (decorative only) | Non-text accent | N/A | N/A |

### Which control is the one solid button in the header and phone dock, and why

**Donate** (`#F25C05` Brand Orange fill with `#121212` bold ink, 5.63:1) is the single solid button in both the desktop header and the sticky phone dock. Keeping only one solid button prevents visual competition while giving December donors an unmistakable giving target. At the same time, **The Landing's 24/7 phone number (`970-699-3886`)** sits permanently beside it as a high-contrast outlined plate on desktop and a glowing `#FACA47` tap-to-call link on Deep Navy in the phone dock, paired with **Get help** and **Volunteer** as direct text links. Inside each content section below, only one primary solid button appears per block (`Get help` in the hero, `Call 970-699-3886` in The Landing section, `Refer someone or sign up` under The Way We Help, `Give a gift` under Ways to give, and `View open volunteer positions` under Together We Are Stronger).

## Layout and grid

- **One shared 12-column grid** (`max-width: 1320px`, `40px` side padding, `24px` column gap on desktop; `28px` padding and single-column stacking below `1080px`; `20px` padding on `390px` phones) governs every section from the hero to the footer locations.
- **No arbitrary insets or stair-step seams:** Every `.corner-frame` includes its `16px` (`12px` on phones) solid brand-color backing inside its column boundaries so the outer edge aligns flush to the 12-column grid lines, and the photo overlaps the backing seamlessly with zero gap.
- **No stretched low-res photos:** The assigned lead photo (`summer-program-team-game.jpg`, 1000px wide) occupies 6 of 12 columns on desktop (~620px rendered width) so it stays crisp and sharp, and fills the container cleanly at `390px` on phones.
- **Phone first screen (`390x844`):** Opens with the compact brand bar, a slim sticky Deep Navy crisis and giving bar (`24/7 Shelter 970-699-3886`, `Get help`, and the single solid orange `Donate` button, all 48px+ tap targets staying pinned to the top at every scroll position), the hero photo with zero text over faces, and a solid Deep Navy copy panel below holding the headline, `"Please call for an updated shelter schedule."`, and `Get help` + `Give a gift` links.
- **Concise homepage copy:** Visible body copy outside the header and footer runs about 435 words (under the 450-word target) and uses zero JavaScript.

## Motion (CSS-only and reduced-motion behavior)

Two quiet, CSS-only scroll-driven animations run strictly inside `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with `animation-timeline` declared in its own rule after the `animation` shorthand and `overflow: clip` on ancestors so the timeline never stalls:

1. **Corner-anchor settle:** Below-the-fold framed photographs start slightly lifted (`8px` horizontal, `12px` vertical) and glide smoothly flush onto their solid brand-color corner anchor as they enter the reading zone (`entry 8% cover 44%`). The hero photo is never animated on load.
2. **Steadying bookmark bar:** On the Deep Navy shelter section, the `8px` Campaign Yellow vertical bar beside `"Guess what? I have a bed tonight."` extends downward (`scaleY(0.22)` to `scaleY(1)`) as the quote enters view (`entry 14% cover 48%`).

Neither motion ever moves text someone is reading or moves a crisis number. Under `prefers-reduced-motion: reduce` (or in browsers without CSS scroll-driven animations), every photo rests calmly flush in its corner frame and the yellow quote bar displays at full height.

## How this system extends to inner pages

Every inner page inherits the same 12-column grid, Fraunces + Plus Jakarta Sans scale, surface alternation, sticky phone dock on phones, and `.corner-frame` photography rules:

- **Get help and The Landing (`/shelter/`, `/program-referral/`):** Opens on a Deep Navy header band with `970-699-3886` (`tel:`), `970-292-6887` (`sms:`), `"Please call for an updated shelter schedule."`, and `"Free. Confidential. Available right now."` Below, room-by-room architectural photos from `landing-interior-*.jpg` pair with plain-language service blocks (no numbered circles) and the Loveland and Fort Collins locations. The referral page embeds or links the Community Care Link referral flow with plain guidance on self-referral and SafeCare referrals.
- **Youth & Young Adult Programs (`/youth-young-adult-programs/`, `/graduation-support/`):** Uses the alternating asymmetric 12-column rows for Connect Up (ages 5 to 14), Experiential Education (ages 14 to 20: band, art, hiking, rock climbing, Dungeons and Dragons), and Poudre School District graduation support, sizing small 500px photos (`life-skills-cooking-class.jpg`, `youth-band-outdoors.jpg`) strictly within 4-column frames so nothing stretches.
- **Parent & Caregiver Programs (`/parent-caregiver-programs/`):** Organizes Parent Cafés (English, Spanish Fort Collins, Spanish Loveland, and Justice-Involved, noting meals and childcare), Family to Family, SafeCare Colorado (with its state referral link), Early Childhood Navigator, Justice to Community and Family, and Caring and Sharing into clear, scannable rows on Cream and Paper with zero stock photos.
- **Housing (`/housing/`):** Leads with Rapid Rehousing, Housing Vouchers, and family housing navigation in clean full-measure rows, paired with the `88%` 2025 Family to Family stability outcome in prose and direct referral links.
- **About Us and the story (`/about-us/`, `/from-day-one/`):** Tells the story from the 2005 Old Town conversation and January 2006 opening through the Community Life Centers and The Landing's 2025 launch, paired with the six named staff portraits (`staff-*.jpg`) in matching corner-anchored 3-column portraits and a clean, static text roster of the board and partners (no drifting marquee).
- **Our Work and Annual Report 2025 (`/our-work/`, `/annual-report-2025/`):** Replaces broken JavaScript zero-counters with static, readable prose and clear summary tables for 2025 outcomes (3,600+ served, 860 referrals, 303 youth, 835 families, 121 at The Landing, $1,205,132 total contributions) plus the S.M., JJ, Amanda, and Zion Lutheran stories.
- **Volunteer (`/volunteer/`):** Pairs `starbucks-volunteers.jpg` and the 2025 volunteer record (218 volunteers, 2,266 hours) with direct InitLive open positions, the board Google Form, Lauren Warner's volunteer email, and Lise Harwell's unpaid internship contact.
- **Ways to give and the Colorado Child Care Contribution Tax Credit (`/ways-to-give/`, `/child-care-contribution-tax-credit/`):** Carries the concrete `$50`, `$150`, `$250`, and `$500` ledger, the Giving Guide PDF download, Sarah Sikes's and Nicole Armstrong's direct contacts, and a dedicated tax-credit page using `"may qualify"` with the state form link.
- **Business Membership (`/business-membership/`):** Presents the Seed, Rooted, Branch, and Leaf tiers ($1,250 to $20,000) in a structured comparison table paired with `business-members-hardhats.jpg` and a static alphabetical member list.
- **Events and Blog (`/events/`, `/blog/`):** Automatically hides past events by date and displays a clear fallback (with Parent Café contact `jenniferg@thematthewshouse.org`) when no upcoming events are scheduled; renders blog posts in a clean 65ch single-column editorial measure.
- **Contact and locations (`/contact/`):** Uses the four-location grid from the homepage footer expanded with confirmed hours, Google Maps links, and direct phone and email contacts for each site.

## Photos used and facts cited

All files were resized and compressed from `sites/matthewshouse/docs/photos/` into `assets/` (1.2 MB total):

- `summer-program-team-game.webp` (from `summer-program-team-game.jpg`, 1000x700): assigned lead photo in the hero.
- `landing-common-room.webp` (from `landing-interior-018.jpg`, 1400x1050): The Landing common room.
- `landing-bedroom.webp` (from `landing-interior-102.jpg`, 1000x1333): made bunk bed at The Landing, paired beside the `"Guess what? I have a bed tonight."` quote (zero faces near client quotes).
- `rock-climbing-group-cliff.webp` (from `rock-climbing-group-cliff.jpg`, 1200x900): Youth & Young Adult Programs.
- `parent-cafe-table.webp` (from `parent-cafe-table.jpg`, 1000x750): Parent & Caregiver Programs.
- `landing-quiet-room.webp` (from `landing-interior-026.jpg`, 1000x750): Housing support conversation room.
- `starbucks-volunteers.webp` (from `starbucks-volunteers.jpg`, 1000x633): Volunteers section.
- `logo-color.png` and `logo-white.png` (from `photos/brand/`): header and footer marks.

All numbers in prose come from the 2025 Annual Report (`/annual-report-2025/`) and `/about-us/`: 121 young people welcomed at The Landing in 2025, 303 youth and young adults served, 835 families supported, 88% of Family to Family families ending 2025 with safe, stable housing, 3,600+ individuals served, and 218 volunteers giving 2,266 hours. The `$50`, `$150`, and `$250` gift descriptions come verbatim from `/end-of-the-year-2026/`.

## Judgment calls and suggested edits for The Matthews House

1. **Conflicting hours for The House and The Landing:** `/contact/` lists The House as `"Monday – Wednesday | 12 am – 6 pm"` (midnight is almost certainly a typo for `12 pm`), while `/shelter/` lists `"Mondays and Wednesdays, 12–5pm"`. For The Landing, `/contact/` lists drop-in hours `"Sunday – Saturday | 12 – 5pm"` while `/shelter/` notes `"open *24 hours a day, 7 days a week"` with `"*Please call for an updated shelter schedule."` This concept omits the conflicting hours for The House and prompts visitors to call `970-472-0609`, and pairs The Landing's 24/7 line with `"Please call for an updated shelter schedule."` Suggested edit: confirm and standardize hours across `/contact/` and `/shelter/`.
2. **Verbatim `"Parent Cafe"` accent in gift copy:** The `$150` level on `/end-of-the-year-2026/` writes `"Parent Cafe"` without the accent used elsewhere on `/parent-caregiver-programs/` (`"Parent Café"`), and `"five climbing passes"` mixes words with numerals (`10 meals`, `2 music lessons`). Kept verbatim in the `$50` and `$150` rows; suggested edit: align accent and numeral style.
3. **Attribution punctuation on The Landing quote:** On `/shelter/`, the attribution reads `"A young man on the day The Landing opened — after months of living in his car"`. In our homepage layout, the quote `"Guess what? I have a bed tonight."` is kept verbatim and the attribution uses a comma in place of the em dash to follow Elf Days house punctuation rules.
4. **Tax credit wording:** `/end-of-the-year-2026/` says `"All donations over $250 qualify"` while `/child-care-contribution-tax-credit/` says `"$250 or more"` and `"may qualify"`. This concept uses `"$250 or more"` and `"may qualify"`. Suggested edit: align `/end-of-the-year-2026/` with the tax-credit page.
5. **Broken and stray live-site items noted for the full build:** `/my-family/` returns 404 from the live menu; the footer's 990 link is intentionally omitted here for donor privacy; and hidden Elementor planned-giving placeholder text (`"Add Your Heading Text Here"`, `"Lorem ipsum"`, `"Beneficaiary"`, `"Securites"`) is omitted.
