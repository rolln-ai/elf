# Held Higher: a CTRC homepage concept (muse)

## The big idea

In a CTRC lesson, a rider is never alone on the horse, because a horse leader walks at the head and sidewalkers walk at the rider's sides. This page puts Zachary's tall portrait in the center columns of the grid and sets a way to ride on one side and his mom Jessica's words on the other, so the layout itself shows the support around one rider.

## Type

- Display: Roboto Slab, Bold to Black (700 to 900) from Google Fonts. It is the live site's own slab serif, pushed to poster scale so "Since 1980" reads with the confidence of Colorado's oldest therapeutic riding center. Headlines are sized with `clamp()` using both width and viewport height, so the headline and Zachary's face both show on 1440 by 900 and 1280 by 720 screens.
- Text: Atkinson Hyperlegible Next from Google Fonts. It was designed for low-vision readers, with letterforms that stay distinct at small sizes, which fits a center that serves riders with visual impairment and a wide range of disabilities. Body text is 19 px on desktop and 18 px on phones, with 1.6 line height.

## Palette, role tokens, and checked contrast

All colors come from CTRC's brand palette in the shared brief.

| Token | Hex | Role |
| --- | --- | --- |
| `--deep` | `#0A3650` | Header, hero, and gift grounds |
| `--blue` | `#105378` | Headings on light grounds, links, solid blue button, closing ground |
| `--sky` | `#6EC1E4` | Primary buttons (always with ink text), links and accents on Deep Blue |
| `--ice` | `#E3F2FA` | Volunteer ground, secondary text on dark grounds |
| `--meadow` | `#A0CE4E` | Focus outline and one top rule on Deep Blue only |
| `--meadow-dark` | `#4A6E14` | Quote rule on ice tint |
| `--paper` | `#FAF9F5` | Programs and herd grounds |
| `--ink` | `#1D252C` | Body text, text on sky buttons, footer ground |
| `--white` | `#FFFFFF` | Logo patch, photo frame, text on dark grounds |

Checked WCAG contrast pairs (computed from the hex values, and matching the brief's measured table):

- White on Deep Blue: 12.68 to 1. Ice tint on Deep Blue: 11.08 to 1. Sky blue on Deep Blue: 6.29 to 1.
- Ink on sky blue (every sky button): 7.69 to 1. White text is never set on sky blue or meadow green.
- White on CTRC Blue: 8.30 to 1. Ice tint on CTRC Blue (closing phone link): 7.25 to 1.
- CTRC Blue on warm paper: 7.88 to 1. CTRC Blue on ice tint: 7.25 to 1.
- Ink on warm paper: 14.73 to 1. Ink on ice tint: 13.56 to 1.
- Sky blue on ink (footer links): 7.69 to 1. Ice tint on ink: 13.56 to 1.
- Meadow-dark on ice tint: 5.20 to 1. Meadow green on Deep Blue (focus outline): 6.90 to 1.

One pair was caught and fixed during the build: sky blue on CTRC Blue is only 4.11 to 1, so the closing section's phone link uses ice tint instead.

## Layout and grid

Every section shares one container (82.5 rem) and one 12-column grid, checked at 1440, 1280, 1024, 768, and 390 px.

- Hero on Deep Blue: the plain address and phone line, then the headline across the full container, then Zachary's portrait in columns 5 to 8. "Become a Participant" sits in columns 1 to 4 and "Zachary Finds His Light Again" sits in columns 9 to 12, each under a thick top rule. There is no left-text and right-photo split, and no text sits over the photo at any width. On phones the portrait comes first in the grid and the two side blocks stack below it on the same Deep Blue.
- Programs on warm paper: three full-width rows, each with its own slab heading in CTRC's words, one short paragraph, and one text link. Two rows carry one photo each in columns 8 to 12. There are no equal-width program cards.
- Volunteer on ice tint: Sarah's portrait in columns 1 to 4, and her own quote with one solid CTRC Blue button in columns 5 to 12.
- Gift on Deep Blue: four gift amounts at slab poster size in sky blue, each in a full-width ruled line with CTRC's own words for what the gift does. One solid sky button and one text link close the block.
- Herd on warm paper: one short text block, two text links, and the winter pasture photo across the full container.
- Closing on CTRC Blue: honest eligibility in one paragraph, one solid sky button, and the phone number as a text link.

The header keeps Donate as the one solid button (sky blue with ink text) and Volunteer as a clear outline button beside it, visible without a menu on desktop and on phones. The logo's dark blue PNG sits in a clean white patch so it stays crisp on Deep Blue.

## Motion

Two small, purposeful CSS motions, both gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with `animation-timeline` in its own declaration after the shorthand and `overflow: clip` on the photo frames:

1. The hero portrait settles gently (a small rise and ease from 1.04 scale to 1) as the reader starts to scroll, like a rider settling into the saddle.
2. The herd pasture photo eases back from 1.07 scale to 1 as it enters the viewport, so the herd comes into view calmly.

Neither motion moves text. With reduced motion, or in a browser without scroll-driven animations, the page is fully static and complete.

## What this would do on inner pages

- Programs (Therapeutic Horsemanship, Equine Assisted Therapy, and Equine Assisted Mental Health): each opens with its slab heading on Deep Blue and one tall rider portrait in the center columns, then CTRC's own program text, fees, and eligibility in the shared grid at the same type scale.
- Become a Participant: the hero's left-side block becomes the page pattern, with age, weight, and Ground Lessons stated plainly at the top and the participant application as the one solid button.
- Volunteer: roles listed as ruled full-width lines like the gift list, with Sarah's and Dot's stories beside only their own photos, and the application as the one solid button.
- Meet the Herd: one horse at a time at large portrait scale in the center columns, with the horse's name, breed, and sponsorship in the side columns.
- Retired Horse Sanctuary: the same herd pattern on ice tint, because the mood is rest, with Saunder's 17 years of service stated in a sentence.
- Be a Horse Hero: the gift list pattern with the real monthly tiers, one horse's portrait, and one solid button.
- Donate: the gift amounts lead, followed by the link out to the NeonCRM donation form, because the form itself stays off this static site.
- Stories: each story title in slab at poster size, the person's own photo in the center columns, and their own quote in the side column, never a mismatched pairing.
- About and History: "Since 1980" set large once, then CTRC's history as prose with the PATH Intl. accreditation and research partnerships in sentences, with no timeline graphic.
- Contact: the address, phone, and office hours at large size on Deep Blue, with the same header actions.

## Photos used

All photos come from `sites/ctrc/docs/photos/` and were resized and compressed to WebP into `assets/` (about 620 KB total, including the logo).

- `zachary-portrait.jpg` (the assigned lead photo): hero, paired only with Zachary's story and Jessica's quote.
- `lesson-arena-team-1.jpg`: Therapeutic Horsemanship row, with no names given.
- `abraham-speech-2.jpg`: Equine Assisted Therapy row, described in alt text as a speech therapy session, with no quote beside it.
- `sarah-grooming-magic.jpg`: Volunteer section, paired only with Sarah's own quote.
- `herd-pasture-wide.jpg`: Our Herd section (nobody's first-screen photo).
- `brand/logo.png`: header, in a white patch on Deep Blue.

No other key's lead photo appears anywhere on the page.

## Judgment calls

- The visible homepage text, excluding footer contact details, is about 435 words. Navigation labels use CTRC's own page names.
- The headline keeps CTRC's exact words. "Since 1980," is set in sky blue to mark the founding year, because the brief allows case and line choices, and color emphasis changes no words.
- Program paragraphs tighten CTRC's published descriptions from the brief without adding facts. Fees and session lengths were left off the homepage, because they belong on the program pages and the word budget is tight.
- Dot's quote, Pat's story, and Keldon's story are not used, because their photos are other sections' leads or were not needed, and no quote is ever placed beside a mismatched photo.
- The main navigation hides below 68 rem so Donate and Volunteer stay visible without a menu. Its destinations remain in the page body (Ride with us, Our Herd, and Contact in the footer), so nothing is lost on phones.

## Suggested edits for CTRC (not silently fixed)

- The About page mission has an extra comma: "physical, psychological, and, social well-being". The homepage mission omits the serial comma. One version should win.
- The homepage "Ride With Us" card says "We invite you grab life by the reins and Donate for Roses."
- `/about/` says "southeast Longmont" while `/contact/` says "southwest Longmont". This concept uses only the street address, so it takes no side.
- The homepage counters render as `900 / 0 / 0 / 0` without JavaScript, and the two main buttons put white text on `#6EC1E4` at 2.02 to 1 contrast.

## Run it

Open `index.html` directly, or serve the folder with any static server. Fonts load from Google Fonts, and every other asset is relative and local. Screenshots live in `screens/` and can be retaken with `node screens/shoot.mjs` from the repo root after `pnpm install --frozen-lockfile`.
