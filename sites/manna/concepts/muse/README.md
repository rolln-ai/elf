# Soil to Window

## The big idea

Manna grows food on a hillside labyrinth garden above Durango, cooks it in the Community Kitchen below, and hands it through a take-out window on the same campus. The homepage follows that short downhill trip, from the aerial view of the beds and the town behind them, to the window, the Resource Center, the garden beds at ground level, the Culinary Program kitchen, and the people who give and volunteer. The aerial is place, so Manna's own people arrive immediately below the first screen, at full width, and carry every section after it.

## Type

- Display: Bricolage Grotesque, ExtraBold (800), set huge for the assigned headline and section headings. Its ink traps and slightly irregular grotesque forms have the hand-worked character of a garden sign without using a script or a chalkboard face, and its weight holds up on the dark olive ground.
- Text: Atkinson Hyperlegible (400 and 700). It was designed for low-vision readers, which suits an audience that includes older neighbors, people reading on old phones, and people in a hurry to find hours. Body text is 20 px on desktop, 19 px on tablets, and 18 px on small phones, with a 1.55 line height.
- The wordmark in the header is live text in Bricolage Grotesque, because Manna's logo files sit on light grounds and the brief allows rebuilding the wordmark on dark grounds. The full build should ask Manna for a reversed logo file.

## Palette

Role tokens, all from the brief (section 6):

| Token | Hex | Role |
| --- | --- | --- |
| `--olive-dark` | `#4F5210` | First-screen ground, hero panel, garden band, olive buttons |
| `--orange` | `#FA9D1C` | Primary Donate button, underlines, gift row lines, focus outline |
| `--cream` | `#FBF6EC` | Light ground, text on olive and crimson |
| `--ink` | `#1F1A17` | Body text, text on orange |
| `--crimson` | `#970F3F` | Donate band, crimson buttons, text links on light grounds |
| `--crimson-deep` | `#5E0A27` | Footer ground |
| `--white` | `#FFFFFF` | Section ground, headline and header text |

Checked WCAG pairs (ratios from brief section 6, all pairs used in `style.css`): white on dark olive 8.25 to 1, cream on dark olive passes by the same measurement family (white is the weaker case and passes), ink on orange 8.13 to 1, white on crimson 8.55 to 1, cream on crimson 7.94 to 1, crimson on cream 7.94 to 1, dark olive on cream 7.65 to 1, ink on cream 16 to 1, and orange on deep crimson 6.40 to 1. White text never sits on orange, and manna-olive `#85891A` is not used for text anywhere.

## Layout and grid

One shared shell (`min(1368px, 100% - 3rem)`) and one 12-column grid hold the header, the food line, the hero, every section, and the footer, at 1440, 1280, 1024, 768, and 390 px. Photos are square-cornered, which is a deliberate break from the current site's uniform rounded cards, and buttons alone are pills. The first screen is a solid dark olive frame: the aerial photo spans all 12 columns, and the headline sits in a solid olive panel that steps up over the photo's lower edge on desktop. There is no gradient and no scrim. On phones the photo comes first and the headline panel sits below it on solid olive. Display type is sized with `clamp()` using both `vw` and `vh`, so the headline and the photo both read clearly at 1440 by 900 and 1280 by 720, and no heading breaks inside a word.

Below the hero, each section uses the same grid in a different arrangement. Take-Out Meals and the Garden put a 7-column photo beside 5 columns of copy, the Resource Center puts 5 columns of copy beside a 7-column photo with a smaller Food Market photo under the copy, the Culinary Program pairs copy with a taller kitchen photo, the Community Kitchen is a wide prose block, Donate is a crimson band of gift sentences, and Volunteer closes with a full-width greenhouse group photo over prose. There are no card rows, no icon strips, and no stat strips. Numbers appear only inside sentences.

Top actions: Donate is the solid orange button in the header, Volunteer is the outlined second action, and the take-out window line sits under the header with the address and a `tel:` phone link. All three are visible on phones without a menu. Each block below has one solid button at most, plus text links.

## Motion

Two CSS-only scroll-driven motions, both gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with `animation-timeline` in its own declaration after the shorthand, and `overflow: clip` on ancestors. With reduced motion, or in a browser without scroll timelines, the page is fully static and complete.

1. The window opens. The take-out window photo starts clipped at 44 percent from the top and unclips as it enters the viewport, the way the serving window opens at 9am. It is tied to that one photo and that one daily act, and it never moves text.
2. The bed row is planted. Each gift sentence in the Donate band is topped by an orange line that grows from left to right as it enters, like a row going into a garden bed. It sits above the sentence about growing a garden bed and its neighbours, and every in-between state is a shorter straight line, so nothing looks broken mid-scroll at 1440 by 900 or 1440 by 1110.

No spiral is drawn or rotated. The labyrinth appears only as Manna's own photograph.

## Inner pages

- Take-Out Meals: olive ground, the take-out window portrait at full width, hours first, then the rotating menu, the Community Fridge, and the Community Pavilion.
- Resource Center and Food Market: white ground, hours and the barrier-free statement first, then services as headed prose (SNAP, ID, housing, jobs, prescriptions, showers, mail, Business Center, Community Closet, Laundry Love), with partner organisations listed plainly.
- Community Kitchen and Backpack Program: cream ground, kitchen photos large, ingredient sources in prose, and the Backpack contents listed as Manna lists them.
- Culinary Program: cream ground, student photos, what graduates earn, guest chefs, and the application path, with session dates managed by staff so nothing goes stale on the homepage.
- Garden: olive ground, ground-level bed and greenhouse photos, the harvest sentence, and garden volunteering.
- Housing and WAGEES: white ground, each program as headed prose with its real status (Rapid Rehousing full, WAGEES by referral only), and the Resilience House with the donor quote Manna publishes.
- Volunteer: cream ground, roles in prose, the honest enrollment pause, group and garden volunteering, and community service hours.
- Donate: crimson band opens the page, gift sentences with the planted row line, the Colorado tax credit, checks, food and hygiene donations, and legacy giving.
- Our Story: cream ground, mission, vision, and values in Manna's words, and the 1985 origin told quietly and verbatim.
- Events: dated items live here only, each with its date in the heading, hidden automatically once past.
- Contact: address, phone extensions, and program emails from the brief, with no embedded map.

## Photos used

All from `sites/manna/docs/photos/`, copied into `assets/` as WebP at 1600 to 2000 px wide (about 1.9 MB total): `garden-labyrinth-aerial.jpg` (hero), `takeout-window-handoff.jpg`, `resource-desk-help.jpg`, `market-shopper-shelves.jpg`, `garden-volunteers-raised-bed.jpg`, `culinary-students-kitchen.jpg`, and `garden-volunteers-group.jpg`. No one is named, no caption assigns a role Manna does not give, and no text sits over a face. `neighbor-with-dog.jpg` is not used.

## Judgment calls and suggested edits

- The hero support paragraph combines two brief facts (the onsite garden sentence and the produce sentence). A few long Manna sentences are tightened without changing their facts, for example the Community Kitchen sentence and the Culinary Program certificates. Every other line is Manna's own words, a heading from their site, or a plain fact from the brief.
- The $25 gift line is left out because Manna's page reads "$25 can provide a month of weekend of meals for a child in our Take-Home Backpack Program." Suggested edit for Manna: "a month of weekend meals."
- Resource Center hours are written as one sentence ("Tuesday, Thursday, and Friday, 9am to 1pm, and Wednesday, 3pm to 7pm") from the brief's day-by-day list, which says the same thing.
- Other slips on Manna's site, listed for the full build and not shown here: garden volunteering "Thursdays from 9 AM - 11 PM" (likely 11 AM), "assocaited," "questionairre," and a footer that reads "© 2024."
- Rapid Rehousing is left off the homepage because Manna says it is full and not taking new applications. The Housing inner page plan carries its full status.
- The header navigation hides below 1024 px so Donate, Volunteer, and the food line keep the first screen. Every destination remains reachable in the page body and the footer.

## Checks

Visible homepage text is 411 words in the main content and 444 including the header, not counting the footer. The page was checked at 1440, 1280, 1024, 768, and 390 px for horizontal scroll (`document.documentElement.scrollWidth <= innerWidth`), heading order (one `h1`), alt text on every image, visible focus states, and keyboard access. Screenshots are in `screens/`, made by `screens/shoot.mjs`.
