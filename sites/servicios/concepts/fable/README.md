# Five doors

Servicios de La Raza is five real buildings, and people need to know which door to walk through for what. This homepage is a book of places: a title page, a directory that says which door each need leads to, and then the five offices, each with its street number, a door that opens onto a photo, and what happens there and when.

Concept key `fable`, by Claude Fable 5.2, for Elf Days, Day 30. It is a static page: `index.html`, `styles.css`, and `doors.js`, with no framework, no build step, and no inline scripts.

## Type

One typeface: Piazzolla, by Juan Pablo del Peral for Huerta Tipográfica in Argentina, self-hosted as two variable WOFF2 files (roman and italic, Latin subset) with its license in `fonts/OFL.txt`. Its heavy weight has the cut, slightly flared look of the seal's lettering, and its italic carries the Spanish lines.

Four sizes and one display size, all checked in `screens/use.mjs`: 16 px (header, footer, and directory notes), 18 to 20 px (body), 24 to 30 px, 32 to 52 px, and a display size of 40 to 92 px used only for the headline and the seven big numbers (two phone lines and five street numbers). One spacing scale of eight steps, from 4 to 112 px.

## Palette, with checked contrast

Four colors besides the photos.

| Color | Value | Where |
| --- | --- | --- |
| Maroon | `#931A1D` | The seal's lettering. The ground for the whole page. |
| Wall | `#C2452F` | Sampled from the shaded part of the main office wall (`#DB5D42`) and darkened until warm white passed AA on it. The wall behind each door, and the victim support block. |
| Gold | `#FFC62C` | Their accent, and their truck and tent yellow. Donate, the Spanish lines, the door, and link underlines. |
| Warm white | `#FFF6E5` | Type. |

Warm white on maroon is 8.1 to 1. Gold on maroon is 5.6 to 1. Maroon on gold is 5.6 to 1. Warm white on the wall color is 4.7 to 1. Maroon on warm white (the buttons) is 8.1 to 1. Gold never carries text on the wall color, where it would be 3.2 to 1. Nothing depends on color alone: every link is underlined, and every button is a solid block.

## The signature motion

Each office's photo sits in a door-shaped frame set into a block of the wall color, with the street number painted above it. As the frame scrolls up from the bottom of the screen, a gold door leaf, hinged on the right, swings from nearly shut to nearly edge-on, so the photo is revealed from the latch side. It is fully open by the time the photo reaches the middle of the screen, and it stays as a thin gold edge.

The brief's seed was a narrow slot that widens. I kept the slot and added the leaf, because a clip alone reads as a generic wipe, while a gold leaf with a knob on a red-orange wall reads as a door on their building. The leaf narrows the way a real door does when you see it swing away from you.

It is one transform on one element, driven by a CSS view timeline inside `@supports`, behind `prefers-reduced-motion: no-preference`. The frame keeps its size, so nothing shifts. No text moves, fades, or sits on a photo. Chrome and current WebKit run it natively. In a browser without scroll timelines, `doors.js` opens each door once when it comes into view, and it stays open. With reduced motion, or without JavaScript, every door is simply open. Nothing plays on hover.

## Phone and reduced motion

- At 390 px the building photo comes first, and the headline, Spanish line, plain line, and three actions sit below it on maroon, all inside the first 844 px.
- The header never hides anything. On a phone it is two rows: the seal, the phone number, and Donate, then Get help, Places, Volunteer, and Español. There is no menu to open.
- Each office becomes its wall block with the number and the door, then its details below on maroon.
- The layout holds two columns down to 700 px, so the 750 px view is a designed page with the door beside its hours.
- Reduced motion shows every door open from the start. Scrolling only moves the page: nothing is pinned, and nothing scrolls sideways.

## One grid

One container (1200 px at most) and twelve columns. Every section splits on the same line, at column 7: the title page's plain line and actions, the directory's two halves, each phone service, the wall block and the office details, Since 1972, Volunteer, Donate, and the footer. Doors and all left-hand text share the container's left edge, and the wall color runs from that door out to the edge of the screen.

## What inner pages would do

Each office gets its own page under the same number and door: hours once the organization supplies them, a map, parking and bus notes, and that office's calendar. Each service (food, counseling, health coverage, testing, victim support, re-entry, jobs, and youth) gets a page that opens with which doors offer it and how to start, and the victim support page leads with the 24/7 line and a fixed Quick exit. The directory on this page becomes the site's main index. Spanish stays one tap away in the header, and the built site would carry the full translation rather than three lines.

## Photos used

All from serviciosdelaraza.org, cropped and resized by `screens/photos.mjs`. Each was opened at full size and checked for readable names before the first commit.

- `building-santa-seal`: the lead photo, cropped to the wall, the painted seal, and the sky.
- `bag-handoff-elder-2`: the main office door.
- `staff-hands-box-smiling`: the Sheridan door.
- `handshake-outside`: the Sheridan 140 door.
- `mural-truck-comida-es-vida`: the Commerce City door.
- `staff-yellow-shirts-building`: the Pueblo door.
- `march-since-1972`: Since 1972, cropped to the banner.
- `yellow-tent-booth`: between Volunteer and Donate.
- `brand/servicios-logo.png`: the seal, on a warm white disc so its maroon lettering shows on the maroon ground, at 52 px in the header and 136 px in the footer.

## Test results

`timeout 300 node sites/servicios/concepts/fable/screens/use.mjs` passes every check in Chromium (Chrome) and WebKit at 1440, 750, and 390, served with a policy that blocks inline scripts and styles:

- The headline, Spanish line, plain line, and three actions are on the first screen at 1440x900, 1280x720, 750x900, and 390x844.
- Get help, Places, Volunteer, and Donate in the header each land on their section with the heading clear of the sticky header, and Back returns to the top. All ten directory links land on their rows.
- The main phone, the victim support line with Quick exit beside it, the crisis lines, the clothing bank hours, both testing schedules, the donate link, and the volunteer link are all found.
- The same path works by keyboard: the skip link comes first, every focused link shows a ring and is on screen, and Enter and Back work.
- Reduced motion and no JavaScript both show every door open. With motion, a door is closed below the screen, open at the middle, and the frame keeps its size.
- No sideways scroll at 1440, 1280, 1024, 768, 750, 390, and 320. No clipped headings or numbers. No console or network errors.
- Every link and button is at least 44 px in both directions, and none is covered when scrolled into view.
- One typeface and five type sizes at each width. No em dashes or spaced en dashes.

By a rough count the page has about 500 words of prose once addresses, hours, phone numbers, and labels are left out, a little over the 450 target. The eight required services and five offices account for the difference.

`timeout 180 node sites/servicios/concepts/fable/screens/shoot.mjs` writes the screenshots in `screens/`. Add `--review` for extra widths in `/tmp`.

## Judgment calls

- **The lead photo has no people in it.** The full frame shows a volunteer and Santa in masks, and two sponsors' logos. Cropped to the wall, the seal, and the sky, it is about their place, it works all year, and the seal is about 220 px tall at 1440.
- **Photos show the program, not always the building.** Only the main office photos are known to be at that address. The Pueblo photo is placed there because the staff shirts in it read "Pueblo, CO." The Sheridan, Sheridan 140, and Commerce City photos show the organization's own work, and their alt text never claims a location. The built site should swap in a photo of each office.
- **The header's Donate goes to the Donate section, and the first screen's button goes straight to Colorado Gives.** That keeps every section reachable from the header, and still gives a donor a one-tap path from the first screen.
- **Offices without their own phone number** (Sheridan 140 and Commerce City) show the main line. Every office says "Call for hours," because the site lists none.
- **Commerce City has little of its own to list,** so its block gives the two food sites that serve it from the brief: 7887 E. 60th Ave, and the Adams County building in Westminster.
- **The march photo is cropped to the banner,** which leaves the protest signs out. The text beside it is their own two sentences about 1972.
- **9-1-1 is plain text, not a link,** to avoid a call by accident. Colorado Crisis Services is a `tel:` link.
- **Their own words are unchanged,** including "free- or available at a low cost" and the hyphen in the 1972 sentence. Spanish appears only as the five lines from the brief, each marked `lang="es"`.
- **Left out:** social links (the brief gives handles, not checked addresses), the counters, and the gala.
