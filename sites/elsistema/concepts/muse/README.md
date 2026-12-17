# Marked With Tape: a homepage concept for El Sistema Colorado

## The idea

In ESC's own photo of cellos resting on the floor before a recital, and again in the overhead rehearsal photo, the room is set before the children arrive: chairs in rows, stands up, and small marks on the floor showing where each chair goes. This concept takes that mark as its whole system, because a marked place is the clearest promise ESC makes to a Denver parent: a seat, an instrument, and a teacher are already waiting for your child, and the program is completely free. Every block on the page opens with a short strip of color stuck down at its head like floor tape, in the logo stripe order of indigo, teal, gold, and crimson, and the same tape closes the loop in the early childhood block, where the paper violins that volunteers craft are literally held together with black tape.

## Type

Poppins only, loaded from Google Fonts in weights 400, 600, 800, and 900. The wordmark is already a Poppins pairing, black weight over light weight, so the page builds its whole hierarchy from weight alone: headings at 800, buttons and links at 600, and body text at 400, because the live site's weight 300 body text is too thin to read. Body text is 19 px on desktop and 18 px on phones, with a 1.65 line height and a measure of about 38 em. No second face is introduced, because the black ESC T-shirts in the photos show the wordmark doing that work already.

## Palette

Role tokens, one color per job, all sampled from the logo and the live site:

- `--indigo` `#3E4989`: the enroll color. Hero ground, primary buttons for programs, and links on light grounds.
- `--crimson` `#BF2A3E`: the donate color, and nothing else. Header button, phone dock button, and the Make a Difference ground.
- `--gold` `#DFA837`: warm fills with dark text. The hero interest form button, the quote ground, and the donate section button.
- `--teal` `#86BBB3`: the volunteer ground, with dark text.
- `--mint` `#9FCEC2`: the afterschool program ground, with dark text.
- `--ink` `#171713` and `--paper` `#FFFBF2`: body text and page ground. Paper is a warm off-white taken from the cardboard of the paper violins.
- `--black` `#111110`: the concerts ground and the footer, because the concert photos are already black stage and concert dress.

Contrast pairs actually used, computed with a WCAG luminance script:

| Pair | Ratio | Use |
| --- | --- | --- |
| White on indigo | 8.34:1 | Hero text, indigo buttons |
| White on crimson | 5.81:1 | Donate buttons, donate section text |
| Ink on gold | 8.38:1 | Gold buttons, quote text |
| Ink on mint | 10.34:1 | Afterschool section text |
| Ink on teal | 8.36:1 | Volunteer section text |
| Ink on paper | 17.40:1 | Body text |
| Indigo on paper | 8.07:1 | Links on light grounds |
| Indigo on mint | 4.80:1 | Spanish form and phone links in the afterschool block |
| White on black | 18.89:1 | Concerts section, footer |
| Gold on indigo | 3.89:1 | Focus outline on dark grounds (UI only) |
| Gold on black | 8.81:1 | Focus outline on black grounds (UI only) |

Indigo on teal is 3.88:1, so it is never used for text; the indigo tape strip on the teal volunteer ground is decorative and marked `aria-hidden`. Gold on crimson is 2.71:1, so focus outlines in the crimson band are white instead, and the gold donate button there carries a white inset edge.

## Layout and grid

One container (1240 px maximum, fluid side padding) and one 12 column grid carry every section, so text, photos, and color bands share the same column lines at 1440, 1024, 768, and 390. Program blocks pair a six column text measure with a six column photo. The portrait paper violin photo keeps its 3:4 shape in five columns beside the early childhood text, because stretching a portrait across the page would crop the child. The overhead rehearsal photo runs the full container width between blocks at a 21:10 crop, with its caption below it and never over a face. Color bands are full bleed, but their content stays on the container grid. On phones the grid becomes one column, the hero photo comes first, and the copy follows on solid indigo. Section spacing is a single clamp from 64 to 116 px, at the hero's scale, all the way down.

The header holds the logo, four section links, an Enroll text link, and one solid crimson Donate button. Donate is the solid button because it is December and the header is the one element visible on every screen without scrolling, which makes it the donor shortcut. The parent task is served at the same time: the hero button is the interest form in English, the Spanish form is a text link directly under it, and on phones a slim dock at the bottom holds Enroll beside the same crimson Donate button, so sign up and give are each one tap away at any scroll position.

## Motion

Two scroll driven motions, both CSS only, both gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with `animation-timeline` set in its own higher specificity declaration after the shorthand. First, each tape strip sticks down from left to right (`scaleX` on a `view()` entry range) as its block enters, which is the concept in motion: the place gets marked as you arrive at it. Second, each photo settles from a 1.045 scale to rest as it enters, the way a section settles into its chairs. No text ever moves. With reduced motion, or in a browser without scroll driven animations, the page is complete and static, with every tape strip already stuck down. Ancestors of `view()` animations use `overflow: clip`, never `overflow: hidden`.

## Inner pages

- **After School Music and the ensembles:** one page per ensemble on the mint ground, each opening with its tape strip in the next logo color, its grade range and meeting pattern in plain sentences, and the interest form buttons in English and Spanish closing the page. Accelerando gets its own block with the parent masterclass facts.
- **Early Childhood Music and partner preschools:** the paper violin portrait treatment, family class registration first, then the preschool partner form, the four named partner preschools, and the volunteer paper violin work tied back to Volunteering.
- **Summer Programs:** the outdoor rehearsal and festival group photos at full container width, with the festival and club dates using the same `data-hide-after` script so past dates remove themselves.
- **Calendar:** the black concerts ground, one list in date order, each row hiding itself after its date, and the newsletter link at the end.
- **Donate and the giving circles:** the crimson ground, the full circle list including Sostenuto, Maestoso, and Bravo, monthly giving stated as a plain choice, and one gold button to the annual giving form.
- **Instrument donation:** the cellos resting photo, the good or excellent condition requirement in the first sentence, and the form.
- **Volunteer:** the teal ground, the task list as ruled rows, the background check line before the form, and the group photo outside 2980 Curtis Street.
- **Work with us and Faculty:** teaching artist photos in the six column photo slot, job facts in the text measure, and faculty names with their own headshots only.
- **Staff and Board:** staff named with their own black and white headshots on the paper ground, board application linked as a text link under one indigo button to Contact.
- **Partners:** partner names as a plain alphabetical text list, never a logo wall, with the mentoring partnership sentence as the lede.
- **Stories:** each quote set alone on gold or paper with its attribution, and the two named testimonial photos kept with their own quotes exactly as the live site pairs them, or not used.
- **Contact:** address, both phone numbers as `tel:` links, office hours, and the early childhood and jobs email addresses in the text measure, with the music center exterior photo beside them.

## Photos used

All from `sites/elsistema/docs/photos/`, copied into `assets/` as WebP at quality 78 (folder total 1.3 MB):

- `afterschool-violins-and-cellos.jpg` to `hero-cellos.webp` (1800 px wide): the hero, cropped 4:5 on desktop and 4:3 on phones toward the center cellists.
- `students-esc-shirts-group.jpg` to `group-shirts.webp`: What We Do, the smiling faces that answer the headline.
- `orchestra-rehearsal-overhead.jpg` to `rehearsal-overhead.webp`: the full width band, captioned for the tape marks.
- `cello-lesson-group.jpg` to `cello-lesson.webp`: The Afterschool Music Program.
- `girl-paper-violin-delighted.jpg` to `paper-violin.webp`: Early Childhood Music, at its real portrait size.
- `spring-concert-violins.jpg` to `spring-concert.webp`: Concerts.
- `cellos-resting-on-floor.jpg` to `cellos-resting.webp`: Make a Difference, the still life that started the concept.
- `volunteers-outside-music-center.jpg` to `volunteers.webp`: Volunteering.
- `brand/ElSistemaCOSiteLogo.png` to `logo.png`: trimmed and resized for the header.

No child is named anywhere on the page, no text sits over a face at any width, and the one quote (ESC Parent) is set alone on gold with no photo beside it, because no photo of the speaker exists.

## Judgment calls and suggested edits

Judgment calls made without asking, because nobody was awake:

- The headline is the brief's recommended sentence, used whole. It is long, so the hero gives it six columns and a 3 rem ceiling rather than cutting the org's words.
- The partner names list was cut from the home page to hold the word count down; Community Partners and Partner Preschools are linked from the footer, and the names belong on the Partners inner page. A script counts 569 visible words including the page title, header, footer, and phone dock.
- The Executive Director giving levels (Sostenuto, Maestoso, and Bravo) sit on the Donate inner page plan rather than the home page, so the six circles a December donor is most likely to pick stay readable on a phone.
- The two February and May 2027 dates are shown with a `data-hide-after` attribute and a small script that hides each row after its day passes.
- The Spanish interest form is linked as given in the brief, and flagged below.

Suggested edits for ESC to decide:

- The Spanish interest form link ends in `/edit`, which can open the form editor or a permissions page instead of the form. A public `viewform` link would serve Spanish speaking parents better.
- The home page headline could say what ESC does in its first line, as the meta description already does, with "We are music without barriers!" as the second line.
- The three donate destinations (header organization page, annual giving form, and Colorado Gives) could settle on the annual giving form everywhere outside the Colorado Gives season.
- Body text at Poppins weight 400 or above, at 18 px or more, would fix the live site's hardest readability problem.
- The Colorado Gives Day pop-up is stale after December 8 and covers the phone first screen.
- Pages at `/new-page`, `/new-page-1`, and `/teachers-1` could move to names a parent can guess, with redirects kept.

## Checks run

- Playwright probe at 1440, 1024, 768, and 390: `document.documentElement.scrollWidth <= innerWidth` true at all four widths, one `h1`, and alt text present on every image.
- Keyboard: first Tab reaches the skip link, and focus outlines are 3 px with per band colors that pass 3:1 against their grounds.
- Date hiding: a hidden event row computes to `display: none`, and the script compares against end of day on the event date.
- Screenshots in `screens/` were made with `screens/shoot.mjs` from the repo root; full page frames use reduced motion after a top to bottom scroll so lazy images load.

