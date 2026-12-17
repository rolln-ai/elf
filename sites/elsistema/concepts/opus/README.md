# Bigger Than They Are (opus)

ESC's kids play instruments bigger than they are, and the four a child can choose ("Violin, Viola, Cello, Bass") stand on a black stage at their true relative sizes, from a violin a preschooler could hold to a bass that towers over the paragraph beside it. As you scroll to the stage, they stand up off the floor one after another, the way cellos come up off the classroom floor before a recital, and every other choice on the page (big photos of kids with big instruments, huge Poppins headings over plain, short sentences) plays the same contrast of small and big.

Open `index.html` from any static server (it uses relative URLs only). Concept for Elf Days, Day 17, by Claude Opus 5.5.

## Why this idea, and why it isn't the cliché

The brief warns off "a violin silhouette that draws itself" and "a bow that slides across." This isn't one violin as decoration. It's the program's actual menu: the four string instruments ESC lends, drawn at real proportions (violin about 59 cm, viola 67, cello 132 with its endpin, bass 185) so a parent sees the choice their child will make, and a donor sees what an instrument gift means. It also carries the page's structure: the program text sits in the space the small instruments leave above them, and the cello and bass rise beside it. The drawing style comes from ESC's own logo, where the "I" in SISTEMA is a black violin neck with pegs and scroll over a flat colored body: here each instrument has a black neck, pegs, fingerboard, and tailpiece over one flat brand color (violin crimson, like the red violin drawing ESC already uses; viola gold; cello teal; bass indigo). The drawings are generated from measurements by `tools/instruments.mjs`.

It avoids the earlier days' moves: no split hero, no shaped photo, no staves, notes, waves, keys, metronome, baton, crescendo headings, logo-stripe gradient, doors, clock, timeline, strata bands, seals, ground line, or mosaic.

## Type

Poppins only, ESC's own face (the logo pairs a black weight with a light one, and the live site sets everything in Poppins). Headings are Poppins 800 at up to 4.25rem with tight tracking, so the heavy weight is recognizable, in sentence-length ESC phrases. Body text is Poppins 400 and 500 (never the live site's 300) at 18 px on phones and 20 px on desktop, line height 1.6, one measure of about 36em (60 to 70 characters). Labels and buttons are 700. No uppercase tracked labels anywhere. A second face wasn't needed: the contrast the concept wants (small and big) comes from Poppins' own weight and size range.

## Palette: role tokens

One color, one job. All values from brief section 6, plus a warm paper ground.

| Token | Color | Job |
| --- | --- | --- |
| `--ground` | paper `#FBF8F2` | page ground |
| `--text` | ink `#111111` | all text on light grounds |
| `--link` | indigo `#3E4989` | text links on paper (most links take the text color of their block) |
| `--give` | crimson `#BF2A3E` | Donate and Give a gift buttons only, white text |
| `--join` | gold `#DFA837` | family sign-up buttons (interest forms, family class registration, Calendar), ink text, 2 px ink edge so the edge holds on every ground |
| `--help` | indigo `#3E4989` | hero patch, Volunteer button, footer; white text |
| `--young` | mint `#9FCEC2` | Early Childhood Music ground, ink text |
| `--stage` | black `#000000` | the stage the instruments stand on and the Concerts section; white text |
| `--focus-light` / `--focus-dark` | ink / gold | 3 px focus ring on light / dark grounds |

Teal appears only as the cello's body (illustration, labeled in text).

### Contrast pairs checked (WCAG 2.2)

| Pair | Ratio | Needs |
| --- | --- | --- |
| Body text: ink on paper | 17.81 | 4.5 |
| Links: indigo on paper | 7.86 | 4.5 |
| Hero and footer text: white on indigo | 8.34 | 4.5 |
| Join button text: ink on gold | 8.81 | 4.5 |
| Join button hover: ink on `#E8B954` | 10.34 | 4.5 |
| Join button fill vs indigo hero (UI) | 3.89 | 3 |
| Join button fill vs black (UI) | 9.79 | 3 |
| Join button edge: ink on paper / on mint | 17.81 / 10.86 | 3 |
| Give button text: white on crimson | 5.81 | 4.5 |
| Give button hover: white on `#A32234` | 7.41 | 4.5 |
| Give button fill vs paper (UI) | 5.48 | 3 |
| Volunteer button: white on indigo | 8.34 | 4.5 |
| Early Childhood text: ink on mint | 10.86 | 4.5 |
| Concerts text and stage labels: white on black | 21.00 | 4.5 |
| Focus ring: ink on paper / gold on indigo / gold on black | 17.81 / 3.89 / 9.79 | 3 |

Gold, teal, and mint never carry white text. No meaning is carried by color alone (every instrument has a text label, every button has words). Forced-colors mode gets system colors for buttons and the stage.

## Layout and grid

One container (1280 px max, 20 to 80 px side padding) and one 12-column grid with named full-bleed edges for every section, header, and footer. Every text block, photo, and patch starts and ends on a column line; I checked the left and right edges of each block at 1440, 1280, 1024, 768, and 390 (all land on the same lines: 80/708/841/1360 at 1440, 51/503/599/973 at 1024, and the content edges at 768 and 390).

- **Header** (sticky at every width): logo, five links on wide screens (a menu below 1140 px), then "Enroll" as a text link and **Donate** as the one solid button.
- **Hero:** the after-school rehearsal photo (young cellists with instruments reaching past their shoulders) runs full-bleed. On desktop a solid indigo patch bleeds off the left edge and ends on column 9, covering the bottom-left of the photo, which is a music stand and cello bodies, never a face. On phones the photo comes first and the copy sits below it on solid indigo. On a 390 by 844 phone, the first screen shows the headline (free, after school, ages 3 to 18), the weekday hours, and both interest forms, English and Spanish.
- **The Afterschool Music Program:** text in columns 1 to 6, the violin and viola under it, the cello in 7 to 9 and the bass in 10 to 12 rising beside it; all four stand on a full-bleed black stage with their names. On phones the four stand side by side under the text.
- **Ensemble Classes:** a ruled two-column list (Prelude to Cadenza, Chamber Groups, Jumpstart, and Accelerando), four rows a side so neither column runs longer. Not cards, not numbered.
- **Early Childhood Music** on mint: the paper-violin portrait in columns 1 to 6 at its own portrait shape, text and the preschool drums photo stacked in 8 to 12.
- **Concerts** on black: a full-bleed stage photo, then the Red Rocks line with the Calendar button, and Upcoming Events beside it.
- **Make a Difference:** text and the giving circles as a ruled list (columns 1 to 6), the grinning kids in ESC shirts (8 to 12).
- **Volunteering:** the volunteers outside the music center (1 to 7), text and tasks (8 to 12).
- **Footer** on indigo: address, phones as `tel:` links, email, links, and the preview note.

Section spacing runs up to 10rem and section heads up to 4.25rem, so the page below the hero keeps the hero's scale. Visible text is about 413 words, menu and footer included.

## Motion

Two scroll-driven motions, CSS only, gated behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`:

1. **The instruments stand up.** Each starts lying on its side on the stage and rotates upright about its foot as the stage scrolls into view: violin first, bass last (staggered `animation-range` on a named view timeline set on the stage strip, shared with `timeline-scope`). They lie and swing to the right, away from the text, so nothing ever crosses a paragraph, and the names on the stage never move. The section uses `overflow-x: clip`, not `hidden`, so the timeline keeps running and the swinging bass adds no horizontal scroll.
2. **The stage lights come up** on the concert photo: it scrolls in dim and reaches full brightness by the time it's mostly in view. No text is on it.

With reduced motion, or in a browser without scroll timelines, the instruments simply stand and the photo is lit: the static page is complete. Each `animation-timeline` is declared after the `animation` shorthand.

## Top actions

**Donate** is the solid button in the header at every width, because it's December and the brief asks that Donate be one tap away on every screen. **Enroll** sits beside it as a text link that jumps to the hero's interest forms (both languages), and on phones the hero's solid gold "Interest form, in English" button and the Spanish link are inside the first screen, so families get a solid button there too. All donate buttons go to one destination, the Zeffy annual giving form (the live site uses three). Volunteer gets its own solid button in its section.

## Inner pages

Every inner page would use the same grid, type scale, and role colors, with one solid button per block and the org's own headings.

- **After School Music and the ensembles:** the instrument stage again at the top, larger, with each instrument linked to a short paragraph about it; then each ensemble as a ruled row with grade, days, and minutes from the crawl; the two quotes (ESC Cellist, ESC Parent) set alone, never beside a photo; both interest forms at top and bottom.
- **Early Childhood Music and Partner Preschools:** mint ground; the paper-violin photos as a row of portrait frames at their own shape; the 2024-2025 survey numbers in sentences; the four partner preschools as a plain list; family registration and the preschool partner form as the two actions.
- **Summer Programs:** International Summer Strings Festival and Summer Strings Club, each with dates hidden after they pass, and the festival group photo full-bleed.
- **Calendar:** a single list of upcoming events with past ones hidden by date, replacing the 30 near-duplicate class URLs.
- **Donate and the giving circles:** the full circle list (Supporters to Bravo, Legacy Society) as ruled rows, the monthly options first; Zeffy as the only form; EIN in the footer.
- **Instrument donation:** the four instruments on their stage, with ESC's words about wanting "violins, violas, cellos and double basses... in good or excellent working condition," and a link to their form.
- **Volunteer:** the four volunteer roles as headed rows, the background check note, the volunteer packet, and the form.
- **Work with us and Faculty:** teaching artists with their own headshots and names; the conductor photo; jobs email.
- **Staff and Board:** names and roles with headshots, bios open by default (no "Click for Bio" accordions).
- **Partners:** a static alphabetical list, no logo carousel.
- **Stories:** Luna's and Anthony's quotes beside their own photos, exactly as the site pairs them.
- **Contact:** one page merging `/contact-us` and `/contact-esc`: address, both phones, office hours, and a map link.

## Photos used

All from `docs/photos/`, resized to WebP by `tools/images.mjs` (assets folder about 1.1 MB):

- `afterschool-violins-and-cellos.jpg` (hero)
- `girl-paper-violin-delighted.jpg` (Early Childhood, portrait)
- `preschool-drums-excited.jpg` (Early Childhood)
- `spring-concert-violins.jpg` (Concerts)
- `students-esc-shirts-group.jpg` (Make a Difference)
- `volunteers-outside-music-center.jpg` (Volunteering)
- `brand/ElSistemaCOSiteLogo.png` (header)

No child is named, no text sits on a face at any width, and no quote sits beside a photo.

## Judgment calls

- **Headline:** the recommended sentence shortened only by cutting "and music education program": "A free after school string orchestra in Denver that serves children ages 3–18." (en dash as on the home page's "What We Do").
- **Hours:** from the home page's wording ("Afterschool ensembles meet Monday through Friday from 4:30–6:30 p.m.") rather than the program page's "4:30pm - 6:30pm", because it reads cleanly with no spaced hyphen.
- **Ensembles:** detail lines are ESC's own words cut down (Accelerando's line combines "free private lessons" and "Parents attend every masterclass").
- **Early Childhood:** "Throughout the school year" cut from the partner sentence.
- **Giving circles:** only the four monthly options are shown on the home page, since the circles line asks for monthly giving; the full list belongs on Donate.
- **Gift framing:** the section button says "Give a gift" (science-led rule 3); the header keeps "Donate," the word the brief names.
- **Dates:** Winter Break, ECE Family Classes, and ECE Spring Concert, each hidden by `script.js` after its last day (tested with the clock set to February 10 and June 1, 2027; when none are left the list and its heading hide). Colorado Gives Day isn't shown.
- **Spanish:** only ESC's own Spanish ("Formulario de interés," "en español"), marked `lang="es"`.
- **No videos embedded:** the Red Rocks film is a link to YouTube.

## Suggested edits to ESC's copy (for the org to decide)

- The Spanish interest form is a Google Forms `/edit` link, which can open the editor or a permissions page. Share it with a `/viewform` link instead. The concept links it as-is.
- "Yo Yo Ma" is usually written "Yo-Yo Ma"; kept as ESC wrote it.
- The site mixes "after school" and "afterschool" (and "After School" in titles); one spelling would read better.
- "Free and low cost" would usually be "Free and low-cost."
- "giving Monthly" has a capital M mid-sentence.
- Ages appear as both "3-18" and "3–18."
