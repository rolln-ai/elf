# The front desk (concept `opus`, Claude Opus 5.6)

The page asks "What do you need today?" the way a person at the desk at 3131 W. 14th Ave would, and answers nine needs in plain words. Each answer says how it works, when, and where, and gives one thing to do. "What can you give?" and "Where to find us" work the same way.

## Type

Mona Sans, one variable file (weight and width axes), self-hosted under the SIL Open Font License (`fonts/OFL.txt`). There are four text sizes plus one display size, set as variables at the top of `styles.css`. The needs are the only narrow type. Width is what the motion uses.

## Palette, with checked contrast

| Pair | Ratio |
| --- | --- |
| White on deep teal `#034548` | 10.8 |
| Gold `#FFC62C` on deep teal, and deep teal on gold | 6.9 |
| White on maroon `#931A1D`, and maroon on white | 8.7 |
| Gold on maroon (phone, Safety) | 5.6 |

Gold is for Donate, the need you are reading, and the line under the main number on the first screen. Maroon is for Safety and for the active word in "What can you give?". Marigold isn't used, because white fails on it.

## The signature motion

The list of nine needs stays on screen beside the answers. When an answer reaches a line just over a quarter of the way down the screen, its word in the list widens from 75% to 125%, turns gold, and draws a line across to the answer. It lets go as the next one takes over. It uses CSS only: named `view()` timelines with `timeline-scope`, inside `@supports`.

The brief's seed was rows that open in height as they pass the middle. I moved the opening from the row's height to the word, for three reasons: animating height shifts the page while you read, a closed row hides the hours, and an accordion is what they have now. Every answer is open from the start, and all nine needs stay one press away.

## Phone and reduced motion

- **Phone:** the photo comes first, and the copy sits below it on teal. The header keeps the main number, Donate, Get help, Volunteer, Places, and Español in view with no menu button. The nine needs are a two-column list of links, and each need's name widens and turns gold as its answer comes up.
- **Reduced motion:** no animation and no smooth scrolling. The need you are reading is still marked in gold, by `desk.js`. Browsers without scroll timelines get the same.
- **No JavaScript:** every answer and link is there. Quick exit is still a link to Google, but Back would return to the page.

## What inner pages would do

Each need becomes a page with the same parts: the need, how it works, when, where, and one action, with the desk list beside it. Food, Counseling, and Safety would come first. Safety would keep Quick exit at the top at all times.

## Photos used

`bag-handoff-elder` (lead), `food-bank-box-held`, `support-group-friends`, `youth-conference-danza`, `staff-yellow-shirts-building`, `yellow-tent-booth`, `distribution-elder-bag`, `building-holiday-crowd`, and the seal.

## Test results

`timeout 120 node screens/use.mjs` runs the page as a visitor in Chromium and WebKit at 1440, 750, and 390, with layout checks at 1280, 1024, 768, and 320 too: 536 passed, 0 failed. It covers:

- the first screen, header links, and Back
- all nine needs, the clothing bank and testing hours, the victim support line, and Quick exit
- the Donate and Volunteer links
- a keyboard path to the victim support line
- reduced motion and no JavaScript
- overflow, overlapping lines, target size, type sizes, and console errors

Outside links are stubbed in the test, so it checks their addresses, not whether the live pages load. It was not tested on a physical phone or with a screen reader. The contrast ratios were calculated from the hex values.

`timeout 120 node screens/shoot.mjs` retakes the screenshots.

## Judgment calls

- **`youth-conference-speaker` is not used.** The speaker's shirt is a memorial with a person's full name on it, readable at full size. `photos.md` says the set was checked for names, so this one should come out of `docs/photos/`.
- **Things** says "Call to arrange it," because the brief lists what they accept but not how to drop it off.
- **Healing Circle, Pueblo** has no address in the brief, so it links to the calendar.
- **Hours:** only program hours from the brief appear. Food and the offices say "Call for hours."
- **Counseling** shows two men in an office. The photo's alt text describes only what is visible, and nothing says they are clients.
- **Length:** about 500 words of prose, slightly over the 450 target, because nine services each need a line on how they work.
