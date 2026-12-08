# Signs on 7th Street, 2030

A motion and interaction pass on the Opus concept ([`../opus/`](../opus/)) by Claude Opus 5.5, Dec 8, 2026, at Haydn's request: "pull on the latest design and animation libraries and make this site feel like it's from 2030." The copy, photos, palette, and layout are the same as the Opus concept, and every word is still Full Circle's own. Short UI labels (Night, Open now, Mentor, Close) are mine.

## Libraries

| Library | Version | Used for | License |
| --- | --- | --- | --- |
| [GSAP](https://gsap.com) core, ScrollTrigger, SplitText | 3.15.1 (Nov 4, 2026; 4.0 is still in beta) | hero letters, scrubbed rims, the free-throw sequence, the swing | GSAP Standard "no charge" license, which covers commercial use |
| [Lenis](https://lenis.dev) | 1.3.30 (Dec 1, 2026) | smooth scrolling, synced to GSAP's ticker | MIT |
| CSS scroll-driven animations | native | windows, trim bands, the reading ring | |
| View Transitions API | native | the night reveal and photos opening out of their window | |
| `text-wrap: balance / pretty`, `@supports`, individual `rotate` / `scale` | native | type and composable transforms | |

All of it is vendored in `vendor/` (about 150 KB unzipped, about 55 KB over the wire), loaded with `defer`, and never blocks first paint. There are no CDN or third-party requests. I left out Motion 15.0.2 because it came out today, and WebGL or three.js because nothing on this page needs a 3D scene.

## What moves, and why it belongs to Full Circle

- **The name rolls into place.** The letters of "Full Circle of Lake County" swing up along an arc, as if around a wheel, then settle (SplitText, about 1.2 s, once).
- **The window shade lifts.** The hero photo is revealed from the bottom up, like a roller shade in the front window.
- **Rims close as you arrive.** Every round sign, portrait, and youth-answer plaque has a painted rim. It is now tied to scroll position, so it completes as the sign reaches the middle of the screen and opens again if you scroll back up.
- **bend, breathe, bounce, shoot.** When the mentor story comes into view, each word acts itself out: "bend" squats, "breathe" swells and settles, "bounce" bounces, "shoot" arcs up, and then the plum rim swishes closed, like the ball through the net.
- **One breath.** In the diaper quote, "breathe" in "Because of you, I could breathe again" takes one slow breath.
- **Signs swing on their nails.** The plaques and the Get help and story signs hang from their top edge and swing a few degrees with the speed of your scroll, then settle with a damped spring.
- **Windows have depth.** Each photo sits slightly behind its frame and drifts as you scroll past (CSS `animation-timeline: view()`). The red-orange trim bands paint across as they come into view.
- **Look through a window.** Click any window photo and it morphs out of its frame into a larger view (a View Transition into a `<dialog>`). Escape, Close, or a click outside morphs it back, and focus returns to the photo.
- **Night on 7th Street.** A Night switch in the top bar, which also follows the device's dark mode until someone picks. The clapboard turns the mural's mountain-night blue, the windows glow with warm lamplight, and the round signs stay lit like painted signs under a porch lamp. The change spreads from the switch as a widening circle.
- **A reading ring that closes the circle.** Once the header scrolls away, a dock rises from the bottom with the logo, Get help, Mentor, and Donate. A purple ring around the logo fills as you read down the page. At the end it closes into a full circle and the mark turns one step, so the next of the eight figures is on top.
- **Open now.** The top bar shows whether the office is open, in Leadville time, from the footer hours (Monday to Thursday, 8 to 4, closed Friday). It updates every minute.

## Accessibility and fallbacks

- With `prefers-reduced-motion: reduce`, nothing animates. There's no Lenis or GSAP motion, the rims are drawn complete, signs don't swing, and the theme and photo changes are instant. The reading ring still tracks scroll because it is a position indicator, not decoration. Turning reduced motion on during a visit stops everything in place.
- If GSAP doesn't load, the page reverts to the static concept: the `motion` class is dropped and every rim is complete.
- Without scroll-driven CSS (Firefox today), the windows and trim are static, and the reading ring is driven by a small scroll listener instead.
- Without View Transitions, the theme and photo changes are instant.
- In-page links scroll with Lenis and then move focus to the target section. The dock is `inert` while it's hidden. The photo viewer is a native modal `<dialog>`.
- Night palette contrast (WCAG 2.x): text `#F3EEF7` on the wall `#1C1E36` is 14.3:1, links `#D9C2F2` 10.1:1, and secondary text `#C9C2D8` 9.5:1. On the staff section `#241F39`, text is 13.8:1 and links 9.7:1. In the header `#15162B`, text is 15.6:1 and links 11.0:1. Cream signs keep their day ink.

## Checked

`screens/shoot.mjs` serves the folder over local HTTP. Fonts fail from `file://`, which also means the original concept's screenshots were taken with fallback fonts. It shoots day and night first screens, then full pages with reduced motion so every rim is complete in one still image, and checks every width from 320 to 1600 px. Result: no horizontal scroll and no script errors. An interaction pass in Chrome at 1440 and 390 confirmed:
- the dock appears and its ring completes at the bottom;
- the story rim closes;
- the photo viewer opens, closes on Escape, and returns focus;
- the night switch runs its circular reveal.

## Open questions

- Hours: the live site lists three sets. "Open now" uses the footer's and should wait for Full Circle to confirm.
- GSAP's license is free but not open source. If Full Circle needs an OSS-only stack, Motion (MIT) can do everything here except SplitText, and native CSS covers the rest.
