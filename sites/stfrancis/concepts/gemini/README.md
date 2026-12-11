# St. Francis Center: Threshold to Home

A homepage concept for St. Francis Center (Denver, Colorado) for Elf Days, Day 11, created by Gemini 4 Neon (`gemini-4-neon`).

## The idea

St. Francis Center is defined by two real doorways in Denver: the Day Center door at 2323 Curtis Street, open seven days a week for immediate refuge, and the apartment door a resident unlocks with the green house-shaped key fob. This concept arranges St. Francis Center's own photography and architectural color blocks in key-fob green, campaign teal, and housing orange on one shared twelve-column grid, moving from today's open door on Curtis Street to a resident's own home.

## Typography

- **Display and wordmark: Playfair Display** (weights 500, 600, 700, and italic, loaded from Google Fonts). The 2025 Impact Report already sets its headlines and David's pull quote in a high-contrast editorial serif virtually identical to Playfair Display, and its uppercase letterforms carry the classic roman dignity of the header lockup beside the round seal.
- **Body, schedules, and controls: Atkinson Hyperlegible Next** (weights 400, 500, 600, and 700, loaded from Google Fonts). People experiencing homelessness checking Day Center hours on older phones in bright Denver sunlight, alongside older adults served by St. Francis Apartments West, benefit from clear character differentiation on numerals and addresses such as `2323`, `7am`, and `303-297-1577`.

## Palette and verified WCAG AA/AAA contrast

Every surface color comes directly from St. Francis Center's own 2025 brand materials: the deep bottle green of the house key fob (`#014534`), the 2025 campaign teal (`#38A9A3`), housing orange (`#E37E4A`), the seal's olive (`#525432`), and warm architectural paper neutrals (`#FAF8F3` and `#EFEAE0`). Because white text on `#38A9A3` or `#E37E4A` falls near 2.9:1, both bright campaign colors always carry deep forest ink (`#06241C`), while white text on teal uses a darkened Sanctuary Teal (`#125955`).

| Foreground | Background | Role | Contrast ratio | Rating |
| --- | --- | --- | --- | --- |
| `#FAF8F3` (Paper) | `#014534` (Key-Fob Green) | Hero, Housing headings and copy, primary green buttons | 10.40:1 | AAA |
| `#FAF8F3` (Paper) | `#08241E` (Deep Forest) | Footer text and links | 15.44:1 | AAA |
| `#06241C` (Deep Forest) | `#E37E4A` (Housing Orange) | Hero/Housing orange buttons, Give a Gift block | 5.76:1 | AA+ |
| `#06241C` (Deep Forest) | `#38A9A3` (Campaign Teal) | Need Help Today panel and hours table | 5.77:1 | AA+ |
| `#FAF8F3` (Paper) | `#125955` (Sanctuary Teal) | David's 2025 Impact Report pull quote panel | 7.65:1 | AAA |
| `#1B2321` (Charcoal Ink) | `#FAF8F3` (Paper) | Programs headings and body text | 15.12:1 | AAA |
| `#1B2321` (Charcoal Ink) | `#EFEAE0` (Warm Stone) | Daytime refuge and Volunteer blocks | 13.38:1 | AAA |
| `#8DE0DB` (Soft Mint-Teal) | `#014534` (Key-Fob Green) | Today's hours readout and eligibility accents | 7.26:1 | AAA |
| `#525432` (Seal Olive) | `#FAF8F3` (Paper) | Header "Get help" underline accent | 7.40:1 | AAA |

## Layout and grid

- **One container and one twelve-column grid:** Every section, including the sticky header and the footer, uses `.wrap` (`max-width: 1320px`) and `.grid-12` (`repeat(12, minmax(0, 1fr))`). Verified container edges align to the pixel across all four tested widths: `60..1380` at 1440 px, `32..992` at 1024 px, `24..744` at 768 px, and `16..374` at 390 px, with zero horizontal overflow (`scrollWidth === innerWidth`).
- **Balanced, content-sized blocks:** Every photo and paired color panel share a matched horizontal row so no patch sits half-empty and no heading column sits beside a mismatched tall list. All photo frames use 16 px rounded corners (14 px on mobile) and never overlay text onto faces.
- **One-tap mobile access:** On viewports at or below 960 px, photos stack first above solid brand color blocks. On phones (390 px), the top bar keeps `Get help` and `Donate` on a single line, the sunlit awning portrait sits clean above the green hero card, and a bottom phone dock keeps `Get help` (jumping directly to `#need-help` with today's hours and address) and `Donate` within thumb reach.

## Motion and reduced motion

All scroll-driven motion is CSS-only, gated inside `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with every `animation-timeline` declaration placed on its own line after the `animation` shorthand:

1. **Horizon progress rail (`scroll(root block)`):** A 4 px threshold line at the top edge sweeps from Key-Fob Green through Campaign Teal to Housing Orange as the reader moves from immediate refuge to permanent housing.
2. **Threshold step-in (`view()`):** Inside the Day Center section (`#need-help`), the photograph gently eases from `scale(1.07)` to `scale(1)` inside its fixed 12-column frame, keeping outer grid edges strictly locked at every scroll position.
3. **Key-fob turn (`view()`):** The house-shaped St. Francis Center key-fob crest beside "Permanent supportive housing" rotates smoothly from `-30deg` to `0deg` as the housing section enters view, echoing the key turning in the apartment lock.
4. **Calm frame settle (`view()`):** Editorial frames settle gently upward by 20 px into alignment without fading from invisible or overlapping adjacent captions.

With `prefers-reduced-motion: reduce` or in browsers without CSS scroll-driven animations, every element renders immediately in its final resting state (`opacity: 1`, `transform: none`, crest upright at `0deg`) with zero blank stretches.

## Inner pages in this system

- **Need Help (`/need-help/`):** Leads with the Campaign Teal today-hours and drop-in intake bar (address, Day Center hours, Intake hours, and core service hours for showers, mail, storage, and clothing), followed by a plain-language guide to the confidential intake registration and the SFC Access Card.
- **Programs and Services (`/programs-services/`, Day Center, Outreach, Employment):** Uses the same alternating twelve-column stage rows on warm stone and teal-bordered paper, with clear drop-in times (such as Tuesdays and Thursdays at 9:00 a.m. for Employment orientation) and zero icon-card grids.
- **Housing (`/programs-services/housing/`):** Continues the Deep Key-Fob Green band with the OneHome coordinated entry requirement up front, followed by each supportive housing community (Cornerstone Residences, Cathedral Square, The Warren Residences, St. Francis Apartments West, and Senior Housing) and case-management support.
- **Volunteer (`/volunteer/`):** Pairs candid volunteer photography with the 18+ direct-contact guideline, three-month commitment, three steps (application, tour and interview, and training), the Volgistics application button, and Sarah Taylor's contact details.
- **Donate (`/donate/financial/`):** Replaces the current two-step detour and AI-generated image with a direct Housing Orange giving band linking straight to eTransfer, highlighting the 25% Colorado Homeless Contribution Tax Credit for gifts of at least $250 per year, plus phone (303-244-0745) and check instructions.
- **In-Kind Donations (`/donate/in-kind/`):** Leads with the back-alley Donation Station drop-off instructions and daily hours, then separates Urgent Needs (men's boxer briefs, men's jeans, and towels at the top) from Ongoing Needs in clean two-column lists.
- **First-Friday Tours (`/events/sfc-tour/`):** Shows the 30-minute tour schedule (first Friday of every month at 9am and 2pm, up to 10 people per group) with direct links to register for either slot and Sarah Taylor's email for groups.

## Photos used

All images are resized WebP copies of St. Francis Center's own photographs from `sites/stfrancis/docs/photos/` (0.70 MB total for all eight photos; no AI-generated images, no stock photos, and no names attached to any person in alt text or captions):

1. `portrait-under-awning.jpg` (`assets/hero-awning-portrait.webp`): Chosen for the hero instead of the obvious full-screen `key-held-up.jpg` move so the homepage leads with a genuine smile directly under the real "St. Francis Center" awning at 2323 Curtis Street, establishing the physical doorway and immediate welcome before moving toward housing.
2. `day-center-computer-help.jpg` (`assets/day-center-support.webp`, Photo by Marc Piscotty / © 2025): Staff and guest working side by side inside the Day Center.
3. `outreach-on-the-street.jpg` (`assets/street-outreach.webp`): Outreach worker in conversation on a downtown Denver sidewalk.
4. `employment-desk.jpg` (`assets/employment-services.webp`, Photo by Marc Piscotty / © 2025): One-on-one employment meeting across a desk.
5. `key-in-door.jpg` (`assets/housing-key-lock.webp`, Photo by Marc Piscotty / © 2025): Hand turning a Colorado-flag apartment key with the green house-shaped St. Francis Center key fob.
6. `success-story-apartment.jpg` (`assets/resident-apartment.webp`): 2025 Impact Report portrait beside David's story (alt text describes the apartment scene without naming the person).
7. `volunteer-message-board.jpg` (`assets/volunteer-board.webp`): Smiling volunteer updating the Day Center message board.
8. `key-held-up.jpg` (`assets/housing-keys-held.webp`, Photo by Marc Piscotty / © 2025): Smiling resident holding up her apartment keys and green house key fob beside the Give a Gift panel.
9. `brand/StFranLogo_bw.png` (`assets/sfc-seal-dark.png`, `assets/sfc-seal-light.png`): Tinted transparent seals in `#014534` and `#FAF8F3`.

## Judgment calls and suggested edits to St. Francis Center's copy

- **Header and dock action labels:** Used `Donate` for the primary solid button in the header and mobile dock for immediate donor recognition, paired with `Get help` as the underlined text link leading straight to today's hours and address, and used gift framing (`Give a gift`) in the main giving panel.
- **Today's hours helper:** A small progressive-enhancement script (`app.js`) formats today's Day Center hours in `America/Denver` time (including the 3rd-Wednesday 12pm closing) over a clear static fallback.
- **Suggested edits for the organization to confirm during a full build:**
  - Fix the typo `"a least $250"` to `"at least $250"` on `/donate/financial/` (corrected here in plain prose).
  - Fix `"tranformation"` to `"transformation"` in the 2025 campaign graphic if that graphic is reused.
  - Reconcile `"four key areas"` on the home page where five areas are listed (avoided saying "four" over five items).
  - Confirm one canonical main phone number (`303-297-1577` from `/who-we-are/contact/` is used here; `/programs-services/day-services/` lists `303.297.1576`) and reconcile Employment Services' displayed number (`303.244-0763`) against its `tel:` link (`303-813-0005`).
  - Reconcile differing unit counts for Cathedral Square (49 vs. 50) and The Warren Residences (50 vs. 49), and differing program-expense shares (86%, 91%, and 82%), none of which are quoted on this homepage.
