# Open at Seven: a homepage concept for St. Francis Center

Every morning at 7am, the doors under the maroon awning at 2323 Curtis Street open, and this page follows that one day in order: refuge in the morning, help through the day, and a key in a front door of your own by the end. It leads with a guest smiling under the awning itself, not the now-familiar held-up keys, because the place and its daily promise come before any single outcome.

## Type

Fraunces (Google Fonts) carries the dignity of the classic roman wordmark and the high-contrast serif of the 2025 Impact Report, with enough warmth to feel like a neighbor rather than an institution. Atkinson Hyperlegible is the body face because it was designed for legibility at small sizes and for readers with low vision, which matters for guests reading hours and directions on a phone in bright light.

## Palette

Deep key-fob green `#014534`, darkened campaign teal `#16635C`, housing orange `#E37E4A`, darkened orange `#8F4214` for the Donate button, warm paper `#F7F1DF`, and ink `#1D2622`. The campaign teal and orange are never used as grounds for white body text. Orange fills sit behind ink text, and white text sits only on the deep green, the darkened teal, or the darkened orange.

Contrast pairs checked with a WCAG relative-luminance script: white on `#014534` is 11.04 to 1, white on `#16635C` is 7.06 to 1, white on `#8F4214` is 7.10 to 1, ink on `#E37E4A` is 5.43 to 1, ink on paper is 13.75 to 1, captions on paper are 8.23 to 1, and footer fine print is 10.04 to 1. All pass WCAG AA for normal text.

## Layout and grid

One container (1280px, with a 1.5rem gutter each side, 1rem on phones) and one twelve-column grid hold every section, so headings, photographs, and color grounds share the same column lines. The hero splits six and six inside that container, with no text over the photograph at any width. On phones the photograph comes first and the headline follows on solid green. Sections alternate five-and-seven or seven-and-five column text and photo pairs sized to their content, and edges were checked at 1440, 1024, 768, and 390px with no horizontal scroll. The orange strip under the hero answers the guest's first question in one tap: the address, today's closing time computed from the published weekly hours (with a static fallback sentence), and the fact that no identification is needed.

## Motion

Two scroll-driven effects, both invented for this content and both CSS-only behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with `animation-timeline` set in its own declaration after the shorthand. The key-in-door photograph opens by clip-path as it scrolls into view, the way the apartment door itself opens, and a daylight bar under the help strip fills as the reader moves through the page's day. The hero photograph settles very slightly from a 1.06 scale. With reduced motion, or in a browser without scroll-driven animations, every image shows in full, the daylight bar rests empty as a quiet rule, and the page is complete and unchanged in meaning.

## Inner pages

Need Help keeps the orange strip at the top with today's hours and intake hours, then walks a first visit in order at reading level, with the intake office photograph. Programs gives the Day Center, Outreach, and Employment each a full-width photo row in this grid, never a card row. Housing opens with the door photograph already open (no animation needed twice), explains OneHome plainly, and lists the named communities. Volunteer leads with the laundry photograph, states the age and three-month requirements before the application button, and uses Sarah Taylor's contact. Donate leads with the online gift, then phone, mail, and the tax credit. In-kind leads with the urgent needs and the Donation Station directions. Tours states the first Friday, the 30 minutes, and the group limit before registration. Every inner page keeps the same header, phone dock, and footer hours.

## Photos used

All are St. Francis Center's own, copied into `assets/` as WebP at 1600px wide or less (the whole folder is under 1 MB of imagery). `hero-awning.webp` is `portrait-under-awning.jpg` (2017). `day-center.webp`, `key-door.webp`, and `employment.webp` are by Marc Piscotty, 2025, credited in the footer. `outreach.webp` and `curtis.webp` are from the 2017 set, and `volunteer.webp` is the 2022 laundry photograph. `seal.png` is the black and white seal, set beside the name in Fraunces rather than reused as the small header lockup. The held-up keys photograph was left out on purpose: the awning portrait says welcome and place in one frame, and the key still appears where it belongs, in the housing section, turning in a lock. The one real quote sits alone on teal with no face beside it, attributed to the resident story in the 2025 Impact Report.

## Judgment calls and suggested edits

The headline is option 1 from the brief, the mission's first clause, followed by its second clause as the supporting line. Donate is the solid button in the header and phone dock, with Get help as a text link beside it and as the hero's solid button, so a guest and a donor each get a first-screen path. "Open today" hours are computed in the browser from the published weekly schedule, and the static fallback never states a wrong time. The page uses two numbers only, each in a sentence: 595 people to permanent housing in 2025, and storage for 550 people. Visible text is about 490 words including the header, captions, and footer.

Suggested edits for the organization, not made silently to quoted copy here: reconcile the main phone number (303-297-1577 against 303.297.1576) and the daily guest count (496 against approximately 600), fix "tranformation" in the 2025 graphic and "a least $250" on the financial giving page, retire the Colorado Gives Day banner after the day, and pick one of the three differing shares of funds spent on programs.
