# Design review: St. Francis Center

- Reviewer thread: `Elf Day: stfrancis design review`
- Preview URL: https://stfrancis.elf.rolln.ai/
- Reviewed at: (America/Denver)
- Status: review round closed by the builder on 2026-12-11. 14 findings fixed, 1 decided and kept with its reason (D10), and 1 decided by Haydn (D2: he kept the dusk hero on 2026-12-11). See "Resolutions" under the review.

The builder wrote three parts of this file: Brand rationale, Color and contrast, and Science-led check. The reviewer's findings, AI-slop audit, and swap test are under "Design review (Claude Opus 5.5)". The builder's answer to each finding is in "Resolutions" right after the findings table.

## Brand rationale

The site is built from the blend concept in `concepts/blend/`. Haydn chose the header of one concept and the content and doors of another.

**Type.** Body text is Atkinson Hyperlegible Next. The Braille Institute commissioned it for low-vision readers, and its letterforms are drawn to be told apart: the capital I, lowercase l, and numeral 1 differ, and the zero carries a slash. Many guests read this site on an old or cracked phone, in sun or at night, so the body face was picked for them first. Body text is 18 px on every screen, with a line height of 1.5 and lines of about 64 characters. No text on the site is smaller than 18 px. Display type is Source Serif 4, a sturdy text serif that stays readable at the sizes of the headline and the hours. Nothing is set in capitals. Both fonts are served from this site.

**Color.** Every color comes from St. Francis Center's own material. The green is the bottle green of the house-shaped key fob that appears in three of the 2025 photos and on the current home page. The orange and teal are the two colors of the 2025 campaign graphics. The darkest ground is Curtis Street at night, and the maroon-brown under it is the awning over the Day Center door. The page starts dark at the door, turns to a warm morning tint, and reads on a daylight paper for the long sections.

Orange is both the action color on dark grounds and the ground of the Housing block (D10). I kept it, for three reasons. First, it is one idea, not two: on this site orange is the light. It is the lit button on the dark grounds, the line of light under the door, the lit edge of the visit panel, and then, in Housing, the whole room, because that block is about a door of one's own. Second, it is the organization's own code: in the 2025 campaign orange is the housing color (the "Housing Solutions" label and the frames around the housing photos). Third, the button rule still holds for a visitor. A button is never orange on orange: on the Housing block it is green with paper text, the same button every light ground uses, and it reads at 3.86:1 against the orange (3.07:1 at worst in the color-vision simulations). The block appears once, on the home page only. If Haydn would rather keep orange for actions alone, the change is one class on the section: `g-housing` to `g-morning`, with the contrast pairs already in the table.

Teal earned one job and lost the rest. It is the ground behind David's quote on the home page and the Impact Report page, with dark text, as the 2025 Impact Report sets it. It is never text, never a button, and never a marker.

**Layout.** One 12-column grid at every width. The first screen is the Day Center door at dusk with people arriving, then St. Francis Center's own mission sentence, with today's hours, the address, and the phone number beside it. Inner pages repeat that title band and the visit panel where a guest would want it. The hours sign is a table drawn like the sign on a door, with a green top edge, and it marks today's row in words.

**Motion.** Three motions, all tied to scroll and all about a door. A line of light spreads under the door as the first screen leaves. The four links in the goal sentence always carry a thin underline, and a green mark grows over it as they come into view. The Day Center doors and the Employment Services doors swing open over their photos. Nothing moves on load. With reduced motion, or in a browser without scroll-driven animations, the doors rest open and nothing is hidden.

**Imagery.** Photos are St. Francis Center's own. Four are by Marc Piscotty and are credited in the footer. The Donate page opens on a guest smiling and holding up a peace sign in the Day Center hall, Get help ends on a guest's smile, and each of the four share images has a person in it. No stock photos and no AI images. Nobody is named, because the source never names anyone in a photo. No text sits on a photo. On phones the photo comes first and the copy follows on a solid color.

**Style-board idea.** The task asks which style-board idea this borrows. There is no `style-board/` folder in this branch, so I could not cite an entry. The ideas this site carries came from the two concepts in `concepts/gpt-alt/` and `concepts/fable/`: the dusk-to-morning ground sequence and the door that opens onto a photo.

**Swap test.** The key fob green, the door motion, the hours sign, and the noon close on the third Wednesday would mean nothing on another nonprofit's site. The header and footer structure would move anywhere, and that is fine for the parts people use to find their way.

## Color and contrast

One token list in `src/styles/tokens.css`, in two tiers. The first tier names the brand's colors. The second gives each a job. `src/styles/global.css` uses only the jobs. `scripts/contrast.mjs` reads the token file and a declared list of every pair the CSS uses, and `pnpm build` runs it first. A pair under its threshold stops the build.

### Rules the palette follows

- Two dark grounds, two light grounds, the brand green, and one action color.
- The solid button has one look per ground: orange with dark text on the dark and green grounds, green with paper text on the light, orange, and teal grounds. Donate and Get help use the same button.
- White is never set on the orange or the teal. Text on both is the night color.
- Orange and teal are never text on a light ground.
- Links in running text are underlined. Hover thickens the underline, and focus draws the ring.
- Nothing is told by color alone. Today's row in the hours sign carries the word "Today" as well as the green band, and a closed day says "Closed today" in words.

### Tokens and their roles

<!-- tokens:start -->
| Token | Value | Role |
| --- | --- | --- |
| `--ground-night` | `--night` #21171a | masthead, menu, phone dock, footer |
| `--ground-awning` | `--awning` #332126 | the arrival copy on the home page and every inner page's title band |
| `--ground-morning` | `--morning` #efd4b9 | the goal and the Day Center on the home page; the first band of an inner page |
| `--ground-paper` | `--paper` #fff8ed | the default page ground, the hours sign, form fields |
| `--ground-green` | `--green` #014534 | Outreach, the closing ask to give, and one band per inner page at most |
| `--ground-housing` | `--orange` #e37e4a | the Housing block, in the campaign's own housing color; large text only |
| `--ground-quote` | `--teal` #38a9a3 | the resident's quote, as the 2025 Impact Report sets it; large text only |
| `--text-on-dark` | `--cream` #fbefdf | all text on night, awning, and green |
| `--text-on-light` | `--ink` #28221e | body text on morning and paper |
| `--text-on-color` | `--night` #21171a | text on the orange and the teal |
| `--heading-on-light` | `--green` #014534 | display headings on morning and paper |
| `--action` | `--orange` #e37e4a | button fill on night, awning, and green |
| `--action-text` | `--night` #21171a | its label |
| `--action-hover` | `--lamp` #f6ab7d | its fill on hover |
| `--action-light` | `--green` #014534 | button fill on morning, paper, orange, and teal |
| `--action-light-text` | `--paper` #fff8ed | its label |
| `--action-light-hover` | `--green-deep` #062e24 | its fill on hover |
| `--marker` | `--green` #014534 | today's row and the Closed today line in the hours sign, and the sign's top edge |
| `--marker-text` | `--paper` #fff8ed | text in today's row and in the Closed today line |
| `--mark` | `--green` #014534 | the underline under the goal sentence's four links |
| `--field-border` | `--ink` #28221e | form field edges |
| `--rule-on-light` | `--stone` #7f7264 | table and list lines on morning and paper |
| `--rule-on-dark` | `--dusk-line` #a48d7e | lines on night and awning |
| `--light` | `--orange` #e37e4a | the light under the door, and the edge of the visit panel |
| `--door` | `--green` #014534 | the Day Center door leaves (decoration) |
| `--focus-dark` | `--night` #21171a | focus ring, middle band |
| `--focus-light` | `--paper` #fff8ed | focus ring, inner and outer bands |
<!-- tokens:end -->

### Contrast table

Thresholds are WCAG 2.2: 4.5:1 for text, 3:1 for large text, and 3:1 for non-text marks. The fifth column is the same pair with `prefers-contrast: more`.

<!-- contrast:start -->
| Foreground | Ground | Kind | Ratio | Level | More contrast | Where |
| --- | --- | --- | --- | --- | --- | --- |
| `--text-on-dark` #fbefdf | `--ground-night` #21171a | text | 15.40:1 | AAA | 21.00:1 | Masthead, menu, phone dock, and footer text |
| `--text-on-dark` #fbefdf | `--ground-awning` #332126 | text | 13.36:1 | AAA | 21.00:1 | Headline, visit panel, and inner page title bands |
| `--text-on-dark` #fbefdf | `--ground-green` #014534 | text | 9.73:1 | AAA | 15.52:1 | Outreach and Give copy |
| `--text-on-light` #28221e | `--ground-morning` #efd4b9 | text | 11.05:1 | AAA | 21.00:1 | Body text on the morning ground |
| `--text-on-light` #28221e | `--ground-paper` #fff8ed | text | 14.88:1 | AAA | 21.00:1 | Body text on paper, the hours sign, and form fields |
| `--heading-on-light` #014534 | `--ground-morning` #efd4b9 | text | 7.77:1 | AAA | 15.52:1 | Headings and the Since 1983 line on morning |
| `--heading-on-light` #014534 | `--ground-paper` #fff8ed | text | 10.46:1 | AAA | 15.52:1 | Headings on paper |
| `--text-on-color` #21171a | `--ground-housing` #e37e4a | large text | 6.11:1 | AAA | 7.35:1 | Housing block: heading, lead, and the 595 sentence (all large) |
| `--text-on-color` #21171a | `--ground-quote` #38a9a3 | large text | 6.13:1 | AAA | 7.37:1 | David's quote and its source line (large) |
| `--action-text` #21171a | `--action` #e37e4a | text | 6.11:1 | AA | 7.35:1 | Button label on dark grounds (Donate, Get help) |
| `--action-text` #21171a | `--action-hover` #f6ab7d | text | 9.18:1 | AAA | 11.04:1 | The same button on hover |
| `--action-light-text` #fff8ed | `--action-light` #014534 | text | 10.46:1 | AAA | 15.52:1 | Button label on light grounds |
| `--action-light-text` #fff8ed | `--action-light-hover` #062e24 | text | 13.98:1 | AAA | 21.00:1 | The same button on hover |
| `--marker-text` #fff8ed | `--marker` #014534 | text | 10.46:1 | AAA | 15.52:1 | Today's row and the Closed today line in the hours sign |
| `--action` #e37e4a | `--ground-night` #21171a | non-text | 6.11:1 | pass | 7.35:1 | Button edge on the masthead, dock, and menu |
| `--action` #e37e4a | `--ground-awning` #332126 | non-text | 5.30:1 | pass | 7.35:1 | Button edge on the title bands |
| `--action` #e37e4a | `--ground-green` #014534 | non-text | 3.86:1 | pass | 5.43:1 | Button edge on the Give band |
| `--action-hover` #f6ab7d | `--ground-night` #21171a | non-text | 9.18:1 | pass | 11.04:1 | Hovered button edge on night |
| `--action-hover` #f6ab7d | `--ground-green` #014534 | non-text | 5.80:1 | pass | 8.16:1 | Hovered button edge on green |
| `--action-light` #014534 | `--ground-morning` #efd4b9 | non-text | 7.77:1 | pass | 15.52:1 | Button edge on morning |
| `--action-light` #014534 | `--ground-paper` #fff8ed | non-text | 10.46:1 | pass | 15.52:1 | Button edge on paper |
| `--action-light` #014534 | `--ground-housing` #e37e4a | non-text | 3.86:1 | pass | 5.43:1 | Button edge on the Housing block |
| `--action-light-hover` #062e24 | `--ground-housing` #e37e4a | non-text | 5.16:1 | pass | 7.35:1 | Hovered button edge on the Housing block |
| `--marker` #014534 | `--ground-paper` #fff8ed | non-text | 10.46:1 | pass | 15.52:1 | Today's row and the sign's top edge against the sign |
| `--marker` #014534 | `--ground-morning` #efd4b9 | non-text | 7.77:1 | pass | 15.52:1 | The sign's top edge against the morning ground |
| `--mark` #014534 | `--ground-morning` #efd4b9 | non-text | 7.77:1 | pass | 15.52:1 | Underlines under the goal links |
| `--mark` #014534 | `--ground-paper` #fff8ed | non-text | 10.46:1 | pass | 15.52:1 | The same underlines on the Programs page |
| `--field-border` #28221e | `--ground-paper` #fff8ed | non-text | 14.88:1 | pass | 21.00:1 | Form field edges |
| `--field-border` #28221e | `--ground-morning` #efd4b9 | non-text | 11.05:1 | pass | 21.00:1 | Form field edges against the band behind the form |
| `--rule-on-light` #7f7264 | `--ground-paper` #fff8ed | non-text | 4.43:1 | pass | 21.00:1 | Table and list lines on paper |
| `--rule-on-light` #7f7264 | `--ground-morning` #efd4b9 | non-text | 3.29:1 | pass | 21.00:1 | Table and list lines on morning |
| `--rule-on-dark` #a48d7e | `--ground-night` #21171a | non-text | 5.56:1 | pass | 21.00:1 | Dock edge, menu and footer lines |
| `--rule-on-dark` #a48d7e | `--ground-awning` #332126 | non-text | 4.83:1 | pass | 21.00:1 | Lines in the title bands |
| `--light` #e37e4a | `--ground-awning` #332126 | non-text | 5.30:1 | pass | 7.35:1 | The edge of the visit panel and the light under the door |
| `--focus-dark` #21171a | `--ground-paper` #fff8ed | non-text | 16.56:1 | pass | 21.00:1 | Focus ring on paper |
| `--focus-dark` #21171a | `--ground-morning` #efd4b9 | non-text | 12.30:1 | pass | 21.00:1 | Focus ring on morning |
| `--focus-dark` #21171a | `--ground-housing` #e37e4a | non-text | 6.11:1 | pass | 7.35:1 | Focus ring on the Housing block |
| `--focus-dark` #21171a | `--ground-quote` #38a9a3 | non-text | 6.13:1 | pass | 7.37:1 | Focus ring on the quote |
| `--focus-light` #fff8ed | `--ground-night` #21171a | non-text | 16.56:1 | pass | 21.00:1 | Focus ring on night |
| `--focus-light` #fff8ed | `--ground-awning` #332126 | non-text | 14.36:1 | pass | 21.00:1 | Focus ring on awning |
| `--focus-light` #fff8ed | `--ground-green` #014534 | non-text | 10.46:1 | pass | 15.52:1 | Focus ring on green |
| `--focus-light` #fff8ed | `--focus-dark` #21171a | non-text | 16.56:1 | pass | 21.00:1 | The two bands of the focus ring against each other |

Lowest ratios: text 6.11:1 (`--action-text` on `--action`), large text 6.11:1 (`--text-on-color` on `--ground-housing`), and non-text 3.29:1 (`--rule-on-light` on `--ground-morning`). 11 of 12 text pairs reach AAA (7:1).
<!-- contrast:end -->

### Focus ring

Three bands: a 2 px light band, a 3 px dark outline, and a 2 px light band outside it. One of the two tones clears 3:1 on every ground, so the ring shows on night, awning, green, morning, paper, orange, and teal without a per-section override. The table above lists each pair.

`scripts/check-focus.mjs` tabs through all 34 pages at 390 and 1440. It checks that each stop draws the outline and the halo, sits on screen, is not covered by the header or the phone bar, and is at least 24 by 24 px. Last run, after the review fixes: 1,948 stops, 0 problems. `scripts/check-dates.mjs` also opens the phone menu and tabs past its last link: the menu closes, so focus never goes under the open panel (D8).

### Color-vision check

`scripts/cvd.mjs` runs the brand colors through the Machado 2009 matrices for protanopia, deuteranopia, and tritanopia, and prints contrast and lightness for the pairs that sit near each other. `scripts/shoot.mjs --cvd` lays the same matrix over the page as an SVG filter for screenshots.

| Pair | Full color vision | Protanopia | Deuteranopia | Tritanopia |
| --- | --- | --- | --- | --- |
| Green and orange | 3.86:1 | 3.07:1 | 4.43:1 | 3.76:1 |
| Green and teal | 3.88:1 | 4.02:1 | 3.77:1 | 3.90:1 |
| Orange and teal | 1.00:1 | 1.31:1 | 1.17:1 | 1.04:1 |
| Night and orange | 6.11:1 | 5.17:1 | 6.71:1 | 6.06:1 |
| Night and teal | 6.13:1 | 6.77:1 | 5.72:1 | 6.29:1 |
| Green and morning | 7.77:1 | 7.13:1 | 8.24:1 | 7.59:1 |

What it found:

- Green against orange and green against teal stay above 3:1 in every simulation. They differ by lightness, so the green button on the orange Housing block and the green fob against the teal patch hold up without hue.
- Orange and teal have the same lightness. Under any of the three conditions they are close to one color. The site never asks anyone to tell them apart. They never touch, neither carries meaning by itself, and text on both is the same dark color. The one place they come near each other is the home page, where the orange Housing block is followed by a photo and then the teal quote patch.
- In the deuteranopia screenshot the orange Donate button and the orange light under the door turn olive-yellow and keep their contrast against the dark ground.

What changed because of it: teal lost every job except the ground behind the quote, and the Housing block's button is green instead of a second orange or a teal.

Screenshots: `docs/evidence/home-deuteranopia-1440-full.jpg`, `home-protanopia-1440-full.jpg`, and `home-tritanopia-1440-full.jpg`.

### Modes

**Forced colors.** Tested in Chrome with forced-colors emulation, which repaints the page with system colors. Not tested on Windows with a real contrast theme. What it found and what changed:

- The seal is cream artwork on a clear ground. On a light theme it vanished from the header and the Give band. It now keeps a dark disc behind it.
- The middle bar of the menu icon was a gradient, which forced colors removes. In this mode the icon is drawn with borders.
- Buttons keep a visible border. The header, the phone bar, and the footer get an edge, since their grounds go away.
- The doors and the light under the door are hidden. The goal sentence's four links lose their drawn underline and get a plain link underline.
- Today's row in the hours sign gets a heavy rule above and below, and keeps the word "Today". The "Closed today" line gets the same heavy border.
- The quote patch and the dated note keep a border.

Screenshots: `docs/evidence/home-forced-colors-1440-full.jpg`, `home-forced-colors-390-first.jpg`, and `need-help-forced-colors-1440-full.jpg`.

**More contrast.** `prefers-contrast: more` swaps the token values: grounds go to black and white, the morning tint goes, rules become solid black or white, and the green deepens. Every pair is checked in this palette too. Screenshot: `docs/evidence/home-more-contrast-1440-full.jpg`.

**Color scheme.** The page declares `color-scheme: light` in CSS and in a meta tag, so form controls and scrollbars stay light and nothing inverts when the OS is dark. There is no dark mode.

**Reduced motion.** All motion sits inside `prefers-reduced-motion: no-preference` and `@supports (animation-timeline: view())`. Without both, the doors rest open and the light under the door is drawn whole.

**Motion that follows the scroll.** `scripts/check-motion.mjs` runs Chrome with motion on, scrolls each animated element from below the screen to above it, and reads the animation's progress on the way. It fails if the progress never changes or never reaches its end, which is how the frozen light (D1) would have been caught. Last run against the deployed site: 32 checks pass at 390 and 1440 on the home page, Get help, Donate, and Day Center Services, including the reduced-motion state.

### Clarity checks

| Check | Result |
| --- | --- |
| Smallest text on any page | 18 px |
| Text set in capitals | None |
| Reflow at 320 px, which is also 1280 px at 400% zoom | Nothing cut off on 34 pages (`check-overflow.mjs`) |
| WCAG 1.4.12 text spacing at 320, 390, and 1440 | Nothing cut off on 34 pages (`check-overflow.mjs --spacing`) |
| Primary targets: buttons, the phone bar, the menu, and the visit panel's address and phone | At least 44 px tall |
| Short screens (320 by 200, which is 1280 by 800 at 400% zoom) | The phone bar is not fixed. It sits at the end of the page, so the whole screen is for reading (`check-dates.mjs`) |
| Any focusable target | At least 24 by 24 px |
| Address, today's hours, and phone | The footer of every page has all three. The phone bar says whether the Day Center is open and until when. The visit panel on the home page, Get help, Day Center Services, and Contact has all three at the top |
| Phone numbers and address | `tel:` links and a map search link |
| Headings | One h1 per page, no skipped levels (axe) |
| axe-core 4.14.1, 35 pages at 390 and 1440, on both deployed hosts | 0 violations (`docs/axe.json`) |
| Lighthouse 12.8.2, mobile, home | Performance 100, accessibility 100, best practices 100. SEO 69, and the only failed audit is the noindex tag, which is deliberate |
| Lighthouse 12.8.2, mobile, Get help | Performance 100, accessibility 100, best practices 100. SEO 69, for the same deliberate noindex |
| Console errors and failed requests, 34 pages at 390 and 1440 | 0 (`check-console.mjs`) |
| A day in the closures list | The sign, the visit panel, and the phone bar say "Closed today" with the reason, and the day before the phone bar says "Closed tomorrow" (`check-dates.mjs`, with a test date written into the loaded page only) |
| Home page words | 444 at desktop widths, header, footer, and preview note included |

## Science-led check

Against `docs/science-led-design.md`. No number or story was invented to meet a rule.

| Rule | Status | Where | Note |
| --- | --- | --- | --- |
| 1. Lead with real people and genuine smiles | Partly met | Home, first screen and Day Center | The first photo is real people arriving at the door at dusk, blurred with motion, and no face can be read. The first clear smiles are the two men laughing at the information desk, about two screens down. Haydn approved this hero in the blend and chose to keep it on 2026-12-11 (D2). |
| 2. Concrete impact of one gift | Not met | Donate | The source gives no per-gift figure, so none is shown. The one concrete gift fact is the 25% state tax credit for gifts of $250 or more. |
| 3. "Gift," not "Donate" | Partly met | Header, Give band | The task names the header action "Donate". The Give band's sentence says "Gifts of $250 or more". |
| 5. Precise numbers | Met | Home, Housing, Day Center Services | 595 individuals, a 96% retention rate, and 496 guests a day, each as St. Francis Center reports it for 2025. |
| 7. Names, once | Met | Home | David, once, with his own words. |
| 8. Three related claims | Not applicable | | The home page follows the four parts of the goal sentence. |
| 9. Rounded buttons and photo frames | Partly met | Sitewide | Buttons have an 8 px radius. Photos are square-cornered so they can meet the door leaves and the page edge. |
| 11. Write as a person | Partly met | Footer | St. Francis Center's "we" is kept as written. The preview note is in the first person. |
| 13. Statement headlines | Met | Sitewide | "Everyone is welcome." No question headlines. |
| 15. Who it is and isn't for | Met | Home, Get help | "There are no special requirements, nor proof of identification necessary to register." Get help states the rule for anyone under 18. |
| 17. Words match the picture | Met | Home | The Housing number sits beside a woman holding her new keys. David's quote about home sits over a key in an apartment door. |
| 4, 6, 10, 12, 14, 16, 18 | Not applicable | | No sharing prompt, testimonials wall, thank-you flow, or gift amounts on this site. Giving happens on eTransfer's page. |

## Scope

Visuals and brand fit, UX (including mobile), calls to action, accessibility, motion, how titles, headings, and share imagery show up in the design, and an AI-slop audit against `BUILD_STANDARD.md` ("No AI-slop design").

## Findings

| ID | Severity (high/med/low) | Area | Finding | Recommendation | Resolution |
| --- | --- | --- | --- | --- | --- |
| D1 to D16 | | | See "Design review (Claude Opus 5.5)" below for each finding and its evidence | | See "Resolutions" below |

## AI-slop audit

| Banned pattern | Verdict (pass/hit) | Where | Finding |
| --- | --- | --- | --- |
| Generic purple, blue, or indigo gradients and glowing blobs |  |  |  |
| Glassmorphism as the default layout (frosted panels, blur, translucent stacked cards) |  |  |  |
| Stock landing skeleton (centered hero, three icon feature cards, CTA band) |  |  |  |
| Emoji or checkmark bullet lists |  |  |  |
| Inter, or system fonts only, with no typographic point of view |  |  |  |
| Gratuitous sparkles or stars, floating-orb backgrounds |  |  |  |
| Stock marketing copy ("Empower", "Unlock", "Seamless", "Elevate", "Revolutionize"), em-dash-heavy prose, or invented copy |  |  |  |
| Default shadcn/Tailwind looks (uniform rounded cards with soft shadows, identical card grids, SaaS-starter chrome) |  |  |  |
| Fake testimonials or stats, abstract 3D illustrations |  |  |  |
| Animation unrelated to the organization (generic fades, orbiting rings, particle fields) |  |  |  |

## Fixes made

Fourteen findings are fixed, in two commits plus this file: [`d8f3a99`](https://github.com/rolln-ai/elf/commit/d8f3a99) (D1, D3 to D9, and D11 to D14), [`b87494f`](https://github.com/rolln-ai/elf/commit/b87494f) (D15), and the docs commit that carries this text (D16). The table under "Resolutions" lists each one with its evidence. The site was redeployed from a clean, pushed commit and every check was rerun against both hosts.

**Closing deployment.** [`dpl_EnMwkqg7hBgqLbgHkyq8FedzHvgy`](https://vercel.com/rolln/elf-stfrancis/EnMwkqg7hBgqLbgHkyq8FedzHvgy), production, built by `pnpm release` from commit [`4831abc`](https://github.com/rolln-ai/elf/commit/4831abc81f30f3ce22d51137d022c63b50710bc1). Its record shows that commit, no dirty mark, project Node 24.x, and function runtime `nodejs24.x`. It serves https://stfrancis.elf.rolln.ai/ and https://elf-stfrancis.vercel.app/. Commits after it on the branch change files under `docs/` only, which are not served.

Checks against that deployment: 36 pages answer 200 with the noindex header on both hosts, redirect check 64 old addresses with 0 failures, axe 70 runs with 0 violations on each host, motion 32 checks pass on each host, date, closure, menu, and phone bar checks pass, overflow clean at 320, 390, and 1440 with and without text spacing, focus 1,948 stops with 0 problems, console 68 loads with 0 errors on each host, and Lighthouse mobile 100, 100, and 100 on the home page (LCP 1.9 s) and on Get help (LCP 1.7 s), with SEO at 69 for the deliberate noindex alone.

## Remaining / deferred

- **D2, decided by Haydn.** The dusk hero stays. Haydn approved it in the blend and, given the options in the Resolutions table, said "keep the hero" on 2026-12-11.
- **D10, decided: the Housing block keeps its orange ground.** The reason is in "Brand rationale", under Color. It is a one-class change if Haydn prefers otherwise.
- **Closure dates.** The closures list is empty. The crawl says the Day Center closes "all day twice annually for staff retreats" and names no date, so none was added. HANDOFF.md asks St. Francis Center for them.
- **Forced colors on Windows.** Still tested with Chrome's emulation only, not on Windows with a real contrast theme.

## Design review (Claude Opus 5.5)

- Reviewer: Claude Opus 5.5, a separate review thread. I reviewed the live site and wrote findings only; I changed no site code.
- Preview URL: https://stfrancis.elf.rolln.ai/
- Reviewed at: 2026-12-11, 12:20 (America/Denver), a Friday
- Status: open. One high finding (D1) blocks ship.
- Evidence: `docs/design-review-evidence/`

**How I checked.** I read the live site in T3 Code's browser at 1440 px and scrolled it with motion on. For the other widths (1280, 1024, 768, 390, and 320) and for checks that browser can't emulate (forced colors, `prefers-contrast: more`, a dark OS, a moved clock, 200% and 400% zoom, and text spacing), I used scripted headless Chrome: the builder's `scripts/shoot.mjs` and small scripts of my own. I measured the rendered contrast of every text node on the home page, the grid lines at five widths on five pages, the heading outline, link underlines, and button colors on all 33 sitemap pages, and checked every sentence of 6 or more words on every page against `docs/crawl/`. That came to about 70 page loads in all.

### Findings

| ID | Severity | Area | Finding | Evidence | Recommendation |
| --- | --- | --- | --- | --- | --- |
| D1 | high | Motion | **The light under the door never moves, and it is stuck partway across.** `.daybreak` has `overflow: hidden`, and `hidden` creates a scroll container. That makes `.daybreak` the scroller for its own `::after`'s `view()` timeline, and that scroller never scrolls. In Chrome the animation's `currentTime` stays at 47.5% at every scroll position from 0 to 1,200 px, so the light holds at `scaleX(0.81)`: an orange sliver that ends in a blunt cut about four fifths of the way across. It shows at the foot of the first screen on the home page and on every inner page's title band. It's the one motion a phone visitor sees first, and it looks broken, not like light under a door. With reduced motion it's drawn in full, which is why the still captures missed it. | https://stfrancis.elf.rolln.ai/ at 1440, scrolled 670 px: `light-under-door-frozen-1440.jpg`. At 390, scrolled 308 px: `light-under-door-frozen-390.jpg`. Also https://stfrancis.elf.rolln.ai/need-help/: `need-help-1440-first.jpg` | Use `overflow: clip` on `.daybreak`. `clip` isn't a scroll container, so the timeline falls back to the page. Or name a timeline on the element (`view-timeline: --sill`) and set `animation-timeline: --sill` on `::after`. Then check that the light spreads and finishes as the band leaves, at 1440 and 390. Add a check that reads the animation's progress at two scroll positions and fails if they match. |
| D2 | medium | Science-led, lead with people | **No identifiable, smiling face on the first screen at any width.** The arrival photo is people motion-blurred into the doorway at dusk. It's a strong photo of the place, but no face can be read. The first real smiles, the two men at the information desk, start about 1,970 px down at 1440, more than two screens in. The builder's science-led table marks rule 1 "Met". | https://stfrancis.elf.rolln.ai/ at 1440 and 390: `home-1440-first.jpg`, `home-390-first.jpg` | Haydn approved this hero in the blend, so don't swap it without asking him. Give him two options: (a) `portrait-under-awning.jpg`, a guest smiling under the St. Francis Center awning, which keeps the dusk, the door, and the Curtis Street place, or (b) keep the photo and change rule 1 to "Partly met" with the reason. |
| D3 | medium | Clarity, hours | **The Wednesday row in the hours sign is ambiguous.** It reads "Wednesday / Noon on the third Wednesday / 7 am to 1 pm", which can read as a second opening time. The same rule appears as "7 am to 1 pm (noon on the third Wednesday of the month)" in the intake table, and the source says the center "close[s] at 12 pm on the 3rd Wednesday of each month for staff meetings". That's two phrasings of one rule, and neither uses the word "closes". | https://stfrancis.elf.rolln.ai/#hours and https://stfrancis.elf.rolln.ai/need-help/ at 1440: `need-help-1440-first.jpg`, `home-1440-full.jpg` | In the sign, write "Closes at noon on the third Wednesday" (their words, tightened), and use the same phrase in the intake table, the Day Center Services tables, and the In-kind drop-off hours. The live panel already handles the day itself correctly: on Wed Dec 16 at 9 am it says "Open until noon" (`clock-third-wednesday-1230-390.jpg`). |
| D4 | medium | Clarity, hours | **The site can't say "closed today."** With the clock set to Fri Dec 25, 10 am, the phone bar says "Open until 3 pm" and the visit panel says "Today, Friday, 7 am to 3 pm". The source also says the Day Center closes "all day twice annually for staff retreats", and the site has no way to show those days. For a guest walking across town, the phone bar is the line they trust most. | https://stfrancis.elf.rolln.ai/ at 390 with the browser clock moved forward (Playwright `clock.setFixedTime`); results recorded here | Add an optional `closures` list (a date and a short note) to the hours data file in Decap, empty by default, with no dates invented. Have `today.js` and the phone bar say "Closed today" plus the note. Put the source's retreat sentence under the sign. |
| D5 | medium | Clarity, Get help | **The clearest page has the hardest block to read.** "Core services hours" sets three columns of two-column tables, every value in bold, with the third-Wednesday exceptions inside long parentheses (for example "10 am to 11 am, and noon to 1 pm (10 am to noon on the third Wednesday of the month)"). At 1440 that's about 430 px of dense bold type. It's 680 words on the page that should be the simplest. | https://stfrancis.elf.rolln.ai/need-help/ at 1440 and 390: `need-help-1440-full.jpg`, `need-help-390-full.jpg` | On Get help, keep the Day Center sign, intake hours, and first visit, and link to the full service schedule on Day Center Services. There, take the third-Wednesday times out of the cells and put them in one line under each table using their numbers, and set the values in regular weight. |
| D6 | medium | Layout, half-empty columns | **Inner pages pair a short heading column with a tall content column** (the Day 10 lesson). At 1024 to 1440, the row pattern puts a 1 or 2 line heading in columns 1 to 4 beside 300 to 1,100 px of content. Measured: Get help at 1024, "Core services hours" is 87 px beside 1,111 px; Donate is 50 beside 515; Who we are is 50 beside 452; Housing is 50 beside 407. The ground is paper, so it's quieter than a color patch, but it's the system every inner page uses. Grid alignment itself is exact: every block lands on a column line at 1440, 1280, 1024, 768, and 390 on all five pages I measured. | https://stfrancis.elf.rolln.ai/need-help/ and https://stfrancis.elf.rolln.ai/donate/ at 1440: `need-help-1440-full.jpg`, `donate-1440-full.jpg` | Make the heading column `position: sticky; top: 2rem` so the heading rides beside its content, or put the heading above the content when the content is more than about twice the heading's height. |
| D7 | medium | Accessibility, zoom | **At 400% zoom the fixed phone bar takes over a third of the screen.** On a 1280 by 800 library screen at 400% (320 by 200 CSS px), the bar is 72 of 200 px, leaving 128 px to read in. Reflow and text spacing pass: there's no horizontal scroll at 320 or 720 px, and nothing is clipped. | https://stfrancis.elf.rolln.ai/ at 320 by 200, scrolled: `zoom-400-320x200-home.jpg` | Add `@media (max-height: 420px) { .dock { position: static; } }`, and clear the body padding to match, so the bar sits at the end of the page on short screens. |
| D8 | medium | Accessibility, keyboard | **Focus can go under the open phone menu.** At 390 with the menu open, tabbing past "Tours and events" moves focus to page links hidden behind the menu panel (WCAG 2.4.11, focus not obscured), and the menu stays open. Escape closes it and returns focus to Menu, which works. The control still reads "Menu" while open. | https://stfrancis.elf.rolln.ai/ at 390, menu open: `menu-open-390.jpg` | Close the `details` when focus leaves it (`focusout` with a `relatedTarget` outside the menu), or keep the panel from covering the page. Consider "Close" as the label while it's open. |
| D9 | medium | Imagery, dignity | **The Donate hero shows a guest slumped with his head down** at the right edge, cut off by the frame, beside the ask to give. `photos.md` says never to crop someone so they look worse off. The two women hugging and smiling are the subject. | https://stfrancis.elf.rolln.ai/donate/ at 1440: `donate-1440-full.jpg` | Shift `object-position`, or crop the file, so the frame holds the two women and the room behind them, at every width. |
| D10 | low | Color, one meaning | **Orange has two jobs.** It's the action fill (Donate on dark grounds) and the ground of the Housing block, where the button turns green. Section 2's button rule holds (one look per ground), but a whole orange section weakens "orange means act." | https://stfrancis.elf.rolln.ai/#housing at 1440: `home-1440-full.jpg` | Keep it if Haydn likes the campaign orange there, but write in the rationale why the action color is also a ground. Or set Housing on morning with an orange rule and keep orange for actions and the light. |
| D11 | low | Links, motion | **The goal's four links briefly don't look like links.** They have `text-decoration: none` and only the drawn underline, which is 13% to 27% drawn while the sentence is already on screen (the line at 749 of a 900 px viewport), and 0% to 18% at 390. Until then they read as plain text. | https://stfrancis.elf.rolln.ai/ at 1440, scrolled 400 px: `goal-underlines-mid-scroll-1440.jpg`; at 390: `light-under-door-frozen-390.jpg` | Keep a thin static `text-decoration` underline on all four, and let the thick green mark grow over it. Or end the range sooner so the marks are finished before the line reaches mid-screen. |
| D12 | low | Motion | **Mid-swing, the door seals cross faces.** As the information-desk photo enters at 1440, the half-open leaves put the large seals over the laughing guest's face for a few hundred pixels of scroll. When the doors finish opening they're clean: both leaves reach 90 degrees by the time the photo's top is 168 px from the top of the screen. | https://stfrancis.elf.rolln.ai/#day-center at 1440: `day-doors-mid-swing-1440.jpg`, `day-doors-open-1440.jpg` | Move the seal toward the hinge edge of each leaf, or shorten the range so the leaves clear the middle of the photo sooner. |
| D13 | low | Imagery | **The Get help contact photo is weak.** It shows the intake office with backs to the camera and a person cut off at the right edge, on the page that matters most. | https://stfrancis.elf.rolln.ai/need-help/ at 1440 and 390: `need-help-1440-full.jpg` | Use a photo with a visible, welcoming face, or crop it so nobody is cut by the frame. If no photo fits, drop it. |
| D14 | low | Layout | **The Donate title band is half empty.** At 1440 the copy and button fill columns 1 to 6, and the rest is about 700 by 340 px of empty dark ground. Other title bands hold the visit panel there. | https://stfrancis.elf.rolln.ai/donate/ at 1440: `donate-1440-full.jpg` | Put the giving facts there (online, by phone at 303-244-0745, and by mail), which also puts phone giving on the first screen. |
| D15 | low | Share imagery | **Every page shares one image**, a hand and key with no face. It's well made (1200 by 630, a real photo, brand type, and alt text), but Get help, Donate, and Volunteer would share better with their own title, and rule 1 favors a face. | https://stfrancis.elf.rolln.ai/og.jpg: `og-as-served.jpg` | Optional: page cards for those three, using `scripts/og.mjs`. |
| D16 | low | Docs | **The rationale and the science-led table claim a little more than the source.** The rationale says the key fob is given to "each new resident"; the crawl and the brief only show the fob in the 2025 photos. Rule 1 is marked "Met" (see D2). | this file, "Brand rationale" and "Science-led check" | Reword to what the source shows, and update rule 1's status. |

### Resolutions

Written by the builder on 2026-12-11, after the fix round. The reviewer's text above is unchanged. "Before" screenshots are the reviewer's, in `docs/design-review-evidence/`. "After" screenshots were taken from the deployed site and are in `docs/evidence/`.

| ID | Resolution | What was done | Commit | Evidence, after |
| --- | --- | --- | --- | --- |
| D1 | Fixed | `.daybreak` now uses `overflow: clip`, so the light's `view()` timeline is the page again. Checked in Chrome with motion on, against the deployed site: on the home page and Donate the light goes from 0% to 100% as the title band leaves, at 390 and 1440. On Get help, where the title band is short, it is already partway (33% at 390 and 66% at 1440) when the page opens and finishes on the first scroll. With reduced motion nothing animates and the light is drawn whole. `scripts/check-motion.mjs` is the check the reviewer asked for. Run against the old deployment it failed with "stuck at 77.3% at every scroll position". | [`d8f3a99`](https://github.com/rolln-ai/elf/commit/d8f3a99) | `fix-d1-light-1440-1.jpg` to `-3.jpg`, `fix-d1-light-390-1.jpg` to `-3.jpg`, `need-help-1440-motion-light.jpg`, `need-help-390-motion-light.jpg` |
| D2 | Decided by Haydn: keep the hero (2026-12-11) | The dusk hero is unchanged: Haydn approved it in the blend. His options: (a) swap the hero for `portrait-under-awning.jpg`, a guest smiling under the St. Francis Center awning, which keeps the dusk, the door, and Curtis Street; (b) keep the hero and accept rule 1 as "Partly met"; or (c) keep the hero and move the information-desk doors up, between the goal sentence and the Day Center copy, so the first clear smiles come about one screen sooner. He chose to keep the hero, so (b) is what the site does, and the builder's science-led table now says "Partly met". Clear faces were added where that changed no approved layout: the Donate hero (D9), the Get help photo (D13), and all four share images (D15). | none (docs only) | `home-1440-first.jpg`, `home-390-first.jpg` |
| D3 | Fixed | One phrase everywhere, from their own "closes at 12pm on the 3rd Wednesday of each month": the sign's Wednesday row says "Closes at noon on the third Wednesday", and the intake table and the Donation Station hours say "(closes at noon on the third Wednesday of the month)". Under the sign, on every page that shows it, is their sentence "Day Center services close at noon on the third Wednesday of each month for staff meetings, and close all day twice annually for staff retreats." | [`d8f3a99`](https://github.com/rolln-ai/elf/commit/d8f3a99) | `need-help-1440-full.jpg`, `home-1440-full.jpg` |
| D4 | Fixed | `closures` in `src/content/settings/hours.json` is a list of dates, each with an optional reason in the organization's own words, editable in Decap under Hours. On a listed day the sign shows "Closed today" and the reason on the green band and marks no row, the visit panel says "Closed today" with the reason under it, and the phone bar and footer say "Closed today". The day before, the phone bar says "Closed tomorrow" after closing time. Later closures are listed under the sign until they pass. The list is empty: the crawl names no specific closing date, so none was invented, and HANDOFF.md asks for them. `check-dates.mjs` tests all of this with a date written into the loaded page only. | [`d8f3a99`](https://github.com/rolln-ai/elf/commit/d8f3a99) | `fix-d4-closed-today-test-390.jpg`, `fix-d4-closed-today-test-1440.jpg`, `fix-d4-closed-today-test-sign-1440.jpg` (a test reason, not a real closure) |
| D5 | Fixed | Get help keeps the first visit, intake hours, and the Day Center sign, and links to "the hours for each service" on Day Center Services. The page is now 531 words with header and footer (`scripts/words.mjs`), down from the reviewer's count of 680. On Day Center Services the third-Wednesday times are out of the cells and in one sentence under the Wednesday table, with their numbers. Table values are regular weight and row labels are bold. | [`d8f3a99`](https://github.com/rolln-ai/elf/commit/d8f3a99) | `need-help-1440-full.jpg`, `need-help-390-full.jpg`, `programs-services-day-services-1440-full.jpg` |
| D6 | Fixed | The heading column of every row is `position: sticky`, 24 px from the top, at 860 px and wider, so a short heading rides beside tall content. Below 860 px the heading sits above its content as before. | [`d8f3a99`](https://github.com/rolln-ai/elf/commit/d8f3a99) | `fix-d6-sticky-heading-1440.jpg` |
| D7 | Fixed | On screens 420 px tall or less (and 736 px wide or less) the phone bar is `position: static` at the end of the page, and the body padding that made room for it is gone. At 320 by 200 the whole screen is for reading. This also covers a phone held sideways. | [`d8f3a99`](https://github.com/rolln-ai/elf/commit/d8f3a99) | `fix-d7-zoom-400-320x200.jpg` |
| D8 | Fixed | The menu closes when keyboard focus leaves it, so focus can no longer go to links under the open panel. Its control reads "Close" while it is open and "Menu" when closed. Escape still closes it and returns focus to the control. | [`d8f3a99`](https://github.com/rolln-ai/elf/commit/d8f3a99) | `fix-d8-menu-open-390.jpg` |
| D9 | Fixed | The Donate hero is now `peace-sign.jpg`: a guest smiling and holding up a peace sign in the Day Center hall. `photos.md` calls it joyful, and nobody in the frame looks worse off. The two women hugging are no longer used, because no crop of that file at every width kept the man asleep at the table out of the frame. | [`d8f3a99`](https://github.com/rolln-ai/elf/commit/d8f3a99) | `donate-1440-first.jpg`, `donate-390-first.jpg` |
| D10 | Decided: kept | The Housing block keeps the orange ground. The reason is written in "Brand rationale", under Color: on this site orange is the light, it is the campaign's own housing color, and a button is never orange on orange. `scripts/contrast.mjs` still passes all 42 pairs, including the green button's edge on the orange at 3.86:1. | none (docs only) | `home-1440-full.jpg` |
| D11 | Fixed | The four links in the goal sentence keep a thin underline at all times, and the green mark grows over it. They read as links before any motion, and in forced colors they keep the plain underline. | [`d8f3a99`](https://github.com/rolln-ai/elf/commit/d8f3a99) | `home-1440-motion-goal.jpg`, `home-390-motion-goal.jpg` |
| D12 | Fixed | Each door leaf carries its own smaller seal, set 30% in from the hinge, instead of two large seals meeting at the middle. As the doors swing, the seals travel to the sides of the photo and never cross the faces at its center. | [`d8f3a99`](https://github.com/rolln-ai/elf/commit/d8f3a99) | `home-1440-motion-day-doors.jpg`, `home-390-motion-day-doors.jpg` |
| D13 | Fixed | The Get help contact photo is now `portrait-glasses.jpg`: a guest smiling softly inside the Day Center, shown whole at the file's own 9 to 5 shape, so nobody is cut by the frame. | [`d8f3a99`](https://github.com/rolln-ai/elf/commit/d8f3a99) | `need-help-1440-full.jpg`, `need-help-390-full.jpg` |
| D14 | Fixed | The Donate title band now holds "Ways to give" on columns 10 to 12, where other title bands hold the visit panel: online, by phone at 303-244-0745, and by mail. Phone giving is on the first screen at 1440. The row below it keeps the tax credit. | [`d8f3a99`](https://github.com/rolln-ai/elf/commit/d8f3a99) | `donate-1440-first.jpg`, `donate-1440-full.jpg` |
| D15 | Fixed | Four share images, each with a person: the home page and every page without its own (the woman holding her keys and the fob), Get help (a guest smiling under the awning, "Everyone is welcome."), Donate (the peace sign), and Volunteer (a smiling volunteer). Each has its own alt text. No words sit on a face and nobody is named. `scripts/og.mjs` draws them from `src/lib/share.json`. | [`b87494f`](https://github.com/rolln-ai/elf/commit/b87494f) | https://stfrancis.elf.rolln.ai/og.jpg, https://stfrancis.elf.rolln.ai/og-get-help.jpg, https://stfrancis.elf.rolln.ai/og-donate.jpg, https://stfrancis.elf.rolln.ai/og-volunteer.jpg |
| D16 | Fixed | The rationale now says the key fob "appears in three of the 2025 photos and on the current home page", which is what the brief records. Rule 1 in the builder's science-led table is "Partly met", with the reason. | this docs commit | this file |

### What I verified and found sound

- **Contrast, as rendered.** I measured every visible text node on the home page at 1440 against its actual ground. There were 10 distinct pairs, and every one matches the builder's table: the lowest text pair is 6.11:1 (night text on the orange button and Housing block), and the rest run 6.13:1 to 15.40:1. No text on the home page is smaller than 18 px. Under `prefers-contrast: more` the grounds go to #000 and #fff, the green deepens to #012a20, and buttons gain a 2 px border. With the OS set to dark, `color-scheme` stays light and nothing inverts.
- **Focus.** The three-band ring shows clearly on the orange Housing block, the green Give band, and the morning ground (`focus-housing-orange-1440.jpg`, `focus-give-green-1440.jpg`, `focus-goal-morning-1440.jpg`). The skip link is the first stop.
- **Forced colors.** Buttons keep borders, the seal keeps its disc, the doors and light are hidden, and the goal's phrases fall back to plain link underlines (`home-forced-colors-1440-first.jpg`, `home-forced-colors-1440-full.jpg`).
- **Consistency of meaning.** Across all 33 pages there are only two solid-button looks: orange with dark text on night, awning, and green (18 buttons), and green with paper text on morning, paper, and orange (6). No running-text link is missing its underline.
- **Structure and SEO.** One h1 per page and no skipped heading levels on all 33 pages. Titles and descriptions are unique. Every page has a canonical, the robots meta `noindex, nofollow`, and the `X-Robots-Tag` header. The JSON-LD (NGO) matches the visible facts.
- **Today's hours.** With the clock moved: Saturday at 1:30 pm says "Open until 2 pm"; the third Wednesday at 9 am says "Open until noon" and at 12:30 pm "Opens tomorrow at 7 am"; Sunday at 6 am says "Opens today at 7 am". The phone bar puts Get help and today's hours one tap away on every page, and the footer of every page has the address (map link), phone (`tel:`), and today's hours.
- **Copy.** Every sentence traces to the crawl, apart from reformatted times ("8am" to "8 am"), dated notes on old pages ("This page is from 2021 and is shown as it was written."), and short labels. No em dashes and no spaced en dashes on any page, and the lists I read use Oxford commas. The January 1, 2027 tours come from the live calendar and are already listed under Suggested edits in HANDOFF.md.
- **Phone layouts.** At 390 and 320 the photo comes first and the copy follows on a solid ground; nothing sits on a face. The 320 header wraps the name to two lines, which is fine (`home-320-first.jpg`, `need-help-320-first.jpg`).

### AI-slop audit

| Banned pattern | Verdict | Where | Finding |
| --- | --- | --- | --- |
| Generic purple, blue, or indigo gradients and glowing blobs | pass | Sitewide | Flat brand grounds only. |
| Glassmorphism as the default layout | pass | Sitewide | No blur or translucent panels. |
| Stock landing skeleton (centered hero, three icon cards, CTA band) | pass | Home | Left-aligned headline, a real visit panel, and no icon cards. |
| Emoji or checkmark bullet lists | pass | Get help, Donate | Plain bullets. |
| Inter, or system fonts only | pass | Sitewide | Atkinson Hyperlegible Next and Source Serif 4, both self-hosted. |
| Gratuitous sparkles, stars, or floating orbs | pass | Sitewide | None. |
| Stock marketing copy, em-dash-heavy prose, or invented copy | pass | Sitewide | Their own words; no em dashes found. |
| Default shadcn or Tailwind looks | pass | Sitewide | No card grids. The hours sign is a drawn object, not a card. |
| Fake testimonials or stats, abstract 3D | pass | Home, Housing | David's quote and 595 are sourced and dated. |
| Animation unrelated to the organization | pass, with D1 | Home, inner title bands | The doors and the light are about this place. The light is broken (D1), not generic. |
| Uppercase, letter-spaced eyebrow labels | pass | Home | "Since 1983, SFC has delivered..." is one sentence-case lead-in, used once. |
| Numbered 01 to 04 circles or rings | pass | Sitewide | None. |
| Rows of equal-width text cards, or paired pill buttons in every section | pass | Home | One solid button per block plus a text link, as Day 8 approved. Employment, Housing, and Volunteer alternate photo and text, but the full-bleed Outreach and quote sections break the zigzag. |
| Ledes in quote marks | pass | Sitewide | Only David's real quote is quoted. |
| Wordy pages | pass on home; see D5 | Home 424 words, Get help 680, Day Center Services 913 | The home page is under 450 with header and footer. |

### Swap test on the brand rationale

- **Type: passes.** Atkinson Hyperlegible Next would suit any accessibility-minded site, but here the reason is specific (guests reading on cracked phones, in sun, at high zoom). Source Serif 4 carries the classic-serif dignity of their wordmark.
- **Color: passes.** Key-fob green, the 2025 campaign orange and teal, and the awning maroon all come from their own photos and print pieces. See D10 on orange's double job.
- **Layout: passes.** The hours sign drawn as a door sign and the visit panel with today's hours are specific to a drop-in day center. The header and footer would move anywhere, as the rationale admits, and that's fine.
- **Motion: the doors pass. The light fails as built.** Doors opening onto the Day Center desk and the Employment desk mean something here. The light under the door would too, but frozen at 81% it reads as a stray diagonal stroke (D1).
- **Style board:** the builder says there's no `style-board/` folder on this branch, which matches what I found. That's fine, provided it stays noted.

### Science-led check (reviewer's read)

| Rule | Status | Where | Note |
| --- | --- | --- | --- |
| 1. Lead with real people and genuine smiles | Partly met | Home first screen | Real people, but blurred and unsmiling. The first clear smiles are two screens down (D2). |
| 2. Concrete impact of one gift | Not met, correctly | Donate | The source gives no per-gift figure, and none was invented. |
| 3. "Gift," not "Donate" | Partly met | Header, Give band | The task named "Donate". "Gifts of $250 or more" is their own line. |
| 5. Precise numbers | Met | Home, Housing, Employment | 595, 96%, 489, and 496, each dated 2025. |
| 7. Names, once | Met | Home | David, once. |
| 9. Rounded buttons and photo frames | Partly met | Sitewide | 8 px buttons; square photos meet the door leaves. |
| 13. Statement headlines | Met | Sitewide | No question headlines. |
| 15. Who it is and isn't for | Met | Home, Get help | No ID needed; the under-18 rule is stated. |
| 17. Words match the picture | Met | Home | The housing line sits beside the keys; the quote about home sits over a key in a door. |
