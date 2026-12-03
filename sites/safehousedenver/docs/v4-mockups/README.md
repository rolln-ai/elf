# SafeHouse Denver v4: five dark mockups of the home page

Mockups only. The live site, the day branch and PR #16 are untouched and nothing was deployed. Each mockup is one static HTML file with inline CSS, fonts from [fonts/](fonts/) (all SIL Open Font License, licences beside them) and SafeHouse Denver's own logo file. No remote requests, no script, no animation, no photographs, no invented words or figures: every line of copy is from the site's content files.

![All five at 1440 and 390](contact-sheet.png)

- Why v3 read as generated: [slop-list.md](slop-list.md) (16 items)
- What the mockups were drawn from: [references.md](references.md)

## The five

| # | Idea | Reference | Type and colour | Slop items it removes |
| --- | --- | --- | --- | --- |
| 1 | **Night edition.** A newspaper front page in reverse: nameplate, double rule, the question as the headline, the five choices as ruled index lines with SafeHouse's own sentence beside each, the crisis line in a side column behind a column rule. [HTML](mockup-1.html) · [1440](png/mockup-1-1440.png) · [390](png/mockup-1-390.png) · help path: [HTML](mockup-1-path.html), [1440](png/mockup-1-path-1440.png), [390](png/mockup-1-path-390.png) | Long Now, Pioneer Works Broadcast | Newsreader only (roman, italic, small caps by tracking). Warm black `#121110`, paper `#ece6d9`. | All 16. The right column now has a job (11), italic is the second voice (14), the logo's house sits in the nameplate in its real purple (15). |
| 2 | **The number.** The crisis line set like a type specimen, as wide as the page. The question and choices sit under it as a two-column index. A better order for a caller; a worse one for someone not ready to call. [HTML](mockup-2.html) · [1440](png/mockup-2-1440.png) · [390](png/mockup-2-390.png) | Klim Type Foundry | Besley (a Clarendon) with Public Sans for small text. Black `#0c0b0b`, cream, and the logo's purple as the one filled button. | 1–9, 11–16. Keeps a small kicker over the number (12, mild). Says the number twice at 1440 if the button counts (5, mild). |
| 3 | **Directory board.** A building's lobby sign at night: one white panel with the number, then five rows in a road-sign sans under heavy white rules, each row saying where it leads. [HTML](mockup-3.html) · [1440](png/mockup-3-1440.png) · [390](png/mockup-3-390.png) | Barbican, NTS | Overpass only. Night blue `#0a1724`, white. | All 16. The plainest of the five; whole first screen visible at 390 with room left. |
| 4 | **Wall text.** A dark gallery wall. The five choices are the display type; the question is a small italic caption over them and the crisis line is the wall label beside them. [HTML](mockup-4.html) · [1440](png/mockup-4-1440.png) · [390](png/mockup-4-390.png) | Rijksmuseum, Janus Films | Libre Caslon Display and Text. Green-black `#0f1512`, cream, lilac for captions only. | 1–11, 13–16. The lilac caption is close to item 12. |
| 5 | **One-sheet.** A film poster in black and white: the question as the title in condensed capitals, the choices as the cast list, the crisis line as the billing block along the bottom edge at every width. [HTML](mockup-5.html) · [1440](png/mockup-5-1440.png) · [390](png/mockup-5-390.png) | A24, NEON, Fotografiska | Big Shoulders Display with Public Sans. Black `#070707`, white, no colour but the logo. | All 16. Loudest of the five; the capitals shout a question that should be asked quietly. |

All five keep the same structure as v3: the question, the five choices in the same order with the same labels and links, the crisis line, the 911 sentence, the free-of-charge and Spanish note. No mockup replaces "What do you need right now?"; mockup 2 only moves it under the number.

## Recommendation: mockup 1, Night edition

1. **It is the only one that starts from SafeHouse's own identity.** Their wordmark is a wide serif with letterspaced "DENVER" under it. A serif nameplate with the purple house beside it reads as theirs. v3 and mockups 3 and 5 could belong to anyone.
2. **It does the most work on the first screen.** Each choice has SafeHouse's own sentence beside it, so a reader knows what the row leads to before tapping. The side column holds the number, who answers, 911 and the Spanish link, and nothing is left empty.
3. **It is quiet.** Roman and italic, two greys, hairlines. Someone reading this at night on a phone gets a calm page without the "calm app" palette.
4. **It is not a rebuild.** Same components and content as v3. The change is the type (Newsreader for Lexend), the colour tokens, square corners, and deleting the house, the arrows and the amber. The help path already works in the same system: [mockup-1-path.html](mockup-1-path.html).

### What I would borrow from the others

- **From 5:** the full-width call bar along the bottom edge on desktop as well as on phones, once the side column's number has scrolled away.
- **From 3:** its destination labels ("Emergency Shelter", "Someone I know is experiencing abuse") where SafeHouse's sentence is long, and its heavier rules for the 200% zoom layout.
- **From 2:** the number at specimen size on the help-path pages, where calling is the whole point of the page.
- **From 4:** nothing structural. Its lilac is the weakest colour in the set.

### How it keeps the safety pieces

- **Leave this site (quick exit):** fixed to the top-right corner at every width, square, outlined, with the "Esc twice" hint at 1440. Same link target and keyboard shortcuts as v3 (`FixedTools.astro`); only the skin changes. It is outlined, not filled, so the call stays the one filled element.
- **Sticky crisis line:** at 390 a full-width paper-coloured bar fixed to the bottom edge, "Call 24 hours (303) 318-9989". On the in-danger path it becomes "Call 911". It is a flat bar, not a pill in a bar. At 1440 the number is the filled block at the top of the side column.
- **Safety strip:** the one line at the top, in the page flow, never sticky: "Safety alert: Internet usage can be monitored and is impossible to erase completely." with "How to browse more safely". At 390 it shortens to "Safety alert". The disclosure behaviour of v3's `Notice.astro` is unchanged; the mockup shows it closed.
- **DemoNote:** "· Preview" on the safety line and "About this preview" at the foot, as now. The mockup shows the first sentence only.

## Not done, not checked

- These are pictures of a first screen. No keyboard, screen-reader, zoom or contrast testing was done on them, and no contrast ratios were measured.
- The Spanish page was not mocked up.
- The reference scan used Playwright only; no Firecrawl server was available in this session (see [references.md](references.md)).

## Files

- `mockup-1.html` … `mockup-5.html`, `mockup-1-path.html`
- `png/mockup-{n}-1440.png`, `png/mockup-{n}-390.png` (first screen, 1×), `contact-sheet.png`
- `v3-live/` (the v3 shots the slop list was written from)
- `references/` (12 sites at both widths, `refs-sheet.jpg`, `urls.json`)
- `fonts/` (Newsreader, Besley, Overpass, Libre Caslon Text and Display, Big Shoulders Display, Public Sans)
- `scripts/shoot.mjs`, `scripts/sheet.mjs` and their lists. Re-render: `cd docs/v4-mockups && NODE_PATH=$(npm root -g) node scripts/shoot.mjs scripts/mockups.json png`
- `usage-v4.json` (this thread only, role art-direction)
