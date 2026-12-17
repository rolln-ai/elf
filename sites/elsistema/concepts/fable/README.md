# Three Hundred Strokes

Concept `fable` for El Sistema Colorado (ESC), Elf Days, Day 17. Designed by Claude Fable 5.2.

## The idea

ESC's kids already wear the design: a black T-shirt printed with a burst of hand-painted strokes around the logo's violin. The page is that black shirt, so the burst leaves the kids' chests and fills the first screen, and later it gathers into exactly 300 strokes that light one by one around "We currently serve over 300 students from all across Denver every week."

**Why this isn't one of the obvious moves.** Radiating marks can look like sound waves. These are the shirt's own short, uneven dabs, in its rings, and they stand for students, not sound. There are no staves, notes, bows, or keys.

## Type

Poppins only, self-hosted (Latin subset, three files, 24 KB). The wordmark already pairs a very heavy Poppins with a light one, so the contrast comes from weight: 800 for headings and ensemble names, 600 for actions and facts, and 400 for reading. Nothing is set in 300, the weight that makes the live site hard to read. Body text is 18 px on a phone and 21 px at 1440. Section heads run from 38 to 78 px.

## Palette

Each ground sets the same tokens (`--ground`, `--ink`, `--head`, `--act`, `--act-ink`, `--rule`, `--focus`), so each color has one job.

| Color | Job |
| --- | --- |
| Black `#000000` | The shirt: first screen, the 300, events, and footer. Also the button on light grounds. |
| White `#FFFFFF` | The after-school section, where parents read the most |
| Indigo `#3E4989` | Headings on white |
| Gold `#DFA837` | Buttons on black, and the Volunteering ground |
| Teal `#86BBB3` | The early childhood ground |
| Crimson `#BF2A3E` | Giving: the Donate button in the header and dock, and the giving section |

The strokes run teal, gold, and crimson from the center out, in the logo's stripe order, with a little indigo at the far edge on very wide screens. They are decoration and carry no information alone. The site's mint isn't used, because the logo's teal sits so close to it.

| Pair | Contrast |
| --- | --- |
| White on black | 21:1 |
| Black on gold | 9.79:1 |
| Black on teal | 9.77:1 |
| Indigo on white | 8.34:1 |
| White on crimson | 5.81:1 |
| Crimson button edge on black | 3.62:1 (UI, needs 3:1) |
| Gray rule on black, gray rule on white | 4.18:1 and 4.17:1 |

These were computed from the hex values. No automated accessibility audit (axe) was run.

## Layout and grid

One container (1440 px with a fluid edge) and one twelve-column grid hold every section. Wide screens mostly share one split at column 8: the facts, the orchestra photo, the dates, the film link, the giving section, and the footer pages all start on that line. The hero actions start at column 9, and the paper violin and volunteer photo at column 7. Below 900 px everything stacks in one column. I checked 1920, 1440, 1280, 1024, 900, 768, 390, and 360 px, with no horizontal scroll at any of them. The page has about 350 visible words.

- **First screen.** The kids span the top and the headline sits below them on black, at every size. No text touches a face.
- **The solid button is Donate** in the header and the phone dock, because it's December and the gift should be one tap away at any scroll position. Enroll is the text link beside it and goes to the section with both interest forms. Parents are still first on the page itself: the only solid button in the first screen's copy is the interest form, with "Formulario de interés" next to it.

## Motion

Two moments, CSS only, both made of strokes. No words or photos move.

1. As you scroll off the first screen, the burst spreads outward from the shirts.
2. The 300 strokes start dim and light one at a time, from the inner ring out.

Both sit behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. Without them, the burst is still and all 300 strokes are lit.

On wide screens the 300 surround the sentence. On phones they form the round shirt print with the logo in the middle, and the sentence sits below. Each drawing has exactly 300 strokes. `tools/strokes.mjs` drew them and throws an error if the count is off. The result is committed inside `index.html`, so there is no build step.

## Inner pages

- **After School Music and the ensembles:** black title band with kids in ESC shirts, the facts list, both interest forms, then the ensemble list opened up with days, length, and program years. Accelerando follows with masterclasses and private lessons.
- **Early Childhood Music and partner preschools:** teal ground and paper violins. Family registration is the button, then the four partner preschools by name and the form for interested preschools.
- **Summer Programs:** Summer Strings Club and the International Summer Strings Festival, one after the other, each with dates, who can join, and a wide photo.
- **Calendar:** the dates list from the home page, at full length. Past events hide themselves.
- **Donate and the giving circles:** crimson ground with every circle in one list, one Donate button, and monthly giving first.
- **Instrument donation:** its own page, with the resting cellos photo, the four instruments needed, and the "good or excellent working condition" note.
- **Volunteer:** gold ground, "You don't have to be musical!", the four kinds of work, and the background check stated before the form.
- **Work with us and Faculty:** the conductor and teaching artist photos, with bios open on the page instead of behind accordions.
- **Staff and Board:** portraits and names on the same grid. The Executive Director's photo is missing.
- **Partners:** each partner's name with its own sentence, no logo wall.
- **Stories:** Luna's and Anthony's photos with their own words, as ESC pairs them.
- **Contact:** one page with the two phone lines, hours, and the address.

The burst should stay rare: the home page, After School Music, Early Childhood Music, and the 404 page.

## Photos used

| File in `assets/` | Source in `docs/photos/` |
| --- | --- |
| `kids.webp` | `students-esc-shirts-group.jpg`, background removed, cropped at the top, with the cut sides and bottom faded into black |
| `girl.webp` | `girl-paper-violin-delighted.jpg`, background and a second child at the photo's edge removed |
| `cellos-*.webp` | `afterschool-violins-and-cellos.jpg` |
| `row.webp` | `ece-spring-concert.jpg` |
| `concert-*.webp` | `spring-concert-violins.jpg` |
| `cello.webp` | `accelerando-recital-2.jpg`, cropped |
| `volunteers.webp` | `volunteers-outside-music-center.jpg` |
| `logo-white.webp`, `icon.png` | `brand/ElSistemaCOSiteLogo.png`. The white version turns the black parts white, as on the shirts. |

The cutouts were made on this Mac, and no photo left it. ESC uses cutouts of its students the same way. The children's faces, clothes, and instruments are unchanged.

## Judgment calls

- **The headline** is ESC's meta description, cut before "that serves children ages 3-18," which moves to the next line.
- **"We currently serve over 300 students"** drops ESC's opening "In 2026," so it won't look dated in two weeks. ESC should confirm the number each year.
- **"Free" needs care.** The after-school program is completely free, while early childhood classes are "free and low cost." The page keeps both phrasings.
- **Jumpstart** sits between Explorers and Allegro, so parents can read the list by grade. ESC lists it separately.
- **Giving circles** show only the four with a monthly amount.
- **Red Rocks** has no photo in the set, so the line stands alone with a link to the film. The concert photo above it has no caption and isn't presented as Red Rocks.
- **Labels I wrote:** "Who," "When," "Instruments," "Attendance," "Enroll," "Interested preschools," and "Watch the film."
- **No quotes on the home page.** The best ones have no photo of the speaker, and they belong on Stories.
- **The volunteer photo** shows a company's shirts (Deloitte). ESC may prefer another group.

## Suggested edits for ESC

- The Spanish interest form link is a Google Forms `/edit` address, which may open a permissions page. It's linked as given and should be replaced with the public `/viewform` link.
- "Yo Yo Ma" on the social page should be "Yo-Yo Ma."
- "Afterschool" and "after school" both appear across the site. Pick one.

## Files

- `index.html`, `styles.css`, `main.js`: the page. The script hides past events and closes the phone menu.
- `tools/strokes.mjs`: the drawing script, only needed to change the strokes.
- `screens/shoot.mjs`: run from the repo root to retake the screenshots.
