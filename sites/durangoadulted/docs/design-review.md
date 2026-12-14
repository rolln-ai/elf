# Design review: Durango Adult Education Center

- Reviewer thread: `Elf Day: durangoadulted design review`
- Preview URL: https://durangoadulted.elf.rolln.ai/ (the same build is at https://elf-durangoadulted.vercel.app/)
- Reviewed at: 2026-12-14, 09:11 MST (America/Denver), against branch `t3/day-14-durangoadulted-build` at commit `d59e1c9`
- Status: open. 16 findings: 2 high, 5 medium, and 9 low.

I changed nothing in the site. Everything in this file is mine except the builder's "Brand rationale" bullets, which are copied as written.

## Scope

Visuals and brand fit, UX and information architecture (above all on phones), calls to action, accessibility, legibility for adult learners and English learners, motion, layout and alignment, writing rules, titles, headings, and share images, the AI-slop audit against `BUILD_STANDARD.md` ("No AI-slop design"), the swap test on the builder's brand rationale, the science-led check, and the standing checks from Haydn's earlier rounds. Above all: whether the GED and English programs read as two separate choices everywhere they appear together, and whether the inner pages hold up after the first screen.

How it was reviewed:

- **Pages.** 38 pages loaded at 390 and 1440 with Playwright (Chromium), with a full-page screenshot, a first-screen screenshot, and measurements at each width: the home page, GED, ESL, the Spanish ESL page, Register, Why study with us, BOOST, ECTS, Community Education, Pearson VUE testing, Our mission, Our staff, Board of directors, Volunteer, Get involved, Donate, Sponsorship, Contact, Spellebration, Events, Employment, Privacy policy, both calendars, all four video pages (the Cortez GED and ESL material lives on the Durango program pages and on `/hsecortez/` and `/eslcortez/`), the Stories index, seven stories ([Unfinished Business](https://durangoadulted.elf.rolln.ai/unfinished-business/), [The Sandcastle Citizen](https://durangoadulted.elf.rolln.ai/the-sandcastle-citizen/), [Driven to Succeed](https://durangoadulted.elf.rolln.ai/driven-to-succeed/), [Leap to Freedom](https://durangoadulted.elf.rolln.ai/leap-to-freedom/), [Two Suitcases](https://durangoadulted.elf.rolln.ai/two-suitcases/), [Adults Seek a Complete Education](https://durangoadulted.elf.rolln.ai/adults-seek-a-complete-education/), and [Setting High Bars Behind Bars](https://durangoadulted.elf.rolln.ai/setting-high-bars-behind-bars-extended-interviews/)), the [404 page](https://durangoadulted.elf.rolln.ai/this-page-does-not-exist/), and [`/admin/`](https://durangoadulted.elf.rolln.ai/admin/) (looked at only, no sign-in). The home page, ESL, and Donate were also captured at 1280 by 720, 1024 by 768, and 768 by 1024.
- **Read by eye.** Every page above at 1440, and the home page and the main inner pages at 390.
- **Focused checks.** The Classes menu open at 1440 and 390. Keyboard order and the focus ring on the first 40 tab stops of the home page. The builder's `scripts/check-edges.mjs` against the live host on 29 pages at 1440, 1280, 1024, 768, and 390 (3,191 items, all on the grid). `scripts/check-focus.mjs` on four pages (340 stops, all pass). axe-core 4.14 on 14 pages at 390 and 1440 (zero violations). `scripts/contrast.mjs --tokens` (20 pairs pass; lowest text pair 6.23:1). Horizontal overflow at 320 and 720 px (200% zoom) on five pages (none). Forced colors. The train's position sampled every 275 px of scroll with and without reduced motion, and `document.getAnimations()` for anything else moving. The six share images. `X-Robots-Tag` on both hosts (present).
- **Limits.** Chromium only, with phone and zoom widths emulated, not a physical phone. Forced colors was emulated. The preview has no forms, so labels and errors could not be reviewed. The old site was not fetched; "the organization's own words" is judged from `docs/crawl/`, `docs/brief.md`, and `HANDOFF.md`.

Severity follows the brief: high breaks a top task, fails accessibility for many people, breaks Haydn's two-choices rule, or is a banned pattern or failure that defines a page or the whole system. Medium is one section or one page type. Low is polish.

## What holds up

- **The first screen is the approved concept, ported well.** The graduate and her tutor over the orange sun and the San Juan valley, "No high school diploma?" and "Learning English?" over their own halves, and the plum "Classes are free." band with both phone numbers. On a phone the two halves sit side by side with a rule between them, and both phone numbers are on the first screen. ([1440](design-review-evidence/ok-home-1440-first-screen.webp), [390](design-review-evidence/ok-home-390-first-screen.webp).)
- **The two programs stay two choices in the menu, on Register, and on Donate.** The Classes menu lists GED and English as separate items, with Citizenship tutoring indented under English ([evidence](design-review-evidence/ok-classes-menu-1440.webp)). Register's Orientation section puts the videos under "No high school diploma?" and "Learning English?". Donate lists the ESL books and the GED exams as separate rows. The one place the rule breaks is D1.
- **Citizenship is findable** from the hero, the menu, and the ESL page's own section, and the section uses only the org's words, the $725 line, and Libby Baumchen's address.
- **Accessibility basics are solid.** One h1 on every page, no skipped heading levels, no missing alt text, a 3 px focus ring on every stop, every standalone link and button at least 48 px tall, body text 19 px on phones and 20 px at 1440, `lang="es"` on the Spanish page and on Spanish lines elsewhere, zero axe violations, no sideways scroll at 320 px or 200% zoom, and a clean forced-colors render.
- **One grid really is one grid.** The builder's edge check passes on 29 pages at five widths, and I could not find an edge that disagreed by eye.
- **Motion is one thing and it means something.** The train crosses under Pamela's photo in front of locomotive 482 as the track scrolls through. With reduced motion it stands still at 158 px and nothing else animates.
- **The share images are good.** Six 1200 by 630 cards, each with real faces, the logo, and both phone numbers ([1](design-review-evidence/ok-share-images-1.webp), [2](design-review-evidence/ok-share-images-2.webp)).

## Findings

Page links go to the live preview. Evidence links are screenshots in `design-review-evidence/`, captured from the preview on the review date.

| ID | Severity (high/med/low) | Area | Finding | Recommendation | Resolution |
| --- | --- | --- | --- | --- | --- |
| D1 | high | Two choices, home page | **The home page's student story is captioned "ESL, then HSE student, Durango."** It sits one scroll below the two-choices hero, under Pamela Fortune's quote, and it says in four words the exact thing Haydn rejected: English first, then the diploma. The label is the builder's own (`storyRole` in `src/content/settings/home.json`). Pamela's story says "First, she participated in English as a Second Language (ESL) classes... Now, she is storming through the High School Equivalent (HSE) classes," which is true for her, but on the home page it reads as the center's path. [Home page](https://durangoadulted.elf.rolln.ai/), `.story figcaption`. [Evidence](design-review-evidence/d01-home-1440-story-caption.webp). | Change the role line so it names no order, for example "Student, Durango," and keep the quote, which is about courage and not about the programs. If the story itself should not cross programs on the home page, swap in a one-program story the org already tells (Trevor Gallegos for GED or Yolanda Flores for ESL, both in `docs/brief.md` section 4). |  |
| D2 | high | Inner pages, layout | **On inner pages the heading sits alone at the top of a five-column strip while the words run on for hundreds of pixels beside it.** At 1440, 27 of the 90 chapter sections I measured have more than 400 px of empty paper under their heading, and some much more: Privacy policy 2,293 px, the video pages' Translation 2,079 px, Sponsorship's last list 1,801 px, [Board of directors](https://durangoadulted.elf.rolln.ai/board-of-directors/) 1,671 px, [ESL](https://durangoadulted.elf.rolln.ai/esl-durango/) "English as a Second Language (ESL)" 932 px, ECTS 931 px, [Pearson VUE](https://durangoadulted.elf.rolln.ai/pearson-vue-testing-center/) Test Schedule 887 px, and [Donate](https://durangoadulted.elf.rolln.ai/donate-now/) "How Your Support Helps" 689 px. This is the "lonely headings" and "text floating beside an empty column" failure the brief asks this review to catch, and it is on nearly every inner page. It is also the one part of the layout that fails the swap test (see "Brand rationale"). [ESL evidence](design-review-evidence/d02-esl-1440-empty-heading-column.webp), [Board evidence](design-review-evidence/d02-board-1440-empty-heading-column.webp). | Keep the split, but make the heading travel with its words from 58rem up: `.chapter-head { position: sticky; top: 2rem; align-self: start; }`. For chapters that are mostly a list (Board, the sponsor lists, Translation, Privacy, Past Newsletters, Test Schedule), put the heading above the list on the full width (`.chapter.solo`) and let the list use the columns. Recheck the longest ten at 1440 and 1024. |  |
| D3 | med | Top task, phones | **On inner pages a phone visitor can't reach a phone number in one tap.** The header is not sticky and holds no number. The slim plum band with both numbers starts at 1,080 px on [GED](https://durangoadulted.elf.rolln.ai/ged-preparation-durango/), 1,191 px on [ESL](https://durangoadulted.elf.rolln.ai/esl-durango/), 1,172 px on the [Spanish page](https://durangoadulted.elf.rolln.ai/esl-programa-espanol-durango/), and 1,336 px on [Donate](https://durangoadulted.elf.rolln.ai/donate-now/), all below an 844 px first screen. After a scroll, no register, phone, or donate link is on screen at all ([evidence](design-review-evidence/d03-donate-390-scrolled.webp), Donate at 390 scrolled 2,000 px). Registration is by phone or in person, so the phone number is the real "register" button. The home page and Register are fine. | Below 48rem, put both numbers in the title block of every inner page (the band's two `tel:` links, before the lede), or make the header's second row (Volunteer, Donate, Register) sticky and add a call icon to it. Either way, check every inner page at 390 by 844 shows a number without scrolling. |  |
| D4 | med | Spanish readers | **The Spanish page has no action of its own and labels two English headings as Spanish.** Its first screen is a five-line h1 and a paragraph; the only button is the English header's "Register for classes," which goes to an English page. The numbers come 1.4 screens down ([evidence](design-review-evidence/d04-spanish-390-first-screen.webp)). The section heading "Class times" and the sub-heading "English as a Second Language (ESL)" are English (as on the org's page) but sit inside `lang="es"` with no `lang="en"`, so a screen reader speaks them with Spanish rules. The page shares the English ESL card ("Improve your English. ESL classes are free."). | Show both phone numbers in the title block (numbers need no translation, which keeps the rule against writing Spanish for the org). Add `lang="en"` to the two English headings. Give the page a share card with no English sentence, or the default card's photo alone. |  |
| D5 | med | Content, donors | **The sponsor list on [Sponsorship](https://durangoadulted.elf.rolln.ai/sponsorship-opportunities/) ends with leftovers from the old page.** After "Art & Peggy Zemach," the last list carries "Some Facts About an Educated Community," a sentence on crime and incarceration, the national crime estimates ("assault would be decreased by nearly 60,000; larceny by more than 37,000..."), and a raw Markdown line, "## We Appreciate Our Business Sponsors and Community Supporters." HANDOFF says the unsourced crime figures were left out; here they are, set as donor names, on the page a sponsor reads. Source: the end of `groups[4].names` in `src/content/settings/sponsors.json`. [Evidence](design-review-evidence/d05-sponsorship-1440-list-tail.webp). | Remove the last four entries. Add a check in `scripts/check-cms.mjs` that refuses a name with `#`, a semicolon, or more than about eight words. |  |
| D6 | med | Content, accessibility | **Board names run into their offices.** [Board of directors](https://durangoadulted.elf.rolln.ai/board-of-directors/) shows "Matthew GomezPresident," "Natambu ObletonVice President," "Bruce LeClaireSecretary," and "Kathleen PiersonTreasurer," at every width, and a screen reader reads them the same way. The markup is `<dt>Matthew Gomez<span>President</span></dt>` with no rule for the span. [Evidence](design-review-evidence/d06-board-390-names.webp). | Set the office on its own line (`.rows dt span { display: block; font-weight: 440; }`) and put a comma or a visually hidden separator in the markup so it reads "Matthew Gomez, President." |  |
| D7 | med | Deslop, headings | **Several pages repeat their h1 as an h2, with headings that are not the org's.** Board ("Our Dedicated Board of Directors," then "Board of Directors"), Staff ("Our Caring Staff," then "Our staff"), [Events](https://durangoadulted.elf.rolln.ai/events/) ("Events," then "Events"), both calendars ("Durango Academic Calendar," then "Academic Calendar"), and Spellebration ("Spellebration 2027 Team Registration," then "Spellebration 2027"). HANDOFF lists several of these as labels the builder wrote. Haydn's deslop pass asked for no invented headings. On the thin pages (Events, the calendars, Community Education) the repeated heading is most of the page: one event sits in a narrow column under it with the right third empty ([evidence](design-review-evidence/d07-events-1440.webp)). | Drop the repeated h2s and let those sections run as `.chapter.solo` with no heading (the h1 already names them). Keep a label only where the org's page had one. On Events and the calendars, let the content use the full grid so the page doesn't read as a stub. |  |
| D8 | low | Hero, phones | **"Citizenship tutoring" breaks onto two lines on a phone and its arrow drifts to the screen's edge,** about 150 px from the words, so it reads as a stray mark ([390 first screen](design-review-evidence/ok-home-390-first-screen.webp)). | Keep the arrow beside the last word (`justify-content: start`, no full-width link), or let the link run on one line at a slightly smaller size. |  |
| D9 | low | Hero, tablet | **At 768 px "Citizenship tutoring" sits on the snowy ridge of the valley art,** with the underline crossing the mountains and the arrow touching the sun's edge ([evidence](design-review-evidence/d12-home-768-citizenship-on-ridge.webp)). It stays readable, but it is the only place text overlaps the art. | Between 48 and 67rem, lower the valley (or tighten the gap above the English link) so the minor link ends on paper. |  |
| D10 | low | ESL page, Citizenship | **The Citizenship section opens by repeating a sentence from earlier on the same page** ("For students who cannot attend regularly scheduled classes, volunteer tutors provide one-on-one assistance..."), and it breaks the page's layout: the heading runs full width, the words take six columns, and the photo floats in the middle of the right half with empty wheat above and below ([evidence](design-review-evidence/d10-esl-1440-citizenship.webp)). [ESL page](https://durangoadulted.elf.rolln.ai/esl-durango/#citizenship). | Open with "Inquire about our citizenship program with Libby Baumchen" and the $725 line, since the tutoring sentence is already on the page. Use the chapter split like every other section, with the photo top-aligned in the body column under the words. |  |
| D11 | low | Repetition | **Register and Contact show the same two centers three times in one scroll.** [Register](https://durangoadulted.elf.rolln.ai/register/) has the plum band, then "GED and ESL Classes" with both numbers and hours, then "Stop on by!" with both numbers and hours again. [Contact](https://durangoadulted.elf.rolln.ai/contact/) is the same. | Leave the closing "Stop on by!" block off Register and Contact, where the page itself is that block. |  |
| D12 | low | Copy the brief flagged | **Our Mission says "Over the past 36 years."** The brief listed this as stale (1987 to 2026 is 39) and "don't use without the org confirming." HANDOFF flags it under "Suggested edits," but the page still shows it. [Our mission](https://durangoadulted.elf.rolln.ai/our-mission/), "Making a Difference." | Cut the opening clause ("Over the past 36 years,") until the center confirms a number. Cutting keeps their words. |  |
| D13 | low | Tables | **Dates and labels wrap in narrow label columns.** On [Pearson VUE](https://durangoadulted.elf.rolln.ai/pearson-vue-testing-center/) every test day breaks as "Friday, January / 8, 2027" at 1440, doubling the row height, and on GED "GED Ready Practice Test" breaks the same way. | Give `.rows` a label column wide enough for "Friday, February 19, 2027" (`minmax(13.5em, auto)`), or set the weekday on its own line on purpose. |  |
| D14 | low | Imagery | **The same photos repeat on first screens.** The tutor at the laptop is on the home page and the first screen of [Get involved](https://durangoadulted.elf.rolln.ai/get-involved/); the outdoor ESL group is on the home page and [Donate](https://durangoadulted.elf.rolln.ai/donate-now/). The staff and graduates photos on [Our staff](https://durangoadulted.elf.rolln.ai/our-staff/) and [Register](https://durangoadulted.elf.rolln.ai/register/) are served at 432 px and drawn at 540 px at 1440, so they look soft. Every story shares the citizens card, including GED stories. | Use another of the org's photos on Get involved and Donate (`docs/photos.md` lists several strong ones not on the site's first screens: the new citizens, the 2018 ceremony, the ESL class at the whiteboard). Serve a larger source where one exists. Let a story with its own photo use it for its share card, or use the default card. |  |
| D15 | low | Header, phones | **The phone header holds three actions plus the language link and the menu** (Volunteer, Donate, Register for classes, En español). The standard asks for the top one or two. The row is tight at 390 and the brand text drops to 16 px. | Keep Register and Donate in the row and let Volunteer live in the menu and on the page, as the home page already gives it a solid button. |  |
| D16 | low | Legibility | **The footer runs below the 19 px floor.** Footer links are 18 px and the "About this preview" note is 17 px at 1440. | Set both to the body size. |  |

### The two-choices check, page by page

Haydn's rule: the GED and English programs read as two separate choices everywhere they appear together, never as one path or a sequence.

| Where | Verdict | Note |
| --- | --- | --- |
| Home, first screen | pass | Each half sits under its own question, with its own link. Citizenship is a minor link under English only. |
| Home, "GED and ESL classes" | pass | One heading names both, as the org does, and each program is its own accordion. Nothing says one leads to the other. |
| Home, student story | **hit** | "ESL, then HSE student" (D1). |
| Classes menu | pass | Two items, Citizenship indented under English. |
| Register | pass | Orientation videos sit under the two questions. The opening sentence ("Registering for our GED (HSE) and ESL programs must be done in person") is the org's and names both without order. |
| Donate | pass | Separate gift rows for ESL books and GED exams. |
| ESL page, "Meet an ESL Student" | pass | Pedro takes GED math and writing alongside English. The org's story, and concurrent, not a sequence. |
| Share cards | pass | Separate GED and English cards; the default card says "GED and English classes," a list with no order. |
| Pamela's own story page | pass | Her sequence is her story; it belongs on her page. |

## AI-slop audit

| Banned pattern | Verdict (pass/hit) | Where | Finding |
| --- | --- | --- | --- |
| Generic purple, blue, or indigo gradients and glowing blobs | pass | Plum is the logo's color, flat. No gradients. | |
| Glassmorphism as the default layout (frosted panels, blur, translucent stacked cards) | pass | None. | |
| Stock landing skeleton (centered hero, three icon feature cards, CTA band) | pass | The hero is a split poster; no feature cards. | |
| Emoji or checkmark bullet lists | pass | Plain bullets only. | |
| Inter, or system fonts only, with no typographic point of view | pass | Fraunces and Atkinson Hyperlegible Next, self-hosted. | |
| Gratuitous sparkles or stars, floating-orb backgrounds | pass | The orange disc is the sun in the valley scene, behind real people. | |
| Stock marketing copy, em-dash-heavy prose, or invented copy | hit (low to medium) | No em dashes or spaced en dashes in the text of any page I loaded. No stock marketing words on the home page. Invented: the "ESL, then HSE" role line and the duplicate headings. | D1, D7 |
| Default shadcn/Tailwind looks (uniform rounded cards with soft shadows, identical card grids, SaaS-starter chrome) | pass | Rules, not cards. | |
| Fake testimonials or stats, abstract 3D illustrations | hit (medium) | The crime estimates the build meant to leave out leak into the sponsor list. They are the org's old text, not invented, but unsourced. | D5 |
| Animation unrelated to the organization | pass | One train, on Durango's narrow-gauge line. | |
| Uppercase, letter-spaced eyebrow labels over every section | pass | None. The story band's "Fortune favors the brave" is sentence case and is the story's own phrase. | |
| Numbered 01–04 circles or rings | pass | None. | |
| Rows of equal-width text cards, paired pill buttons in every section | pass | One solid button per block. | |
| Ledes or intros wrapped in quote marks | pass | Quotes are quotes, attributed. | |
| Wordy pages (home over about 450 words) | pass | 199 words in the home page's `main` by my count (HANDOFF counts 301 in the page); either way well under 450, and the purpose is clear in five seconds. Inner pages are long but are the org's pages. | |

The standing checks from Haydn's earlier rounds:

| Check | Verdict | Note |
| --- | --- | --- |
| Nothing generic or "AI future" | pass | |
| Balance and modern type, no dead gaps in a column | **hit** | D2. |
| Every step has its own visible heading | pass | Register's steps and the orientation each have one. |
| No drifting marquees | pass | Sponsors are a static list. |
| Generous spacing, header to first heading | pass | |
| Phone first screen not jammed; path cards stack below tablet width | pass | The two halves stay side by side on phones by design (Haydn approved this in the concept), with clear gaps. |
| Captions and crossfades never overlap | pass | None. |
| Accents never recolor the type | pass | The italic "diploma" and "English" are the type itself, in the hero only, as approved. |

## Science-led check

| Rule | Status | Where | Note |
| --- | --- | --- | --- |
| 1. Lead with real people and genuine smiles | met | Home first screen, every inner first screen with a photo, every share card | The graduate and her tutor, both smiling at the camera. Board, Contact, Events, Stories, and the calendars have no photo. |
| 2. Concrete impact of one gift | met | [Donate](https://durangoadulted.elf.rolln.ai/donate-now/), home support block | "$50 purchases two ESL student books," "$100 provides one month of childcare for one child," all the org's. |
| 3. "Gift," not "Donate" | not applied | Donate button | "Donate Now" is the org's label; leave it unless the center wants to test "Give a gift." |
| 5. Precise numbers | met | Donate amounts, GED fees, test days | Only the org's figures. "Over 900 GED graduates" stays as written. |
| 8. Three related claims | partly met | Home "GED and ESL classes" | Three accordions: GED, ESL, and "Evening childcare and tutoring." Inner pages keep the org's longer lists. |
| 9. Rounded buttons and photo frames | met | Every button, photo, and the arches | |
| 13. Statement headlines | partly met | Hero questions, Donate "Did You Know?" | The hero's two questions are audience labels over statement headlines, which works. "Did You Know?" is the org's own. |
| 15. Who it is (and isn't) for | met | Hero labels, and the GED and ESL questions | "No high school diploma?" and "Learning English?" say exactly who each side is for. "Students must be at least 17" is in the GED questions. |
| 17. Words match the picture | partly met | Home story | Pamela's words sit beside her own photo. Her role line adds a sequence the photo doesn't need (D1). |
| 7, 11. Names and "I" | met | Volunteer "Email Libby Baumchen," the preview note | A real person to write to, and the preview note is first person. |

## Brand rationale

The builder's rationale, as written in `HANDOFF.md`:

- **Type.** Fraunces for headings and numbers, a soft old-style serif that reads like a railway poster without being a costume. Atkinson Hyperlegible Next for everything else, designed for readers with low vision, set at 19px on phones. Both are self-hosted with their OFL licenses in `public/fonts/`. Only the two words in the home page's first screen are italic.
- **Color.** Your logo's colors, each with one job (`src/styles/tokens.css`). Plum is text, the phone band, the footer, and every solid button. Paper is the page. Orange is the sun behind the first screen's portrait and nothing else. Lime labels the two town names on plum. Wheat is the warm band behind a student's story and the citizenship section. Teal from the logo is the valley illustration, and a deeper teal is the button hover, so white text never sits on the lighter logo teal. Orange and lime never carry white.
- **Layout.** One container and one twelve-column grid on every page. The home page's first screen is a rail poster: the graduate and her tutor cut out over the sun, the two programs on either side under their own questions, and the plum band with both phone numbers below. Inner pages keep the system: the title on paper with one photo under an arch, the slim plum band with both phones, then sections with the heading in the first five columns and the words in the next seven at one reading measure. Every page ends with where to find both centers.
- **Motion.** One: on the home page a train crosses the railroad track as the track scrolls through the screen. It is CSS only, runs only where the browser supports scroll timelines and the visitor has not asked for less motion, and otherwise the train stands still. Hover adds an arrow nudge and nothing else.
- **Style board.** There is no shared `/style-board/` folder in this branch, so nothing was borrowed from one. The idea carried over from earlier Elf Days sites is "one color, one job".

My swap-test verdict:

- **Type: passes, with a note.** Atkinson Hyperlegible is chosen for this audience (adult learners, English learners, low vision), which another nonprofit could not claim as well. Fraunces on its own is a common pick and would pass unnoticed elsewhere; what ties it here is the rail-poster set with the wonky italic on "diploma" and "English." Keep both.
- **Color: passes.** Every color is the logo's, and the jobs are specific (orange is only the sun, lime only the town names). "One color, one job" is a method carried from Day 11, not a look, so it doesn't make the site resemble another day.
- **Layout: the first screen passes; the inner-page split fails.** The rail poster with the two programs flanking one pair of real people is only this center. The inner pages' "heading in five columns, words in seven" could sit on any site unchanged, and at 1440 it produces the empty heading columns in D2. Fixing D2 (a heading that travels with its words, lists on the full width) is enough; it doesn't need a new idea.
- **Illustration and imagery: passes.** The San Juan valley, the narrow-gauge train, the arch over each photo, and the center's own phone pictures are all Durango and this center.
- **Motion: passes.** A train on Durango's line, crossing under a student standing in front of locomotive 482. It only runs on the home page, which is right: nothing moves while someone reads an inner page.
- **Style board: noted.** The folder doesn't exist in this checkout or on `main`, so the builder's note is accurate.

## Accessibility notes

- **Contrast.** `scripts/contrast.mjs --tokens` passes all 20 declared pairs, in the default palette and with "more contrast." The lowest text pair is white on the deep-teal hover (6.23:1), and six of seven text pairs reach 7:1. Lime is used only as text on plum (town names) and orange only as a fill. I spot-checked the home band, the wheat story band, and the footer by eye.
- **Keyboard and focus.** Skip link first, then the header, the hero's three links, both phone numbers, the accordions, and the story link, in reading order. Every stop shows a 3 px ring. The Classes menu is a `details` element, so it opens from the keyboard, and it lists its items in order.
- **Headings.** One h1 per page, no skipped levels on any page checked. D7 covers the duplicate h2s, D4 the two English headings on the Spanish page.
- **Alt text.** Every image has alt text; the train and valley art have empty alt.
- **Zoom and reflow.** No horizontal scroll at 320 px or 720 px (200% at 1440).
- **Reduced motion and forced colors.** With reduced motion the train stands still and no animation runs. Forced colors draws borders on buttons and hides the track art.
- **Legibility.** Body text is 19 px on phones and 20 px at 1440, tap targets are at least 48 px, no thin gray text, and no tiny caps. The only text under 19 px is the footer (D16) and the phone brand line.
- **Language.** `lang="es"` on the Spanish page, on "En español," on the ESL page's Spanish link, and on each translation line on the video pages (`es`, `pt`, `th`, `zh`, `ne`, `uk`, and others). The English header and footer inside the Spanish page carry `lang="en"`.

## Motion and aliveness

The site feels made for this place without being busy: the valley under the first screen, the sun behind two real people, and one train that crosses under Pamela's photo as you scroll. Sampled every 275 px, the train moves from off-screen left to the right and stops; with reduced motion it stands at one spot, and `document.getAnimations()` finds nothing else running. Hover only nudges arrows. Nothing moves text while someone reads. Inner pages have no motion, which is right for long reading pages; their aliveness has to come from layout and photos, which is why D2 matters.

## Fixes made

None yet. This section is for the builder.

## Remaining / deferred

None yet. This section is for the builder.
