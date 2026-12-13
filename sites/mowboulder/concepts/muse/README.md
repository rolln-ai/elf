# The Daily Menu: a homepage concept for Meals on Wheels Boulder

The homepage reads like the monthly menu clients pin to the fridge: big, plain, and useful at a glance, with a full-width photo of volunteers laughing with a neighbor at her door in the snow, then the headline on solid orange beside a tray card that lists what every meal includes. Real December dishes, the weekday delivery window, and the warm hello at the door lead in order to getting meals, Project Homecoming, volunteering, lunch at the café, shopping at the market, and giving.

This avoids the obvious first moves on purpose. There is no route line drawn down the page, no top-down plate filling the screen, and no spinning rings. The menu and the tray are things clients and drivers already handle every day, and a menu is a format older readers already know how to read.

## Type

Headings use Nunito 800 and 900, a rounded humanist sans in the same spirit as the logo wordmark, set large with tight leading so headlines read as friendly statements, not tracked labels. Body text uses Source Sans 3 at 20 px on desktop and 18 px on phones, with 1.55 line height, because its open letterforms stay legible at large sizes for aging eyes. Buttons and the phone number use Nunito 900 so the next action is easy to find by shape as well as by words.

## Palette, role tokens, and contrast

Each color has one job:

- `--orange #CB4828`, action and the hero ground. Donate buttons, solid section buttons, and the hero copy block only.
- `--amber #E1941E`, one highlighter band for Project Homecoming, and one cell in the tray bar. Always with charcoal text.
- `--green #27A12A`, a small accent only: the quote rule and one tray cell. Never body text on white, never white text on green.
- `--ink #262222`, body text, the call bar, the footer, and the tray card border and shadow.
- `--taupe #6B5D5D`, secondary text, such as the quote attribution, and the dotted menu leaders.
- `--paper #EEEBE9` and `--cream #FFF9F2`, warm alternating section grounds. `--stone #D6D3CE` is for hairlines in the phone dock only.

Text and UI pairs checked (computed with the WCAG relative luminance formula):

| Pair | Ratio | Use |
| --- | --- | --- |
| White on orange `#CB4828` | 4.67:1 | Buttons and the hero headline and lede only, large and bold |
| Charcoal on amber `#E1941E` | 6.34:1 | Project Homecoming band body text |
| Charcoal on paper `#EEEBE9` | 13.26:1 | Body text on paper sections |
| Charcoal on cream `#FFF9F2` | 15.05:1 | Body text on cream sections |
| White on charcoal `#262222` | 15.74:1 | Call bar and footer text |
| Pale amber `#FFC978` on charcoal | 10.40:1 | The large phone number in the call bar and footer links |
| Link rust `#9E3319` on cream | 6.83:1 | Text links on cream |
| Link rust `#9E3319` on paper | 6.02:1 | Text links and the large phone number on paper |
| Taupe `#6B5D5D` on white | 6.27:1 | Quote attribution |

White on orange passes AA but only just, so it is kept to buttons, the headline, and the short lede. No long body copy sits on orange, amber, or green.

## Layout and grid

One container (`min(1240px, 100% - 40px)`) and one 12-column grid with a 28 px gap carry every section, so photos, color bands, and text share the same column lines at 1440, 1024, 768, and 390 px. The hero is a full-bleed photo first, then copy below it on solid orange at every width, so text never sits on a face. Inside the orange block, the headline takes columns 1 to 7 and the tray card takes columns 8 to 12; the card is sized to its four menu lines, the tray bar, and one delivery note, with no empty space. Menu, door, and volunteer sections pair a six-column text block with a six-column photo whose edges meet the same grid lines. The café and market block is deliberately unequal, seven columns and five columns with a staggered start, not an equal card row. Project Homecoming is a full-bleed amber band with text in columns 1 to 8 and a portrait photo in columns 9 to 12.

The header holds the logo, plain nav links, a Get meals text link, and Donate as the one solid button. A charcoal call bar under it puts (720) 780-3380 in large type on the first screen. On phones the nav is hidden for clarity in this prototype, Donate stays solid in the header, and a slim dock offers Call, Get meals, and Donate with 60 px targets.

## Motion

Two small CSS-only motions, both behind `@supports (animation-timeline: view())` or `scroll()` support and `@media (prefers-reduced-motion: no-preference)`, with `animation-timeline` declared after the `animation` shorthand and `overflow: clip` on the page:

1. The four cells of the tray bar fill from left to right as the tray card enters view, entrée, vegetable, salad, and dessert, in orange, green, amber, and taupe. It says the meal is being packed, and it never moves text.
2. The hero photo scales very slightly, from 1 to 1.04, over the first 600 px of scroll.

With reduced motion, or in a browser without scroll-driven animations, the tray bar is shown full and the photo is still. The static page is complete without either motion.

## Inner pages

- **Meal delivery and enroll:** the same tray card becomes a checklist at the top, with the delivery window, the sliding scale, and the phone number before the form. The enroll page keeps one solid button per step and repeats the call option beside the form, since many people will call instead.
- **Menus:** a real monthly menu sheet, set in the same Nunito and Source Sans pairing at large sizes, in English and Spanish, printable on one page for the fridge. Each day is a menu line with a dotted leader to its dessert.
- **Project Homecoming:** the amber band becomes the page header ground, with the five free meals, eligibility, and the enroll link and phone number in the first screen.
- **Volunteer:** the route described as a menu of shifts, drivers first, each with its hours in plain text and one sign-up button. No numbered circles.
- **Give:** the charcoal and orange pairing from the footer and header, Donate first, then other ways to give as a plain text list with links, including recurring gifts, bricks, vehicles, and legacy giving.
- **Eat Well Café:** the fixed-price lunch set as a menu card like the hero tray card, with hours, address, and price in the first screen.
- **The Niche Market:** a shop list in menu form, quiche, soup, and pies, with hours and the note that proceeds benefit Meals on Wheels of Boulder beside every price.
- **About:** since 1969 and the Canfield Street home told as a short dated list, with staff and reports linked as text, and the 2.9 million meals figure kept in prose, never as a stat strip.

## Photos used

All from `sites/mowboulder/docs/photos/`, copied to `assets/` as WebP at 900 to 2000 px wide, about 1.2 MB total. No one is named, no text sits on a face, and the quote is never paired with a photo as if that person said it.

- `delivery-snow-three-laughing.jpg` as `hero-door.webp`, volunteers and a neighbor laughing at her door in snow.
- `kitchen-loading-hot-meals.jpg` as `kitchen.webp`, hot meals loaded into an insulated bag.
- `meal-tray-chicken.jpg` as `meal-tray.webp`, a delivered meal tray.
- `visit-living-room.jpg` as `living-room.webp`, a driver kneeling to talk with a neighbor at home.
- `client-at-door-with-meal.jpg` as `at-door.webp`, a neighbor laughing in his doorway with his tray and sack, used for Project Homecoming without implying he is a Homecoming client; see judgment calls.
- `drivers-picking-up-meals.jpg` as `drivers.webp`, drivers ready to leave with trays and sacks.
- `cafe-group-lunch.jpg` as `cafe.webp`, diners at the Eat Well Café.
- `niche-market-storefront.jpg` as `market.webp`, The Niche Market storefront.
- `happy-sacks.jpg` as `sacks.webp`, hand-decorated lunch sacks.
- `brand/logo-mowboulder.jpg` as `logo.jpg`, used as provided on white.

## Judgment calls and suggested edits

- Copy is the org's own words from the brief, shortened by cutting. The Martha quote is exact and attributed as the org does. Headline uses the brief's first option, cut with a comma. December dishes are real dishes from the December 2026 menu in the brief; an inner Menus page should always show the current month, so this list must not ship stale.
- The Homecoming photo shows a neighbor at his door with a meal, not a known Homecoming client. It illustrates delivery home in general. If the org prefers, swap it for text only on amber; the band works without the photo, by widening the text to columns 1 to 12.
- The phone nav is hidden in this homepage prototype to keep Donate, the phone number, and the dock unambiguous. A full build needs a simple large-type menu button that lists the same links; do not ship phones without nav.
- Suggested edits for the org, not made here: fix the donate page message about technical difficulties, replace the placeholder text on the volunteer apply page, and settle on one current set of numbers across pages. The menu list on this homepage also needs a monthly owner, or it should link to Menus without naming dishes.
- Links point to the real destinations in the brief. Fonts load from Google Fonts; everything else is local and relative, with no analytics and no outside scripts.

## Checks run

Screenshots in `screens/` were made with `screens/shoot.mjs` from the repo root, full pages with reduced motion emulated after scrolling top to bottom. No horizontal overflow at 1440, 1024, 768, and 390 px (`document.documentElement.scrollWidth <= innerWidth`). One `h1`, alt text on every image, visible focus outlines, and tap targets of at least 48 px, with 56 px buttons and a 60 px phone dock.
