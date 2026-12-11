# Hands and keys (opus-alt)

Claude Opus 5.5 (claude-opus-5-5), second concept for St. Francis Center, Day 11.

**The idea.** The first screen is the moment a guest becomes a resident: a hand turning a key, the green house-shaped St. Francis Center fob swinging from it, with "A transformation hub" set huge across the top of the photo and the rest of the line at the bottom. Below, the page tells the Day Center through things the center holds and hands back (a stack of mail, a tagged storage bag, an open hand on the street, volunteer badges on their hooks), and people's faces arrive only with the volunteers and the keys.

How it differs from the converged first round: no split hero, no green text panel, no `portrait-under-awning.jpg`, and no orange strip. The first screen is light (cream paper and the cream apartment door), the headline is dark fob-green type sitting on the photo itself, and today's hours hang from a paper tag.

Open `index.html` from any static server; every URL is relative.

## Type

- **Display: Gloock** (Google Fonts, OFL, self-hosted in `fonts/`). A heavy, high-contrast serif with ball terminals. It descends from the same Didone-ish family as the serif in the 2025 Impact Report (close to Playfair Display), but has more weight and warmth, so a single line can hold a 124 px setting across a photo without going thin or fashion-magazine. Used for the headline, section headings, today's hours, the quote, and the "SAINT FRANCIS CENTER" lockup, which is set in spaced capitals beside the seal like the org's own header lockup.
- **Body: Atkinson Hyperlegible Next** (Google Fonts, OFL, self-hosted, variable 200 to 800). Designed by the Braille Institute so that easily confused letters and figures stay distinct. Guests read this site on old phones, in sunlight, and sometimes with poor eyesight; the address, the hours, and the phone numbers are the text that has to be right. Its slashed zero and open shapes make "2323," "303-297-1577," and "7am to 3pm" hard to misread. It's also not Inter and not a system font.

## Palette and contrast

| token | hex | role |
| --- | --- | --- |
| paper | `#F5EFE3` | page ground, sampled to sit with the cream door in `key-in-door.jpg` |
| fob green | `#014534` | headline and heading ink, solid buttons, the day-services band, footer |
| manila | `#EAD9B0` | paper tags (hero hours, photo captions), after the tags on storage bags |
| orange | `#E37E4A` | campaign housing orange: header Donate fill and the Give band, always behind dark text |
| teal | `#38A9A3` | campaign teal: the background behind the housing photo while it opens |
| teal deep | `#1E6E69` | teal for text links on paper |
| olive | `#5E5A2B` | the seal's olive, for the small "Open today" label |
| ink | `#16201C` | body text |
| mint | `#A1D4AA` | the old site's heading-rule mint, for footer labels and links on green |

Pairs checked (WCAG 2 ratios): ink on paper 14.58; fob green on paper 9.64; paper on fob green 9.64; ink on orange 5.84 (Donate button, Give band); ink on manila 11.97; fob green on manila 7.91; teal deep on paper 5.26; olive on paper 6.17; mint on fob green 6.58; `#E4EEE7` on fob green about 9; `#D9E5DD` on fob green about 8.6. White on teal or orange (2.9) is never used.

**Text on the photo.** The headline is large text (124 px and 40 px at 1440), so it needs 3:1. Light scrims sit only where the type sits (a cream band across the top, a cream corner at the bottom left), and I measured the pixels behind each glyph box with the text hidden: the 1st-percentile ratio is 5.4 (top line) and 3.8 (bottom line) at 1440, 5.2 and 3.7 at 1280, 6.5 and 5.0 at 1024, and 6.4 and 4.3 at 768; the median is above 7.8 everywhere. There are no faces in this photo. On phones the headline moves below the photo onto paper.

## Layout and grid

One container (`min(100% - 2 × pad, 1312px)`, pad 64 px at 1440 down to 20 px at 390) and one 12-column grid with one gap for every section, including the header, the headline lines, the hero tag, the photo groups, and the footer. `screens/shoot.mjs` prints the left and right edges of every block at 1440, 1024, 768, and 390: all of them land on the container edges or column lines (for example 64 and 1376 at 1440, and 20 and 370 at 390).

- **Header:** seal and spaced-caps name; Get help and Volunteer as text links; Donate as the one solid (orange) button. On phones the header keeps the seal, name, and Volunteer, and a fixed dock at the bottom holds Get help (with today's hours under it) and Donate.
- **Hero:** full-bleed `key-in-door.jpg`. "A transformation hub" on one line across the top; "for people experiencing homelessness in Metro Denver." in five columns at the bottom left, so the key sits between the two halves of the sentence. A manila tag at the bottom right, flush to the last column line, shows today's Day Center hours and the address and jumps to the Today block.
- **Today:** "Open today, Friday" and the hours in 120 px Gloock, the full address, and the week's hours as a plain list; beside it the org's welcome line ("Everyone is welcome. There are no special requirements, nor proof of identification necessary to register."), the Get help button, and Call and Directions links. Without JavaScript the label reads "Day Center hours" and the week list carries it.
- **Day shelter services:** a fob-green band. `mail-sorting.jpg` across all twelve columns, then `storage-bag.jpg` (seven) beside the cropped `outreach-handshake.jpg` (five) at one shared height. Each photo has a manila tag caption (punched hole, reinforcing ring, chamfered corners) hanging over its bottom-left corner, flush to the photo's left column line.
- **Volunteer:** heading, two lines, the Volunteer button and a Take a tour link, with the badges photo at the foot of the same five columns; the smiling volunteer at the whiteboard fills the other seven and stretches to the text column's height, so neither side is half empty.
- **Housing:** heading in seven columns, facts and the button in four; then `key-held-up.jpg` across all twelve.
- **Give:** an orange band. David's words, large, with a small drawn fob in place of an ornament; beside them the donate line, the tax-credit line, the Donate button, and links for in-kind gifts and giving by phone. No face sits near the quote.
- **Footer:** cream seal, the motto, contact, two link lists, and the preview note with the photo credit.

Visible text in `<main>`: 294 words on desktop (284 on phones, where the hero tag hides); with the header, dock, and footer, about 390.

## Motion

Both effects are CSS only, inside `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with `animation-timeline` declared after the `animation` shorthand.

1. **Things that hang settle.** Everything in this story hangs from something: the fob from the key, paper tags from storage bags, badges from hooks. The photo tags and the badges photo swing on their punched hole (or hook) as they scroll into view, overshoot a little, and come to rest level (`entry 0%` to `cover 38%`).
2. **The house opens.** The housing photo first appears through the outline of the key fob's house (roof, chimney, and walls, as a nine-point `clip-path`), which widens into the full frame while the photo settles from a slight zoom (`cover 28%` to `cover 55%`).

With reduced motion, or in browsers without scroll timelines, the tags hang straight and the housing photo is simply whole. The full-page screenshots are taken that way.

## Inner pages

- **Need help** would open with the same Today block (hours, address, intake, the welcome line) above a plain list of the twelve services, each with its own hours where the site gives them (showers, mail and storage, clothing room), and the first-visit steps for the SFC Access Card.
- **Day services, Housing, Outreach, Employment** each lead with one of the org's hand-and-object photos under a large Gloock heading in its own words, with tag captions on the photos. Housing would list the four named properties with what the housing page says about each, and explain OneHome in two sentences.
- **Volunteer** keeps the badges-on-hooks photo as its signature image and sets the three steps (application, tour & interview, training) as three headed rows.
- **Donate** puts the eTransfer link first, then mail, phone, HCTC, workplace giving, and in-kind (the Donation Station hours and the urgent needs list) on one page.
- The house reveal is reserved for housing moments; tags are the caption system site-wide.

## Photos used

All from `docs/photos/`, resized to WebP in `assets/` (folder about 0.9 MB of images).

- `key-in-door.jpg`, hero (Marc Piscotty, 2025)
- `mail-sorting.jpg`, `storage-bag.jpg`, day services
- `outreach-handshake.jpg`, cropped to the open hand and the Outreach shirt (the cardboard sign is cropped out so the image is about the encounter, not the sign)
- `volunteer-badges.jpg`, `volunteer-message-board.jpg`, volunteer
- `key-held-up.jpg`, housing (Marc Piscotty, 2025)
- `brand/StFranLogo_bw.png`, the seal, retinted to fob green and to cream

The footer credits Marc Piscotty. Nobody in a photo is named. `portrait-under-awning.jpg` and the Gemini images are not used.

## Judgment calls

- **Header Get help points to the Today block on the page,** not straight to `/need-help/`, so a guest gets the address and today's hours in one tap; the Today block's solid button then goes to `/need-help/`. Donate is the header's solid button (the safest for the org), and Get help leads the phone dock's left side.
- **Today's hours are computed in Denver time** (`today.js`), including the 12pm close on the 3rd Wednesday. The script only fills text in; the page works without it.
- **The hero tag hides below 900 px,** where the Today block (tablet) or the phone dock (phone) already shows today's hours on the first screen.
- **The day-services block has no solid button,** only a text link to the full list; the block next to it (Today) and the header already carry Get help, and a third solid button in a row would crowd it.
- **The quote** ("Home is a safe place to go, where I belong, and is my own.") sits in the orange Give band with "From David's story in the 2025 Impact Report," separated from every photo of a face.
- **The numbers:** one, in a sentence: "In 2025, St. Francis Center provided support that led to 595 individuals transitioning to permanent, supportive housing" (the who-we-are list, with its own "In 2025, St. Francis Center:" lead-in). Storage "for 550 people" appears once, on its tag. No stat strip.

## Suggested edits to the org's copy

- "Did you know all contributions to St. Francis Center of a least $250 per year…" on `/donate/financial/`: "a least" should be "at least." The concept rewords the fact as "Gifts of at least $250 a year are eligible for a 25% Colorado HCTC income tax credit."
- "Access to clean clothing, shoes and accessories" is shortened to "Clean clothing and shoes."
- "The primary focus for the Outreach team is to build relationships with those living on the streets" is shortened on its tag to "Building relationships with those living on the streets."
- "St. Francis Center is a seven days a week, year-round operation" is rephrased as "St. Francis Center is open seven days a week, year-round."
- The housing line stops at "case management and support" (the source continues "to ensure that they will be successful").

## Files

- `index.html`, `styles.css`, `today.js`
- `fonts/`: Gloock and Atkinson Hyperlegible Next (latin), both SIL Open Font License
- `assets/`: photos (WebP) and the tinted seal (PNG)
- `screens/`: `desktop-first.png`, `desktop-full.png`, `mobile-first.png`, `mobile-full.png`, and `shoot.mjs` (run `node sites/stfrancis/concepts/opus-alt/screens/shoot.mjs` from the repo root; it serves the folder at a sub-path and prints the scroll, alt, word, and edge checks)
