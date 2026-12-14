# Tuesday/Martes

Concept `fable` (Claude Fable 5.2) for the Durango Adult Education Center, Elf Days Day 14.

## The idea

The center already writes in pairs joined by a slash: "Tuesday/Martes", "Durango/Cortez", "GED/HSE", "DAEC/CAEC", and the "ship/chip" and "dish/ditch" pronunciation pairs on its English whiteboard. Its photos are pairs too, almost every one a student and the tutor, teacher, or classmate beside them, so this page is built entirely from pairs joined by one orange slash at one angle: diploma/English, English/Español, student/tutor, day/evening, Durango/Cortez.

The slash does the explaining. A visitor sees two photos, two colors, and two short lines, "Earn your diploma" and "Improve your English", and knows in one look that this place does two things and that a person will be next to them for both.

Why this is not one of the obvious school ideas: there is no notebook paper, chalk, handwriting font, numbered path, progress bar, or letter tile here. The slash comes from the center's own punctuation, and it also fixes a real problem: the current site never says plainly that there are two free programs.

## Type

- **Display: Alegreya Sans Black, ExtraBold, and Medium Italic.** The logo wordmark is a warm humanist sans with a calligraphic italic tagline ("A Caring Learning Community"). Alegreya Sans has the same pen-drawn warmth at heavy weights, and its italic stands in for the tagline's: it sets the two student quotes, "Stop on by!", and the mission line. It is the opposite of a hairline editorial face.
- **Body: Atkinson Hyperlegible Next.** The Braille Institute drew it so letters that look alike are easy to tell apart (I, l, and 1; O and 0). That matters to people reading in a second language and to people reading on an old phone. Its zero carries a slash for that reason. Addresses, hours, and phone numbers that sit in display type use Alegreya's plain zero.
- Body text is 20 px on desktop and 18 px on phones with a 1.55 line height. The only smaller text on a phone is the header (the wordmark at 15 px and two bold links at 17 px). Every tap target is at least 48 px tall.
- Both families are self-hosted in `fonts/` (SIL Open Font License), Latin subset.

## Palette

The center's own colors, each with one job.

| Token | Color | Job |
| --- | --- | --- |
| `--ink` | plum `#4A2048` | text on light grounds, the left-hand ground of a color pair, the solid button |
| `--paper` | `#FFF9F1` | page ground |
| `--white` | `#FFFFFF` | text on plum and teal, the light button on dark grounds |
| `--second` | teal `#00819C` | the right-hand ground of a color pair (English, Cortez, Donate) |
| `--ask` | lime `#A0CE4E` | the ground of the volunteer ask |
| `--slash` | orange `#EE7C29` | the slash, and nothing else |
| `--slash-ink` | `#B84F00` | the slash glyph inside text on paper (a darker cut of the brand orange, for contrast) |

Olive `#8C952D` and logo lime `#A9B734` appear only in the logo mark.

Text and UI pairs in use, checked in the browser at 1440 and 390:

| Pair | Ratio | Where |
| --- | --- | --- |
| plum on paper | 12.61 | body text, headings, header, index |
| white on plum | 13.20 | hero left, week, Durango, footer, solid button |
| plum on white | 13.20 | light button |
| white on teal | 4.55 | hero right, Cortez, Donate (20 px and up, and bold where it is body size) |
| plum on lime | 7.18 | volunteer text |
| orange on plum | 4.74 | slash glyphs in "Tuesday/Martes" and the class times |
| `--slash-ink` on paper | 4.83 | slash glyphs in the program index |

Orange never carries text and never sits under text. Where the slash is a bar next to teal or lime it is decoration: each side of the pair reads without it. Focus rings are 3 px, plum on light grounds and white on dark ones. Forced-colors mode gives buttons a border and paints the slash in the system highlight color.

## Layout and grid

- One container (`--cw`, at most 1320 px, 60 px side padding at 1440, 36 px below 1100, 18 px on phones) and one 12-column grid with a 24 px gutter (16, then 12). Every section uses it, either through `.wrap` or through the same custom properties (`--edge`, `--step`), so full-width bands line up with contained sections.
- **Every slash stands on a column line.** Hero: between columns 6 and 7. Volunteer: 7 and 8. Durango/Cortez: 8 and 9. Donate: 6 and 7. Stories: 4 and 5, then mirrored at 8 and 9. The text beside a slash always starts exactly on its column line, and the slash leans away from the text, over the photo.
- One angle everywhere: 14 degrees, the lean of the typeface's own slash. Buttons lean the same way.
- Photos and color grounds meet under the slash, so there is never a slim gap or a stair step between them. Color patches are sized by their content; the photo beside them takes their height.
- Checked at 1920, 1440, 1024, 768, 390, and 320 with no horizontal scroll.
- Phones: the hero keeps its two photos and two panels side by side (the graduate and her tutor get the wide side). Below it, every pair stacks photo first, words below on a solid ground, and the slash becomes a short mark that ties the photo to the words under it. No text sits over a photo anywhere on the page.

## Motion

One motion, CSS only: **the slash arrives**. Each pair starts as its color ground alone. As the band scrolls into view, the slash travels across to its column line and uncovers the photo behind it, so the person appears beside the words. The words never move, and the slash never crosses them. Durango/Cortez has words on both sides, so its slash is drawn in place from top to bottom. On phones the short slash mark is drawn the same way.

It uses `animation-timeline: view()` set in its own rule after the `animation` shorthand, inside `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`. Ancestors use `overflow: clip`. With reduced motion, or in a browser without scroll timelines, every slash and photo is simply in place; that is the page in `desktop-full.png` and `mobile-full.png`. The hero does not animate. There is no JavaScript.

## Top actions

**Register is the solid button** (header on desktop, dock on phones) and Donate is the text link beside it. Registration is the center's "I need help" path, and it is broken on the current site: both JotForm links are dead and the home page's "Click Here to Register!" goes to the spelling bee. The first screen also gives the Durango phone number as a large tappable link, "Classes are free.", and the center's own Spanish sentences on how to register, with "En español" in the header. Volunteer is the first section after that.

## Inner pages

- **Register:** Durango/Cortez as the page's one pair, each side with its phone button, hours, and what to bring; the three steps (call or stop by, orientation, two assessments) as plain headed paragraphs; a Spanish half below in the center's Spanish.
- **GED/HSE:** the hero pair becomes photo/facts (who, cost, the four tests "one or two subjects at a time"); class times in the same day/evening rows as the home page; scholarships for testing fees as the lime ask.
- **ESL and the Spanish page:** one template, two languages. The English page carries "English/Español" at the top with the slash as the switch, and the Spanish page mirrors it. ESL 1/ESL 2 is a ready-made pair.
- **BOOST:** adult education/college and careers, with the advisor's photo beside the words.
- **Community Education:** the index rows from the home page (class name/what it is), one row per class.
- **Volunteer:** student/tutor. Jacob Coellen's quote with his own photo and the caption the center gives it, then the email link to Libby Baumchen.
- **Donate:** one tool, with the center's "How Your Support Helps" list as amount/what it does rows.
- **Stories:** each post opens with the portrait/quote pair used on the home page; the list page alternates sides.
- **About and Staff:** 1987/today, then the 2025 team photo full width and staff as a plain list.
- **Contact:** Durango/Cortez again, with a map link each and the winter-closure note.

## Photos

All from `docs/photos/`, the center's own, resized to WebP in `assets/`.

| File | Source | Where |
| --- | --- | --- |
| `graduate-and-tutor-*.webp` | `graduate-in-cap-with-tutor.jpg` (cropped top and bottom) | hero, left |
| `esl-student-laptop-*.webp` | `esl-student-at-laptop.jpg` | hero, right |
| `tutor-and-student-*.webp` | `tutor-and-student-at-laptop.jpg` | Volunteer |
| `esl-classroom-*.webp` | `esl-classroom-flags-teacher.jpg` | class times (the whiteboard with "ship/chip") |
| `graduate-diploma-753.webp` | `graduate-trevor-diploma.jpg` | Stories, with Trevor Gallegos's own quote |
| `student-train-825.webp` | `graduate-with-durango-silverton-train.jpg` | Stories, with Pamela Fortune's own quote |
| `students-cheering-*.webp` | `esl-students-outdoors-cheering.jpg` | Donate |

No photo is shown wider than its pixels allow at 1440: the two small portraits run four columns wide, and the 1205 px group photo fills half the width. `assets/mark.svg` is the three-figure logo mark redrawn from `brand/layerslider_Edu-FullWidth-Slider_DAEC-logoNEW1.png`, keeping its shapes and colors; the wordmark beside it is set in Alegreya Sans, not traced. The whole folder is about 1 MB.

## Judgment calls

- **Headline.** "Earn your diploma" and "Improve your English" are cut from the home page's first two lines ("Study for the GED exam to earn your diploma" and "Improve your English language skills with our caring teachers"). Nothing was added.
- **Spanish.** Every Spanish word is the center's: "Las clases de inglés son gratuitas.", "Llame o visite nuestra escuela para hacer una cita para registrarse.", and "Haz un click aquí para información sobre clases de inglés" from its own pages, plus "Martes" and "Jueves" from its class-time labels.
- **"to".** The center joins "Tuesday/Martes" and "Thursday/Jueves" with a spaced dash. House rules bar that, so the page says "Tuesday/Martes to Thursday/Jueves". Hours and class times use "to" the same way.
- **Names.** Only Trevor Gallegos and Pamela Fortune are named, each beside their own photo and their own quote from their own story. Nobody else is named, in text or in alt text.
- **Catalina Martinez's quote** fit the idea well, but her photo is a car selfie with a mirrored envelope, so it stayed out.
- **Cortez has no street address** on this page, only its phone number, because the site gives two addresses.
- **Class times are labeled "Durango class times"** and follow the English pages (Tuesday to Thursday). Cortez runs mornings only.
- **Left out:** "36 years", the unfunded-state claim, the $150 GED total, the stat lines ("Nearly 300 students", "Over 900 GED graduates"), and anything on immigration politics.
- **Phone menu.** "Menu" in the phone header jumps to the link list in the footer. A full build would give it a real menu panel.
- **Word count:** 449 words of visible text at 1440, counting the header, footer, and both phone numbers.

## Suggested edits for the center

- The two Cortez addresses (10 West Main Street, Suite 110, and 640 East Second Street): which is current?
- ESL days: Tuesday to Thursday on the English page, Monday to Thursday (Lunes to Jueves) on the Spanish page.
- "Each of the four GED exams cost $43.50 for a total of $150.00": four at $43.50 is $174.
- "Over the past 36 years": it is 39 years since 1987.
- "Earn your high equivalency diploma" is missing "school"; "Pierson Vue" on the contact page.
- The Spanish page has small slips a Spanish-speaking staff member could fix in a minute ("Registrate", "el Centros de Educación Adulto", "Haz un click").
- "Click Here to Register!" on the home page goes to Spellebration, and both registration request forms on `/register/` are dead.

## Files

`index.html`, `styles.css`, `fonts/` (4 files), `assets/` (12 photos and `mark.svg`), `concept.json`, `README.md`, and `screens/` (`desktop-first.png`, `desktop-full.png`, `mobile-first.png`, `mobile-full.png`, `shoot.mjs`). Run the screenshots from the repo root with `node sites/durangoadulted/concepts/fable/screens/shoot.mjs`; it serves the folder at a sub-path to prove every URL is relative.
