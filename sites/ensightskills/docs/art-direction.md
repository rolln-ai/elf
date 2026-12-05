# Art direction: Ensight Skills Center (Elf Days, Day 5)

Dec 5, 2026. Written by the Day 5 builder on Claude Opus 5.5. Inputs: [references](art-direction/references.md), [three concepts and the pick](art-direction/concepts/README.md), Ensight's logo PNG, and Ensight's own photos, words, and figures (see [inventory](inventory.md)).

## 1. The idea: Reading Window

Ensight teaches people with low vision to keep reading, cooking, and getting around. The site should look like it was made by people who do that work. It should be built the way a low-vision clinic sets up a reading desk: plain black and white at full contrast, large type, one bright colour that points the eye, and nothing moving that you did not ask to move.

Two common low-vision aids give the site its graphic language:

- **The typoscope, or reading window.** A matte black card with a window cut in it, which cuts glare around a line of print. Ensight's photos sit in a black frame with a soft-cornered window, and a one-line caption sits on the frame below it.
- **The yellow reading guide.** A yellow strip laid under the line you are reading. It is the underline under the key words of each page's headline. On load it draws once from left to right. With `prefers-reduced-motion` it is simply there.

Both shapes are already in the logo: a black panel with yellow wedges.

## 2. Colour

Sampled from `Ensight-Logo-Solo-Empowering-1.png` (1024×462): black `#080808` (most pixels), yellow `#FCD40C`, and white. The Firecrawl branding pass reported `#F9D30A`, which is the same yellow within rounding. The live site's indigo `#231651` is the WordPress theme header, and `#340CA0` appears in Ensight's 2026 social templates. Neither is in the logo, and the build does not use either. The blue `#275CF6` is a theme button colour and is also dropped.

| Token | Hex | Job | Contrast |
| --- | --- | --- | --- |
| `--ink` | `#0B0B0B` | All text, 3px rules, frames, the Get services button, the dark sections | 19.7:1 on white |
| `--paper` | `#FFFFFF` | Page ground | |
| `--sun` | `#FCD40C` | The logo yellow. Donate button fill, reading-guide strips, hover fill on cards, focus halo, figures on black | 13.7:1 with ink, either way round |
| `--sun-wash` | `#FFF6CC` | One job: the ground of a selected gift amount and of today's row in the hours table | 18.1:1 with ink |
| `--ink-2` | `#3A3A3A` | Captions and source lines only, never body copy | 11.4:1 on white |
| `--stone` | `#F4F1EA` | Ground of alternate sections (the testimonials, the blog list) | 17.5:1 with ink |

Rules:

- Yellow is never text on white (1.4:1) and never a ground for long text. On white it is only a strip, a fill under black text, or a button.
- No gradients. No grain. No shadows. Edges are 3px solid ink.
- Body text is ink on paper or white on ink. No grey body copy anywhere.

Ratio on a typical page: about 70% paper, 20% ink, 6% stone, 4% sun.

## 3. Type

One family with two voices, both by the Braille Institute, both SIL OFL 1.1, both self-hosted.

| Role | Face | Settings |
| --- | --- | --- |
| Display and text | **Atkinson Hyperlegible Next** (variable, 200 to 800) | Headlines 800, letter-spacing −0.02em at display sizes. Body 400 at 20px, 1.55 line height. Buttons and labels 700. |
| Labels, figures, phone numbers, hours | **Atkinson Hyperlegible Mono** (variable, 200 to 800) | Kickers 600 uppercase at 16px with 0.02em tracking. Phone numbers 700. Impact figures 700 at display size. |

Why: Atkinson Hyperlegible was drawn for readers with low vision. It separates the letters people confuse (I, l, 1; O, 0; b, d), and its odd, deliberate shapes give the site a voice. A visitor to an Ensight site is often reading with macular degeneration or glaucoma, so legibility is the point of view here.

Neither face has been used on Days 1 to 4. Neither is on the brief's banned list. The current site's Lato and Work Sans are gone.

Scale (fluid between 390 and 1440):

| Step | Size | Use |
| --- | --- | --- |
| `--fs-hero` | clamp(2.6rem, 5.4vw, 5rem) | Home h1 |
| `--fs-h1` | clamp(2.25rem, 4.2vw, 3.75rem) | Page h1 |
| `--fs-h2` | clamp(1.875rem, 3vw, 2.75rem) | Section heads |
| `--fs-h3` | clamp(1.375rem, 1.8vw, 1.625rem) | Card titles |
| `--fs-body` | 1.25rem (20px), 1.1875rem (19px) under 640px | Body |
| `--fs-small` | 1.0625rem (17px) | Captions, sources. Never smaller. |
| `--fs-figure` | clamp(3rem, 7vw, 6rem) | Impact figures, in Mono |

Line length: 34 to 68 characters for body. Links are underlined (2px, 0.18em offset) everywhere except the nav and buttons.

## 4. Layout

- Max width 1320px, gutters `clamp(16px, 4vw, 48px)`.
- **Header:** white, 3px ink rule under it. Logo left at 168px wide. Nav in the middle: Get services, Programs, Patients and families, About, Blog, Contact. On the right: Volunteer (outline), Get services (ink), and Donate (sun). Under 1100px the nav moves into a menu, and under 640px the header keeps the logo, Donate, and a Menu button.
- **Home hero:** text column (5) and photo column (7). Kicker in Mono ("Colorado low vision specialists · 25 years"), the h1 with a reading-guide strip under "can help.", Ensight's lede, then the three CTAs in one row under the lede (Get services, Volunteer, Donate), then the phone number. On a phone the photo goes first at its full 1800:979 ratio so no face is cut, then the words and buttons.
- **The 1101 sign** (style-board 02): a black panel with "1101" in Mono 700 at display size in yellow, "Oakridge Drive, Suite C, Fort Collins" in white, then the hours and phone. Used on Home (Visit us) and Contact. Greeley and Denver get the same panel at a smaller size.
- **Cards:** a consistent grid (2 columns from 760px, 1 below). Every card is one link: photo or brand tile on top, h3, Ensight's one-line description, and a visible button-styled label ("Learn more about assessments"). 3px ink border, 14px radius. Hover and focus: the card fills sun and the photo frame stays ink. No shadows.
- **Brand tiles:** where a card has no photo, a black tile with the Ensight "i" figure (the person with the yellow arc from the logo) in yellow, drawn as SVG.
- **Impact:** a full-width black section with Ensight's six figures from the last year in yellow Mono, each with its label in white.
- **Video:** Ensight's own "Ensight Skills Center and Curtis Strong Center Video" (YouTube `mnu2FkuPdCU`) gets its own section on Home, in a typoscope frame, loaded only when the play button is pressed (youtube-nocookie).

## 5. Imagery

- Lead photo: Ensight's September 2026 team photo (`2026/09/IMG_1639`), seven staff and supporters outside the Fort Collins office. Nothing is laid over it. Crop: full image on phones, 3:2 (x 160 to 1628) on desktop, which keeps every face.
- Service photos: Ensight's own 2025 program photos (the exam, the phoropter, the white cane, the video magnifier) and 2025 office photos (front desk, video magnifier, handheld device).
- Every photo sits in the typoscope frame, with its caption on the frame. No overlays, gradients, or type on photos.
- Alt text reuses Ensight's own alt text where it exists (their 2025 and 2026 alts are detailed and good).

## 6. Motion

Purposeful and small:

1. The reading-guide strip draws under the headline once, 900ms, after a 300ms delay.
2. Buttons lift 2px on hover. Cards fill yellow on hover and focus.
3. The video loads only on click.

No scroll-tied effects, no parallax, no carousels, no marquees. `prefers-reduced-motion: reduce` turns off 1 and 2.

## 7. Accessibility targets

- WCAG 2.2 AA everywhere and AAA contrast for all text (7:1 or more).
- Focus: 4px ink outline plus an 8px yellow halo, visible on every control.
- Target size 48px minimum for buttons and nav links.
- Zoom to 400% without horizontal scroll. Text spacing overrides do not break layout.
- No accessibility overlay widget. The old site's contrast and text-size widget and its GTranslate flag menu go; the site itself is built to the standard. (Inventory records both.)

## 8. Style board

Borrowed: **02, the name on the building**, as the 1101 sign for Fort Collins. Not borrowed: 01, the grainy brand gradient (Ensight's logo is flat black and yellow, and a gradient would cut contrast).

New entry proposed: **06, the reading window** (see `docs/style-board-entry.md`).
