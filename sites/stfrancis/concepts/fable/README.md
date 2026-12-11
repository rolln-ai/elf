# Through our doors

A homepage concept for St. Francis Center (Elf Days, Day 11). Concept key `fable`, by Claude Fable 5.2 (claude-fable-5-2).

## The idea

St. Francis Center's goal is "to provide everyone we meet, or who comes through our doors with the tools needed to achieve stable housing and economic security," so the homepage is a walk through its doors: it starts at the door on Curtis Street and ends at an apartment door with a resident's key in the lock. Every photo of a room sits in a doorway, and the doors swing open as you scroll. The doors carry the white seal on color, as the green key fob does, and the Employment Services doors are cut from the org's own photo of that entrance.

The goal sentence is also the page's table of contents. Its four phrases link to the four programs: "everyone we meet" (Outreach), "through our doors" (the Day Center), "stable housing" (Housing), and "economic security" (Employment Services).

## Why the hero is not the key photo

The brief warned that five models would reach for `key-held-up.jpg` full screen. This concept needs the other end of the story first. The page opens at the Day Center door (`portrait-under-awning.jpg`: a young man smiling under the "St. Francis Center" awning), with a teal door standing ajar beside him. The two 2025 key photos come last, where the path ends: the woman holding her new keys behind the Housing door, then the key in the lock beside David's sentence, right before the ask to give. It still leads with a person and a real smile (science-led rule 1).

## Type

- **Display: Castoro** (and Castoro Titling for the wordmark). A sturdy roman with inscriptional roots, close in spirit to the classic roman of the "SAINT FRANCIS CENTER" lockup and to the sign lettering on the Curtis Street awning. It has more weight than a hairline editorial serif, so headlines hold on solid color.
- **Text: Lexend**, 400 to 600. A geometric sans near the campaign's Montserrat-like face, but drawn and tested for reading ease. Guests read this page on phones, often small or old ones, for hours and an address. That is the reason for the pick.
- Body is 17 px on a 1.6 line. Buttons are at least 44 px tall.

## Palette, with the contrast pairs checked

| Color | Hex | Use |
| --- | --- | --- |
| Key-fob green | `#014534` | Hero wall, doors, Outreach band, the closing ask |
| Ink | `#06281F` | Text on light grounds, dark buttons, footer |
| Campaign teal | `#38A9A3` | The hero door, the sill, the Day Center wall (fills behind dark text only) |
| Housing orange | `#E37E4A` | The Housing wall and the Donate button (fills behind dark text only) |
| Paper | `#F6F1E6` | Page ground, the hours sign, light buttons |
| Seal olive | `#544C24` | The seal's ring (in the logo only) |

| Pair | Ratio |
| --- | --- |
| White on key-fob green | 11.04:1 |
| Ink on paper | 14.01:1 |
| Ink on campaign teal | 5.54:1 |
| Ink on housing orange | 5.52:1 |
| Ink on the orange hover (`#EE8F5F`) | 6.56:1 |
| White on ink | 15.78:1 |

White never sits on the teal or the orange as text (2.85:1). On those two colors the text is always ink.

## Layout and grid

- One container (`min(100% - 2 × pad, 1296px)`) and one twelve-column grid (`.grid`) for every section: header, hero, sill, goal, each program, the quote patch, the ask, and the footer. Full-bleed photos (Outreach, the key in the door) run edge to edge, and the text beside or on them sits on the same column lines.
- Desktop splits always land on a column line: hero 5 and 7, Day Center 6 and 5 with a one-column gutter, Employment 6 and 5, Housing 5 and 7, Volunteer 7 and 4.
- The quote patch on the key photo bleeds to the left edge of the screen and sits flush with the photo's bottom, so there is no slim strip of photo beside it. Its text starts on column 1.
- Each patch is sized to its content. No section pairs a short heading with a tall list.
- Below 860 px everything spans all twelve columns: photo first, then the copy on a solid brand color. No text is ever set over a face. The only words on a photo are David's sentence, on a solid paper patch over a photo with no face in it (desktop only; on phones it moves below).
- Checked for horizontal scroll and edge alignment at 390, 768, 1024, 1280, 1440, and 1920 px. `document.documentElement.scrollWidth - innerWidth` is 0 at each.

## Motion

All of it is CSS, and all of it is doors.

- **The first door opens once, on arrival.** The teal door in the hero swings from closed (showing the whole seal) to ajar in about a second and a half. It rests ajar so the seal stays readable and the face is clear.
- **Every other door swings open as it comes up the page** (`animation-timeline: view()`). The Day Center's double doors carry the seal across both leaves and part down the middle. The Employment Services doors are the real navy and gold entrance. The Housing door is a single green leaf. Each leaf is a real 3D hinge (`rotateY` under `perspective`), and the light falls off its face as it turns.
- **The four phrases of the goal are underlined as you read them.** The underline is a mark under the words. It never recolors the type.
- Outreach has no door on purpose. It is the street, so the photo runs edge to edge and stays still.

The scroll-driven parts are gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with `animation-timeline` set in its own declaration after the `animation` shorthand. With reduced motion, or in a browser without scroll timelines, every door simply stands open, the underlines are drawn, and nothing is hidden. That is the state the full-page screenshots show.

One thing to know when building this out: the doorway clips with `overflow: clip`, not `hidden`. A `hidden` box becomes the nearest scroll container, and `view()` then tracks the wrong scroller and the doors never move.

## What people can do, and where

- **Header:** Donate is the one solid button. Get help, Volunteer, and Programs are text links.
- **Phone dock:** Donate (solid) and Get help (text link), with today's status under it ("Open until 3pm").
- **Address and today's hours take zero taps.** The teal sill under the hero reads "Open today until 3pm" (or "Opens today at 7am", or "Opens tomorrow at 7am") beside "Day Center, 2323 Curtis Street, Denver." `site.js` works this out in Denver time from the hours on `/need-help/`, including the 12pm close on the third Wednesday. Without JavaScript the sill reads "Open seven days a week" and the full table is still on the page.
- **Get help** (header, hero, dock, and the sill) goes to the Day Center block on this page: "Everyone is welcome," the hours table with today's row marked, the address (a maps link), the phone number, and "Plan your first visit," which goes to `/need-help/`.
- **Volunteer** is in the header, in the hero, and has its own block.
- One solid button per block, plus one or two text links.

The page has 395 visible words.

## Inner pages

The same parts carry over: the grid, the wall colors, and one doorway per page.

- **Need help:** the teal wall and the hours sign first, then the first-visit steps (registration, the SFC Access Card), then the full services list as plain sentences. The doorway opens on the intake office.
- **Programs:** the goal sentence as the index, with each of its four phrases opening its program. The non-congregate shelter is listed here as a current program.
- **Housing:** the orange wall. The four residences are four doors, each with its own name and location, and the OneHome process is stated plainly so nobody expects to apply on the site.
- **Volunteer:** the laundry and clothing-room photos, the three steps (application, tour and interview, training) as headed steps, and the application button.
- **Donate:** one page, with the online form button first, then phone, mail, and the tax credit. No two-click detour through "Financial."
- **In-kind:** the Donation Station's own double door, with urgent needs, drop-off hours, and the alley directions.
- **Tours:** first Friday of the month, the 9am and 2pm tours as two buttons.

## Photos used

All from `sites/stfrancis/docs/photos/`, resized to WebP by `assets/_build.mjs`. The assets folder is 1.2 MB.

| File | Where | Credit |
| --- | --- | --- |
| `portrait-under-awning.jpg` | Hero doorway | St. Francis Center, 2017 |
| `information-desk.jpg` | Day Center doorway | St. Francis Center, 2017 |
| `outreach-on-the-street.jpg` | Outreach, full-bleed | St. Francis Center, 2017 |
| `employment-desk.jpg` | Employment Services doorway | Marc Piscotty, 2025 |
| `employment-door.jpg` | The two Employment Services door leaves | St. Francis Center, 2017 |
| `key-held-up.jpg` | Housing doorway | Marc Piscotty, 2025 |
| `key-in-door.jpg` | Full-bleed, with David's sentence | Marc Piscotty, 2025 |
| `volunteer-laundry.jpg` | Volunteer | St. Francis Center, 2022 |
| `brand/StFranLogo_bw.png`, `brand/logo.jpg` | The seal (white for doors and dark grounds, olive ring for the header) | St. Francis Center |

The footer credits Marc Piscotty. No one in a photo is named. No AI image or theme stock is used.

## Judgment calls

- **Get help is an in-page link.** The task lists `/need-help/` as its destination. I pointed the header, hero, dock, and sill at the Day Center block instead, because that guarantees the address and today's hours in one tap. That block's solid button goes to `/need-help/`.
- **The hero's solid button is Get help; the header's is Donate.** Guests use this site too, and Donate is already solid one line above.
- **The hero's second line** rearranges the mission's second half ("helping them meet their basic needs and transition out of homelessness") into a sentence: "St. Francis Center helps people meet their basic needs and transition out of homelessness."
- **David's sentence sits beside the key in the lock,** not beside any face. The attribution is "David, in the 2025 Impact Report."
- **The status labels are mine** ("Open today until 3pm" and the like). They are short labels built from the org's posted hours. The build should let staff override them for holidays and closures, which the site does not list.
- **Doorways are square-cornered** because they are doors. Buttons are rounded (science-led rule 9).
- **The Employment Services door leaves are soft at 2x.** They come from a 2,000 px photo in which the door is small. A straight-on photo of that door would fix it. The small caption under that doorway says whose doors they are.
- **`volunteer-message-board.jpg` is left out** because guests' names are legible on the whiteboard.
- **The non-congregate shelter is not on the homepage.** It closes in May 2027, so it belongs on Programs.
- **No phone menu yet.** The phone header holds the logo and Donate, the dock holds Get help, and the footer holds the page links. The build should add a menu.
- **The header seal has empty alt text** because its link is already labeled "Saint Francis Center, home." Every other image has descriptive alt text.
- **Full-page screenshots** grow the browser window to the page's height, so the sticky phone dock rests under the footer instead of being stamped across the middle. They are saved as 256-color PNGs to keep the folder small (4.3 MB in all). The two first-screen captures are saved exactly as captured.

## Suggested edits for St. Francis Center

- `/donate/financial/` says "a least $250." It should read "at least $250." This page uses plain wording for the same fact.
- The main number is 303-297-1577 on the contact page and 303.297.1576 on the Day Services page. This page uses 1577.
- "ORIENTATION REQUIRED" is set here in sentence case.
- The home page says "four key areas" over a list of five. This page avoids the count.

## Files

- `index.html`, `styles.css`, `site.js`
- `assets/` (photos, seal, favicon, and `_build.mjs`, which made them)
- `screens/` (`desktop-first.png`, `desktop-full.png`, `mobile-first.png`, `mobile-full.png`, and `shoot.mjs`)
- `concept.json`

To retake the screenshots, run `node sites/stfrancis/concepts/fable/screens/shoot.mjs` from the repo root. It serves the folder from a sub-path, so it also proves every URL is relative.
