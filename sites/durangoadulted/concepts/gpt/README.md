# Side by Side

A graduate and her tutor stand between two class choices in a Colorado rail poster, with the orange sun and three readers borrowed from the center’s logo. Pamela Fortune took English classes, worked on the Durango & Silverton, and returned to study for the GED, so her train carries the two halves of the headline into one student’s story.

## Type

Fraunces has the weight of a printed poster and the soft turns of the center’s lettering. Its italic picks up the italic line under the old wordmark. Only the last word in each half of the headline changes face. The same pairing comes back in section headings.

Atkinson Hyperlegible Next sets the wordmark, navigation, body, and numbers. The distinct shapes of I, l, 1, O, and 0 help someone reading a new language or copying a phone number. Body copy runs at 18 px on phones and 19 to 20 px on desktop, with 1.5 line spacing and a 63ch maximum. Both variable fonts are local Latin subsets, including Spanish accents, with their SIL licenses in [assets/fonts](assets/fonts/).

## Palette and contrast

| Role | Color | Use |
| --- | --- | --- |
| `--plum` | `#4A2048` | Ink, solid controls, and the dark ground for calls and footer links |
| `--paper` | `#FFF9ED` | Sky and main reading surface |
| `--sun` | `#EE7C29` | Portrait backdrop and train paint |
| `--light` | `#F9E0BF` | Warm paper for the student story |
| `--lime` | `#A0CE4E` | Town labels on plum |
| `--teal` | `#00819C` | Button hover |
| White | `#FFFFFF` | Reversed text and menu surface |

Checked from the sRGB values. Contrast ratios also apply in reverse.

| Pair | Ratio | Where |
| --- | ---: | --- |
| Plum and paper | 12.58:1 | Text, links, icons, control boundaries, and focus |
| Plum and white | 13.20:1 | Menu, buttons, phone links, footer, and focus |
| Plum and light | 10.33:1 | Story, link, arrow, and focus |
| Lime and plum | 7.18:1 | Town names |
| White and teal | 4.55:1 | Hovered button text and arrows |
| Teal and paper | 4.33:1 | Hovered button boundary only |

The three readers retain their logo colors, including logo lime. The pine trees, snow, and cooler teal tints are decorative. No type sits on the landscape, the orange sun, or a photo. Links in prose have underlines, focus has a 3 px outline, and the open and closed states of the class details differ in shape. High contrast strengthens separators. Forced colors preserve button outlines and omit the decorative train.

## Layout

One 90% container, capped at 90rem, has twelve columns. The centered portrait occupies five, leaving three and a half for each choice. The photo is clipped to a hand-traced outline in [index.html](index.html), so the graduation cap can cross the edge of the sun without cutting off its tip. The illustrated valley bleeds to the screen edges. The same ridges finish the page at the two office listings.

The classroom, student story, and volunteer sections share column lines. Their photos take six, five, and seven columns respectively on a wide screen. The gap is a whole column. On phones the picture comes first, and the two programs sit side by side on plum, split by a thin rule. Each question opens with a native disclosure. The only JavaScript closes the header menu on Escape, loss of focus, or a click outside or on a link.

## Motion

The locomotive in Pamela’s picture inspired [the two-car train](assets/railroad.svg). As the rail enters view, the engine pulls the cars across the bottom of her story. Only the train moves with scrolling. It runs on a CSS view timeline with a separate timeline declaration, clipped overflow, a feature check, and a no-preference media query. With reduced motion or no timeline support, the train stands at the left of the track. Reduced motion also removes the small arrow transition on hover.

## How it carries into the site

- **Register** would open with in-person registration and both phone numbers, followed by the Durango landmark, appointment instructions, and orientation information.
- **GED/HSE** would pair the age and diploma requirements with a classroom photo. Tuition, exam charges, testing scholarships, orientation, and assessments would have separate plain headings.
- **English and Spanish** would share the same page order, town contacts, class levels, childcare, and tutoring details. The language switch would keep the reader in the same program. Use the center’s Spanish text after schedule review.
- **BOOST and Community Education** would use the wide reading column for advising and a dated class list respectively. Keep certification testing separate from class registration.
- **Volunteer and Donate** would lead with a real tutoring pair and the specific use of one gift respectively. Each would have one action, with sponsorship separate from student registration.
- **Stories** would use the student’s own photograph, a short question from the interview, and a readable single column. Reserve the train for Pamela.
- **About and Staff** would open with the center’s mission and the team outdoors, then give names and roles in a directory.
- **Contact** would give Durango and Cortez equal prominence, show the hours beside each phone, and add directions once both addresses are confirmed.

## Photos and drawings

All four WebPs come from the [center’s photo inventory](../../docs/photos.md), at or below the original sizes. The opening pair and group stay unnamed.

| Local file | Original context |
| --- | --- |
| [Graduate with her tutor](assets/graduate-in-cap-with-tutor.webp) | [From the Gym to the Classroom](../../docs/crawl/free-tutoring-for-ged-and-beyond.md) |
| [Tutor and student at the laptop](assets/tutor-and-student-at-laptop.webp) | [Giving Like the Sun](../../docs/crawl/giving-like-the-sun.md) |
| [Pamela with the locomotive](assets/graduate-with-durango-silverton-train.webp) | [Fortune Favors the Brave](../../docs/crawl/adults-seek-a-complete-education.md), also the question and her exact answer |
| [English class outdoors](assets/esl-students-outdoors-cheering.webp) | [Giving Like the Sun](../../docs/crawl/giving-like-the-sun.md) |

I redrew [the three figures](assets/mark.svg) from the [slider logo](../../docs/photos/brand/layerslider_Edu-FullWidth-Slider_DAEC-logoNEW1.png) and reset the name beside them for small screens. The [valley](assets/valley.svg) is a stylized setting drawn for this page, informed by the [Animas valley view](../../docs/photos/hiker-above-animas-valley.jpg) and the snowy railroad portrait. It is not a map.

## Judgment calls and copy notes

- Register gets the solid button because a new student needs a clear first action. Donate and Volunteer remain direct links. “En español” goes straight to [the center’s Spanish ESL page](https://durangoadulted.org/esl-programa-espanol-durango/). The shortest header label is “Register” where the full phrase would wrap.
- The two headline lines are cuts from the first two [home page](../../docs/crawl/home.md) entries. Each now sits under its own audience label (“No high school diploma?” and “Learning English?”), drawn from the [GED](../../docs/crawl/ged-preparation-durango.md) and [ESL](../../docs/crawl/esl-durango.md) pages, so the pair reads as two separate programs rather than one path from English to a diploma. The page’s one `h1` is now a visually hidden “Free GED and English classes for adults in Durango and Cortez.” “Classes are free” refers to GED and English instruction. The GED details mention testing scholarships. The gift example joins the amount and its description from [How Your Support Helps](../../docs/crawl/donate-now.md) with sentence capitalization.
- [Registration](../../docs/crawl/register.md) is in person. Both request forms were missing in the supplied audit. The prototype links to the center’s registration page and offers both numbers directly. Keep Spellebration registration separate. Use the center’s Donate page as the common gift destination.
- Before publication, reconcile 10 West Main Street with 640 East Second Street in Cortez. Only the phone and appointment hours appear here. Confirm the English and Spanish ESL calendars, which differ about Monday, and the English and Spanish age cutoffs. Leave conflicting details off the homepage.
- Ask the center to confirm the GED exam total. Four exams at the listed $43.50 come to $174, while the page says $150. Replace “high equivalency” with “high school equivalency” and “Pierson Vue” with “Pearson VUE” after review. Prefer the [mission page](../../docs/crawl/our-mission.md) wording to the home page run-on and use the founding year in place of “36 years.” Remove the leftover donation form setup tip.

## Run and check

From the repo root, run `python3 -m http.server 48176 --bind 127.0.0.1 --directory sites/durangoadulted/concepts/gpt` and open [the homepage](http://127.0.0.1:48176/). No account, build, or remote assets are required. External links are real destinations. The prototype submits nothing.

Run `node sites/durangoadulted/concepts/gpt/screens/shoot.mjs` with the repo’s Node version, dependencies, and Playwright Chromium. The script serves a nested path on a temporary loopback port, blocks external requests, checks headings, image alternatives, tap sizes, alignment, scroll width, and train travel, and writes [desktop first](screens/desktop-first.png), [desktop full](screens/desktop-full.png), [mobile first](screens/mobile-first.png), and [mobile full](screens/mobile-full.png). First views use normal motion. Full captures use reduced motion after a scroll through all the images and back.

The four viewport widths passed with shared container edges of 72 and 1368 at 1440, 51 and 973 at 1024, 38 and 730 at 768, and 19.5 and 370.5 at 390, in CSS pixels. The 390 × 844 phone view is emulated at 2×. Keyboard checks covered opening the menu, tabbing into it, returning focus with Escape, jumping to the classes section, and expanding the program details. Live pages were not loaded.
