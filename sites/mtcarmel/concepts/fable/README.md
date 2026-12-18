# Lamps on

Concept `fable`, by Claude Fable 5.2. Elf Days, Day 18, Mt. Carmel Wellness & Community Center, Trinidad, Colorado.

## The idea

Globe lamps light Emily's Garden at dusk, and Mt. Carmel sets its whole site in Futura, whose lowercase o is a circle. So every round o in the display type is one of those lamps. Their own headline strings ten of them across the first screen, and the lamps in each heading below come on as you scroll.

The headline is theirs, cut from the home page: "Low to no cost wellness and community programs for seniors, youth and everyone in between." It has ten o's. I didn't add a word to get them.

The story fits too. The church held its final sermon in 1998, sat dark for nearly a decade, and lost its roof in 2006. Today the lamps in its garden are on. The page never says that in a slogan. It shows it with the photo and the type.

This is not the logo star, a sunburst, stained glass, a church silhouette, or a ruin-to-renewal timeline. It is also not Day 8's word light-up. Nothing here tracks reading progress, no word changes color, and no text moves. A small gold disc sits behind a letter and fades in once.

## Type

- **Jost** stands in for Futura PT, which Adobe won't let a prototype self-host. Jost sets every heading, button, link, and schedule line. I measured the o of Jost Medium, the heading weight, with a canvas script (outer circle 0.496 em wide, stroke 0.111 em) and sized the lamp from those numbers, so the disc fills the counter and tucks under the stroke at any size.
- **Alegreya** stands in for Calluna, the serif the live site uses for its hero line and a few others. It sets the paragraphs. A serif at 18 to 22 px reads easier for older eyes than a geometric sans, and the pairing is the one Mt. Carmel already has.
- Body text is 18 px on phones and 22 px at 1440. Nothing on the page is under 17 px. The h1 runs from 34 px to 92 px, section heads from 32 px to 60 px, and the closing ask repeats the h1 size so the page ends at the scale it starts.
- Both fonts are self-hosted in `fonts/`. Jost uses `font-display: block` so the lamps never sit on a fallback face.

## Palette

Every color is from the logo or the live site, except the two grounds, which come from the church's sandstone. Each has one job.

| Token | Value | Job |
| --- | --- | --- |
| `--dusk` | `#081B33` | The ground after dark (hero, giving) and ink on light grounds. The live site's deep navy. |
| `--navy` | `#2C3691` | Headings on light grounds and the Community Events ground. Logo navy. |
| `--stone` | `#FBF7EF` | The light ground. Sandstone, lightened. |
| `--sand` | `#EFE3CD` | The history ground. Sandstone. |
| `--lamp` | `#F8C683` | Lamps only: the lit o and the string-light bulbs. Logo gold. |
| `--green` | `#3B7645` | Actions on light grounds: the solid button and link underlines. Logo dark green. |
| `--mint` | `#78C987` | Actions on dark grounds. The live site's mint. |
| `--red` | `#ED1C24` | Notices only: the bar beside a dated or seasonal note. Logo red. It never carries text. |

Contrast pairs the CSS uses (WCAG 2.1, computed in `tools/check.mjs` from the rendered page):

| Pair | Ratio | Where |
| --- | --- | --- |
| white on dusk | 17.3:1 | hero, giving |
| white on navy | 10.3:1 | Community Events |
| dusk on stone | 16.2:1 | body text, lists, header, footer |
| dusk on sand | 13.6:1 | history text |
| navy on stone | 9.6:1 | section heads |
| navy on sand | 8.1:1 | history head |
| white on green | 5.4:1 | solid button on light grounds (7.6:1 on hover) |
| dusk on mint | 8.7:1 | solid button on dark grounds |
| green underline on stone, sand | 5.1:1, 4.3:1 | link underlines (UI, needs 3:1) |
| mint underline on dusk, navy | 8.7:1, 5.1:1 | link underlines |
| red bar on stone | 4.1:1 | notice bar (UI) |

The lamp is decoration, not text. On dusk it is 11:1. On the light grounds it is only 1.5:1, which is how a lamp looks in daylight. The navy letter around it carries the word either way. In forced-colors mode the lamp takes the system highlight color.

## Layout and grid

One container (1320 px of content, 60 px side padding at 1440, 20 px on phones) and one twelve-column grid with a 24 px gutter. Every section uses it.

- Hero: headline across all twelve columns, then the garden photo full bleed. The source is 2000 px wide, so full bleed is honest.
- Wellness Programs: photo on columns 1 to 7, class list on 8 to 12. The photo stretches to the list's height, so neither side leaves a gap.
- Community Events: photos on 1 to 7 and 8 to 12 at one height. The folklórico photo is 1431 px wide and shows at 760, never across the full page.
- Campus Services: photos on 1 to 8 and 9 to 12, then four rows on a subgrid: name on 1 to 4, their sentence on 5 to 9, contact on 10 to 12.
- History: text on 1 to 6, the roof photo on 7 to 12. That photo is 1280 px wide and shows at 648.
- Giving: the ask across twelve, then Legacy Bricks with the photo on 1 to 5 and text on 6 to 11.

Below 900 px the halves stack and the class list goes to two columns. Below 600 px everything is one column and the hero photo moves above the headline. I checked 1440, 1280, 1024, 768, 390, and 320 for overflow and edge alignment.

On a 390 by 844 phone the first screen shows the garden photo, the whole headline, "Registration required.", the Call button, and the calendar link. Donate and Classes sit in the sticky header at every scroll position.

## Motion

Two motions, both lights coming on, both CSS only.

1. **The lamps.** In the hero the ten lamps come on one after another when the page loads, over about two seconds. Below, each heading's lamps fade in as the heading rises through the bottom quarter of the window, using `animation-timeline: view()`.
2. **The string lights.** A wire of small bulbs hangs once, across the top of Community Events, like the string lights in both garden photos. The bulbs come on left to right as the block arrives.

Both sit behind `@media (prefers-reduced-motion: no-preference)`, and the scroll-driven ones also behind `@supports (animation-timeline: view())`. With reduced motion, or in a browser without scroll timelines, every lamp and bulb is lit from the start, and the page looks finished. The timeline is declared after the `animation` shorthand in a more specific rule, and photos use `overflow: clip`.

No text moves and no text changes color.

## The two top actions

**Donate is the solid button in the header.** It is December, donors are the second audience, and the live site has no Donate in its menu at all. **Classes and events** is the text link beside it and goes to the calendar.

The first audience gets the bigger button. The hero's one solid button is "Call (719) 845-4838", because nearly every class says registration is required and gives a phone number. So each block still has one solid button: Donate in the header, Call in the hero, Event calendar under the classes, and Donate again at the ask.

## Inner pages

- **Wellness Programs and the calendar.** The home page's class rows, for every program, as real text in place of flyers: name, instructor, day and time, room, cost, and a `tel:` link on each row. Dated rows hide after their date. The 4,061 calendar pages collapse into one list with a filter by audience, such as seniors, youth, caregivers, and veterans.
- **Ways to Support.** The ask in display type with its lamps, then Naming Opportunities, General Donations, and the tax programs as rows on the same subgrid.
- **Legacy Bricks.** The brick path photo full bleed, the two prices, and the link to the brick store.
- **Sponsorship.** The six levels as one table, largest first, with each level's listed benefits and Ashley DiPaola's number.
- **Sister Blandina Wellness Gardens.** Statue photo, the red notice bar while it is closed, hours in season, the two wellness walks, and "Who was Sister Blandina?" with her portrait.
- **Emily's Garden.** The dusk photos at full size. This page is the home of the lamps, so it gets the most of them.
- **Event Venues and weddings.** One row per room with its photo, its capacity, and Noreen Perri's number.
- **Catering.** Menu and contact. The catering testimonials live here only, with no photo beside them.
- **Health Services.** Salud's name, logo lockup, and two phone numbers first, with one line saying Salud runs the clinics.
- **About and the history.** The roof photos and the 1907 to 2007 story in their words, on the sand ground.
- **Our Team.** Staff headshots with names and titles, and Jay Cimino in memoriam.
- **Newsletter.** A link to their own signup and the Beacon PDFs. No form on a preview host.
- **Contact.** Address, office hours, and each person's direct line as `tel:` and `mailto:` links.

Every inner page keeps the header, the type scale, the twelve columns, and lamps in its headings.

## Photos used

All from `sites/mtcarmel/docs/photos/`, resized by `tools/photos.mjs` into `assets/` as WebP. The folder is about 2.3 MB.

| Photo | Where |
| --- | --- |
| `emilys-garden-dusk-lamps.jpg` | hero |
| `kids-cooking-class.jpg` | Wellness Programs |
| `folklorico-dancers.jpg`, `outdoor-stage-dusk-concert.jpg` | Community Events |
| `emilys-garden-overhead.jpg`, `sister-blandina-gardens-statue.jpg` | Campus Services |
| `roof-collapse-cross-and-mountains.jpg` | history |
| `legacy-brick-path.jpg` | Legacy Bricks |
| `brand/mt-carmel-logo.png` | header and footer, unaltered |

"Lead with people" is only partly met. Mt. Carmel's archive is mostly the place, and the first screen is the garden. The two best people photos come next, in Wellness Programs and Community Events. No text sits on any photo, and no child is named.

## Judgment calls

- **The header is light.** The logo's script is black, so it needs a light ground. I left the logo alone and put the dusk hero under a stone header.
- **Lamps need JavaScript.** `main.js` wraps each o and sets the heading's plain text as its `aria-label`, so a screen reader hears the sentence once. Without JavaScript the headings are plain Jost and the page still works.
- **Only lowercase o's are lamps.** "Campus Services" has none, so it gets none. I didn't pick headings for their o's.
- **One phone number for classes.** The page sends every class to (719) 845-4838, as the brief and the event pages' footer line do. The Zumba and Qi Gong pages say to register with Sam McDonald at 719-845-4873. The org should confirm which number it wants.
- **Class times are retyped.** "MON & WED | 8:30 - 10:00 AM" became "Mon & Wed, 8:30 to 10:00 am". Names and instructors are as written.
- **Two dated notes hide themselves.** "2027 Classes begin on Monday January 4th" goes after January 4, 2027, and the orchestra's start date after January 13, 2027. `tools/check.mjs` moves the browser clock forward to prove it.
- **Sister Blandina Wellness Gardens** shows "CLOSED November - April, opening May 1st" under "Free & Open to the Public."
- **Health Services** shows Salud's two names and numbers and links to Salud's site. It doesn't show Mt. Carmel's number.
- **The Salud year is left out,** since the site says both 2017 and 2018.
- **No volunteer ask, no food box program, no "Edmund Burke" quote.**
- **Two sentences are cut in the middle.** The Emily's Garden line drops "an intimate arrangement of", and the 2007 line drops "after intensive research into the needs of the community". No words were added.
- **"The church roof, 2006"** is my caption, from the About page's facts.
- **The header's page links hide below 1180 px.** They are in the footer at every width.
- The page has 443 visible words at 1440, counting the header and footer.

## Suggested edits to the org's copy

Left as written on the page, for Mt. Carmel to decide:

- "Visitors and vendors - join us for concerts, festivals and markets." A period would read cleaner than the hyphen.
- "Yoga - Santosha - Finding your practice" could be "Yoga: Santosha, finding your practice."
- "2027 Classes begin on Monday January 4th" needs a comma after Monday.
- "those hard to shop for people on your list" wants hyphens: "hard-to-shop-for people."
- "Italian and Spanish speaking immigrants" wants "Spanish-speaking."
- The site's own headline has no serial comma ("seniors, youth and everyone in between").

## Run it

It is static. Serve the folder from any path.

```
node sites/mtcarmel/concepts/fable/screens/shoot.mjs   # the four screenshots
node sites/mtcarmel/concepts/fable/tools/check.mjs     # overflow, words, contrast, tap targets, motion, dates
node sites/mtcarmel/concepts/fable/tools/photos.mjs    # rebuild assets/ from docs/photos/
```

All three run from the repo root with Playwright and sharp from the root `node_modules`. The check passed on the committed page: no horizontal scroll at six widths, no outside requests, one h1, alt text on every image, every tap target at least 48 px tall, all text at AA, and the lamps going from unlit to lit while scrolling.

## Not done

- No axe run. The repo has no axe-core installed, so accessibility was checked with the script above and by hand.
- Scroll-driven lamps were tested in Chromium only. Other browsers get the lit, static page by design.
