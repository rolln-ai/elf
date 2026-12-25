# On the Menu (Day 25 blend)

The page reads like the menu at Manna's take-out window: every dotted leader that would end in a price ends in Manna's own words ("no cost," "barrier-free," "free"), and the only dollar amounts on the page are what a gift does. It opens on the take-out window itself, with "Anyone who needs food is welcome." set huge on solid orange.

## What came from where

| Piece | From | Why it stayed |
| --- | --- | --- |
| First screen: full-bleed take-out window photo, the welcome headline huge on orange | Opus, The To-Go Box | The clearest picture of what Manna does, and the strongest first screen of the round |
| The menu leaders, "no cost" in place of prices, and the gifts as the only prices | Fable, No Cost | The most Manna-specific idea; it became the one idea for the whole page |
| Manna's own Baskervville at display scale, tidy hours, Resource Center help in one sentence | GPT, The Kitchen Garden | Keeps the brand's real heading face and makes the hours easy to scan |

Dropped on purpose, so one idea leads: Opus's rounded box frames and lid animation, GPT's vegetable drawings, Fable's centered cream first screen, and every second motion.

## Type
- **Baskervville** (700): Manna's own heading face from its live site, self-hosted (OFL, `assets/baskervville-OFL.txt`). At this size its high contrast reads like a printed menu and echoes the serif "Manna" wordmark.
- **Nunito** (400 to 800, Google Fonts): a rounded sans standing in for Manna's body face, Tondo (Adobe Fonts only). Body 18 px on phones, about 19 px on desktop.

## Palette and contrast (WCAG 2.x)
| Role | Pair | Ratio |
| --- | --- | --- |
| Hero headline, gift amounts | deep crimson `#5E0A27` on orange `#FA9D1C` | 6.40:1 |
| Hero address, gift text, orange button text | ink `#1F1A17` on orange | 8.13:1 |
| Menu items and hours | cream `#FBF6EC` on deep crimson | 12.59:1 |
| Menu leaders and prices | orange on deep crimson | 6.40:1 |
| Section titles on cream | crimson `#970F3F` on cream | 7.94:1 |
| Body on cream | ink on cream | 16.0:1 |
| Garden text | white on dark olive `#4F5210` | 8.25:1 |
| Buttons | white on deep crimson 13.56:1, white on crimson 8.55:1 | |

No white text on orange anywhere.

## Layout and grid
One container (1296 px max plus side padding) and one 12-column grid in every section. Menu and gift lines span all 12 columns; photo and copy splits are 7 and 5; the garden title is 8 with its note in the last 4. Photos go edge to edge on phones and text keeps the container. Checked at 1440, 1280, 1024, 768, 390, and 320 px with no horizontal scroll; the take-out line is on the first screen at every size. About 260 words in the header and main content.

## Motion
One scroll-driven motion: each menu and gift leader dots out from the item toward its price, one whole dot at a time (`animation-timeline: view()`, `steps()`), behind `@supports` and `prefers-reduced-motion: no-preference`. `leaders.js` (from Fable) only counts dots so each step is a whole dot; without it the leaders still draw. With reduced motion or no support, the leaders are simply drawn.

## Inner pages
- **Take-Out Meals, Resource Center and Food Market, Community Kitchen:** open on the menu line for that service with its hours, then plain FAQs from Manna's pages.
- **Culinary Program, Garden, Housing and WAGEES:** a photo, Manna's own heading, the facts, and one button (apply, register, or contact).
- **Donate:** the full gift menu ($25 through $1,000), the tax credit details, and the Donorbox form.
- **Volunteer:** the paused-enrollment note and email first, then roles.
- **Our Story, Events, Contact:** quiet text pages on cream.

## Photos
`takeout-window-handoff`, `resource-desk-help`, `greenhouse-tomatoes`, and `market-holiday-volunteers`, all Manna's own (see `sites/manna/docs/photos.md`). No one is named or captioned with a role.

## Notes and suggested edits
- The phone header shows the logo, Volunteer, and Donate; the other nav links live in the page and footer. The full build needs a Menu button.
- "$25 can provide a month of weekend of meals" (Manna's typo) is left off this page; fix it before the full build lists all six gifts.
- Rapid Rehousing is full, so Housing is linked but not promoted.
