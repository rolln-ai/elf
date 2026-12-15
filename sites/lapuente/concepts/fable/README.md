# State Ave.

Day 15 concept for La Puente, by Claude Fable 5.2. Key: `fable`.

## The idea

La Puente's safety net is a street you can walk. The Food Bank is at 802 State Ave., Street Outreach at 909, the administrative office at 911, the Shelter at 913, and Crisis Prevention at 929, so the home page is that walk, and every need gets a painted house-number plate, an address, its hours, and a phone number to tap.

I found this in the crawl, not in the brief's list of starting points. Five of La Puente's addresses share one street, and La Puente already paints the address and phone number on everything it owns: the board on the red post outside the Shelter reads "913 State Ave (719) 589-5909", the Food Bank's storefront has "802 State Ave." over its name, and the Street Outreach truck carries its Warmline number on the door. The concept copies what their own signs do.

It is not a map and it has no pins. It skips the bridge, the thermometer, snow, house-shaped crops, and the quilt. An address answers the first question a person in crisis has, which is where to go.

## What a person sees first

On a 390 px phone the first screen holds the headline, four needs with four tappable phone numbers, and the dock. Nothing else competes with them.

- **Headline.** "Shelter, food, and the support that rebuilds lives." This is brief option 2, shortened by cutting. The line under it, "In the San Luis Valley, crisis is real and help matters.", opens the same sentence on their home page.
- **The "Need help?" board.** Four rows, most urgent first: a bed or a meal, food, rent or a utility bill, and the Street Outreach Warmline. Each whole row is one `tel:` link at least 76 px tall. The Shelter row is the solid one because it is the only service open 24/7/365.
- **The photo.** Guests and volunteers eating at the long table in the Shelter dining room, full width, with no text or overlay on it. It is their current hero photo, shown clean.

### Which button is solid, and why

Donate is the solid button in the desktop header and in the phone dock. Get help does not need a button to reach it, because it is the first screen itself, and a button would only point at what is already in view. The Shelter's 24/7 number sits beside Donate as a phone link in both places, so a call and a gift are each one tap from anywhere on the page. Volunteer is in the desktop nav and is the third section of the page.

## Type

- **Besley**, weights 600 to 900, for headings, addresses, and every numeral. Besley is a Clarendon, the bracketed slab that American sign painters and wood-type printers used for house numbers and shop boards. It answers the arched slab lettering on La Puente's program badges and the hand-painted caps on the Shelter's sign. Phone numbers are set in it too, so a number looks like something painted on a truck door.
- **Work Sans**, weights 400 to 700, for body text and labels. It is La Puente's own heading face, kept and moved to the body, where its open shapes read well at 18 px on an old phone. I dropped Varela Round. Its single weight cannot carry the bold labels the hours tables need.
- Both are self-hosted variable fonts in `fonts/`, 87 KB together, so the page makes no font request to another host on a weak signal.
- Body text is 18 px on phones and 20 px from 1000 px up. Nothing on the page is under 16 px. No uppercase tracked labels anywhere.

## Palette

La Puente's six brand colors, each with one job.

| Role token | Color | Job |
| --- | --- | --- |
| `--ground` | white linen `#f5e9df` | the page |
| `--board` | white `#ffffff` | sign boards and plates, the surfaces that carry facts |
| `--ink` | brown `#3f2710` | text, rules, and every call button |
| `--paint` | apple blossom `#ad4b42` | sign paint: plates, addresses, the fence, link underlines |
| `--paint-text` | apple blossom dark `#8a3c34` | the same paint at text sizes |
| `--give` | tulip tree `#f1ae44` | giving: the Donate button and the Donate band, always under brown text |
| `--serve` | pesto `#676e2f` | volunteering |
| `--voice` | smoky `#6c597a` | a guest's own words |

`--bare-wood` `#d6c1ad` is a tint of brown and linen. Only the unpainted fence uses it, as decoration.

Contrast pairs in use, computed with the WCAG formula:

| Text or UI | On | Ratio | Where |
| --- | --- | --- | --- |
| brown | linen | 11.67:1 | body text, headings |
| brown | white | 13.92:1 | boards, directory |
| white | brown | 13.92:1 | call buttons, Shelter row, street sign, dock, footer |
| apple blossom | white | 5.44:1 | plate numerals, which are 54 px and up |
| apple blossom | linen | 4.56:1 | "State Ave." beside each plate, 28 px and up, plus plate borders and link underlines |
| apple blossom dark | white | 7.56:1 | phone numbers and addresses on boards |
| apple blossom dark | linen | 6.34:1 | small red text on the page ground |
| brown | tulip tree | 7.21:1 | Donate button, Donate band |
| white | pesto | 5.46:1 | volunteer band |
| white | smoky | 6.27:1 | the guest's quote |

Gold never carries white text. On linen the gold Donate button gets a 3 px brown border, because gold against linen is only 1.62:1. No meaning depends on color alone: the lit address on the street sign also changes its fill and border, and every phone number is underlined. Focus rings are 3 px, brown on light grounds and white on dark ones. A `forced-colors` rule keeps borders and the fence visible.

## Layout and grid

One container and one twelve-column grid for every section. The container is 1296 px at 1440, with margins of 72, 40, 32, and 20 px at 1440, 1024, 768, and 390. The gap is 24 px from 1000 px up and 16 px below.

I measured the left and right edge of every block in a browser at 1440, 1280, 1024, 900, 768, 390, and 360. At 1440 the edges land on 72, 708, 732, and 1368 in every section. The two exceptions are deliberate and still on column lines: the hero splits seven and five, and the directory splits eight and four. Horizontal overflow is 0 px at all seven widths.

- Photos beside text stretch to the height of their text, so both columns start and end together. The Street Outreach photo is the exception. It is only 640 px wide, so it shows at its own size with La Puente's "wave us down" sentence as its caption.
- No patch is larger than its content. The two boards are sized by their rows.
- The fence posts stand on the column lines: twelve posts at desktop, six at tablet, four on phones.
- Below 900 px each address stacks as plate, photo, then facts. Below 1100 px the hero stacks as headline, board, then photo.

## Motion

Two scroll-driven motions, CSS only. Both sit behind `@supports (animation-timeline: view()) and (timeline-scope: --x)` and `prefers-reduced-motion: no-preference`.

1. **The street sign.** A brown sign that reads "State Ave. 802 909 913 929" sticks under the header while you walk the street. The number you are standing at turns into a white plate. Each address has a named view timeline with a thin inset band 40% down the window, so exactly one number is lit at a time. The sign is also a row of jump links.
2. **The wet paint.** Where the street ends and "Serve at La Puente" begins, a rail fence takes its coat of apple-blossom red from left to right as it enters the window. The photo beside it is a La Puente work group painting a fence that red. A volunteer's work is the thing the page shows happening.

Neither moves any text. With reduced motion, or in a browser without scroll timelines, the sign is a plain sticky row of links and the fence is already painted. The full-page screenshots are taken that way.

Technical notes for the build. `animation-timeline` is set in its own `html`-prefixed rule after the `animation` shorthand. `view-timeline-inset` is set after the `view-timeline` shorthand, which otherwise resets it. I hit that bug: two numbers lit at once until I moved it. The only overflow rule is `overflow-x: clip` on `body`.

## Inner pages

The plate and the board are the system. Each page keeps the home page's type scale, grid, and section spacing.

- **Get help.** The "Need help?" board at full width with every service: beds, cot nights, meals, showers, mail, food, rent and utility help, supplies, clothing. It includes the Cold Weather Protocol at 32 degrees and the Deep Freeze Protocol at zero, both stated near the top during winter.
- **Each program page.** It opens with the program's plate and address, then a board with hours, phone, and email, with one call button. "Need services?" comes before "Want to help?", and neither is a tab. The Shelter page gets intake hours, the day services table, and both cold weather protocols. The Food Bank page lists all 15 pantries as a directory board grouped by town, each with address, hours, and phone. That replaces the image map.
- **Donate and tax credits.** The gold band, the LGL form on La Puente's own domain, and the "what your gift does" lines grouped by address, as the home page starts to do. The tax credit page gets its own worked example: "A $1000 donation to La Puente may only cost you $515!", with the $100 minimum for the Homeless Contribution Tax Credit stated beside it.
- **Volunteer and AmeriCorps.** The pesto band and the fence. Community volunteers, work groups, full-time volunteers, and AmeriCorps each get a section with one apply button. The Volunteer Coordination office is at 911 State Ave., so it gets a plate too.
- **Who We Are and its history.** The timeline as a walk through the decades, each program's founding year set beside the plate for its address. The 1978 night and the boarded-up house open the page with the porch photo.
- **Events.** A board of dated rows that hide themselves when the date passes, like the Christmas Party notice here.
- **Social Enterprises.** Milagros at 529 Main Street and the three Rainbow's End stores as plates, with hours and "100% of net profits".
- **Contact.** One directory board for every program, the staff list below it, and the main number at the top.

## Photos used

All from `docs/photos/`, resized to WebP in `assets/`, which is 1.3 MB.

| File | Source | Where |
| --- | --- | --- |
| `dining-room.webp` | `thanksgiving-meal-dining-room.jpg` | hero, full width, 2000 px |
| `food-bank-potatoes.webp` | `food-bank-man-potatoes.jpg` | 802 State Ave. |
| `street-outreach-truck.webp` | `street-outreach-truck.jpg` | 909 State Ave., at its own 640 px |
| `shelter-welcome-sign.webp` | `portrait-woman-pink-cap-welcome-sign.jpg` | 913 State Ave. |
| `crisis-prevention-desk.webp` | `crisis-prevention-desk.jpg` | 929 State Ave. |
| `painting-fence.webp` | `work-group-painting-fence.jpg` | volunteer band |
| `pals-kids-hug.webp` | `pals-kids-face-paint-hug.jpg` | family of programs |
| `food-box-handoff.webp` | `food-distribution-box-handoff.jpg` | Donate band |
| `shelter-porch.webp` | `shelter-building-porch.jpg` | history |
| `valley-blanca-peak.webp` | `valley-blanca-peak.jpg` | closing band, 1600 px |
| `logo-house-line.png` | `brand/logo-house-line.png` | header and footer, not redrawn |

Nobody is named. No text sits on any photo. The one quote stands alone on a purple band with no portrait near it. Neither encampment photo is used.

## Words

The main content is 455 words on December 15, and 438 once the Christmas Party notice hides itself. The footer adds 112 and the header 14.

Every sentence is La Puente's own. I wrote only labels: "Need help?", "Get help on State Ave.", the four need names in the board, the hours labels, "More of" in front of their heading "La Puente's Family of Programs", "Also in Monte Vista and Center", and link text.

## Judgment calls

- **Street order, not urgency order, in the walk.** The board at the top lists needs by urgency. The walk below runs 802, 909, 913, 929 as the house numbers do. A person who needs a bed has the Shelter's number in the first row, in the header, and in the dock before they reach the walk.
- **House numbers are not a stat strip.** Each number sits in a plate with "State Ave." on the same line and inside the same heading, so it reads as an address. The page has no counters and no figures outside a sentence.
- **One quote, in Spanish.** "Estoy muy agradecido a La Puente. Aunque es temporal, por ahora este lugar es mi casa." is marked `lang="es"` and credited "Community Shelter Guest", as La Puente credits it. I did not write a translation, because La Puente has not published one.
- **The Christmas Party.** The notice sits on the 913 stop, because the party is at 913 State Ave. It is `hidden` in the HTML and `script.js` shows it only before 3:00 PM on December 19, 2026, Alamosa time. I tested it with the browser clock moved to December 20.
- **No hamburger.** On phones the header has the logo and a Get help link, and the footer holds the full link list. A real build needs a menu.
- **"Donate", not "Gift".** `docs/science-led-design.md` prefers "Gift". I kept La Puente's own button word for a concept and would test the other in the build.
- **Phone links carry no extension.** The Shelter's listing is "719-589-5909 (ext. 203 / option #2)". The links dial the main number. The Shelter page should state the option.
- **Hours are reformatted, not reworded.** "M-TH: 8:30am - 4:30pm" became "Monday–Thursday, 8:30am–4:30pm". The Food Bank's Alamosa hours use the pantry list's "Monday–Friday, 12pm–4pm".
- **VEGI shares 802 State Ave.** It is listed in the directory with the Food Bank's number, since its page gives that number with an extension.

## Suggested edits for La Puente

Not changed here. For the org to decide.

- The Food Bank page's header box says "M-F: 12am - 4pm". The pantry list says 12pm. I used 12pm.
- The Crisis Prevention sentence has no comma before "and crisis expenses". It is quoted as written.
- The home page's meta description says "programs assist". My page's own meta description says "assists".
- ReThreads is listed at "511 6th Ave." in its header and "511 6th Street" under drop-offs. I used the header.
- Typos from brief section 7: "spectific", "passsions", "meed needs", and "administrativehours". None appear on this page.

## Checked

- No horizontal scroll at 1440, 1280, 1024, 900, 768, 390, or 360.
- One `h1`. Headings run in order. Every image has alt text.
- Every link and button is at least 48 px tall, apart from links inside a sentence. The four board rows are 81 px or more.
- Keyboard order: skip link, logo, nav, Shelter phone, Donate, then the four help rows.
- Both motions sampled while scrolling at 1440 and 390. One address lit at a time.
- Relative URLs only. `shoot.mjs` serves the folder from `/preview/fable/` to prove it.

Not done: no axe run, no screen reader pass, no Safari or Firefox check, and no test on a physical phone. Widths were emulated in Chromium.

## Run it

```sh
npx serve sites/lapuente/concepts/fable
node sites/lapuente/concepts/fable/screens/shoot.mjs   # from the repo root
```
