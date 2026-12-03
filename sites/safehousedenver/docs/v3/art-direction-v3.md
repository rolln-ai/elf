# Art direction v3: "The light is on"

December 3, 2026. Replaces v2 ("Their site, done well") as the design of every page. v1 and v2 are kept as git tags `safehousedenver-v1` (`1ded700`) and `safehousedenver-v2` (`b240806`).

Inputs: the owner's note on v2 ("not really an improvement over what they have… really get more creative"), the [reference scan](references.md), the [three concepts](concepts.md), the taste pack, and BUILD_STANDARD's AI-slop rules.

## The choice: concept A

Concept A is chosen over B and C for four reasons.

1. **It is built around the reader's situation.** A survivor may open this at night, in a dark room, near the person hurting them. A dim plum screen is less visible across a room than a white one. That is a reason for the look that no other nonprofit homepage has, which is what makes it memorable and not a "dark theme".
2. **The call cannot be missed.** Amber is used for calling the crisis line and for nothing else on the help side. On a plum screen it is the only warm, bright object. In B the yellow also means "give"; in C the purple also sets headings.
3. **It uses what is theirs.** The house (triangle roof over a square body, with a gap between) is the mark in SafeHouse Denver's logo. Here it holds the choices, then the crisis line. The purple family is theirs.
4. **It is calm.** B is the loudest and most graphic sketch, but capitals and a near-black "I'm in danger" slab read as an alarm. C is calm but is a serif on a pale ground, which is what Day 1, Day 2 and v1 already are.

## The system

### Two grounds, one for each audience

| Side | Pages | Ground |
| --- | --- | --- |
| **Help** (night) | Home, the help paths, Browse more safely, `/es/`, 404 | Plum `#1B0F21` always, whatever the phone's setting |
| **Community** (day) | Services, What is DV?, Resources, Donate, In-kind, Events, About, News, Contact, Careers, the appeal | Pale lilac `#FAF6FB` with plum ink. In the phone's dark mode these pages use the night colours too |

The help pages are short and set large, so light text on plum is comfortable. The long reading pages stay dark-on-light because long text reads more easily that way. The header and footer are plum on both sides, so the site is one place. Walking from a help page to the donate page feels like walking from a dim hallway into a lit room, which keeps the two audiences apart without a second navigation.

### Colour

| Token | Value | Job |
| --- | --- | --- |
| Night | `#1B0F21` | Help ground, header, footer |
| Room | `#2A1733` | The house body, raised panels on night |
| Line | `#54375F` | Hairlines on night |
| Light | `#F7F0F9` | Text on night (16.4:1), Quick exit fill |
| Lilac | `#DDBFE4` | Links and labels on night (10.6:1) |
| Purple | `#8A4A95` | Their purple: the roof, the filled button on day pages (white on it 6.0:1) |
| Deep purple | `#6B2C76` | Links on day pages (9.0:1 on the day ground) |
| Amber | `#FFC759` | Calling the crisis line. Plum text on it: 11.6:1 |
| Day | `#FAF6FB` | Community ground |

No gradients, shadows, blur or glow. One filled button per view: the amber call in the house; purple "Continue to give" on Donate (where the call bar is an outline).

### Type

Lexend, variable, SIL OFL 1.1, self-hosted. One family. It was designed for easier reading under strain (wide letters, open counters, even rhythm), which is the reader's state here. Headings 700 with −0.03em tracking, choices 500, body 400 at 17–18px. Sentence case everywhere; no capitals, because capitals read as shouting. Figures are tabular for phone numbers and amounts.

Open Sans (v2) is removed.

### Shape

- **The house.** A triangle roof in their purple at the logo's pitch (a quarter as tall as it is wide), a 5px gap, then a body with square top corners and 18px bottom corners, inset from the eaves as in the logo. It is never wider than 480px, so it is still a house at 1440 and at zoom.
- **The lit window.** The last row of the house is the amber call ("Call 24/7 (303) 318-9989"), at every width. The light is inside the house, on the first screen.
- **Rows, not cards.** What the house holds is rows divided by hairlines: the five choices on the home page, the name of the line and one sentence on a help path, the rooms of a section on community pages.
- **Corners.** 14px on buttons, 18px on the house body, 10px on small controls. Quick exit is a 10px rounded block.
- **Numbered steps** use a small outlined circle with the number; headings are the organisation's own.

### Layout

- **Top of every page.** One 52px line (the safety alert, and "Preview" on the demo, opening to the Hotline's full sentence, its source, Browse more safely, 911 and the preview note), then a 56px header. On a phone the page's heading starts in the top quarter.
- **Home, phone.** The question, then the house: five rows and the amber call. Everything fits in 844px, and at 200% zoom the question and a fixed call bar are still on the first screen.
- **Home, desktop.** Two columns: the question and house at left; at right, beside the question, SafeHouse Denver's promise ("You will be heard, believed and supported."), and at the foot, level with the lit row, the line about cost and language.
- **Below the first screen on home:** a second house holding the community's pages (I want to give, In-Kind Donations, Community Events and Initiatives, Services, About Us), with the three 2023 figures beside it. It never appears above the choices.
- **A help path.** Back to all options, a label naming the service, the choice as the heading, one sentence, the house (the line's name, one sentence, the amber call), "What happens next" as numbered steps in their words, then other ways to reach help. 911 and their emergency sentence sit in the second column; their promise is never placed under 911.
- **Community pages: the same house, in daylight.** The plum of the header runs on behind the page title. Below it the page turns pale. A house stands across that edge at the right: its rows are the rooms the reader can go to (the four services on Services; the other pages of the section on About, News, Contact, In-kind, Events, Careers, Resources, What is DV?), with the current page marked, and its last row is the amber call. On Donate the house is the giving panel and "Continue to give" is its door. On Contact the house holds the form; on the appeal it holds the gift links.

### Motion

One thing moves: going from the list of choices to a help path, and back, cross-fades over 160ms (the browser's cross-document view transition). Only help pages opt in, so it never runs into or out of the community side. It tells the reader the screen changed in response to their tap. It is off with `prefers-reduced-motion`. Nothing animates on scroll and nothing loops.

### Safety pieces (unchanged in behaviour)

- **Quick exit:** fixed top right on every page, above everything; a light block on the plum header, so it is the one light object at the top. The notice line keeps clear of it.
- **Crisis line:** a bar fixed to the bottom below 860px at every size, including 200% zoom (amber, or an amber outline where the house on the first screen already holds the amber call); a fixed chip beside Quick exit from 860px; first in the menu; a skip link.
- **Safety line:** "Safety alert" opens the Hotline's sentence with the link to Browse more safely, in the page flow.
- **History:** choices and "All options" replace the current history entry, so after Quick exit Back does not walk back into help pages.
- **No photographs on help pages.** The v2 hero photograph is removed. Photos remain only on news posts and the appeal, as SafeHouse published them.

## Side by side: why it differs from all five

Captures: Day 1, Day 2, v1 and their live site in [../v2/compare/](../v2/compare/); v2 in [compare/](compare/) (taken from the live demo before v3 was deployed).

| | Ground | Type | First screen | Image | Primary action |
| --- | --- | --- | --- | --- | --- |
| **Their live site** ([shot](../v2/compare/original-1440-first.png)) | White | Open Sans capitals | Hero photograph of a woman with "I'M A SURVIVOR." | Stock-style photo | Purple buttons |
| **Day 1, WeeCycle** ([shot](../v2/compare/day1-weecycle-1440-first.png)) | Warm paper | Bricolage Grotesque + Atkinson | Headline, photo, two buttons | Photos | Filled colour button |
| **Day 2, Westside CARES** ([shot](../v2/compare/day2-westsidecares-1440-first.png)) | Warm paper | Newsreader serif + Public Sans | Editorial headline with photo | Photos | Filled colour button |
| **v1** ([shot](../v2/compare/v1-safehousedenver-1440-first.png)) | Warm paper | Literata serif + Hanken Grotesk | Serif statement, doors below | None | Purple button |
| **v2** ([shot](compare/v2-safehousedenver-1440-first.png)) | White | Open Sans capitals | Their hero photograph, purple band, three doors | Their photo | White button on a purple band |
| **v3** | Plum, always, on help pages | Lexend, sentence case | A question and five choices inside the house, lit by the amber call | The house from their logo, as geometry, on every page | Amber, used only for calling |

Concretely:

- **Against their live site and v2:** no hero photograph, no capitals, no white page with purple bands. The first screen is a question to the reader, not a statement about the organisation, and the reader reaches the right help in one tap from it.
- **Against Day 1, Day 2 and v1:** no warm paper, no serif, no editorial layout. Those three share a ground and a register; v3 shares neither.
- **Against all five:** it is the only one that is dark on purpose, the only one whose container is a drawn object from the organisation's own mark, and the only one where a colour is reserved for one action.

## AI-slop audit of the direction

| Banned pattern | v3 |
| --- | --- |
| Purple/indigo gradients, glowing blobs | Flat colours only. Purple is their brand colour, used as a flat roof and flat buttons |
| Glassmorphism | None. No blur, no translucency |
| Centered hero, three icon cards, CTA band | No hero. The first screen is a list of five rows |
| Emoji or checkmark bullets | None |
| Inter or system fonts with no point of view | Lexend, chosen for reading under strain |
| Sparkles, orbs | None |
| Stock marketing copy | Their own wording; new strings are plain labels, listed in HANDOFF |
| Uniform rounded cards with soft shadows | Hairline rows in one container; no shadows anywhere |
| Fake testimonials or stats, abstract 3D | Their 2023 figures with a source line; their one published survivor quote |
| Generic animation | One 160ms cross-fade between a choice and its page; off with reduced motion |

**Swap test.** A dim plum ground could move to another site, but not with this reason: it is here because of who reads the page and when. The house is their logo's mark. Amber-for-calling only makes sense on a site whose main job is one phone call.
