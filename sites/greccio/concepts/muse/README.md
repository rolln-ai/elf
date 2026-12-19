# No More Than a Third

Greccio Housing already says the most important thing about its work in plain arithmetic: a family's housing cost should be "no more than 1/3 of their income," because when that cost is too high, "little is left for food, healthcare, clothing, education, transportation, and other necessities." This concept takes that one fraction as the design: a single bar split one third to two thirds, a page grid that gives each section's ask about a third of the width and people's lives the rest, and one motion that lets the housing third fill and stop.

## Why this idea is not the obvious one

The checklist of moves to avoid included houses, roofs, doors, keys, maps, timelines, wave lines, and "Safe. Stable. Supportive." as three cards. The one third rule is none of those. It comes from Greccio's home page, it is the reason its rents matter, and it gives a stressed visitor a concrete answer to "what does affordable mean here" without a stat strip. The woman outside the apartments photo was not used as the hero because she is holding up a key, and Day 11 already built a housing site on keys and doors. The hero instead uses Gordon and Thea at home, the people Greccio names and quotes.

## Type

- Display: Barlow Semi Condensed, weights 600 and 700, as the open stand-in for Myriad Pro Bold Condensed. It has the same narrow, upright, no-nonsense shape Greccio sets its headings in, and it stays legible at phone sizes.
- Text: Source Sans 3, weights 400, 600, and 700, as the stand-in for Myriad Pro. Both are humanist sans faces, so the pairing reads as one family, the way Myriad and Myriad Condensed do.
- Headings are set in sentence case, using Greccio's own headings: "What We Do," "Properties," "Resident Resources," "Our Story," and "How You Can Help." Body text is 20 px on desktop and 18 px on phones, with a 60 to 66 character measure.

## Palette

Role tokens, so one color has one job:

| Token | Value | Job |
| --- | --- | --- |
| `--ink` | `#0D1637` | Body text on light grounds, and text on sky fills |
| `--paper` | `#FFFFFF` | Page ground |
| `--deep` | `#305F7E` | Primary buttons on light grounds, links, and the housing third of the bar |
| `--navy` | `#1A2B6D` | Hero and closing panels, and headings |
| `--deepest` | `#0D1637` | Utility strip and footer ground |
| `--sky` | `#58A8D8` | Button fill on dark panels, always with ink text |
| `--skyband` | `#AFD3E9` | Pale fill for the quote, the help panel, and the open part of the bar, always with ink text |
| `--line` | `#C9D8E4` | Hairlines only, never text |

No warm accent was added. Greccio's photos already carry the warmth (skin, wood, autumn trees, and pantry food), and a sixth hue would only compete with the bar.

Contrast pairs used, computed with the WCAG relative luminance formula:

| Pair | Ratio |
| --- | --- |
| Ink `#0D1637` on white | 17.69 to 1 |
| White on deep `#305F7E` (primary buttons) | 6.85 to 1 |
| Deep `#305F7E` links on white | 6.85 to 1 |
| White on navy `#1A2B6D` (panels) | 13.04 to 1 |
| Navy `#1A2B6D` headings on white | 13.04 to 1 |
| Ink `#0D1637` on sky `#58A8D8` (buttons on dark panels) | 6.75 to 1 |
| Ink `#0D1637` on sky band `#AFD3E9` (quote and help panel) | 11.22 to 1 |
| Navy `#1A2B6D` on sky band `#AFD3E9` (links in the help panel) | 8.27 to 1 |
| White on deepest `#0D1637` (utility strip and footer) | 17.69 to 1 |

Sky `#58A8D8` never carries white text, and the sky band never carries white text. That fixes the live site's white on pale blue Donate button and resident band, which the brief measures at 1.58 to 1.

## Layout and grid

One container (1240 px, 32 px gutters on desktop and 20 px on phones) and one twelve column grid carry every section, so photos, panels, and text share the same column lines at 1440, 1024, 768, and 390. Most sections put the heading, a short paragraph, and the block's one solid button in columns 1 to 4, with the photo and body in columns 5 to 12. The story and help sections widen the first part to columns 1 to 5 so a photo or a panel can hold its text without a tall empty side. Heading columns are filled with a captioned photo (leasing in "What We Do," the garden in "Resident Resources") so no heading sits over blank space. Below 900 px the grid becomes one column, because a narrower side by side crop cut through Thea's face at 768 px in testing. The hero photo comes first, and the copy follows on the solid navy panel, so no text ever sits over a face.

The solid button at the top is the call, "Call (719) 475-1422," with Donate as the text link beside it. The first audience is a person looking for a home, often on a phone and often under stress, and Greccio's own answer to that person is a call. Donors still get Donate one tap away in the header, in the phone dock, and as the solid button in "How You Can Help." On phones the header actions give way to a slim bottom dock with the same pairing: a solid Call button and a Donate text link. Current residents get a quiet utility strip above the header with "Pay rent," "Maintenance," and "Habitability request," labeled in plain words instead of the vendor name.

Each block has at most one solid button, plus one or two text links. There are no card rows: Resident Resources is a list of ruled rows with Greccio's own program headings, Properties is one wide photo and two sentences, and the three tagline words appear only once, as a line in the footer.

## Motion

There is exactly one motion. In "What We Do," the deep blue third of the bar fills from the left and stops at one third as the figure scrolls into view. A dark tick at the one third point, and the labels under the bar, never move, and no text moves. It is CSS only, with `animation-timeline: view()` set in its own declaration after the shorthand, inside `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`. Ancestors use `overflow: clip`, not `overflow: hidden`. With reduced motion, or in a browser without scroll-driven animations, the bar simply sits filled at one third, and the page is complete without it.

## What it would do on inner pages

- **Properties:** one page on the same grid, with each community as a full width row: photo in the wide columns, name, town, and unit sizes in the narrow ones. No grid of 27 thumbnails. The waitlist email sits at the top beside the call button.
- **Each property page:** the property's own wide photo first, then the qualifying incomes by household size as a plain table in the wide columns, with the office phone and email in the narrow column. The one third bar returns once, under the income table, to show what the rent share means.
- **Apply and the waitlist:** a short page that leads with the call button and the waitlist email, then "each applicant is guided through a clear, step-by-step process" with Leasing's own words. No form is added, because Greccio's process starts with a call.
- **Jet Wing Flats:** the rendering, labeled as a rendering, with "Opening in spring 2027" and the interest list phone and email. No popup. The interest list link would point at its own page once, and the mailto and phone stay in the narrow column.
- **Senior communities:** The Atrium and Sunrise at Shiloh Mesa keep the property page shape, with "for seniors 62+" in the first line and each office's own phone as the solid button.
- **Resident Resources:** the home page rows become full sections under Greccio's headings (Stabilization Services, and Enrichment Program and Services), each with its own photo where one exists: the garden, the pantry, and the library programs. Program names stay as Greccio wrote them.
- **Residents:** a utility page that mirrors the top strip: pay rent, maintenance, the habitability request with its text kept whole, and the monthly newsletter as real text instead of one tall image. Past newsletters stay listed by month.
- **Ways to Give and the Enterprise Zone:** Donate through Colorado Gives as the solid button, then the Enterprise Zone credit in Greccio's words, with the $250 minimum, the check name, and the Director of Community Impact's phone.
- **Volunteer:** the pantry photo first, the role headings as rows (Community Gardens, Grab-n-Go Libraries, Clerical Help, No-Cost Food Pantry, Painting Projects, and Adopt A Family), Gordon's quote beside his pantry photo, and the live form linked, not rebuilt.
- **Our Story and Our Founder:** the storefront and 9 apartments sentences, Claudia's story, her question set large, and "pace e bene" closing the page. The 1990s porch photo appears small, at the size the file supports.
- **Financial Information:** annual reports and audits as a dated list of links, nothing embedded.
- **Greccio Commercial:** a footer level page with its own phone and photos, kept out of the main navigation.
- **Contact:** address, phone, fax, and email, plus the Section 504 Coordinator, in the same narrow and wide columns.

## Photos used

All from `sites/greccio/docs/photos/`, copied into `assets/` as WebP at quality 80. The folder is about 1 MB.

| File | Source | Where | Alt text basis |
| --- | --- | --- | --- |
| `gordon-and-thea-at-home.webp` | `gordon-and-thea-at-home.jpg` | Hero | Greccio's own alt, naming Thea and Gordon as residents |
| `leasing-meeting.webp` | `leasing-meeting-greccio-office.jpg` | What We Do | Description only, nobody named or called a resident |
| `the-atrium-aerial.webp` | `the-atrium-aerial-pikes-peak.jpg` | Properties | The Atrium, named on its property page |
| `gardener-santa-fe.webp` | `resident-gardener-santa-fe-garden.jpg` | Resident Resources | Description only; the gardener is not named, since the post does not caption the photo |
| `opening-day-1990s.webp` | `opening-day-1990s-porch-balloons.jpg` | Our Story | Description only; the house is not labeled 321 N. Weber St. |
| `pantry-volunteers.webp` | `food-pantry-volunteer-team.jpg` | How You Can Help | Greccio's own alt, a team of volunteers at the pantry |
| `greccio-logo.png` | `brand/greccio-logo-fullcolor.png` | Header | "Greccio Housing" |

Thea's quote sits in the band directly under the hero photo of Gordon and Thea, with her name and a link to their story, so the words stay beside the people who said them. No other quote is used. "How is this good for the residents?" is presented as Claudia's question, as the Our Story page presents it, next to no photo of her because none is in the set.

## Numbers, and where they came from

Greccio's figures disagree from page to page, so each one on this page stays inside a sentence and keeps one source:

- "25+ communities comprised of apartments, townhomes, and single-family homes" comes from What We Do.
- "Greccio Housing has grown from 9 apartments in a single property to 600+ apartments at over 2 dozen properties" comes from Our Story.
- "80% or less of the Area Median Income" and "no more than 1/3 of their income" come from the home page.
- "6 classes can earn $200 off their rent" and "Established in 2002" come from What We Do. "Up to three months' of financial support and intensive case management through a one-time life crisis event" comes from About, as quoted in the brief.

## Judgment calls

- **The headline is brief option 1, shortened by cutting:** "Safe, stable, and supportive affordable housing for individuals and families across the Pikes Peak region." It says what Greccio does, for whom, and where, and it does not lead with the name or the tagline alone.
- **Some of Greccio's sentences were shortened by cutting words,** never rewritten: for example the 80% sentence now reads "For families making 80% or less of the Area Median Income." The bar labels "Housing: no more than 1/3 of income" and "Left for food, healthcare, clothing, education, and transportation" are labels built from that same home page sentence, with "and other necessities" cut from the second label to keep the page near 450 words. The full sentence is quoted whole in this README and could replace the label at build time.
- **Thea's quote is quoted as Greccio published it** in Gordon and Thea's story: "I have been fond of saying that Greccio has saved our lives."
- **"Founder Claudia Deats Rodgers spent 31 years as a Sister of St. Francis"** shortens Our Story's "committed to a religious order for 31 years" and "answered the call to a life as a Sister of St. Francis." It is the only founder sentence kept, to hold the word count.
- **Most program detail is left to the linked pages.** The Mobile Market, the mobile vet clinic, vision care, scholarships, and the other enrichment programs are linked, not listed, so the home page stays near 450 words. Three resource rows were kept because they carry concrete help a stressed reader can act on.
- **The footer name is set in type, not the logo file.** The logo's wordmark is black and would vanish on the deepest navy, and recoloring a logo file was not worth a second asset for a concept.
- **Awards are not on the home page.** The Eagle Award, the 2023 Owner and Operator of the Year Award, and the State of the City mention belong on About and Financial Information, where a donor checks them. Listing them here would break the word count and slow the first audience.

## Suggested edits for Greccio (noted, not made)

From the brief, for the build's handoff list: "REQUEST MAINTAINANCE" in the footer, "El Paso Country Enterprise Zone" and "multiples the value" on Financial Donations, "maintaining a sounds and sustainable operation" and "Claudia did more that start a nonprofit" on Our Story, and "Addtl. Partners" on What We Do. Nothing on this page copies those passages, so none needed a silent fix. Greccio may also want to pick one set of figures for residents and communities, since the pages disagree.

## Running it

Static files, no build step. From the repo root:

```sh
eval "$(fnm env)" && fnm use
pnpm install --frozen-lockfile
npx serve sites/greccio/concepts/muse
```

All links are relative, so the page works at any sub-path. Screenshots are in `screens/`, made by `screens/shoot.mjs`.
