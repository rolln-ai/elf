# Grand Valley Field Guide

The homepage is a field guide to Roice-Hurst in the Grand Valley, from an adoption booth under vineyard shade sails to the shelter's front door on 28 Road. A fold-out map makes room for the Monday Pack Walks and shows how to find the actual schedule.

## Type

Montserrat stays. The broad, closely set headlines read like the big print on a roadside sign. Street details, opening hours, and the program directory use a smaller, sturdy weight that holds up on a phone.

## Palette

Roice-Hurst red `#a02f36` takes the lead from the vineyard shade sails. Navy `#0f3580` marks the address sign and most links, and teal `#82c0c7` sets off the outdoor walks. The lighter paper `#fff8e9` and cream `#f5ead0` recall a printed guide, with ink `#1e2b45` for longer copy on paper.

| Checked pairing | Contrast |
| --- | ---: |
| Navy and paper | 10.78:1 |
| Navy and teal | 5.60:1 |
| Navy and cream | 9.54:1 |
| Red and paper | 6.72:1 |
| Red and cream | 5.94:1 |
| Ink and paper | 13.36:1 |

## Layout

The vineyard image fills the desktop opening, with a red sign angled into the bottom of the photograph. The visitor and puppy stay visible to the left. On phones, the whole scene comes first and the headline sits below it on red. One navigation changes position across breakpoints instead of duplicating links. Donate is the only filled button in the desktop header and phone dock.

The next section is a directory with quick links for food and crisis boarding. Farther down, the Walks section has the fold-out guide and its schedule link, and the real front door sits behind the shelter address and hours on desktop. On a phone the address sign sits below the picture.

## Motion

The outer panels of the illustrated map hinge outward in sequence as the reader reaches the Walks section. The place names and all links stay still. CSS runs that motion only when view timelines are supported and reduced motion is off. Otherwise the map is open from the start. The artwork is a sketch of mesas and water, not a route, map to scale, or source of driving directions.

## Where the inner pages go

- **Adopt.** Lead with the Shelterluv listings. Put the hours, entrance photo, and leash or carrier instructions next to the visit details.
- **Get help.** Extend the directory to the active programs. Give each listing a short eligibility and application summary, then preserve the current form or booking link.
- **Volunteer and foster.** Give volunteer tasks and the junior program their own pages or sections. Keep foster responsibilities and the Better Impact applications clear. The walks are one way to meet the shelter pets, not a prerequisite to sign up.
- **Donate.** Keep the Neon CRM form and separate options for Jake's Fund and supplies. Say what each option supports and make recurring giving an explicit choice.

## Photos

All three photos are from the [Roice-Hurst inventory](../../docs/photos.md), resized for the prototype.

- [Vineyard adoption event](../../docs/photos/corporate-vineyard-adoption-event-booth.jpg). The adoption booth, van, shade sails, and puppy make a recognizable opening scene. The phone source also keeps the puppy pen and both sails in frame.
- [Benefit concert](../../docs/photos/corporate-concert-crowd-with-border-collie.jpeg). An outdoor community moment with a person petting a dog. The visible caption identifies the concert so the page doesn't pass it off as a Pack Walk.
- [Shelter entrance](../../docs/photos/campus-shelter-front-entrance.jpg). The actual visitors' entrance and sign, shown next to the address and hours.

## Judgment calls and suggested edits

- The h1 is [headline option 3](../../docs/brief.md#1-mission-and-identity-in-their-words). The original joins the two clauses with a dash. I used the brief's comma and separated the clauses with a line break.
- "More than a shelter" is shortened from the [programs page](../../docs/crawl/programs.md). The directory retains the things a visitor can act on now and leaves the paused Homeward Hounds program off the homepage.
- The Walks heading uses a period and the no-owned-dogs note uses two sentences. The [schedule crawl](../../docs/crawl/packwalk.md) names the three places shown. They are examples, not a dated itinerary, so readers get the current meeting place and waiver from the official schedule.
- Opening hours use the [contact page](../../docs/crawl/about__contact.md). They apply to the shelter, not the admin offices.
- No payment, application, or adoption embed is loaded in the prototype. Official destinations come from the local crawl. None was fetched live.

## Try it locally

From the repository root, run `python3 -m http.server 8648 --bind 127.0.0.1`. No account is needed.

- [Homepage](http://127.0.0.1:8648/sites/roicehurst/concepts/gpt-alt/) opens on the vineyard scene and the red sign. At phone width, the top actions sit in the dock.
- [Pack Walks](http://127.0.0.1:8648/sites/roicehurst/concepts/gpt-alt/#walks) shows the schedule link and the fold-out map. Scroll into this section from above to see the folds move.
- [Visit the shelter](http://127.0.0.1:8648/sites/roicehurst/concepts/gpt-alt/#visit) opens at the entrance photo, 28 Road address, and public hours.

To remake the captures from the repo root, run `eval "$(fnm env)"`, `fnm use`, and `pnpm install --frozen-lockfile`, then run the [capture script](screens/shoot.mjs).

```sh
node sites/roicehurst/concepts/gpt-alt/screens/shoot.mjs
```

The script serves the files from a nested local URL. Set `CHROME_CHANNEL=chrome` to use an installed Google Chrome, or `AXE_SCRIPT` to a local axe-core script for the optional audit. The full-page PNGs show the map unfolded. The mobile full-page PNG puts the dock at the bottom so it does not cover content in the flattened image. In the running page the dock stays fixed.

Checked in Chromium at 1440×900 and an emulated 390×844 at 2x. Neither viewport overflowed, the keyboard skip link and pet help jump worked, and axe found no WCAG A/AA violations. The page has 201 visible words.
