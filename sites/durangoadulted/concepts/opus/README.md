# Open Arms (concept `opus`, Claude Opus 5.5)

The Center's logo is three figures whose arms open upward like the pages of a book, and this page rebuilds those figures from the Center's own people: three real students make the logo in the first screen, then the page zooms in on one figure at a time (orange for the diploma, teal for English, and lime for the tutors beside them). As each big figure scrolls into view, its two-page arms swing up from flat to open, the one motion on the page.

## Why this idea, and why it isn't the obvious one

The obvious school moves (ruled notebook paper, chalkboards, a numbered path to the diploma, a progress bar, tossed mortarboards, and spelling-bee tiles) are all off the page. The idea comes from the org's own mark, not from school clichés. The arms are traced from the logo PNG, two layered pages per side with a gap at the spine, so the motion is the logo doing what it already looks like it does: opening a book, or opening its arms. The round heads become round photos of real students, so "lead with people" and the brand are the same gesture. It is not Day 11's doors (nothing swings open to reveal anything; the arms rise beneath a photo that is always visible), and it is not Day 12's shaped split hero: the first screen is three equal figures in a row, the way the logo reads.

## Type

- **Display: Alegreya Sans** (ExtraBold 800, Black 900, ExtraBold Italic). A humanist sans with calligraphic roots, the nearest free relative of the logo's warm humanist wordmark. Its italic stands in for the logo's orange italic tagline ("A Caring Learning Community"), which the hero sets under the three figures, the way the logo does.
- **Body: Andika** (400, 700, 400 italic) by SIL International, a sans designed for literacy and beginning readers: single-story *a* and *g*, a tailed *l*, and letters that are hard to confuse with each other. It suits adults reading in a second language and adults coming back to reading. Body is 20 px on desktop and about 18.4 px on phones, line height 1.6, measure about 60 to 65 characters.
- Both fonts are self-hosted in `fonts/` (latin subsets from Google Fonts, about 90 KB total), so the page works offline and loads nothing from outside.

## Palette (role tokens: one color, one job)

| Token | Value | Job |
| --- | --- | --- |
| `--ink` | plum `#4A2048` (brand) | All text on paper; ground of the "Stop on by!" block and the footer |
| `--paper` | `#FFF8EF` | Page ground; text on plum |
| `--action` | orange `#EE7C29` (brand) | Button fill, always with plum text |
| `--link` | `#006A80` (brand teal, deepened) | Text links and focus rings on paper |
| `--link-on-ink` | lime `#A0CE4E` (brand) | Phone numbers, links, and focus on plum |
| `--tag` | `#6B7322` (brand olive, deepened) | The italic tagline only |
| `--mark-o`, `--mark-t`, `--mark-l` | `#EE7C29`, `#00819C`, `#A9B734` (logo) | The three figures' arms and the header mark. Never text. |

The Donate block uses an orange ground with plum text, and its one button flips to plum with paper text, so the button still reads as the solid action there.

Text pairs the CSS uses, checked in the browser on every rendered text node at 1440 and 390:

| Pair | Ratio | Used for |
| --- | --- | --- |
| plum on paper | 12.52:1 | Headings and body |
| paper on plum | 12.52:1 | Visit block, footer |
| deep teal `#006A80` on paper | 5.91:1 | Text links |
| plum on orange | 4.74:1 | Every orange button, the Donate block's text and links |
| lime on plum | 7.18:1 | Phone numbers on plum |
| deep olive `#6B7322` on paper | 4.86:1 | The tagline (also large text) |
| paper on plum (button) | 12.52:1 | Donate button on orange |

Brand teal `#00819C` on paper is only 4.31:1, so it is never used for text; it carries the teal arms and the big quote mark. White never sits on orange, lime, or olive. Focus is a 3 px outline in deep teal on paper and lime on plum. A `forced-colors` block puts borders back on buttons and photos.

## Layout and grid

One container (`min(100% - 2 × margin, 1312px)`, margin 64 px at 1440) and one 12-column grid with a 32 px gutter for every section; the phone uses the same container on 4 columns. A browser check confirmed every `.wrap` starts at the same x at each width (64 at 1440, 57 at 1280, 46 at 1024, 34 at 768, 20 at 390).

- **Hero:** the headline on columns 1 to 8, the lede, Register button, and phone number on 9 to 12 aligned to its baseline, then the three figures across all 12 columns, then the tagline. On phones the figures come first (the middle one larger), then the tagline, then the headline and copy on the paper ground, so no text touches a photo.
- **Three figure blocks:** the figure on 6 columns, the copy on 5 (or mirrored). The diploma block adds a full-width photo band with the org's own line, "Over 900 GED graduates have met or exceeded their educational and personal goals," as a caption, not a stat strip.
- **Stop on by!:** plum, intro and button on columns 1 to 5, the two towns on 7 to 12 with their phone numbers set in 4 rem display type.
- **Story:** a photo on 5 columns, one real quote on 6.
- **Give:** orange, photo on 7 columns, the copy on 5, the photo stretching to the copy's height so nothing is half empty.
- Section spacing is up to 168 px, section heads up to 3.6 rem (6.5 rem for "Stop on by!"), so the page below the fold holds the first screen's scale.

Headings use `text-wrap: balance` and `overflow-wrap: normal`; "one-on-one" is held together with `white-space: nowrap`.

## Motion

- **The arms open (scroll-driven, CSS only).** Each big figure has a `view-timeline`; its left and right arms rotate from flat (±36°) to the logo's open position between `entry 15%` and `cover 50%`, pivoting at the spine. Only the arms move: no photo, heading, or paragraph ever moves. The timeline is set in its own declaration after the `animation` shorthand, under `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. No ancestor uses `overflow: hidden` (the body uses `overflow-x: clip`). I sampled the computed transform while scrolling: the left arm goes from `rotate(-36deg)` to `none` across the range.
- **The hero's figures open once on load** (1.1 s, staggered 0.15 s), behind `prefers-reduced-motion: no-preference`, so the first screen settles into the logo.
- **Reduced motion or no support:** every arm is drawn open and still. That is the logo, so the static page is complete.

## Top actions

- **Register is the solid button** (header, hero, and every program block), because the people this page is for first are adults who want a diploma or English, and registration is the step they can't skip. **Donate** is a text link beside it in the header and the phone dock, and it gets its own solid button in the Give block.
- The phone number sits next to Register in the header and hero, and below 1024 px a slim dock holds one solid button, "Register for classes / Call 970-385-4354," which dials Durango, plus the Donate link. It dials because registration is in person or by phone, and both JotForms on `/register/` are dead.
- **Volunteer** is the third figure, the fourth block on the page, and in the header nav.
- **En español** sits in the header at every width (`lang="es"`), and the English and visit blocks each carry one line from the org's Spanish page.

## Words

About 385 visible words at 1440, counting header and footer (checked in the browser). Every sentence is the org's, cut but not reworded, except short labels (buttons, nav, "Free classes for adults in Durango and Cortez," and the footer's "A caring learning community, founded in 1987"), which restate facts from the brief. Spanish lines are from `/esl-programa-espanol-durango/`.

## Inner pages

Every inner page opens with one figure in its program color, a short headline in the org's words, and one solid button, then follows the same 12-column grid and type scale as the home page.

- **Register:** the "Stop on by!" block at full size: both towns with big tap-to-call numbers, the Durango directions ("across from the Durango Transit Center and next to Albertsons"), what happens at the visit (an orientation and two assessments, math and reading), and childcare. No dead JotForm links; a working request form only once the org picks one.
- **GED/HSE (orange):** who can enroll, the four tests as a plain list with their own headings, class times for each town in a simple table, fees with the org's corrected total, and scholarships.
- **ESL (teal) and the Spanish page:** levels (ESL 1 and ESL 2), times labeled the org's bilingual way ("Tuesday/Martes"), tutoring, and citizenship. The Spanish page mirrors the English one with the org's own Spanish text, linked both ways.
- **BOOST and Community Education:** the lime and olive figures, with the career advisor's role, the ECE scholarship, and the current class list.
- **Volunteer (lime):** what tutors do, training and support, who to email (Libby Baumchen), and Jacob Coellen's quote with his own photo with Tim Miller.
- **Donate:** the org's own "How Your Support Helps" list as a stacked set of amounts and outcomes (not a stat strip), one donate tool, Colorado Gives, sponsors, and Spellebration.
- **Stories:** the blog as a list of story titles with one real photo each; each story page keeps the org's long-form voice at the 20 px body size.
- **About and Staff:** Helen James and 1987, the mission, the four values, and the 2025 staff photo, then names and roles.
- **Contact:** Durango and Cortez side by side, once the Cortez address is confirmed.

## Photos used

All from `docs/photos/`, resized and saved as WebP in `assets/` (about 1.4 MB in all):

- Hero figures: `esl-students-outdoors-cheering.jpg` (orange), `graduate-in-cap-with-tutor.jpg` (teal, the largest figure on phones), and `taqueria-food-truck-owners.jpg` (lime), each cropped square.
- Diploma: `graduate-trevor-diploma.jpg` (square crop, unnamed) and `graduates-2024-blue-gowns-line.jpg` (band).
- English: `esl-students-writing-at-table.jpg`.
- Tutors: `tutor-and-student-at-laptop.jpg`.
- Story: `graduate-with-durango-silverton-train.jpg`, named because Pamela Fortune's own quote from her own story sits beside it.
- Give: `graduation-ceremony-speaker-2018.jpg` (graduates with their children, beside the childcare line).

No stock, no unverified photo, and no jail-classroom photos. Nobody else is named, and no text sits on any photo at any width.

## Judgment calls

- **Headline:** "Earn your diploma. Improve your English." is cut from the home page's first two lines, "Study for the GED exam to earn your diploma" and "Improve your English language skills with our caring teachers." Those full lines then head the two program blocks.
- **Hero heads vs. program colors:** the hero follows the logo's color order (orange, teal, lime) and puts the graduate with her tutor in the middle so phones show the two clearest faces largest. The program colors (orange diploma, teal English, lime tutors) start with the blocks below.
- **The logo mark** in the header and the arms are SVG redrawn from `layerslider_Edu-FullWidth-Slider_DAEC-logoNEW1.png`, keeping its shapes and colors. The wordmark is set in Alegreya Sans rather than traced.
- **Class days:** the org joins "Tuesday/Martes" and "Thursday/Jueves" with a spaced en dash; the page shows "Tuesday/Martes to Thursday/Jueves" to keep that dash out.
- **Childcare:** "We provide on-site childcare for our students while they attend classes" (from `/our-mission/`) is used in the visit block. The Spanish page's Monday to Thursday days are not shown.
- **Cortez** gets its phone number and "by appointment only," not a street address (see below).
- **Donate** links to `/donate-now/` only.

## Suggested edits for the org

- The home page mission ("...is a caring learning community, fills educational gaps...") should match `/our-mission/`.
- "Earn your high equivalency diploma" on `/ged-preparation-durango/` should read "high school equivalency."
- Four GED exams at $43.50 each total $174, not "$150.00."
- Two Cortez addresses (10 West Main Street, Suite 110, and 640 East Second Street).
- ESL days: Tuesday to Thursday in English, Monday to Thursday in Spanish.
- "Over the past 36 years" on `/our-mission/`, and "Pierson Vue" on `/contact/`.
- The home page's "Click Here to Register!" links to the Spellebration team form, not class registration.
- The Gravity Forms tip still showing on `/donation-form/`.
- Both registration request JotForms say "Form is missing."
