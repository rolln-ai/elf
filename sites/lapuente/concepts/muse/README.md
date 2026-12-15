# State Avenue, Door by Door

## The idea in two sentences

Most of La Puente sits door by door on one street in Alamosa: the Food Bank at 802 State Ave, Street Outreach at 909, the Community Shelter at 913, and Crisis Prevention at 929. The homepage is a walk down that street, so a person who needs a bed, a meal, food, or rent help finds the right door, its hours, and a phone number they can tap, all within the first screens.

This is not a map, and there are no pins. It is a street directory set in big type, with the real address numbers doing the wayfinding that the current site leaves buried two or three clicks deep. A gold line runs down the directory like painted curb, and everything else on the page hangs off the street: the dining room where the street eats, the programs beyond the block, giving, volunteering, and the house where it started in 1982.

## Top actions

The solid button in the header is **Get help**, because the first audience is a person in crisis on a phone tonight. Donate sits beside it as a bold text link, so it stays one tap away at every size, and the sticky header keeps both on screen while scrolling. The hero has one solid button, a tap-to-call Shelter number, with Donate and Volunteer as text links. Each later block has one solid button at most: Donate in the giving block, and Volunteer in the volunteer block.

## Type

- **Fraunces** (600 and 700) for headlines, the big address numbers, and the quote. It is a warm serif in the spirit of the logo's hand-drawn serif caps and the arched serif lettering on the round program badges, and it keeps the page from reading as a neutral template.
- **Varela Round** (400) for body text, kept from La Puente's current site. Body text is 20 px on desktop, 19 px at tablet sizes, and 18 px on phones, with a 1.55 line height and a measure near 36 em.
- **Work Sans** (600 and 700), also kept, for buttons, navigation, hours, and phone numbers. Phone numbers are set large and never break across lines.

All three load from Google Fonts in one request. Nothing else loads from outside.

## Palette

La Puente's own brand colors, with one job per color:

| Token | Hex | Job |
| --- | --- | --- |
| `--paper` | `#f5e9df` | Page ground (white linen) |
| `--ink` | `#3f2710` | Body text, headings, header rule, and footer ground |
| `--help` | `#ad4b42` | Urgent help: the Get help button and the tap-to-call button (apple blossom) |
| `--help-dark` | `#8a3c34` | Links, phone numbers, and address numbers |
| `--give` | `#6c597a` | The Donate button only (smoky purple) |
| `--grow` | `#676e2f` | The Volunteer button and the quote panel (pesto) |
| `--gold` | `#f1ae44` | Curb paint down the street directory, and the Christmas Party panel fill (tulip tree) |
| `--white` | `#ffffff` | The street directory panel, and text on the three solid colors |

Contrast pairs used on the page, checked with a script against WCAG AA:

- White on `--help` `#ad4b42`: 5.44:1
- White on `--give` `#6c597a`: 6.27:1
- White on `--grow` `#676e2f`: 5.46:1
- `--ink` on `--paper`: 11.67:1, and on white: 13.92:1
- `--help-dark` on `--paper`: 6.34:1, and on white: 7.56:1
- `--ink` on `--gold`: 7.21:1 (gold never carries white text, which would fail at 1.93:1)
- `--paper` on `--ink` in the footer: 11.67:1, and `--gold` links on hover there: 7.21:1

## Layout and grid

One container (80 rem at most) and one column grid serve every section: 12 columns at 1440 and 1024 px, and 4 columns at 768 px and below, including 390 px, with the edges checked at all four widths. Text, photos, the white directory panel, the green quote panel, and the gold event panel all start and end on the same column lines. The event panel spans columns 1 to 9 so it is sized to its content, and the PALS photo stretches to the full height of the list beside it, so no column sits half empty. Inside the directory, each door is a three-column row (address, words, and hours with phone) that stacks into one column on phones. Section spacing, photo placement, and the type scale hold the same rhythm from the first screen to the footer.

The hero puts the words and the call button before the photo in source order. On a phone that means the headline, the 24/7 line, and the big tap-to-call button fill the first screen, with the Welcome sign photo starting right below, and no text ever sits over a face. On desktop the same photo sits beside the words at columns 7 to 12.

## Motion

Two CSS-only motions, both behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with `animation-timeline` set in its own declaration after the animation longhands, and `overflow: clip` on ancestors:

1. **Curb paint.** The gold line down the street directory paints itself from top to bottom as the directory scrolls through the screen, the way you walk the block door by door. It moves no text.
2. **Photo open.** The two wide photo bands (the dining room, and Blanca Peak) open from a small inset clip to full width as they enter the screen.

With reduced motion, or in a browser without scroll-driven animations, the line is simply a full gold line and the photos sit at full width. The static page is complete without either motion, and the full-page screenshots were taken with reduced motion so nothing is caught mid-paint.

## What it would do on inner pages

- **Get help** becomes the full street directory: every door on State Avenue with hours, intake times, and phone first, then ReThreads, Adelante, and PALS at their own addresses, and the 15 food pantries listed by town. Each entry keeps the big address number, the plain-words description, and the tappable phone.
- **Each program page** opens with its address number set large beside its hours and phone, then its own words, its own photo, and its round program badge. The Shelter page leads with 24/7/365, lunch and dinner times, and intake times. The Food Bank page leads with the no-eligibility line and the pantry list. The Street Outreach page is the one place the encampment photo belongs, small, with the warmline first.
- **Donate** keeps the purple for giving, leads with what a gift does in La Puente's own sentences (a pallet of potatoes, a week of meals, and a month of shelter), and gives tax credits their own clear block with the $100 minimum for the Homeless Contribution Tax Credit stated plainly. The giving form stays the org's own linked form, never rebuilt inside the demo.
- **Volunteer and AmeriCorps** keep the green, split local volunteering (a few hours, a day, or weekly) from full-time AmeriCorps service, and link to the real application forms.
- **Who We Are** walks the history down the same street: 1978, the boarded-up house in 1982, Adelante in 1991, Crisis Prevention in 1994, the Food Bank Network in 1997, VEGI in 1999, ReThreads in 2005, and the new food bank building in 2024, with the small historical photos used small.
- **Events** use the gold panel, sized to their content, and hide themselves after their date with the same small script the Christmas Party uses here, so nobody has to take a past event down by hand.
- **Social Enterprises** get a Main Street stop of their own: Milagros at 529 Main Street with its chalkboard line, and the three Rainbow's End stores, each with hours and the 100% of net profits line.
- **Contact** is the directory again, shortest form: urgent needs go to the Shelter phone first, then the program phones, then administration and giving questions.

## Photos used

All photos are La Puente's own, from `sites/lapuente/docs/photos/`, copied into `assets/` as WebP at quality 78 (the whole folder is about 1.1 MB). Nobody is named, no quote sits beside a portrait, and no text sits over a face.

- `portrait-woman-pink-cap-welcome-sign.jpg` as `hero-welcome.webp` (1400 px). The painted Welcome sign makes the place unmistakably La Puente's.
- `thanksgiving-meal-dining-room.jpg` as `dining-room.webp` (1800 px), in the wide band, with its sentence below and never over it.
- `pals-kids-face-paint-hug.jpg` as `pals-hug.webp` (1400 px), stretched full height beside the program list.
- `food-bank-man-potatoes.jpg` as `potatoes.webp` (1200 px), beside the giving words it illustrates.
- `americorps-two-members.jpg` as `americorps.webp` (1200 px), in the volunteer block.
- `shelter-building-porch.jpg` as `shelter-porch.webp` (1000 px), beside the history.
- `valley-blanca-peak.jpg` as `blanca.webp` (1600 px), the closing place band.
- `brand/logo-house-line.png` and `brand/favicon.png`, copied as they are. The logo is used at 168 px wide on desktop, well under its 512 px original.

## Judgment calls

- **Words.** The page counts 486 visible words at desktop size, including the header, the footer, and every phone number and hour. Every sentence is La Puente's own, cut at sentence boundaries, except short plain labels (Get help on State Avenue, Volunteer, and Who we are) and the hero's call line, which states the Shelter's own 24/7/365 fact. The one quote is the Spanish shelter guest quote, marked `lang="es"`, standing alone on green with its role attribution. Numbers appear only inside sentences or as real addresses, hours, and phone numbers.
- **The headline** is the brief's shortened option, "Shelter, food, and the support that rebuilds lives," cut from the home page sentence. The mission line it sits under on the current site is not repeated, because the call line does more work in the first screen.
- **Get help is the solid header button, not Donate.** Donors will scroll; a person outside on a cold night may not. Donate is still always visible as a text link in the sticky header, and again as the only solid button in the giving block.
- **Donate keeps the word Donate.** The science brief prefers "Gift," but Donate is La Puente's own word, it matches their real `/donate` page and every printed flyer, and this house rule says the org's words win. The gift framing is carried instead by the concrete sentences about what $500 does.
- **The Christmas Party** shows only until December 20, 2026. A small script hides it on or after that date, and I verified the hiding with the browser clock moved to January 2027.
- **No Spanish copy was written** beyond La Puente's own quote, and no one in any photo is named or captioned.

## Suggested edits for La Puente (not made silently)

From the shared brief's list, for the org to decide: "spectific" (on `/donate`) and "passsions" (on `/support-us`), "How does Crisis Prevention meed needs?", "administrativehours" on the food bank page, the food bank header's "M-F: 12am - 4pm" (the list says 12pm, and this concept uses 12pm), "Homecooked" against "Home-cooked" on the shelter page, and the home page meta description's "programs assist."

## Checks run

- No horizontal scroll at 1440, 1024, 768, and 390 px (`scrollWidth` minus `innerWidth` is 0 at each).
- One `h1`, alt text on every image, `lang="en"` with `lang="es"` on the quote, visible focus outlines, tap targets of at least 48 px on buttons, phone numbers, and inline links.
- Screenshots in `screens/` from `screens/shoot.mjs`, run from the repo root: desktop 1440 by 900, desktop full page, mobile 390 by 844 at 2x, and mobile full page. Full pages use reduced motion, scroll to the bottom so lazy images load, and return to the top.
