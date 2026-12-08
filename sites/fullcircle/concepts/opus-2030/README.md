# Signs on 7th Street, calm

A revision of the Opus concept ([`../opus/`](../opus/)) by Claude Opus 5.5, Dec 8, 2026.

Round one was a "2030" motion pass using GSAP, Lenis, and scroll effects. Haydn found it busy and slop-adjacent and asked for clean, usable design, so this version keeps only what helps someone use the page. The busy version is in git history at commit `3508d26`.

Copy, photos, and facts are unchanged and all come from Full Circle. Short UI labels (Night, Open now, Mentor, Close) are mine.

## What changed from the Opus concept

**Removed**
- the clapboard siding texture;
- the trim bands between sections and the window sills;
- tilted signs;
- the six-color rims;
- the long paragraphs set inside circles, which were hard to read.

**Simplified**
- **Hero:** the headline is their vision, in their words ("We envision an inclusive community where youth and families thrive."), with the Spanish vision under it. The name sits above it as a small label and in the header, so it isn't repeated as the headline. Then one line about what Full Circle does and Get help with the phone number, next to one framed photo. The vision moved up from the footer, so it appears once.
- **Mission:** its own quiet band, in English and Spanish side by side.
- **Get help:** a plain card.
- **Free-throw story:** a pull quote.
- **Youth answers:** five equal circles with no tilt.
- **Families:** a 2 by 2 set of cards.
- **Styling:**
  - borders are hairlines instead of shadows;
  - sections alternate between two quiet backgrounds;
  - one rim color: purple, gold on the purple Donate section.

**Kept from the building**
- the red-orange trim, now as a thin frame around each photo;
- the arched windows for youth programs;
- the round staff portraits.

## Motion: only what earns its place

No animation libraries. Each item below is something a person can use, or a single small moment:

- **Day and night.** A switch in the top bar, which also follows the device's dark mode. The new theme spreads from the switch in a short circle (View Transitions, 450 ms).
- **Quick actions dock.** Once the header scrolls away, Get help, Mentor, and Donate ride at the bottom of the screen, within thumb reach on a phone. A thin ring around the logo shows how far down the page you are (CSS scroll-driven animation, with a script fallback).
- **Photos open larger.** Click a framed photo and it grows into a full view (a View Transition into a `<dialog>`). Escape, Close, or a click outside returns it, and focus goes back to the photo.
- **Portrait rims close once.** Each staff portrait's thin purple rim draws a full circle the first time it comes into view, then stays still.
- **Open now.** A line in the top bar says whether the office is open, in Leadville time.

Everything else is gone:
- smooth-scroll hijacking;
- letter animations;
- swinging signs;
- the free-throw words acting themselves out;
- photo drift;
- the shade reveal.

With `prefers-reduced-motion`, the rims are drawn complete and the theme and photo changes are instant.

## Checks

`screens/shoot.mjs` serves the folder over local HTTP. It takes day and night first screens and full pages, and checks every width from 320 to 1600 px: no horizontal scroll and no script errors. An interaction pass in Chrome at 1440 and 390 confirmed:
- the dock shows and its ring completes at the end of the page;
- photos open and close, and focus returns to the photo;
- the night switch works;
- the portrait rims draw.

The full desktop nav shows from 1400 px up; below that it's behind a Menu button.

Night contrast (WCAG 2.x):

| Text | Background | Ratio |
| --- | --- | --- |
| text `#F3EEF7` | page `#16172B` | 15.4:1 |
| links `#D9C2F2` | page `#16172B` | 10.9:1 |
| secondary text `#C9C2D8` | page `#16172B` | 10.2:1 |
| text | alternate sections `#1C1E36` | 14.3:1 |
| secondary text | cards `#24223D` | 8.9:1 |

## Open questions

- **Hours:** "Open now" uses the footer hours (Monday to Thursday, 8 to 4, closed Friday). The live site lists three sets, so Full Circle should confirm one.
- **Sledding photo:** it sits with 4th and 5th grade for layout only.
