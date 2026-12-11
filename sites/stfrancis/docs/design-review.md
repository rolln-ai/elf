# Design review: St. Francis Center

- Reviewer thread: `Elf Day: stfrancis design review`
- Preview URL: https://stfrancis.elf.rolln.ai/
- Reviewed at: (America/Denver)
- Status: open

The builder wrote three parts of this file: Brand rationale, Color and contrast, and Science-led check. The reviewer fills in Findings and the AI-slop audit.

## Brand rationale

The site is built from the blend concept in `concepts/blend/`. Haydn chose the header of one concept and the content and doors of another.

**Type.** Body text is Atkinson Hyperlegible Next. The Braille Institute commissioned it for low-vision readers, and its letterforms are drawn to be told apart: the capital I, lowercase l, and numeral 1 differ, and the zero carries a slash. Many guests read this site on an old or cracked phone, in sun or at night, so the body face was picked for them first. Body text is 18 px on every screen, with a line height of 1.5 and lines of about 64 characters. No text on the site is smaller than 18 px. Display type is Source Serif 4, a sturdy text serif that stays readable at the sizes of the headline and the hours. Nothing is set in capitals. Both fonts are served from this site.

**Color.** Every color comes from St. Francis Center's own material. The green is the bottle green of the house-shaped key fob each new resident receives. The orange and teal are the two colors of the 2025 housing campaign. The darkest ground is Curtis Street at night, and the maroon-brown under it is the awning over the Day Center door. The page starts dark at the door, turns to a warm morning tint, and reads on a daylight paper for the long sections.

Teal earned one job and lost the rest. It is the ground behind David's quote on the home page and the Impact Report page, with dark text, as the 2025 Impact Report sets it. It is never text, never a button, and never a marker.

**Layout.** One 12-column grid at every width. The first screen is the Day Center door at dusk with people arriving, then St. Francis Center's own mission sentence, with today's hours, the address, and the phone number beside it. Inner pages repeat that title band and the visit panel where a guest would want it. The hours sign is a table drawn like the sign on a door, with a green top edge, and it marks today's row in words.

**Motion.** Three motions, all tied to scroll and all about a door. A line of light spreads under the door as the first screen leaves. The four links in the goal sentence underline as they come into view. The Day Center doors and the Employment Services doors swing open over their photos. Nothing moves on load. With reduced motion, or in a browser without scroll-driven animations, the doors rest open and nothing is hidden.

**Imagery.** Photos are St. Francis Center's own. Four are by Marc Piscotty and are credited in the footer. No stock photos and no AI images. Nobody is named, because the source never names anyone in a photo. No text sits on a photo. On phones the photo comes first and the copy follows on a solid color.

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
- Nothing is told by color alone. Today's row in the hours sign carries the word "Today" as well as the green band.

### Tokens and their roles

<!-- tokens:start -->
| Token | Value | Role |
| --- | --- | --- |
| `--ground-night` | `--night` #21171a | masthead, menu, phone dock, footer |
| `--ground-awning` | `--awning` #332126 | the arrival copy on the home page and every inner page's title band |
| `--ground-morning` | `--morning` #efd4b9 | the goal and the Day Center on the home page; the first band of an inner page |
| `--ground-paper` | `--paper` #fff8ed | the default page ground, the hours sign, form fields |
| `--ground-green` | `--green` #014534 | Outreach, the closing ask to give, and one band per inner page at most |
| `--ground-housing` | `--orange` #e37e4a | the Housing block; large text only |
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
| `--marker` | `--green` #014534 | today's row in the hours sign, and the sign's top edge |
| `--marker-text` | `--paper` #fff8ed | text in today's row |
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
| `--marker-text` #fff8ed | `--marker` #014534 | text | 10.46:1 | AAA | 15.52:1 | Today's row in the hours sign |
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

`scripts/check-focus.mjs` tabs through all 34 pages at 390 and 1440. It checks that each stop draws the outline and the halo, sits on screen, is not covered by the header or the phone bar, and is at least 24 by 24 px. Last run: 1,952 stops, 0 problems.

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
- Today's row in the hours sign gets a heavy rule above and below, and keeps the word "Today".
- The quote patch and the dated note keep a border.

Screenshots: `docs/evidence/home-forced-colors-1440-full.jpg`, `home-forced-colors-390-first.jpg`, and `need-help-forced-colors-1440-full.jpg`.

**More contrast.** `prefers-contrast: more` swaps the token values: grounds go to black and white, the morning tint goes, rules become solid black or white, and the green deepens. Every pair is checked in this palette too. Screenshot: `docs/evidence/home-more-contrast-1440-full.jpg`.

**Color scheme.** The page declares `color-scheme: light` in CSS and in a meta tag, so form controls and scrollbars stay light and nothing inverts when the OS is dark. There is no dark mode.

**Reduced motion.** All motion sits inside `prefers-reduced-motion: no-preference` and `@supports (animation-timeline: view())`. Without both, the doors rest open.

### Clarity checks

| Check | Result |
| --- | --- |
| Smallest text on any page | 18 px |
| Text set in capitals | None |
| Reflow at 320 px, which is also 1280 px at 400% zoom | Nothing cut off on 34 pages (`check-overflow.mjs`) |
| WCAG 1.4.12 text spacing at 320, 390, and 1440 | Nothing cut off on 34 pages (`check-overflow.mjs --spacing`) |
| Primary targets: buttons, the phone bar, the menu, and the visit panel's address and phone | At least 44 px tall |
| Any focusable target | At least 24 by 24 px |
| Address, today's hours, and phone | The footer of every page has all three. The phone bar says whether the Day Center is open and until when. The visit panel on the home page, Get help, Day Center Services, and Contact has all three at the top |
| Phone numbers and address | `tel:` links and a map search link |
| Headings | One h1 per page, no skipped levels (axe) |
| axe-core 4.14.1, 35 pages at 390 and 1440 | 0 violations (`docs/axe.json`) |
| Lighthouse 12.8.2, mobile, home | Performance 100, accessibility 100, best practices 100. SEO 69, and the only failed audit is the noindex tag, which is deliberate |
| Lighthouse 12.8.2, mobile, Get help | Performance 100, accessibility 100, best practices 100 |
| Console errors and failed requests, 34 pages at 390 and 1440 | 0 (`check-console.mjs`) |
| Home page words | 416 at desktop widths, header, footer, and preview note included |

## Science-led check

Against `docs/science-led-design.md`. No number or story was invented to meet a rule.

| Rule | Status | Where | Note |
| --- | --- | --- | --- |
| 1. Lead with real people and genuine smiles | Met | Home, first screen and Day Center | The first photo is people arriving at the door. The second is two men laughing at the information desk. |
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
| D1 |  |  |  |  | fixed / deferred (why) |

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

## Remaining / deferred
