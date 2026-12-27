# Active Voice

Concept key `fable`, by Claude Fable 5.2, for Poudre Wilderness Volunteers (Elf Days, Day 27).

## The big idea

PWV describes itself in four verbs: "educating hikers, caring for trails and campsites, removing trash and reporting back to the USFS." So the page has one rule: every verb a visitor can act on is set in Literata Black Italic in the field's accent color, everything else stays roman, and the largest type in each section is always the thing you can do there (Join, Find, Become, Attend, Donate).

It answers the Day 26 note directly. The biggest type never goes to a slogan. It goes to the name of a task, with one sentence and one action beside it.

## How the three tasks work

**First screen (one centered stack on Forest green):** the headline, the crew photo, then three ruled rows across the full container. Each row is a name, one sentence, and one action:

| Name | Sentence | Action |
| --- | --- | --- |
| *Join* | Apply in January, train in May, and patrol at least six days a year. | Solid cream button "Put me on the list" to `pwv.org/contact-us/3-recruitmentvolunteering` |
| *Find* a trail | Maps, descriptions, and regulations by area, plus trail conditions (a text link). | "Open Trail Finder" to `pwv.org/trails/find-a-trail` |
| *Donate* | No paid staff, so every dollar goes toward the work. | "Donate online" to Colorado Gives |

The block has one solid button (Join, because recruiting is why PWV exists) and two text links. Donate is the one solid button in the sticky header, with "Join" and "Find a trail" as text links beside it, so all three stay on screen the whole way down, at 390 px too.

All three rows, with their actions, sit on the first screen at 1440×900, 1440×1110, 1280×720, 1024×768, 768×1024, 750×900, 390×844, and 360×740 (measured by `screens/shoot.mjs --checks`).

**Lower on the page**, every section repeats the same parts on the same grid: a giant verb and the rest of the name on the left, one sentence and one solid button (plus one text link) on the right, then a photo beside rows of real detail.

| Section | Action | Real detail beside it |
| --- | --- | --- |
| *Become* a Member | Put me on the list | "How to Join" as four verb rows: Apply (online, January through early March), Interview (March or April), Train (field weekend in May), Patrol (at least six days) |
| *Attend* a Public Workday | See upcoming workdays | "What to Bring": PWV's four items, then gloves, tools, hours, and who can come |
| *Find* a Trail | Open the Trail Finder | "Trails by Area": the seven areas by name plus All Trails, each linked to its own page, and the USFS Visitor Center phone number |
| *Connecting* Kids to Nature | Ask about an outing | The three curricula by name, and who outings are for |
| *Donate* | Donate online | "Why Your Donation Matters": the 2025 work in one sentence, what the operating fund provides, and tax status |

Visible text is 445 words (header, main content, and the History line), not counting footer contact details.

## Type

- **Display: Literata, Black 900, forced to its display optical size (`"opsz" 72`), roman and italic.** Literata was drawn for long reading in books, which suits a group whose badge says "Educate." At Black it is sturdy, not delicate, so it holds a solid green field the way PWV's heavy gold wordmark does. Its italic is a true cursive with different letterforms, so a verb in italic reads as a different kind of word, not as slanted type. That difference is the whole concept.
- **Text: Fira Sans (400, 600, 700).** PWV's site is set in Trebuchet MS, a humanist sans. Fira Sans is from the same family of shapes (open apertures, a large x-height, built for screens), has real bold weights for buttons and links, and stays plain next to a loud serif. Trebuchet MS is the first fallback in the stack.
- I tried Atkinson Hyperlegible Next first, for readers up to 80 and over. Its slashed zero made "970-295-6600," "1,001 patrols," and "501(c)(3)" look like code, so I dropped it.
- Sizes: body 18 px on phones and 19 px from 900 px up, section sentences 20 to 21 px, buttons and links 18 px, nothing in all caps, and nothing below 18 px.
- The headline is sized by width and height together: `clamp(1.7rem, min(4.3vw, 6.4vh), 3.75rem)`. It sets in three lines on laptops and four or five on tablets and phones with `text-wrap: balance`, and no heading breaks inside a word. The section verbs are capped so the longest one ("Connecting") fits its seven columns at every width.

## Palette

All six colors are PWV's own (brief, section 6). Each solid field sets the same role tokens.

| Field | `--bg` | `--fg` (text) | `--head` | `--accent` (verbs, link underlines, focus) | Button |
| --- | --- | --- | --- | --- | --- |
| Forest (first screen, Find a Trail, footer) | `#174314` | Cream `#F6EFDC` | Cream | Gold `#D4BC4E` | Cream with Forest text |
| Cream (Become a Member, Kids in Nature) | `#F6EFDC` | Ink `#252525` | Forest | Trail brown `#8C4303` | Forest with Cream text |
| Gold (Public Workday) | `#D4BC4E` | Ink `#252525` | Ink | Forest | Forest with Cream text |
| Brown (Donate) | `#8C4303` | White | White | Gold for the giant verb only, Cream for underlines and focus | Cream with Forest text |

Checked contrast (WCAG 2 relative luminance, computed from the hex values and again from computed styles in the browser at 1440 and 390 px, with no failing text node):

| Pair | Ratio | Used for |
| --- | --- | --- |
| Cream on Forest | 9.89:1 | Body text, headline, buttons |
| Gold on Forest | 6.00:1 | Italic verbs, underlines, focus ring |
| Ink on Cream | 13.36:1 | Body text |
| Forest on Cream | 9.89:1 | Headings, buttons |
| Brown on Cream | 6.27:1 | Italic verbs, underlines, focus ring |
| Ink on Gold | 8.10:1 | Body text and headings |
| Forest on Gold | 6.00:1 | Italic verb, button, button hover on dark fields |
| White on Brown | 7.19:1 | Body text and headings |
| Cream on Brown | 6.27:1 | Underlines, focus ring |
| Gold on Brown | 3.80:1 | Only the 54 to 120 px verb "Donate" (large text) |
| White on Badge green `#0B5D1E` | 8.08:1 | Button hover on Cream |
| Cream on Ink | 13.36:1 | Button hover on Gold |

Gold is never text on Cream or White. Meaning never rests on color alone: verbs are also italic and a different face, links are underlined, and buttons are solid shapes. The 2 px rules between rows are decoration (a 30% mix of the text color into the field), not controls. A `forced-colors` rule gives buttons a border.

## Layout and grid

- One container (1200 px at most, with `clamp(20px, 4vw, 48px)` side padding) and one 12-column grid with 24 px gaps for every section and the footer.
- **First screen:** a single centered stack. Headline, then the photo on the center eight columns (792 css px at most; the file is 830 px wide), then the three choices across all twelve columns. No full-bleed photo and no split.
- The first-screen photo is height-led. It takes the room the headline and the choices leave, keeps a wide crop of the faces on short laptops (562×249 at 1280×720), and opens to the full frame on tall windows (792×539 at 1440×1110).
- **Task sections (900 px and up):** name in columns 1 to 7, sentence and action in columns 8 to 12, then the photo in columns 1 to 7 beside the detail rows in columns 8 to 12. The photo fills the height of the rows, so neither column runs short. Find a Trail has no photo cell; the hikers strip sits on top of it and its eight area links run across all twelve columns in four columns.
- **Below 900 px:** one column in reading order: name, sentence, action, photo, rows. The area list is two columns from 640 px and one below. This is the layout at 750 px, where Haydn reviews.
- Photos and buttons have square corners. There are no cards, shadows, gradients, or icons.

## Motion

One motion, because one is enough: **the line of hikers walks.** PWV's own strip photo of a guided hike (1989×301) is wider than any screen at its true height, so as the Find a Trail section passes through the window, the photo pans in the direction the hikers are heading. On a phone the pan is how you see the whole line.

- CSS only: `animation-timeline: view()` on the image's `object-position` (62% to 3%), with `animation-range: cover 0% cover 100%`. The timeline is its own declaration after the `animation` shorthand, in a more specific rule, and the strip's wrapper uses `overflow: clip`.
- Gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`.
- **Static fallback and reduced motion:** the strip holds still at `object-position: 12% 50%`, which shows the whole line on a desktop and the back half of it on a phone.
- Every in-between state is just the same photo a little further along, so nothing can look half-drawn on load. Checked mid-scroll at 1440 and 390 px. No text moves anywhere on the page.
- Small hover and focus touches only: arrows nudge 4 px, underlines thicken, and buttons change fill.
- The page has no JavaScript.

## Inner pages

The same rule carries through: the page title leads with its verb in italic, and the first screen of every page holds a name, one sentence, and one action.

- **What We Do** and its four programs (Trail Patrols, Mounted Patrols, Restoration, Kids in Nature): one page per program on its own field color, titled with PWV's heading, with the program's own photos and PWV's text as short rows. Each ends in the action that fits: Put me on the list, See upcoming workdays, or Ask about an outing.
- **Get Involved:** the four ways in PWV's order (Join Us on the Trail, Attend a Presentation or Workshop, Attend a Public Workday, Become a Member), each as a row with its verb, a sentence, and one action. Board meetings sit below as a plain line.
- **Join:** "How to Join" as the four verb rows, PWV's "Do you..." questions as a list, what members do and don't do ("We do not have any law enforcement responsibility, carry firearms, or patrol with pets"), then the list form and the Friends of PWV newsletter signup.
- **Public Workdays:** What to Expect, What to Bring, and Who Can Participate as three row groups beside the next workdays from the calendar.
- **Trails and the Trail Finder:** the 63 trail descriptions become real pages instead of PDFs: one row per trail with area, and filters for PWV's five interests (Cameron Pass Winter Activities, Stock Trails, Bicycle Friendly Trails, Dogs Off-Leash Trails, and Hiking with Kids). Area pages replace the wide tables with rows that work on a phone. The PDF stays as a download on each trail page.
- **Trail Conditions:** the member reports as rows by trail with the report date first, and the USFS Visitor Center number at the top.
- **Events:** a plain dated list grouped by kind (workdays, guided hikes, presentations, and member events), with iCal links kept.
- **Donate:** Donate online as the one button, Donate by mail and employer matching as rows, then the operating fund, the endowment fund, and the donor walls as plain lists.
- **About Us and History:** the mission, who the members are, and Chuck Bell's own account at reading width in Literata, with one pulled line. The board, committees, documents, and sponsors are lists.
- **Contact:** PWV's ten topic forms as rows ("Ask about..." with the topic), the mailing address, and the USFS Visitor Center.
- **Members' login:** one "Member login" link in the footer, as now on this page.

## Photos used

All from `sites/pwv/docs/photos/`, converted to WebP by `tools/make-assets.mjs`, never enlarged. The `assets/` folder is 1.6 MB, and the whole concept folder, screenshots included, is 4.9 MB.

| File | Where | Shown at most |
| --- | --- | --- |
| `restoration-team-cheering.jpg` (830×587) | First screen (assigned lead) | 792 css px wide |
| `patrollers-talk-with-hiker.jpg` (799×533) | Become a Member | 690 px wide |
| `crew-hillside-rock-steps.jpg` (1280×960) | Attend a Public Workday | 690 px wide |
| `group-hike-strip.jpg` (1989×301) | Find a Trail (the walking strip) | 340 px tall (1.13x) |
| `kids-in-nature-creek-talk.jpg` (1024×576) | Connecting Kids to Nature | 690 px wide |
| `log-bridge-creek-wide.jpg` (2041×944) | Donate | 690 px wide, cropped |
| `brand/pwv-badge.png` (300×300) | Header at 44 px, footer at 96 px | 96 px |

No photo has a caption, a name, or text over it. Alt text says only what is visible.

## Judgment calls

- **The headline keeps PWV's punctuation.** It has no comma before "and reporting" because PWV's sentence has none. Everything I wrote uses the Oxford comma.
- **Photos I chose not to use.** `public-workday-digging-wide.jpg` (PWV's own Public Workdays header) and `crew-lifting-rock-green-hats.jpg` both show name labels on hard hats that can be read at full size, so I used `crew-hillside-rock-steps.jpg`, where the hats are small and in profile. Whoever builds the pick should check those two before using them. `trailhead-table-family.jpg` shows a visiting family's children, so I left it out too.
- **A nickname on a hard hat** in the lead photo is shown as PWV publishes it, at the photo's normal scale, with no zoom and no caption.
- **The Join photo shows a map, not a trash bag.** The inventory says one patroller holds a trash bag; at full size it is an open map, and the alt text says so.
- **Kids in Nature photo.** It shows children on an outing, with name tags already blurred. It has no caption, no quote beside it, and no text over it. The children's quotes from that page are not used.
- **The 2025 numbers** appear once, inside one sentence in the Donate section, as a reason to give. There is no stat strip.
- **The founder's story** is one sentence under "History" in the footer field, with a link to PWV's page.
- **The Cameron Peak Fire** is not named on the homepage. The burn area shows only as the background of crews at work.
- **Find a Trail lists eight area links.** That is more than "one or two text links," but each is a real destination a hiker would pick, and they are rows of detail, not a row of buttons.
- **"Join" in the header and first row, "Become a Member" lower down.** PWV uses both. The header and first-screen links go straight to the list form; the section explains the steps first.
- **Member count is left off** because PWV's pages disagree (see below).
- **Sentences I wrote** are short paraphrases of PWV's facts, each traceable to the brief: the three first-screen sentences, the section sentences for Become a Member, Public Workday, and Kids in Nature, the four "How to Join" rows, and the notes under the rows. Headings are PWV's own, except "Three curricula," a plain label for PWV's "three interactive, in-depth curricula."

## Suggested edits for PWV (nothing was fixed silently)

Shown on this page as PWV wrote them:

- "removing trash and reporting back to the USFS" has no serial comma.
- "tax deductible" (no hyphen), "15 pound pack" (no hyphen), "Monday thru Friday," and "Caring For Northern Colorado Wilderness" (capital "For").
- "the kid's pace" on the Kids in Nature page reads as one kid; "the kids' pace" may be what was meant.

Not shown here, but worth fixing on pwv.org:

- "over 250 individuals" on About Us against "over 300" in the 30-years post and the home hero.
- "650,00 acres" in the 30-years post.
- "princlples," "opportunties," "aslo," "Coloroado," "Privilegded," "Reading the Skys," "normaly," "Trail Descriptons," "All Righs Reserved," and the seal that reads "YEARS YEARS."
- The Endowment Fund link on the Donate page returns 403.

## Files

- `index.html`, `styles.css` (no JavaScript)
- `assets/` (six photos in nine WebP files, plus the badge)
- `concept.json`
- `screens/desktop-first.png`, `desktop-full.png`, `mobile-first.png`, `mobile-full.png`, and `shoot.mjs`
- `tools/make-assets.mjs` (how the photos were converted)

To re-shoot from the repo root: `timeout 180 node sites/pwv/concepts/fable/screens/shoot.mjs` (add `--checks` for the layout report at every required width).
