# Door to Door (opus concept, Day 11, St. Francis Center)

Claude Opus 5.5 (claude-opus-5-5). Open `index.html` from any static server; every URL is relative.

## The idea

The homepage is a walk from one door to another: from the door under the maroon awning at 2323 Curtis Street, where a guest comes in from the street, to the door of a new apartment, where a key with the green St. Francis Center fob turns in the lock. The org's own house-shaped key fob is the frame and the guide: the first photo is cut in its shape (with the key-ring hole), a small fob walks down the path as you scroll, and a fob-shaped window opens into the key in the door.

## Why not the key-held-up photo full screen

The obvious first screen is `key-held-up.jpg` full bleed with the mission over it. I didn't take it. The page's story starts at the Day Center door, so the hero is `portrait-under-awning.jpg`: a guest smiling under the awning that reads "St. Francis Center." That keeps "lead with people" (a real smile, first screen) and names the place without a word of copy. The keys come at the end, where they belong in the story: the key in the door after the path, and the woman holding up her keys beside Donate.

## Type

- **Cormorant Garamond 600 (display).** A high-contrast classic serif close to the 2025 Impact Report headlines and pull quote, with the dignity of the seal's roman lettering. Used only at 32 px and up, where its thin strokes hold.
- **Cinzel 600 (wordmark and the hours plate).** Roman inscriptional capitals, close to the "SAINT FRANCIS CENTER" lockup and the lettering around the seal. It appears only in the wordmark, the footer name, and the "Day Center hours" sign, never as section eyebrows.
- **Atkinson Hyperlegible (body).** Designed by the Braille Institute so letters can't be mistaken for each other. Guests read this site on old phones, cracked screens, and in the sun outside a library, so legibility is part of the welcome. Note: its zero is slashed (as in "$250" and "2025"); that is the face's design for telling 0 from O.

## Palette and contrast (WCAG checked)

| Role | Color | Pair | Ratio |
| --- | --- | --- | --- |
| Hero, Give, header ground | key-fob green `#014534` | white text | 11.04 |
| | | mint `#A1D4AA` (motto, header link) | 6.58 |
| | | cream `#F6F1E6` body | 9.80 |
| Today band | campaign teal `#38A9A3` as a fill | dark green-black `#06231C` text | 5.83 |
| Housing band, Donate button | housing orange `#E37E4A` as a fill | `#1B1A17` text | 6.09 |
| Path and Volunteer ground | cream `#F6F1E6` | ink `#14201C` | 14.88 |
| | | teal darkened `#1F6E69` (links) | 5.34 |
| Hours plate | green `#014534` | cream text 9.80; today's row is orange with `#1B1A17` | 6.09 |
| Footer | night `#0B1F19` | cream 15.23; note `#9FB8AD` | 8.11 |

White is never set on the teal or the orange (both about 2.9:1). Focus rings are a warm yellow `#FFD873` on dark grounds and the fob green or `#06231C` on light ones. The seal's olive `#514E25` draws the dashed path rail.

## Layout and grid

One container (`min(1240px, 100% - 2 × pad)`) and one 12-column grid for every section, at every width. Photos, text, the hours plate, and the rail all start and end on column lines:

- Hero: copy columns 1 to 5, fob photo 6 to 12 (1 to 6 and 7 to 12 under 1100 px; stacked, photo first, under 900 px).
- Today: copy 1 to 6, hours plate 8 to 12 (stacked under 1100 px).
- Path: photos 1 to 6, the rail in column 7, copy 8 to 12. Under 900 px the path becomes a 36 px rail column plus content, so the rail still runs beside every step.
- Housing: copy 1 to 5, quote 7 to 12. Volunteer: copy 1 to 5, photo 7 to 12. Give: fob photo 1 to 5, copy 7 to 12.

The only full-bleed element is the key-in-door photo. Every patch is a full-width band sized to its content; there are no inset boxes left half empty. I checked edges at 1440, 1024, 768, and 390.

## Motion

All of it is CSS scroll-driven, gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with `animation-timeline` set in its own rule after the shorthand.

1. **The fob walks the path.** In the Outreach, Day Center, and Employment section, a small green house fob rides a dashed rail at the middle of the screen (`position: sticky`, so it works everywhere). With motion on, a solid green line fills the rail behind it as you scroll, and the fob swings on its ring a little less at each step, coming to rest at the end.
2. **The door opens.** After the path, the key-in-door photo pins in place and is first seen through a small house-shaped window around the fob. Scrolling widens the window until the whole photo shows: the key fob becomes the home. On phones the photo is 4:5 inside the pinned frame so the fob stays in view.

With reduced motion (or without support) the rail is a dashed line with the fob at its top, and the key-in-door photo is a plain full-bleed image. Nothing is hidden or blank. There is no zoom, word light-up, stacking, drifting, or parallax.

## Today's hours (the one bit of JavaScript)

`today.js` reads the time in America/Denver and, from the hours on `/need-help/`, writes "Opens today, Friday / 7am to 3pm" (or "Open today," or "Closed now. Open tomorrow, ...") above the week, marks today's row on the plate in orange, and puts the same short line in the header link and the phone dock. It knows the Day Center closes at 12pm on the 3rd Wednesday. Without JavaScript the full week stays and nothing claims "today." A guest reaches the address and today's hours in one tap from the header or the dock ("Get help" jumps to the plate).

## Calls to action

- Header (desktop): Donate is the solid button; "Get help today, 7am to 3pm" is a text link to the plate; Programs, Housing, Volunteer, and About are nav links.
- Phone: the header keeps the wordmark and "Get help"; the bottom dock has "Get help / Today, 7am to 3pm" and a solid Donate.
- Hero: Donate (solid), Get help today, Volunteer. Today: Get help (solid), Call, Directions. Volunteer: Volunteer (solid), Take a tour. Give: Donate (solid), in-kind, by phone. Each block has one solid button.

## Inner pages

- **Need help:** opens with the same hours plate and address, then the first-visit steps (Intake, the photo for the SFC Access Card) and the twelve services as a plain two-column list. The plate is the page's hero; the photo is `intake-office.jpg` or `information-desk.jpg`, below the copy.
- **Programs:** the path itself, longer: each program on the same rail with the fob, including Non-congregate shelter (with its May 2027 closure stated plainly) and Off-Site Storage.
- **Housing:** opens with the door reveal, then each residence with its own photo and address, the OneHome explanation, and David's story with his own words.
- **Volunteer:** the volunteer photos (laundry, whiteboard, clothing room), the three steps (application, tour and interview, training) each with its own heading, the 18+ and 3-month rules, and Sarah Taylor's contact.
- **Donate:** the online form one click from every page (straight to eTransfer), then phone, mail, workplace giving, car donation, tributes, and the HCTC credit, each a short line.
- **In-kind:** the urgent needs list first, then the Donation Station drop-off, drawn as the same door plate with its own hours.
- **Tours:** first Friday of every month, 9am and 2pm, 30 minutes, up to 10 people, with the two registration links.

## Photos used

- `portrait-under-awning.jpg` (2017), hero.
- `outreach-on-the-street.jpg` (2017), Street Outreach.
- `day-center-computer-help.jpg` (Marc Piscotty, 2025), The Day Center.
- `employment-desk.jpg` (Marc Piscotty, 2025), Employment Services.
- `key-in-door.jpg` (Marc Piscotty, 2025), Housing, the door reveal. No face, so David's words sit beside it without being put beside someone else's face.
- `volunteer-message-board.jpg` (2022), Volunteer.
- `key-held-up.jpg` (Marc Piscotty, 2025), Give.
- The seal (`logo.jpg`) in the footer; a white line version of `StFranLogo_bw.png` in the header.

All are WebP, 800 to 2000 px wide; the folder's assets are about 0.65 MB. Marc Piscotty is credited in the footer. No one is named, and no text sits on a face at any width.

## Judgment calls

- **Headline:** option 1, "Refuge and peace for our community members who experience homelessness." The path's heading is option 3 ("Helping people meet their basic needs to transition out of homelessness."), so the two halves of the mission frame the page. The motto follows the headline as "A place of peace in Denver since 1983."
- **David's quote** sits beside the key in the door (a hand, no face), attributed to David's story in the 2025 Impact Report, with its headline fact ("stably housed for three years").
- **Path order:** Street Outreach, then the Day Center, then Employment, then Housing: the street-to-home order.
- **No numbers strip.** The only figures are the hours, the HCTC "$250 ... 25%," and the orientation time, each in a sentence.
- **Shortened copy:** the Outreach line joins two of their sentences ("build relationships with those living on the streets" and "on the 16th Street Mall, surrounding parks, and hidden campsites"); the Day Center line shortens the services list from `/need-help/`; the volunteer line combines the 18+ and 3-month rules; the intake note shortens the intake hours.
- **Main number:** 303-297-1577, from `/who-we-are/contact/`.
- **Directions** links to a Google Maps search for the address (a link only; nothing loads from Google but the fonts).

## Suggested edits to the org's copy

- "tranformation" on the 2025 campaign graphic should be "transformation" (this concept doesn't use that line).
- "a least $250" on `/donate/financial/` should be "at least"; the page here says "$250 or more a year."
- The guests-per-day figures (496 vs "approximately 600") and the main number (1577 vs 1576) disagree across pages; this concept uses neither count and the contact page's number.
