# The Same Chair (astra-2)

Two people from Picketwire sit in the same leather chair under one question, "What would you do here?", and the menu along the bottom is the answer. GPT-6.3 Astra designed the idea, the aligned portraits, and the brick wall. Haydn found the first version "REALLY hard to use", so Claude Opus 5.6 rebuilt how it works.

## How it works

- **The menu** (Home, See a show, Act or help backstage, Become a Patron, and Visit) is always on screen and shows where you are.
- **Each answer is a real page** beside someone in the chair, and scrolls normally. Each has its own address, so Back and shared links work.
- **The people are buttons.** Press a face or "Who's next?" and the next person takes the chair. All nine get a turn.
- **See a show:** ticket news, six shows whose photos fill the screen, and a search over all 80 past shows by title or year.
- **Act or help backstage:** pick jobs, and the email button writes a draft that names them.
- **Become a Patron:** pick a level, then give. **Visit:** directions, phone, and four common questions.
- **Without scripts** the page is laid out in order, and the main links work.

## People and photos

Nine of the 14 September 2026 portraits line up well enough. The brick behind them is extended and cleaned up, and the people are not changed (`prepare.mjs`). No one is named or given a role, and people change on their own cycle, not by topic, so nothing suggests a job for anyone.

## Look

Source Serif 4 for everything, with Caveat only for the question. Colors come from the photographs: brick, white, dark wood (`#211815`), and oxblood leather (`#681323`, white text on it at 12:1 or better).

## Tested

`screens/use.mjs` uses the page the way a visitor would, in Chromium and in WebKit (Safari's engine), at 1440, 1280, 1024, 750, 390, and 320 px, by click or by tap: find out about tickets, pick jobs and check the email, pick a Patron level, open an answer, search for a show, go back, page through photos, and use the menu by keyboard (Chromium only). It also opens all 80 shows and checks for sideways scrolling, cut-off text, and targets under 44 px. An axe scan runs separately. Phones are emulated, not physical.

Run it with `python3 -m http.server 8828` in `sites/picketwire`, then `node sites/picketwire/concepts/opus-2/screens/use.mjs KEY chromium http://127.0.0.1:8828` from the repo root, with `opus-2` or `astra-2` as KEY.

## Facts

Tickets, jobs, levels, hours, access, and age guidance come from `docs/brief.md` and `docs/crawl/pages/` (gift-certificates, faq, get-involved, patron, seating-chart, and costume-shop). Show dates and one-line facts are in `data.js`, and each show links to the Picketwire page it came from. The email button only opens the visitor's own mail app with a draft. Nothing is sent or stored.
