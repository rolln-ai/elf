# Through

Day 23 homepage concept for the Western Museum of Mining & Industry (key `fable`, Claude Fable 5.2).

## The idea

The museum already wrote the map of its own home page: "Explore Colorado's rich mining history through historic machinery, interactive exhibits, guided tours and educational experiences." The page is that sentence taken at its word: its four phrases are links on the first screen, each one opens a solid brand-color field with the phrase set at the full width of the grid, and one centered column of the museum's photographs stands across every color line, so a photograph is always what carries you through to the next field.

Open `index.html` from any static server (it uses relative URLs only, and no JavaScript).

### Why this and not the obvious moves

Nothing on the page spins, pumps, rolls on rails, descends a shaft, glows in the dark, or glitters. There is no timeline, no stat strip, no three-card split, and no rounded photo frame. The logo is shown as it is and never animated. The idea came from the crawl, not the collection: the assigned headline is a list of four two-word phrases, and the word that joins them to the museum is "through." The fluorescent room sits on the black field because the photo is dark, not because the page has a "lights off" mode.

## First screen (as assigned)

- **Lead photo:** `inreach-girl-minerals.jpg`, tall and centered, in the middle four columns of the grid.
- **Headline:** option 3, word for word, in the museum's own punctuation. It is set across the grid from itself: "Explore Colorado's rich mining history through" starts at the top of the left four columns, and the four phrases finish at the foot of the right four columns, with the photo between them. It is not a left column of text beside a photo.
- **Color:** a solid field of cream `#E9E3B8`, header included.
- **Top actions:** **Museum Tickets is the one solid button** in the header (maroon with white text), because most visitors come to visit and it is the only action on the page that takes money for a visit today. Donate is the outline button beside it. Both stay in the sticky header at every scroll position, on phones too. The hours and address are one plain underlined line directly under the header, linking to `https://wmmi.org/plan-your-visit/`. Volunteer, Become a Member, and Field trips are text links lower down.
- On a phone the header holds the cog, Donate, and Museum Tickets, then the hours line, the whole headline (each phrase is its own 48 px line, so the sentence is also four tap targets), and the photo below it. No text sits over a face anywhere.

## Type

- **Display: Marcellus SC** (assigned). It is the closest Google Font to the logo's flared small-caps wordmark, so the headline is set the way the logo is: capitals with small capitals. The four phrase heads are set in full capitals at one seventh of the container width (about 194 px at 1440), which is the size at which the longest word, "Educational," fills the grid. One weight, no italics, no letter-spacing tricks. Small capitals also keep the museum's own shouted word intact: in "WORKING Steam Engines from our Nation's Industrial Revolution," WORKING stays in full capitals among small ones, as they wrote it.
- **Text: Libre Franklin** (400, 500, and 600). Franklin Gothic is the American foundry gothic of the years these machines were built (the Corliss is from 1895, the Skinner from 1906), the kind of plain letter found on a builder's plate or a shop sign. Beside a Roman inscriptional display face it reads as the working voice: sturdy, wide open at 18 to 20 px, and nothing like the logo, so the two never compete. DM Sans was allowed, but it is the live site's face and softer than this page wants.
- Body text is 18 px on phones and 20 px from 1024 px up, with a line height of 1.55 and a measure of about 65 characters in a six-column block at 1440. Nothing is smaller than 16 px.
- Fonts are self-hosted in `fonts/` (latin subsets from Google Fonts). Marcellus, the lowercase companion, wasn't needed: every display line is in small capitals.

## Palette

Only the museum's own colors. Role tokens (in `styles.css`), one job each:

| Token | Color | Job |
| --- | --- | --- |
| `--ground-plate` | cream `#E9E3B8` | the opening field, the closing "Plan your visit" field, and the header bar |
| `--field-machinery` | maroon `#7D0C00` | the "Historic machinery" field |
| `--field-exhibits` | logo black `#231F20` | the "Interactive exhibits" field |
| `--field-tours` | copper `#7D4500` | the "Guided tours" field |
| `--field-education` | white `#FFFFFF` | the "Educational experiences" field |
| `--field-give` | deep maroon `#4A0700` | the Donate field |
| `--ground-foot` | logo black `#231F20` | the footer |
| `--text-on-light` | ink `#222222` | running text on cream and white |
| `--display-on-light` | logo black `#231F20` | display type on cream |
| `--action-on-light` | maroon `#7D0C00` | buttons, links, and the headline's four linked phrases on cream and white |
| `--text-on-dark` | white | running text and text links on maroon, black, copper, and deep maroon |
| `--display-on-dark` | cream `#E9E3B8` | display type and button grounds on the dark fields |

Text and UI pairs used, with WCAG contrast:

| Pair | Where | Ratio |
| --- | --- | --- |
| ink on cream | body text, hero and Visit | 12.2:1 |
| logo black on cream | headline, hours line, header links, rules in the rates table | 12.5:1 |
| maroon on cream | linked phrases, text links, outline button, header progress line | 8.4:1 |
| white on maroon | solid button on light grounds; body text on the machinery field | 10.9:1 |
| cream on maroon | "Historic machinery," subheads | 8.4:1 |
| white on logo black | body text, exhibits field and footer | 16.3:1 |
| cream on logo black | "Interactive exhibits," subheads, footer name | 12.5:1 |
| white on copper | body text and the Field trips link | 7.7:1 |
| cream on copper | "Guided tours," subheads (large type) | 5.9:1 |
| ink on white | body text, education field | 15.9:1 |
| maroon on white | "Educational experiences," subheads, links | 10.9:1 |
| white on deep maroon | body text and links, Donate field | 15.9:1 |
| cream on deep maroon | "You can make a difference!" | 12.2:1 |
| logo black on cream | button text on the cream buttons used on dark fields | 12.5:1 |
| cream button on maroon, black, copper, deep maroon | button ground against its field (UI, needs 3:1) | 8.4, 12.5, 5.9, 12.2:1 |

Maroon and copper are never used as text on black. Links are always underlined, so nothing depends on color alone. Focus rings are 3 px and take the field's strongest contrast color (black on light fields, cream or white on dark ones). A `forced-colors` block keeps the fields and buttons legible in Windows high contrast.

## Layout and grid

- One container (up to 1360 px, with 40 px side margins at desktop, 32 px at tablet, and 20 px on phones) and one twelve-column grid for every section, the header, and the footer.
- Only four placements are used: the full twelve columns (phrase heads and the wide photos), halves (columns 1 to 6 and 7 to 12), the centered through-line photo (columns 5 to 8 at desktop, 4 to 9 at tablet, full width on phones), and the centered Donate block (columns 2 to 11). I measured the block edges at 1440, 1280, 1024, 768, 390, and 360: every edge lands on a column line, and there is no horizontal scroll at any of them.
- Each phrase head is two words: the first sits flush left and the second flush right on the next line, the same across-the-grid move as the headline on the first screen.
- Text blocks sit beside a photo sized to their height (the mine drift and the Reynolds House photos stretch to the text column; the buoyancy photo is square beside three items), so no column is left half empty.
- Photos have square corners and no frames, shadows, or captions.
- Below 1024 px everything stacks in one column: the phrase head, then text, then photos.

## Motion

One idea, shown in two places, both CSS only and both inside `@media (prefers-reduced-motion: no-preference)`.

1. **The hold.** Each centered portrait (and the lead photo on the first screen) is `position: sticky`: it stays put for a moment while the next field's color comes up behind it, then moves on once the color line reaches it. The photograph is literally what you go through to reach the next field. Nothing else moves, and no text moves at all.
2. **The sentence in the header** (1200 px and wider). The header's four links are the headline's four phrases. A maroon line is drawn under each one as you scroll through its field (named view timelines on the four sections, `timeline-scope` on the body, `animation-range: exit-crossing`), and it stays drawn once you are past, so the header shows how far through the sentence you are. This part is also behind `@supports (animation-timeline: view()) and (timeline-scope: --a)`. `animation-timeline` is declared after the `animation` shorthand, and no ancestor uses `overflow: hidden` (the body uses `overflow-x: clip`).

In-between states: a part-drawn line is just a shorter line, and a held photo with the color line anywhere behind it is still a photo across a color line. I checked the first screen at 1440 by 900 and 1440 by 1110, and the holds mid-scroll on desktop and phone.

**With reduced motion** (and in the full-page screenshots) nothing is sticky: every portrait simply stands across its color line, half in one field and half in the next, the first screen's cream field ends partway down the lead photo, and the header has no progress line. The page is complete without any of it.

## Inner pages

The same grid, fields, and faces carry every page. Each inner page opens on a cream first screen with its title in Marcellus SC and a portrait in the center columns, takes one field color as its own, and ends with a portrait standing across the line into "Plan your visit."

- **Plan your visit and tickets** (cream): hours, address, the admission table, and the special considerations at the top, with Museum Tickets as the one solid button. The hours finally appear on the page that is named for them.
- **Exhibits and campus** (maroon and black): one block per exhibit with the museum's own caption and photo, indoors first, then the outdoor machines (stamp mill, Osgood steam shovel, Cornwall engine) on a campus list. The fluorescent display keeps the black field.
- **The Reynolds House** (copper): the house and dining-room photos, the tour text, and "Book a Reynolds House Tour."
- **Education** (white, with maroon type): field trips, In-Reach lessons, Out-Reach and Outreach Kits, STEAM Camp, and Homeschool Days as five sections on one page or five short pages, each with its inquiry link and its own photo. Prices sit in sentences or a plain table.
- **Events, lectures, and rentals** (copper): a dated list that hides past events on its own, the monthly lecture series, and the rental venues with one photo each.
- **Research library** (black): the library photo, the collections, the catalogue link, and the notes for researchers.
- **Donate, Membership, Volunteer, and Legacy gifts** (deep maroon): one clear button at the top of each (one donation path, not three), the membership levels as a table, and the volunteer roles as a list with the interest form linked.
- **Mission and history, Team, and Contact** (cream): the history brought out of the lightboxes into plain text, one mission statement, and the team with their own photos and names.
- The header's phrase links become the site's four main sections on inner pages, and the footer carries the rest.

## Photos used

All from `sites/wmmi/docs/photos/`, cropped and saved as WebP in `assets/` (about 1.7 MB in all).

| Asset | Source | Where |
| --- | --- | --- |
| `pass-inreach-girl-minerals.webp` | `inreach-girl-minerals.jpg` (cropped to 2:3) | first screen (assigned lead photo) |
| `corliss-engine-hall.webp` | `corliss-engine-hall.jpg` | Historic machinery |
| `pass-kids-panning.webp` | `kids-gold-panning-trough.jpg` | across the line into Interactive exhibits |
| `mine-drift.webp` | `mine-drift.jpg` | Interactive exhibits |
| `fluorescent-mineral-room.webp` | `fluorescent-mineral-room.jpg` | Interactive exhibits |
| `pass-docent.webp` | `docent-kids-machine-hall.jpg` (cropped to 550 px wide, shown at 437 px or less) | across the line into Guided tours |
| `reynolds-house.webp` | `reynolds-house.jpg` | Guided tours |
| `pass-steam-camp-glass.webp` | `steam-camp-glass.jpg` | across the line into Educational experiences |
| `homeschool-surveying-campus.webp` | `homeschool-surveying-campus.jpg` | Educational experiences |
| `steam-camp-buoyancy.webp` | `steam-camp-buoyancy.jpg` (cropped inside its painted white edge) | Educational experiences |
| `pass-miners-lamps.webp` | `miners-lamps-shelf.jpg` | across the line into Donate |
| `pass-stamp-mill.webp` | `stamp-mill-tramway.jpg` (cropped to 600 px wide, shown at 437 px or less) | across the line into Plan your visit |
| `logo-stacked.png`, `logo-cog.png` | `brand/logo-stacked.png` (the cog is cropped from the same file for the phone header) | header |

## Judgment calls

- **The name tag.** In the lead photo the girl wears a handwritten first-name tag. The site never names her, so the tag is softened in my copy of the photo (a small blur on the label only). If the museum would rather show the photo untouched, or not use it at all, that is their call.
- **Other keys' lead photos appear below my first screen** (the gold panning trough, the docent, the STEAM Camp cup, and the surveying group), as the task allows. They are the museum's best pictures of people doing each of the four things the headline names. None of them is on my first screen.
- **The docent and stamp mill crops are small** (550 and 600 px wide). They are shown at 437 px wide or less on desktop, so they are never stretched at 1x, but they are a little soft on a 2x screen. A full build should ask the museum for the originals.
- **No JavaScript.** The page needed none, so there is no script file.
- **No menu.** The header holds the logo, the four phrase links (desktop), Donate, and Museum Tickets. Every other destination is in the page or the footer. A full build would add a menu for the inner pages.
- **The hours line is mine, in plain words** ("Open Monday to Saturday, 9am to 4pm, at 225 North Gate Blvd, Colorado Springs"), from the facts on `/plan-your-visit/exhibits.html` and the footer. The museum's own sentence uses spaced en dashes, which the house rules don't allow in text I write.
- **The admission table** arranges the museum's rates (`/plan-your-visit/`) with the price in its own column. I wrote "Child 4 to 12" for their "Child 4 - 12," "Seniors 60+/AAA" for "Seniors 60+/ AAA," and "Children ages 3 and under, with paid Adult" for "Children ages 3 and under - with paid Adult." The two asterisked notes about under-16s are left for the Plan your visit page.
- **Shortened copy.** Every sentence is the museum's. Where I cut, I cut whole sentences: the Panning for Gold text drops its middle and last sentences, the Stamp Mill text drops "Contact the museum…," the Farmhouse Tours text joins the first sentence to "Space is limited; please reserve your spot.," and the steam engines text starts at "We also demonstrate…" because the sentence before it points at a photo this page doesn't show.
- **Headings are the museum's own:** the four phrases of its headline, exhibit and program names from the crawl ("Panning for Gold!," "Walk Through Mine Drift," "Fluorescent Minerals Exhibit," "Stamp Mill," "Farmhouse Tours," "Field Trips & School Tours," "STEAM Camp," "Homeschool Days," "Docent Led Out-Reach Programs," "WORKING Steam Engines from our Nation's Industrial Revolution," "WMMI Admission Rates"), "You can make a difference!," and "Plan your visit."
- **Numbers.** None stands alone. The page shows "1895 Corliss Steam Engine" (`/plan-your-visit/outdoor-exhibits-and-historic-campus.html`), the hours (`/plan-your-visit/exhibits.html`), the address (footer), and the admission rates (`/plan-your-visit/`).
- **Word count.** About 447 words of visible text at 1440 px, counting the header links and the footer's link lists and preview note, and not the footer's contact block.
- **No dated content:** no holiday hours, no events, no camp dates.
- **The first screen's color line.** With motion on, the cream field fills the first screen (checked at 1440 by 900 and 1440 by 1110) and the maroon comes up behind the lead photo on the first scroll. With reduced motion the cream field ends lower down the lead photo instead, so on a tall screen a strip of maroon can show at the foot of the first screen.
- **Not run:** an automated accessibility scan (the repo has no axe script at the root). I checked by hand: one h1, headings in order, alt text on every image, `lang="en"`, visible focus rings, tap targets of 48 px or more, and keyboard order.

## Suggested edits to the museum's copy (shown as written, not fixed)

- The headline has no serial comma before "and educational experiences."
- "We also demonstrate a Downie Steam Pump, Orr & Sembower Steam Engine and Edison Dynamo…" has no serial comma.
- "the loud, cramped and difficult work space" and "in the classroom, in the museum and throughout the historic Museum Campus" have no serial commas.
- "guided-tours" (Field Trips page) doesn't need its hyphen.
- "Keep what you Find" has uneven capitals, and the exhibit page's "Why Must We Mine??" has a doubled question mark (not shown here).
- "Hearing protection recommended for those with sensitivities" is a fragment with no period on the site; I added only the period.
- "If you can't come to the WMMI…": elsewhere the museum writes "WMMI" without "the."
- "Out-Reach," "Outreach," and "Outreaches" are all used for the same program.
- The site gives three different mission statements (home, Mission and History, and Board pages); this page uses none of them as the headline.
- The regular hours appear only on the Featured Exhibit page, and the "Hours, Tours & Location" page doesn't state them.

## Files

- `index.html`, `styles.css`
- `fonts/` (Marcellus SC and Libre Franklin)
- `assets/` (12 photos and 2 logo files)
- `concept.json`
- `screens/shoot.mjs`, `screens/desktop-first.png`, `screens/desktop-full.png`, `screens/mobile-first.png`, `screens/mobile-full.png`
