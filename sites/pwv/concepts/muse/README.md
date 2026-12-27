# Put Me on the List

The homepage is one open crew list with three jobs on it: put your name down, pick a trail, or pay for the work. PWV's own next step for a new member is literally "Put me on the list," so the page takes that phrase at its word and turns the whole site into the list, set at full size in black type, ruled into rows, and filled with real names, months, and places instead of slogans.

## How the three tasks work

The first screen is a solid charcoal field. The lead photo, two volunteers digging in yellow hard hats, spans the container, and the headline sits in a charcoal panel that overlaps the photo's lower right edge, away from the people, with a thick gold bar where the panel meets the photo. Because the panel is the same charcoal as the ground, it reads as the ground itself rising into the photo, not as a card placed on top of it. On phones the photo comes first and the panel follows below it, so no text ever sits on a face.

Directly under the headline, still on the first screen on desktop and phone, the list opens with three plain choices in uneven columns (five, four, and three of twelve), divided by the gold list bar rather than by boxes:

1. **Become a volunteer ranger.** One sentence gives the calendar: recruitment opens each January, interviews in March and April, and field training in May. The action, "Put me on the list," goes to the recruitment contact form.
2. **Find a trail.** One sentence says what the Trail Finder holds and that conditions come from PWV members. The action goes to Find a Trail, with a smaller text link to Trail Conditions.
3. **Donate.** One sentence gives the reason: no paid staff, so every dollar goes to the work. The action goes to Colorado Gives.

Actions in the choices are large underlined links with a 4 px gold underline, not color-block buttons, because the list is something you read down and sign. The header keeps Donate as its one solid cream button, with Join and Find a trail as text links, all visible at 390 px with no menu.

Every section below repeats the same working parts, a name, one sentence, and one solid button, beside ruled rows of real detail:

- **Become a Member** rows give the three recruitment steps with their months, what a patrol does, and what it takes, including the non-patrolling ways to serve.
- **Attend a Public Workday** rows give What to Bring, what PWV provides, and who can come.
- **Find a Trail** rows are the seven areas by name, set large like entries on the list, plus the by-interest groups. A wide meadow photo closes the section.
- **Kids in Nature** rows name the three curricula and carry PWV's own line about kids who have never been in the mountains.
- **Restoration** puts the 2025 tree count inside a sentence, gives Mounted Patrols its own row, and treats the Cameron Peak Fire as work in one plain row.
- **History** is one quiet line about Chuck Bell and the 113 visitors, with his quoted words attributed to him in the sentence.
- **Your Donation Matters** closes on a solid gold field with ink text, one forest Donate button, and the mail-in form as a text link.

Visible homepage text outside the footer contact details is about 445 words, counted with a script against the built HTML.

## Type

**Alegreya Sans Black (900)** is the assigned display face, used for the headline, section headings, choice names, and area names. It is the closest Google relative of PWV's own Trebuchet MS, a humanist sans with calligraphic warmth, and at Black weight pushed to full width it stops looking like a system font and starts looking like a voice: friendly, direct, and a little informal, which is how a volunteer crew talks. The headline sets "Love the trails?" in white and "Help take care of them." in badge gold, both at display size, sized with a viewport-height term (`clamp(36px, calc(3.2vw + 2.4vh), 68px)`) so short laptop screens keep the photo and the three choices in view.

The text face is **Alegreya Sans** in 400, 500, 700, and 800. Keeping one family does two things: it stays honest to PWV's single-face Trebuchet site, and it makes the list feel written by one hand, with weight doing the work that a second family would. Its open apertures and tall x-height stay readable at the generous sizes this audience needs. Body text is 20 px on desktop and 18 to 19 px on phones, row labels are set in Black at 20 px, and tap targets are at least 48 px in the header, the choices, and the buttons.

## Palette

All colors come from PWV's badge and live CSS. Each color has one job:

| Role token | Hex | Job |
| --- | --- | --- |
| `--charcoal` | `#4D4D4F` | First-screen ground and headline panel, body text on cream, Restoration ground |
| `--cream` | `#F6EFDC` | Page ground below the first screen, primary button on dark, text on charcoal |
| `--forest` | `#174314` | Headings and primary buttons on cream, Public Workday ground |
| `--badge-green` | `#0B5D1E` | Hover state for forest buttons only |
| `--gold` | `#D4BC4E` | List bars, large display type on dark, row labels on dark, closing ground |
| `--brown` | `#8C4303` | Row labels, text links, and focus outlines on cream |
| `--ink` | `#252525` | Text on gold, footer ground |

Checked contrast pairs, computed from the hex values: white on charcoal 8.43:1; cream on charcoal 7.35:1; gold on charcoal 4.46:1, used only for display type and 20 px Black labels, which qualify as large text; charcoal on cream 7.35:1; forest on cream 9.89:1; white on forest 11.36:1; gold on forest 6.00:1; brown on cream 6.27:1; white on badge green 8.08:1; ink on gold 8.10:1; cream on ink 13.36:1. Gold never appears as text on cream or white. Focus outlines are brown on light grounds and gold on dark grounds.

## Layout and grid

One container, capped at 1320 px, and one 12-column grid hold every section at 1440, 1024, 768, and 390. Sections split five and seven: name, sentence, and action in the five, detail rows and photos in the seven. The workday and restoration sections run the same split on forest and charcoal grounds so the page changes color without changing its working shape, and the first section under the dark hero is a cream text section rather than a bright photo band. Below 980 px everything stacks on the same grid with the heading above its rows, so no column is left half empty. Photos sit sharp-cornered inside the grid at or below their true resolutions, never upscaled past about 1.25x, and the badge shows clean at 54 px in the header and 72 px in the footer, well under its 300 px source.

## Motion

Two motions, both invented for the list idea, both CSS only, and both gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with `animation-timeline` in its own declaration after the shorthand and `overflow: clip` on the page:

1. **The list line fills.** The gold bar over each section heading grows from a stub to its full 64 px as the section enters, on a `view()` timeline, the way a line on the list gets filled in. Every intermediate state is a shorter solid bar, so nothing looks broken mid-scroll.
2. **The panel sets.** As the visitor starts to scroll, the headline panel rises 10 px deeper into the photo on a `scroll()` timeline over the first 320 px, a small nod to the crew in the photo setting their work into the trail.

With reduced motion, or in a browser without scroll-driven animations, both elements sit at their finished states and the page is complete and static. No motion ever moves text that someone is reading.

## Inner pages

The list system carries inward without new inventions. Each inner page opens with its name in Black, one sentence, and one action on cream or charcoal, then works in ruled rows.

- **What We Do and its four programs** (Trail Patrols, Mounted Patrols, Restoration, and Kids in Nature) each get the five-and-seven section treatment: program name, PWV's own sentence, one action, and rows for the real detail, with that program's photos inside the grid at true size. They are never presented as equal cards.
- **Get Involved** is the list itself at page scale: Join, Public Workdays, and Guided Hikes as full rows with months, hours, and actions.
- **Join** becomes a form-like page of rows, January, March and April, and May, ending in the single "Put me on the list" button instead of burying it.
- **Public Workdays** keeps What to Expect and What to Bring as labeled rows, with upcoming workdays as dated rows that hide themselves after their dates.
- **Trails and the Trail Finder** list the seven areas as large entries, and each of the 63 trail descriptions becomes a row opening to its own page of text, replacing the PDF-only lists, with the PDF kept as a download link on each trail page.
- **Trail Conditions** is a dated list of member reports, newest first, each row naming the trail, the date, and the condition in one sentence, with the Visitor Center phone number at the top.
- **Events** is the same dated row system, with board meetings and workdays in one list and past events hidden by date.
- **Donate** uses the gold closing field, one sentence about where a dollar goes, the Colorado Gives button, and rows for mail-in giving and employer matching.
- **About Us and History** run the mission statement as a large lede, then rows for the board, sponsors, and documents. History gives Chuck Bell's account room as plain prose, not a timeline graphic.
- **Contact** is a list of the ten topics as rows, each with its own form link, plus the mailing address and the USFS Visitor Center block.
- **Members** stays out of the main navigation. The footer holds one Member login link, and the members' area keeps its own plain pages behind it.

## Photos used

All photos are PWV's own, copied from `sites/pwv/docs/photos/` and converted to WebP at quality 78. The whole concept folder stays under about 6 MB.

- `public-workday-digging-wide.jpg` (1628x589), the assigned lead, shown full container width and cropped by height only, with the panel on the side away from the people.
- `patrollers-talk-with-hiker.jpg` (799x533) under Become a Member, shown at about 520 px on desktop.
- `crew-lifting-rock-green-hats.jpg` (1280x960, served at 1000 px) in Attend a Public Workday.
- `patroller-in-meadow-wide.jpg` (1667x580, served at 1400 px) closing Find a Trail.
- `kids-in-nature-creek-talk.jpg` (1024x576) under Kids in Nature. No child is named or captioned, no text sits over any face, and no children's quote appears beside it.
- `mounted-patrol-pack-horses.jpg` (1132x809, served at 1000 px) and `bridge-little-beaver-finished.jpg` (1280x960, served at 1100 px) in Restoration.
- `photos/brand/pwv-badge.png` (300x300), shown small and clean, never cropped, redrawn, or animated.

## Judgment calls and suggested edits

- The hero subline, "Volunteer wilderness rangers for the U.S. Forest Service, Canyon Lakes Ranger District," is my plain wording of brief facts, added because the headline alone does not name who is asking. Every other fact, month, and number comes from the brief or the crawl.
- Two PWV sentences are shortened in my own words rather than quoted: the Kids in Nature pace line and the after-the-fire line. Chuck Bell's "a fairly large corps of trained volunteers" is quoted and attributed. Nothing is presented as a quote beside a photo of someone who did not say it.
- The action links in the three choices are underlined text rather than buttons, by design. If Haydn wants more affordance, the cream button style from the header can replace them without changing the layout.
- Suggested edits for PWV, not fixed here: the member count reads "over 250" on About Us and "over 300" in the 30-years post and hero, and this page avoids the number; "650,00 acres" in the 30-years post; "princlples," "opportunties," "aslo," "Coloroado," "Privilegded," "Reading the Skys," "normaly," "Trail Descriptons," and "All Righs Reserved" across the site; the 30-years seal reading "YEARS" twice; and the broken Endowment Fund link on the Donate page.
