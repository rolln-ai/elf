# Lifted (opus, Claude Opus 5.5)

In almost every photo on CFTT's site someone is holding the harvest up to the camera: a broccoli plant over a head, a crate of acorn squash, T.J. among his broccoli, the old red tractor under a big sky. So on this page each of those people, crops, and the tractor is lifted out over the top edge of their own photo and stands on the seal's named colors, and as you scroll the frame drops away beneath them.

## Why this idea, and why it isn't the obvious one

- It comes from the photos, not from a farm cliché. The gesture repeats across the site's own pictures (Patric Hardin's broccoli, James Oberheide's squash crate, the man with yellow squash, T.J. crouched in the broccoli). T.J. says what the gesture means: "What makes me most proud of the farm are the amount and quality of the vegetables that come off it."
- The seal's designer wrote that its lines "are designed to provide a feeling of upward motion" (/new-brand). Lifting the harvest over the frame line is that upward motion, done with CFTT's own people instead of the seal's field rows or sunrise, both of which the brief rules out.
- It avoids every move on the brief's list: no crop rows or furrows, no sunrise or ridge, no calendar, no seed packets or seed-to-plate steps, no pounds counter or giant 98,999, no tractor thermometer, no plate or fork, no map, nothing grows on scroll, no crates or chalkboards or kraft paper, and no 1996 to 2026 timeline. It also stays off earlier days' motifs. Day 17's cutout was one girl against a color burst. Here the cutout is the page's one system, and it's tied to the frame edge, not to a burst.

## Type

- **Wix Madefor Display** (800 for headings, 600 for quotes), the face CFTT's own headings use. Section heads are set in capitals as on their site, at up to 4.4rem, with `overflow-wrap: normal` so no word breaks. The h1 is sentence case because it is a full sentence.
- **Wix Madefor Text** (400, 500, 700) for body text, Madefor Display's own text partner. Body is 18 px on phones and 20 px at 1440, line height 1.6, one measure of 36em (about 65 to 70 characters).
- Both load from Google Fonts. No other outside requests.

## Palette and roles

The seal's named colors, plus the current site's deep teal and Donate orange. Each color has one job.

| Token | Hex | Job |
| --- | --- | --- |
| `--cream` (Cream) | `#F0E4D8` | page ground, header |
| `--ink` | `#0D2120` | body text on light grounds; the tractor button |
| `--green-field` (Green Field) | `#006A3A` | headings and links on Cream; the volunteer band |
| `--blue-sky` (Blue Sky) | `#78B4C0` | the hero band, the sky the first lift rises into (dark text only) |
| `--yellow-corn` (Yellow Corn) | `#E69805` | the tractor band (dark text only); the volunteer frame edge |
| `--red-dirt` (Red Dirt) | `#923A22` | the donation band; the hero frame edge |
| `--deep-teal` | `#285A5B` | footer |
| `--donate-orange` | `#FFB84D` | Donate buttons only |
| `--ink-2` | `#1B1B1B` | text on Yellow Corn and on the Donate button |
| `--line-bar` | per band | the frame edge each harvest is lifted over |

Green Energy and White Cloud aren't used as fills: Green Energy fails under white text and sits too close to Green Field, and white is only text.

Contrast pairs in the CSS (WCAG relative luminance):

| Text or UI | On | Ratio | Where |
| --- | --- | --- | --- |
| ink `#0D2120` | cream `#F0E4D8` | 13.38:1 | body text, nav |
| green-field `#006A3A` | cream `#F0E4D8` | 5.38:1 | headings, links, Volunteer link |
| ink `#0D2120` | blue-sky `#78B4C0` | 7.24:1 | hero text, focus ring |
| ink-2 `#1B1B1B` | yellow-corn `#E69805` | 7.27:1 | tractor text, links, focus ring |
| cream `#F0E4D8` | ink `#0D2120` | 13.38:1 | Give to the tractor button |
| ink `#0D2120` | yellow-corn `#E69805` | 7.06:1 | that button against its band (UI) |
| white `#FFFFFF` | green-field `#006A3A` | 6.72:1 | volunteer text and links |
| cream `#F0E4D8` | green-field `#006A3A` | 5.38:1 | volunteer heading, caption, focus ring, Sign up button against band (UI) |
| ink `#0D2120` | cream `#F0E4D8` | 13.38:1 | Sign up button text |
| white `#FFFFFF` | red-dirt `#923A22` | 7.37:1 | donation text and links |
| cream `#F0E4D8` | red-dirt `#923A22` | 5.89:1 | donation heading, focus ring |
| ink-2 `#1B1B1B` | donate-orange `#FFB84D` | 10.02:1 | Donate button text |
| donate-orange `#FFB84D` | red-dirt `#923A22` | 4.29:1 | Donate button against its band (UI) |
| ink-2 `#1B1B1B` | cream `#F0E4D8` | 13.77:1 | Donate button border in the header (UI) |
| white `#FFFFFF` | deep-teal `#285A5B` | 7.77:1 | footer text and links |
| cream `#F0E4D8` | deep-teal `#285A5B` | 6.21:1 | footer headings, focus ring |

Focus rings take each band's `--focus` color (3 px, offset 3 px), so they show on every ground. No meaning rides on color alone, and a `forced-colors` rule keeps the frame edge and button borders visible.

## Layout and grid

One container (max 1440 px, padding 20 to 60 px) and one twelve-column grid for every section; four columns under 700 px. At 1440 every block lands on the same lines: headings and figures start at column 1 (x = 53), side copy starts at column 5 (x = 506) or column 7 (x = 732), and the right edge is column 12 (x = 1387). I checked the edges at 1440, 1280, 1024, 768, and 390.

- **Hero (Blue Sky):** the h1 in columns 1 to 6; Patric Hardin's photo in columns 7 to 12, run off the right edge of the window so the photo's own cut edge is the screen's. His broccoli rises over a Red Dirt frame edge into the Blue Sky band. On phones the photo comes first and the copy sits below it on solid Blue Sky, so no text touches a face.
- **Our Impact (Cream):** heading beside two sentences of numbers, then the wide harvest-crew photo full bleed (2000 px source).
- **Meet TJ McDaniel (Cream):** T.J. lifted over a Green Field edge, his own quote beside him.
- **T.J. Needs a New Tractor (Yellow Corn):** the old red tractor lifted over an ink edge.
- **How to Volunteer with CFTT (Green Field):** James Oberheide lifted over a Yellow Corn edge, a line of his poem under him.
- **Our Partners (Cream):** Aubrey Tamietti's quote, text only.
- **Make a donation (Red Dirt):** Harvest Circle and mail-in giving.
- **Footer (deep teal):** contact, the farm and greenhouse, more links, tax ID, and the preview note.

Photos never get text over them at any width. Each band is sized to its content; no heading sits alone over an empty column.

## Motion

One motion, used three times: **the frame drops and the harvest stays lifted.** Each lifted figure is two stacked layers, the photo and a cutout of its subject (made with the macOS Vision subject-lifting API from CFTT's own photo, pixel for pixel). A registered custom property, `--line`, sets where the photo's frame begins (`clip-path: inset(var(--line) 0 0 0)`) and where its colored edge sits. As T.J., the tractor, and James scroll in, `--line` runs from 0% (the whole photo, sky and all) to that photo's lift line, so the background above the line falls away and the person or tractor is left standing over the edge on the band's color. Text never moves.

- CSS only: `animation-timeline: view()`, set in its own rule after the `animation` shorthand, with `animation-range: entry 35% cover 50%`. No ancestor uses `overflow: hidden` (the body uses `overflow-x: clip`).
- Gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`.
- Without it, or with reduced motion, every figure sits at its lift line: the finished, lifted state. The hero is always static.
- Checked by sampling `--line` while scrolling at 1440: T.J. 0% → 11% → 25% → 34%, tractor 0% → 19% → 42% → 57%, James 0% → 15% → 31% → 38%; with reduced motion the tractor reads 57%.

## Inner pages

The same grid, bands, and type, and one lifted photo per page at most, so it stays special.

- **About and Our History:** the mission and vision as text on Cream, the founding story ("In 1996, career farmer Tony Madone Jr. planted a two-acre garden in Salida..."), the awards as a plain list, and the annual reports and 990s as a linked list. No timeline graphic.
- **Our Team:** T.J. first with his lifted photo; Kelly Church and the board as small head shots on the grid with names and titles exactly as the site gives them.
- **Our Impact:** the 2025 numbers in sentences with their source posts, the partner counties in a sentence, the Now This Is Colorado video as a link, and the two partner quotes.
- **Volunteer and the Spanish page:** what to expect, the shift hours, what to bring, the farm and greenhouse directions with a map link, and one Sign up button to ChaffeeVolunteers.org. The Spanish page gets the same layout in Spanish, linked from the English one and back.
- **Donate and the tractor campaign:** the tractor block grows into T.J.'s letter in full beside the tractor photo, the campaign's gift levels as a plain list, and the Colorado Gives link; the general page covers monthly giving and mail.
- **Harvest Circle:** monthly giving, the member and partner links, and the Harvest Circle mark.
- **Partners:** distribution partners and contributors as two alphabetical text lists. No logo wall.
- **Blog and newsletter:** a plain list of posts with dates and cover photos, and a link out to their signup page (no embedded form on a preview).
- **Contact and finding the farm:** phone, email, PO Box, the farm on Hwy 291 and the greenhouse in Smeltertown, each with a map link.

## Photos used

All from `sites/farmtotable/docs/photos/`, resized and compressed (assets total about 1.8 MB).

| File | Where | Notes |
| --- | --- | --- |
| `patric-hardin-broccoli.jpg` | hero, lifted | Named on /team as Patric Hardin, Treasurer; this is his team-page photo. |
| `harvest-crew-red-tractor-peaks.jpg` | Our Impact, full bleed | 2000 px and 1000 px versions. |
| `tj-crouching-in-broccoli.jpg` | Meet TJ McDaniel, lifted | Named; his own quote beside it. |
| `farmer-on-old-red-tractor.jpg` | T.J. Needs a New Tractor, lifted | The cover of that post. The man at the wheel isn't captioned, so he isn't named, and no quote sits beside him. |
| `james-oberheide-squash-crate.jpg` | Volunteer, lifted | Named "CFTT volunteer and poet James Oberheide"; a line of his poem under him. |
| `brand/logo-seal.png` | header, footer | Its white surround removed so it sits on Cream and teal. |

Each lifted photo also has a matching `-lift.webp` cutout of its subject at the same size. The cutouts are decorative (`alt=""`, `aria-hidden`); the photo underneath carries the alt text.

## Judgment calls

- **Headline:** brief option 2, shortened by cutting: "A volunteer-powered nonprofit farm in Salida that grows fresh produce for distribution to food banks throughout Colorado." It says farm, Salida, volunteers, and food banks in one line. The line under it is option 3 ("We grow, harvest, and distribute fresh produce at no cost to food banks, soup kitchens, and pantries."), for "at no cost," which option 2 leaves out.
- **Donate URLs:** the header Donate and the tractor block go to the tractor campaign story (https://www.coloradogives.org/story/0w7lze). It's the ask CFTT is making this December and the link every Donate button on their site uses. The closing "Make a donation" block goes to the always-open general page (https://www.coloradogives.org/donate/ColoradoFarmtoTable). In January the header should switch to the general page.
- **No "today" or countdown:** Colorado Gives Day has passed, so the tractor block states the goal in the campaign post's words and nothing time-bound.
- **The tractor photo isn't called the 856.** T.J.'s letter is about his Massey 856, but the post's cover photo shows an International (the hood reads "INTERNATIONAL 826"). So the block doesn't mention the 856 next to it, and the alt says "an old red International tractor."
- **Volunteer goes to an anchor** on the page (one tap down to what to expect, then the sign-up button), not straight to ChaffeeVolunteers.org, because the old site's problem is sending people off-site before they know what they're signing up for.
- **Spanish link label:** "En español" is a plain label of my own; their button reads "Para espanol haga clic aqui."
- **Cuts in their words:** "To avoid high temperatures," is cut from the shift sentence, and the middle sentence ("Not because we're trying to buy the fanciest piece of equipment on the farm.") is cut from the tractor lines. Nothing is added.
- **Numbers** sit in sentences, not strips. The 2025 harvest sentence is from /post/cftt-celebrates-30-years-of-service (March 28, 2026); "24 distribution partners in nine counties" is from /post/cftt-delivers-nearly-100000-pounds-of-fresh-produce-to-coloradans.
- **Quotes:** T.J.'s is from "Meet TJ McDaniel"; Aubrey Tamietti's is the short version the 100,000 pounds post itself pulls out; James Oberheide's line is from /post/the-farm. All verbatim, with their own punctuation and curly apostrophes.
- **The squash photo left out:** `volunteer-holding-yellow-squash.jpg` is a great lift, but the T-shirt's print ("It takes balls to have a ball") is a lot to put in a donor's first look, so Patric's broccoli leads instead.

## Suggested edits to CFTT's copy

- "much-need" in the Colorado Gives banner should be "much-needed."
- "CFFT" on /about should be "CFTT."
- "Para espanol haga clic aqui" should be "Para español, haga clic aquí."
- /team calls him "T.J. McDaniels" and says he is "the second farmer in Colorado Farm to Table's 25-year history"; it's McDaniel, and the farm turned 30 this year.
- The shift sentence has no Oxford comma ("a hat and some sunscreen"); the page shows it as they wrote it.
- /volunteer says "Since you've already signed up" before anyone has. Worth rewording to "Once you've signed up."
