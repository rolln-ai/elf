# Student Seating (El Sistema Colorado homepage concept)

## The idea

Inspired by the hand-lettered bilingual "Student Seating / Solo estudiantes" chair sign in ESC's recital photos and the brass "Orchestra Seating" placard in their rehearsal room, this concept organizes the homepage like a living concert program and ensemble seating chart where every Denver child ages 3 to 18 has a chair at no cost. It moves from the bright Curtis Park rehearsal room and paper violins of Early Childhood Music to the dark concert stage of Make a Difference, putting bilingual enrollment and December giving one tap away without music-staff or split-hero clichés.

## Typography

- **Display and UI (`Poppins`, weights 600, 700, 800, 900):** Honors the heavy geometric Poppins Black wordmark in ESC's logo. Used for headings, ensemble names, buttons, and key navigation links with tight tracking (`-0.025em`), `overflow-wrap: normal`, and `hyphens: none` so large headings never break inside a word.
- **Body (`Source Sans 3`, weights 400, 500, 600, 700):** Replaces the live site's thin Poppins 300 at 16 px. `Source Sans 3` has wide counters, clear Spanish diacritics (`á, é, í, ó, ú, ñ`), and strong legibility at `18 px` on phones and `20 px` on desktop (`line-height: 1.6`, measure capped at `62ch`).

## Palette, role tokens, and verified WCAG contrast pairs

Every color comes directly from ESC's logo and live site, assigned one clear semantic role so no color competes with another:

| Role token | Hex | Job |
| --- | --- | --- |
| `--bg-paper` | `#FAF8F3` | Primary warm concert-program ground |
| `--bg-indigo` | `#3E4989` | Hero stage band, After School primary actions, and footer |
| `--bg-mint` | `#9FCEC2` | Early Childhood Music community ground |
| `--bg-gold` | `#DFA837` | Hero enrollment button, Student Seating placard, and dark-stage accents |
| `--bg-teal` | `#86BBB3` | Jumpstart ensemble bar and early-level seating bars |
| `--accent-crimson` | `#BF2A3E` | Donation primary CTA (`Donate` and `Give a gift`) and quote accent bar |
| `--bg-stage` | `#131622` | Concert stage ground for Make a Difference (echoing ESC black shirts) |
| `--bg-stage-panel` | `#1C2136` | Giving Circles program panel inside the concert stage section |
| `--ink-dark` | `#12141C` | Primary ink on paper, mint, gold, teal, and white |
| `--ink-muted` | `#333A4D` | Secondary descriptive ink on paper and white |
| `--ink-on-dark` | `#FFFFFF` | Primary ink on indigo, crimson, and concert stage grounds |
| `--ink-on-dark-soft` | `#E6ECF7` | Supporting copy on indigo and concert stage grounds |

Every text and UI contrast pair declared in `styles.css` was calculated programmatically and passes WCAG AA (4.5:1+); gold, teal, and mint never carry white text, and gold never sits as text on indigo:

| Pair (background / foreground) | Hex values | Ratio | Result |
| --- | --- | --- | --- |
| Indigo / White | `#3E4989` / `#FFFFFF` | 8.34:1 | Pass AAA |
| Indigo / Soft White | `#3E4989` / `#E6ECF7` | 7.03:1 | Pass AAA |
| Crimson / White | `#BF2A3E` / `#FFFFFF` | 5.81:1 | Pass AA |
| Crimson Hover / White | `#9E1F31` / `#FFFFFF` | 7.79:1 | Pass AAA |
| Gold / Concert Ink | `#DFA837` / `#12141C` | 8.57:1 | Pass AAA |
| Teal / Concert Ink | `#86BBB3` / `#12141C` | 8.55:1 | Pass AAA |
| Mint / Concert Ink | `#9FCEC2` / `#12141C` | 10.57:1 | Pass AAA |
| Mint / Indigo | `#9FCEC2` / `#3E4989` | 4.80:1 | Pass AA |
| Paper / Concert Ink | `#FAF8F3` / `#12141C` | 17.32:1 | Pass AAA |
| Paper / Muted Ink | `#FAF8F3` / `#333A4D` | 10.68:1 | Pass AAA |
| Paper / Indigo | `#FAF8F3` / `#3E4989` | 7.85:1 | Pass AAA |
| Paper / Crimson hover | `#FAF8F3` / `#BF2A3E` | 5.47:1 | Pass AA |
| Concert Stage / White | `#131622` / `#FFFFFF` | 18.02:1 | Pass AAA |
| Concert Stage / Soft White | `#131622` / `#E6ECF7` | 15.19:1 | Pass AAA |
| Concert Stage / Gold | `#131622` / `#DFA837` | 8.40:1 | Pass AAA |
| Stage Panel / White | `#1C2136` / `#FFFFFF` | 15.91:1 | Pass AAA |
| Stage Panel / Gold heading | `#1C2136` / `#DFA837` | 7.42:1 | Pass AAA |
| Stage Panel / Soft White | `#1C2136` / `#E6ECF7` | 13.41:1 | Pass AAA |
| White seating row / Indigo name | `#FFFFFF` / `#3E4989` | 8.34:1 | Pass AAA |
| White seating row / Concert Ink | `#FFFFFF` / `#12141C` | 18.38:1 | Pass AAA |

## Layout and grid

- **One shared container and 12-column grid:** Every section from header to footer uses `.container` (`max-width: 1320px`) and `.grid-12`, verified in Playwright to align to the exact same left and right edges at `1440 px` (`60` / `1380`), `1024 px` (`48` / `976`), `768 px` (`32` / `736`), and `390 px` (`20` / `370`), with `scrollWidth === innerWidth` at every width.
- **Mobile-first hero hierarchy:** On phones (`< 900 px`), the hero displays the full-width photograph of young cellists first with zero text over faces, followed immediately by the solid Indigo copy block containing the `h1`, Gold `Interest Form (English)` button, and underlined Spanish `Formulario de interés (en español)` link inside the first `390×844` screen. On desktop (`>= 900 px`), the Indigo headline and enrollment controls sit cleanly above the full 12-column rounded photograph, fitting inside `1440×900`.
- **Header action choice:** `Donate` is the solid Crimson button in the sticky header because it is December and year-end donors need one-tap giving from any scroll position, while `Enroll` sits beside it as a bold Indigo underlined link (48 px+ tap target) and the Hero immediately gives families the primary Gold `Interest Form (English)` button and Spanish link.
- **No card grids or lonely headings:** The Ensemble Classes progression is a single shared 12-column horizontal seating ledger with a docked Teal Jumpstart bar; Early Childhood Music respects the native 3:4 portrait aspect ratio of its photo without stretching; the parent quote stands alone with no photo beside it; and the Giving Circles sit inside a compact concert-program panel sized to its content.
- **Word count and tap targets:** Visible main-page copy is `437` words, every primary button and navigation link meets or exceeds `48 px` height, and `app.js` hides dated events automatically after their expiration date (`[hidden] { display: none !important; }`), verified with the browser clock moved forward to `2027-09-01`.

## Motion

Two purposeful CSS-only scroll-driven animations, gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with `animation-timeline` and `animation-range` declared in separate rules after the `animation` shorthand and `overflow: clip` (never `overflow: hidden`) on every ancestor:

1. **Ensemble seating bars (`.seating-bar-fill`):** Each ensemble's proportional seating bar expands from the left column line (`scaleX(0.16)` to `scaleX(1)`) as its riser row enters view, evoking chairs filling across the orchestra stage. Text never moves.
2. **Concert stage curtain (`.stage-reveal`):** The dark-stage violinists photo in Make a Difference widens smoothly into its full 12-column frame (`clip-path: inset(0 5.5% 0 5.5% round 24px)` to `inset(0 0% 0 0% round 24px)`) as the viewer reaches the concert stage section.

With `prefers-reduced-motion: reduce` (or browsers without `animation-timeline: view()`), both elements render immediately at their final full width with zero motion and zero blank space.

## How this system extends to inner pages

- **After School Music and the ensembles (`/after-school-music`):** Opens with the Indigo proscenium banner and bilingual English and Spanish interest form actions, expands each Ensemble Classes seating row into full schedule and repertoire details, adds the Accelerando bi-weekly masterclass and private lessons section (noting parent attendance and Think 360 Arts for Learning support), and sets the ESC Cellist and ESC Parent quotes standalone.
- **Early Childhood Music and partner preschools (`/early-childhood-music`, `/partner-preschools`):** Uses the Mint ground with portrait classroom photography, splits Neighborhood ECE Music Classes and the Preschool Partner Program into clear parallel tracks with registration and preschool partner forms, includes the 2024-2025 family survey findings in readable prose (no stat strips), and lists the named partner preschools (Family Star Montessori, Inner City School, Kids 4 Real, and Open Door Learning Center) with Katie Burns's direct contact.
- **Summer Programs (`/summer-programs`):** Pairs `summer-festival-group-photo.jpg` and `afterschool-outdoor-rehearsal.jpg` with the dated schedule rows for International Summer Strings Festival (July 12-17, 2027) and Summer Strings Club (August 9-13, 2027), hiding dates automatically after they pass.
- **Calendar (`/concerts-events`):** Uses the 12-column ruled event list with automatic date expiration, deduplicating the ~30 near-identical Squarespace ECE class entries into one clear weekly family-class schedule plus upcoming concerts and breaks, and linking the Zeffy newsletter signup.
- **Donate and the giving circles (`/give`, linking to Zeffy):** Uses the Concert Stage dark ground with the full Giving Circles table (Supporters through Maestro Circle), Executive Director Levels (Sostenuto, Maestoso, Bravo), Legacy Society planned giving, and sponsorship options, keeping one unified Zeffy annual-giving destination and retiring the stale Colorado Gives Day pop-up.
- **Instrument donation (`/donate`):** Reuses the Warm Paper + Gold placard layout for "The Gift of Music," stating clearly that ESC accepts violins, violas, cellos, and double basses in good or excellent working condition, paired with `cellos-resting-on-floor.jpg` and the intake form.
- **Volunteer (`/volunteer`):** Leads with "You don't have to be musical!", `volunteers-outside-music-center.jpg`, the four core volunteer roles, background check requirement, volunteer packet download, and application form.
- **Work with us and Faculty (`/work-with-us`, `/faculty`):** Features `conductor-teaching-artist.jpg` and `team-in-front-of-mural.jpg`, open positions with Program Director Johnny Szumski's contact (`jszumski@elsistemacolorado.org`), and full visible faculty bios (including Venezuelan El Sistema-trained conductor Nixon Garcia and Katie Burns) without hidden accordions.
- **Staff and Board (`/staff`, `/board`, `/board-application`):** Displays open, scannable bios for Executive Director Ingrid Larragoity-Martin (clean typographic treatment until a headshot is supplied), Johnny Szumski, Katie Burns, and Beatriz Martinez, plus board roster, board commitment PDF, and board application.
- **Partners (`/partners`, replacing `/new-page`):** Static alphabetical index of current mentoring partners (Metro State University, University of Colorado Boulder, Denver Philharmonic Orchestra, Colorado Symphony Orchestra, Bravo! Vail, Northern Colorado Concert Band, Sphere Ensemble, and Rossini Club) and past partners including Yo-Yo Ma and Museo de las Américas, with no scrolling logo marquee.
- **Stories (`/testimonials`):** Keeps Luna and Anthony's black-and-white portraits strictly paired only with their own quotes as published on `/testimonials`, links the Red Rocks film with Yo-Yo Ma (`youtube.com/watch?v=mVbZEMt3NfM`), and surfaces the FY26 Annual Report.
- **Contact (`/contact-esc`, consolidating `/contact-us`):** One clean Contact page on Warm Paper with 2980 Curtis Street, office hours, clickable `tel:` links for Program and Development inquiries, `info@elsistemacolorado.org`, and the inquiry form.

## Photos used

All files were resized and compressed from `sites/elsistema/docs/photos/` into `assets/` (`971 KB` total):

- `assets/logo.png` (from `brand/ElSistemaCOSiteLogo.png`, 480×300): Transparent ESC wordmark and striped mountain violin logo.
- `assets/hero-cellos.webp` (from `afterschool-violins-and-cellos.jpg`, 1800×1200): Hero rehearsal photo of four young cellists playing together at the music center.
- `assets/concert-hall.webp` (from `concert-hall-wide.jpg`, 1800×773): Panoramic concert stage photo of the full youth orchestra in front of acoustic wood panels.
- `assets/early-childhood-paper-violin.webp` (from `girl-paper-violin-delighted.jpg`, 1200×1600): Portrait of a delighted preschooler playing a volunteer-crafted paper violin.
- `assets/volunteers-curtis-park.webp` (from `volunteers-outside-music-center.jpg`, 1400×1050): Volunteers smiling on the steps of 2980 Curtis Street beside the "Music Without Barriers!" banner.
- `assets/spring-concert-stage.webp` (from `spring-concert-violins.jpg`, 1800×1200): Young violinists in concert black with bows raised on a dark stage for the Make a Difference section.

No children are named on the homepage, no text is placed over faces, and the ESC Parent quote is set completely alone without a photo beside it.

## Judgment calls and suggested edits for El Sistema Colorado

1. **Spanish interest form URL (`/edit` link):** The live site links the Spanish "Formulario de interés" button to `.../edit?ts=646d0e23` instead of a public `/viewform` URL, which can prompt Spanish-speaking parents to request edit access. This prototype preserves the live link as instructed; ESC should publish the matching `/viewform` link right away.
2. **Stale Colorado Gives Day pop-up and three donate links:** The prototype removes the expired Dec 8 Colorado Gives Day pop-up and standardizes financial giving on the Zeffy annual-giving form (`annual-giving-campaign-14`), while clearly labeling `/donate` as "Donate an instrument" so money donors and instrument donors never cross paths.
3. **Suggested copy and URL cleanups for ESC to review:**
   - Replace left-over slugs `/new-page`, `/new-page-1`, and `/teachers-1` with readable paths (`/partners`, `/partner-preschools`, `/faculty`) using 301 redirects, and unpublish template placeholders `/ta-calendar` and `/esc-board-portal-copy`.
   - Fix minor typos on the live site: `"postions"` on the home page ("Work With Us"), `"once-in-a-life"` in the ESC Parent quote (kept verbatim here), and standardize `"after school"` vs. `"afterschool"`.
   - Add a headshot for Executive Director Ingrid Larragoity-Martin on `/staff` and expand collapsed bios by default.
