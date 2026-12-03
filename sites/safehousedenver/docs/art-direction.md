# SafeHouse Denver art direction: Under this roof

- Thread: `Elf Day: safehousedenver art direction`, Day 3, on Claude Fable 5.2. No Grok or Codex touched this.
- Written: Thursday, Dec 3, 2026 (America/Denver).
- Live site studied: https://www.safehouse-denver.org/ (Squarespace). First screens at 1440 and 390, plus the text of [/donate](https://www.safehouse-denver.org/donate) and [/im-experiencing-abuse](https://www.safehouse-denver.org/im-experiencing-abuse).
- Inputs: [taste-in-tech pack](../../../docs/research/taste-in-tech/README.md), [nonprofit conversion playbook](../../../docs/research/nonprofit-conversion-playbook.md), `BUILD_STANDARD.md`, `docs/LESSONS_LEARNED.md`, Day 1 and Day 2 art direction.
- Tokens: [src/styles/tokens.css](../src/styles/tokens.css). Style tile: [art-direction/style-tile.html](art-direction/style-tile.html), rendered at [1440](art-direction/style-tile-1440.png) and [390](art-direction/style-tile-390.png). References: [art-direction/references.md](art-direction/references.md). Style board: [style-board-entry.md](style-board-entry.md).
- Scope: direction and tokens only. The builder implements it. "Under this roof" is the working name and never appears on the page.

---

## 1. Concept

SafeHouse Denver's logo is a purple house with people standing inside it, over a wordmark set in a serif. The site is that house, drawn as quietly as possible: warm paper, near-black aubergine ink, their purple held back for the one thing on each screen a person should press, and their own sentence, "You will be heard, believed and supported," set in a book face under a single roofline taken from the logo. A person in danger gets a page that looks like nothing much from across a room, reads clearly on a cheap phone at night, goes dark when the phone is dark, and always shows the crisis line and a way out. A donor gets the same calm page with specific amounts and what each one pays for, in SafeHouse's words. There is no hero photo, no animation and no decoration beyond that one line.

## 2. Brand rationale and the swap test

| Choice | Why it belongs to SafeHouse Denver | Swap test |
| --- | --- | --- |
| **"You will be heard, believed and supported." as the home statement** | Their sentence, from the crisis-line section of "I'm experiencing abuse". It tells a caller what happens next, which is the question that stops people calling. | Passes. It is theirs and it is a promise about their advocates. |
| **The roofline** | The gable of the house in their logo, drawn as one 2px line in their purple above the home statement. The apex sits left of centre, as a hand-drawn roof would. | Passes. Without their house mark it has no reason to exist. It appears once per page at most. |
| **Literata for the voice** | Their wordmark is a serif, so the serif is already their speaking voice. Literata was drawn for reading books on phone screens, including in low light, and it stays sturdy at 19px on a low-density display where a fine news serif breaks up. | Partly. A book serif could sit on a publisher's site. Here it sets their sentences at reading size, at weight 500, with no display tricks. |
| **Hanken Grotesk for numbers, labels and forms** | The phone number is the most important string on the site. Hanken's 3, 8 and 9 are open and distinct in "(303) 318-9989" and its figures are tabular. It replaces their Open Sans with something of the same plain temperament. | Fails on looks alone, and that is accepted. Its job is legibility. Identity is carried by the serif, the roofline and the colour. |
| **Plum as the only filled colour** | Purple is their identity and the colour of domestic violence awareness. "The power of purple" is their gala's name. So purple here has power because it is scarce: one filled plum button per view, and it is always the most useful action on that page. | Passes. Their purple, used the way their own phrase describes it. |
| **Aubergine ink instead of black** | Their purple taken nearly to black (`#281A2C`). The whole page sits inside their hue without a purple surface anywhere. | Passes weakly. Tinted near-blacks are common. It stays because it lets the page be purple without a purple band. |
| **Night colours without a toggle** | A white screen lights up a face in a dark room. When the phone is in dark mode, the site is dark. | Passes. A safety reason that belongs to this audience. |
| **No photograph on any help page** | A page with no faces and no imagery tells a bystander nothing, and it cannot show a victim or a place. It also loads on one bar of signal. | Passes. Most nonprofits should lead with people. This one should not, on these pages. |
| **Three doors as text rows, not cards** | Their own Get Help menu has two entries, "I'm Experiencing Abuse" and "Someone I Know Is Experiencing Abuse". The third door is giving. Their $100 impact line is "Opens the door to safety." | Passes. The labels are their page titles. |
| **Impact ladder on the donate page** | Their seven amounts, $50 to $5,000, each with their own bold line and sentence. | Passes. The content is theirs. |

Style board: nothing on the board is used. Entry 01 (grainy gradients) would put a purple gradient on a site whose brief bans one. Entry 02 (the name on the building) would publish a shelter. Both are ruled out in [style-board-entry.md](style-board-entry.md), which proposes entry 03.

## 3. Colour

| Token | Hex | Job | Share of a typical view |
| --- | --- | --- | --- |
| `--paper` | `#FAF6F1` | Page ground | 70% |
| `--ink` | `#281A2C` | All text. Also the quick-exit fill | 14% |
| `--linen` | `#F1EAE3` | Sunk bands: safety strip, footer, the tax-credit note | 8% |
| `--plum` | `#5E2B66` | The one filled action, links, the selected border | 5% |
| `--thistle` | `#EDE2EE` | Selected state only: chosen amount, current language | 2% |
| `--orchid` | `#8A4A95` | Their brand purple as measured. Logo and the roofline. Never text below 24px | 1% |
| `--card` | `#FFFDFA` | Raised surfaces: the donate panel, inputs | inside paper's share |
| `--ink-2` | `#55465A` | Captions, hints, secondary lines | inside ink's share |
| `--plum-deep` | `#47204E` | Hover and pressed for plum | state only |
| `--line` | `#D9CFD3` | 1px dividers | hairlines |
| `--line-strong` | `#8A7A8C` | Input and outline-button borders | hairlines |
| `--brick` | `#8E2A2A` | Form errors only, always with text and an icon name | rare |

Contrast, computed (WCAG 2.x relative luminance):

| Pair | Ratio | Level | Use |
| --- | --- | --- | --- |
| Ink on paper | 15.3:1 | AAA | Body text |
| Ink on card | 16.2:1 | AAA | Form text |
| Ink on linen | 13.8:1 | AAA | Safety strip, footer |
| Ink on thistle | 13.1:1 | AAA | Selected amount |
| Ink 2 on paper / card / linen | 8.1 / 8.6 / 7.3:1 | AAA | Captions, hints |
| Plum on paper / card / linen / thistle | 9.7 / 10.3 / 8.8 / 8.3:1 | AAA | Links, text buttons |
| Paper on plum | 9.7:1 | AAA | Filled button label |
| Card on plum-deep | 13.1:1 | AAA | Filled button, hover |
| Paper on ink | 15.3:1 | AAA | Quick-exit label |
| Brick on paper / card | 7.8 / 8.2:1 | AAA | Error text |
| Orchid on paper | 5.6:1 | AA, large and graphics only | Roofline, logo |
| Line-strong on paper / card | 3.7 / 3.9:1 | Passes 3:1 for UI | Control borders |
| Line on paper | 1.4:1 | Decorative only | Dividers. Never the only boundary of a control |

Night (`prefers-color-scheme: dark`), all in tokens.css:

| Pair | Ratio |
| --- | --- |
| Ink `#EFE7EC` on paper `#1B141E` / card `#251B29` | 14.9 / 13.7:1 |
| Ink 2 `#BDB0C0` on paper / card | 8.7 / 8.0:1 |
| Plum `#D9B3DE` on paper / card (links) | 9.8 / 9.0:1 |
| Paper `#1B141E` on plum `#D9B3DE` (filled button) | 9.8:1 |
| Line-strong `#8F7F93` on paper | 4.8:1 |

Rules:

- No gradient anywhere. No purple to blue, no glow, no blur, no glass, no shadow. tokens.css has no shadow or gradient token, so a builder who wants one has to invent it.
- Plum fills one button per view. It never fills a band, a header, a card or a footer. The live site's solid purple top bar does not carry over.
- Orchid is for their logo and the roofline. If the logo file is purple on transparent, it sits on paper as is.
- Colour is never the only signal. The selected amount also gets a 2px border and `aria-pressed`. Errors get words.
- No second accent. I tested a warm amber for notices and dropped it: lilac plus butter is another brand's look, and purple plus paper is enough.

## 4. Type

Two families, both SIL Open Font License 1.1, both self-hosted from `public/fonts/` with their licence files. No mono: Hanken's tabular figures do that job.

| Family | Source | Files (Latin subset, variable weight) | Size |
| --- | --- | --- | --- |
| Literata, TypeTogether for Google | [github.com/googlefonts/literata](https://github.com/googlefonts/literata), via `@fontsource-variable/literata` 5.3.0 | `literata-latin-wght-normal.woff2`, `literata-latin-wght-italic.woff2` | 52 KB, 54 KB |
| Hanken Grotesk, Alfredo Marco Pradil | [github.com/marcologous/hanken-grotesk](https://github.com/marcologous/hanken-grotesk), via `@fontsource-variable/hanken-grotesk` 5.3.0 | `hanken-grotesk-latin-wght-normal.woff2` | 35 KB |

The Latin subset covers Spanish (á é í ó ú ñ ü ¿ ¡). Neither face is used on the hub, Day 1 or Day 2, and the pairing is not one from the taste pack.

| Role | Face | Weight | 390 / 1440 | Token | Leading | Tracking | Used for |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Statement | Literata | 500 | 34px (2.125rem) / 58px (3.625rem) | `--text-statement` | 1.1 | −0.015em | Home H1 only |
| Title | Literata | 500 | 28px (1.75rem) / 42px (2.625rem) | `--text-title` | 1.14 | −0.012em | Page H1, section H2 |
| Heading | Literata | 500 | 21px (1.3125rem) / 25px (1.5625rem) | `--text-heading` | 1.25 | −0.005em | Door titles, H3, news titles |
| Voice | Literata | 400 | 19px (1.1875rem) / 22px (1.375rem) | `--text-voice` | 1.45 | 0 | Ledes. Italic for quoted speech only |
| Body | Hanken Grotesk | 400 | 17px (1.0625rem) / 18px (1.125rem) | `--text-body` | 1.6 | 0 | Running text, lists |
| Label | Hanken Grotesk | 600 | 16px (1rem) | `--text-label` | 1.3 | 0 | Nav, buttons, form labels |
| Small | Hanken Grotesk | 400 | 15px (0.9375rem) | `--text-small` | 1.5 | 0 | Captions, hints, legal. The floor |
| Phone | Hanken Grotesk | 600 | 28px (1.75rem) / 44px (2.75rem) | `--text-phone` | 1.1 | −0.01em | The crisis number |
| Amount | Hanken Grotesk | 600 | 24px (1.5rem) / 28px (1.75rem) | `--text-amount` | 1.0 | 0 | Dollar amounts |

Rules:

- **Small on purpose.** The statement tops out at 58px. Day 1 ran 151px and Day 2 84px. A quiet page does not shout its headline, and at 390 the statement, lede and number all fit on the first screen.
- **Tabular, lining figures for every number**: money, the phone numbers, dates, the 2023 figures. Use the `.figures` helper or `font-variant-numeric: tabular-nums lining-nums`. Amounts in the ladder align on the dollar sign.
- **Sentence case.** No tracked uppercase eyebrows. The live site's all-caps headings do not carry over. A kicker such as "24-Hour Crisis Line" is 15px, weight 600, sentence case.
- **No italic accent word in a headline.** Italic means a person is being quoted.
- **`text-wrap: balance`** on Statement, Title and Heading. Body measure 66ch, ledes 34ch, the statement 17ch.
- **Loading.** Preload Literata roman and Hanken Grotesk only (87 KB together). Literata italic loads on demand. `font-display: swap` with metric-matched fallbacks (Georgia, Arial) so CLS stays at 0. `font-src 'self'`.

## 5. Space, radius and layout

**Spacing ladder, 4px base:** 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128 (`--space-1` to `--space-32`). Nothing off the ladder.

| Use | Value |
| --- | --- |
| Phone gutter / desktop gutter | 20 / 52 (`--gutter`) |
| Header to first heading | 40 at 390, 80 at 1440 (`--header-gap`) |
| Between sections | 48 at 390, 96 at 1440 (`--section`) |
| Heading to its text | 8 or 12 |
| Between stacked controls | 8 or 12 |
| Inside a panel | 24 |
| Page max / reading column | 1152 / 672 |

**Radius ladder:** 4 (tags, checkboxes), 8 (inputs, the quick exit), 12 (buttons, amount tiles), 16 (the donate panel, photo frames), pill (the frequency toggle and the language switch, nothing else). A component's radius is never larger than its padding.

**Layout:**

- Left-aligned throughout. Nothing is centred except labels inside buttons.
- A 12-column grid at 1440 with 32px gaps. The home first screen splits 7 and 5: statement on the left, crisis line on the right, bottoms aligned. Help pages are a single 672px reading column with a 288px aside that holds the number and stays in view.
- Structure comes from rules, not boxes. A 1px ink rule opens a group (the doors, the news list). 1px `--line` rules divide rows. The only boxed surface on the site is the donate panel.
- Everything stacks to one column below 860px. The three doors stack below 1100px, per the standing check.
- Minimum target 48px. Call and Donate are 56px.

## 6. The one filled button

One filled plum button per view. Everything else is an outline button or an underlined text link.

| Page type | The filled button | Everything else |
| --- | --- | --- |
| Home, "I'm experiencing abuse", "Someone I know", safety planning, services, resources, /es/ | **Call 24/7** (`tel:+13033189989`). On phones it is the sticky call bar. On desktop it sits beside the number. | "Donate" in the header is a text link. Door links are underlined text. "Safety planning" and similar are outline. |
| Donate | **Donate $100** (the label carries the chosen amount). | The crisis line is a text link in the header. The sticky call bar is not shown. "Become a Sustainer of Hope" is the toggle, not a second button. |
| In-kind, volunteer, events | The page's own submit or sign-up button. | Crisis line as header text link. |
| News, About, Contact | None filled by default. A post about giving may end with one filled "Donate". | Outline and text only. |

If the sticky call bar is on screen, no other plum fill may be visible in the same viewport. On help pages at desktop width, once the in-page Call button scrolls away, the aside's copy of it is the one in view.

The quick exit is not a call to action and is exempt. It is filled with ink, not plum, so the page still has exactly one purple thing to press.

Button specs: filled is plum with paper text, 56px tall, 24px side padding, radius 12, label 17px weight 600. Outline is transparent with a 1.5px `--line-strong` border and ink text, 48px tall. Text is plum, underlined 1px at 0.18em offset, with a 48px hit area. Hover darkens the fill to `--plum-deep` or thickens the underline to 2px. Pressed moves the button down 1px over 80ms. Disabled is never used for the Call button.

## 7. Components

### Quick exit

- **Label:** "Leave this site" with a small ×. Spanish: "Salir del sitio" (needs their review). Never an icon alone.
- **Place:** fixed, top right, 8px from the top and one gutter from the right, at every width, on every page including donate and news. `z-index: var(--z-exit)`, which is above the header, call bar, drawer and any dialog. Nothing may be positioned over it. On donor pages it is the same size. It stays put.
- **Look:** ink fill, paper text, 44px tall, 16px side padding, radius 8, with a 2px paper ring outside so it holds on any surface. High contrast (15.3:1) and not red: it should be easy to find and should not make the page look like an emergency to someone glancing over.
- **Action:** on activation, show the blank overlay first, then `window.location.replace()` to a neutral page. Use the National Weather Service Denver/Boulder page unless SafeHouse prefers another. Add `rel="nofollow noreferrer"` on the fallback `<a href>` so it still works without JavaScript.
- **Overlay:** `position: fixed; inset: 0`, plain `--overlay-blank` (white by day, black at night), no text, no spinner, no logo, no fade. `--dur-exit` is 0ms and stays 0ms. Also set `document.title` to something neutral at the same moment.
- **Keyboard:** Esc twice or Shift three times, each within one second. A drawer or dialog must not swallow them. A visually hidden "Leave this site" link is first in the tab order.
- **Honesty:** the safety strip links to one "Browse more safely" page. Two sentences there say what the button does not do: it does not clear history.

### Safety strip

- A single line on linen at the very top of every page, 40px tall at 1440 and up to two lines at 390, in the same row as the quick exit. Text at 15px: **"Websites leave a trail."** then a link, "Browse more safely", then on wide screens "In danger now? Call 911."
- It is not a dialog, does not block, cannot be dismissed into a cookie, and reserves the quick exit's width on the right so the two never overlap (see the tile at 390).
- The wording is a draft from Safety Net guidance. SafeHouse should approve it.

### Sticky call bar (phones and tablets below 860px)

- Fixed to the bottom, full width, paper background with a 1px `--line-strong` top rule, 12px vertical padding plus `env(safe-area-inset-bottom)`. No shadow, no blur.
- One button: **"Call 24/7 (303) 318-9989"**, filled plum, 56px tall, number in tabular figures. It is a plain `tel:` link.
- Shown on every page except donate and other form pages, where it would compete with the page's own button and cover the keyboard. `body` gets `padding-bottom: var(--callbar-height)` so it never covers content. It never reaches the top-right corner.
- Desktop: no bar. The header carries "24-Hour Crisis Line (303) 318-9989" as text at the left of the utility area, and help pages keep the number in the aside.

### Three doors (help first)

- Order is fixed: "I'm experiencing abuse", "Someone I know is experiencing abuse", "Support SafeHouse". On phones the first door is above the second and the giving door is last.
- Each is one link: a Literata heading, one sentence in `--ink-2`, and an underlined plum action ("Get help", "Help someone", "Ways to give"). The whole block is the hit area.
- No cards, icons, illustrations or fills. A 1px ink rule runs across the top of the group, 1px `--line` rules divide the doors (vertical at 1100px and up, horizontal below). Hover underlines the heading.

### Donate one-pager

One panel on `--card` with a 1px border and radius 16, top to bottom:

1. **Wallet slot.** Two equal 48px slots for Apple Pay and Google Pay, side by side, then "or choose an amount". In the preview these are labelled placeholders, since payment stays on SafeHouse's processor.
2. **Frequency.** A pill toggle, "One time" and "Monthly". The selected side is ink on paper text. One time is selected by default. Choosing Monthly shows one line under it in their words: "Become a Sustainer of Hope" plus plain renewal wording ("$100 every month until you cancel").
3. **Amount ladder.** Their amounts as full-width rows, not a grid of chips: amount in tabular figures at the left in a fixed 88px column, their bold line and one sentence at the right. Show $50, $100, $250 and $500 open, with $1,000, $2,500 and $5,000 behind "More amounts" (a native `<details>`), then "Other amount" as a labelled input. $100 is pre-selected: thistle fill, 2px plum border, `aria-pressed="true"`.
4. **Tax-credit note.** On linen, radius 8: **"Get 25% of your donation back."** then "Most monetary donations of $100 or more qualify for the Colorado Homeless Contribution Tax Credit." with a link to their full explainer lower on the page. When the amount is $100 or more, add the computed credit in figures ("$25 back on $100"). Below $100 the note stays and says the threshold.
5. **The button.** Full width, filled plum: "Donate $100". Under it at 15px: "Secure checkout" in words, no lock badge, and "100% free of charge to survivors".

Below the panel, in the reading column: their "What your gift supports" paragraph, the HCTC explainer, matching gifts, workplace and planned giving, as plain sections with rules between. At 1440 the panel sits in the right 5 columns and stays in view while the left 7 columns scroll.

### News list

- A list, not a card grid. A 1px ink rule on top, then rows: date at the left in tabular figures at 15px (120px column), title in Literata Heading as the link. 16px vertical padding, 1px `--line` between rows.
- No thumbnails, no excerpts, no category chips on the index. Ten per page with plain "Newer" and "Older" links.
- A post page is a 672px column: title, date, body. Their photos appear inline at column width with radius 16 and a caption.

### Language switch

- A pill with two segments, "English" and "Español", in the header on every page, at every width. It is never inside the menu. Each segment is a real link to the matching page (`/` and `/es/`), with `lang` and `hreflang` set. The current one has a thistle fill and `aria-current="true"`.
- On a page with no Spanish version, "Español" goes to `/es/`, which holds the crisis content.

### Header

60px tall, paper, 1px `--line` under it, not sticky (the quick exit and the call bar are the sticky things, and a sticky header would cost a phone 60px). Logo at the left. At 1100px and up: Get help, Services, Get involved, About, Donate as text links, then the language pill. Below that: logo, language pill, and a "Menu" text button that opens a full-height drawer. The drawer lists Get help first and never covers the quick exit.

### Footer

Linen, 1px `--line` on top. First: the crisis line again, number in Phone size, "Call 24/7" as an outline button (the page's filled button is elsewhere), and the 911 line. Then three plain link columns (Get help, Get involved, About), the general information line (303) 318-9959, the "About this preview" note required by the build standard, and the legal line. No address unless SafeHouse already publishes that one for that purpose. No social icon row without names. No newsletter form on help pages.

### Forms

Labels above fields at 16px weight 600. Inputs on `--card`, 48px tall, 1.5px `--line-strong` border, radius 8. Focus uses the shared outline. Errors are brick text under the field, starting with the field name. No placeholder-only labels.

## 8. Wireframes

### Home, 390

```
┌──────────────────────────────────────┐
│ Websites leave a    ┌──────────────┐ │  safety strip (linen) + quick exit,
│ trail. Browse more  │Leave this ✕ │ │  fixed top right, always on top
│ safely.             └──────────────┘ │
├──────────────────────────────────────┤
│ [logo]            ( English|Español )│  header, 60, not sticky
├──────────────────────────────────────┤
│                                      │  40
│    ╱‾‾‾‾‾‾‾‾‾‾‾──────────_____       │  roofline, orchid, 2px
│ You will be                          │
│ heard, believed                      │  Statement 34
│ and supported.                       │
│                                      │
│ When someone calls our Crisis Line,  │  Voice 19
│ they speak to a SafeHouse Domestic   │
│ Violence Advocate.                   │
│ ──────────────────────────────────── │
│ 24-Hour Crisis Line                  │
│ (303) 318-9989                       │  Phone 28, tel: link
│ What happens when you call           │  text link
│ 100% free of charge to survivors.    │
│ If you are in immediate danger,      │
│ call 911.                            │
│ ════════════════════════════════════ │  ink rule
│ I'm experiencing abuse               │  door 1
│ one sentence            Get help     │
│ ──────────────────────────────────── │
│ Someone I know is experiencing abuse │  door 2
│ one sentence            Help someone │
│ ──────────────────────────────────── │
│ Support SafeHouse                    │  door 3
│ Your gift of $100 covers 1 night…    │
│                         Ways to give │
│                                      │  48
│ What we do  (Title)                  │  their services as a plain list:
│ Crisis Line · Emergency Shelter ·    │  name, one line, link. Rules between.
│ Counseling & Advocacy Center ·       │
│ Extended Stay Program                │
│                                      │
│ In 2023                              │  their three figures, tabular,
│ 6,202   crisis line calls            │  stacked, no counters, no icons
│ 7,761   nights of shelter            │
│ 807     survivors served             │
│                                      │
│ From the News/Blog (3 rows)          │  news list
│ Footer (linen)                       │
├──────────────────────────────────────┤
│ [ Call 24/7  (303) 318-9989 ]        │  sticky call bar: the one fill
└──────────────────────────────────────┘
```

### Home, 1440

```
┌────────────────────────────────────────────────────────────────────────────────────┐
│ Websites leave a trail. Browse more safely. In danger now? Call 911. [Leave this ✕]│
├────────────────────────────────────────────────────────────────────────────────────┤
│ [logo]   24-Hour Crisis Line (303) 318-9989    Get help Services Get involved      │
│                                                About  Donate   ( English|Español ) │
├────────────────────────────────────────────────────────────────────────────────────┤
│                                    80                                              │
│   ╱‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾──────────────_____                                            │
│  You will be                                   ────────────────────────────        │
│  heard, believed            (7 cols)           24-Hour Crisis Line    (5 cols)     │
│  and supported.   58                           (303) 318-9989   44                 │
│                                                [ Call 24/7 ]  What happens when…   │
│  When someone calls our Crisis Line, they      100% free of charge to survivors.   │
│  speak to a SafeHouse Domestic Violence        If you are in immediate danger,     │
│  Advocate.                                     call 911.                           │
│                                    96                                              │
│ ══════════════════════════════════════════════════════════════════════════════════ │
│ I'm experiencing abuse    │ Someone I know is          │ Support SafeHouse         │
│ one sentence              │ experiencing abuse         │ Your gift of $100 covers  │
│ Get help                  │ one sentence  Help someone │ 1 night…   Ways to give   │
│                                    96                                              │
│ What we do (Title, 4 cols)     │ four services as rows (8 cols)                    │
│                                    96                                              │
│ In 2023   6,202 crisis line calls    7,761 nights of shelter    807 survivors      │
│                                    96                                              │
│ From the News/Blog (4 cols)    │ three news rows (8 cols)                          │
│ Footer (linen): crisis line again, link columns, preview note                      │
└────────────────────────────────────────────────────────────────────────────────────┘
```

No call bar at 1440. The Call button beside the number is the one fill.

### I'm experiencing abuse, 390

```
┌──────────────────────────────────────┐
│ safety strip          [Leave this ✕]│
│ [logo]            ( English|Español )│
│                                      │
│ Get help  ›                          │  plain breadcrumb, 15
│ I'm experiencing abuse               │  Title 28
│ You are not alone; help is           │  Voice 19, their sentence
│ available.                           │
│ ┌──────────────────────────────────┐ │
│ │ If you are in immediate danger,  │ │  linen note, radius 8, ink text.
│ │ call 911 or your local emergency │ │  Not red, not an icon.
│ │ services.                        │ │
│ └──────────────────────────────────┘ │
│ Speaking to an Advocate   (Heading)  │
│ ▸ Who do I speak to?                 │  native <details>, their Q&A,
│ ▸ How can an advocate help me?       │  first one open
│ ──────────────────────────────────── │
│ Safety planning           (Heading)  │
│ If you are not ready to leave, you   │
│ can still plan for safety.           │
│ ▸ Safety during an explosive incident│  each of their lists is one
│ ▸ (their next list)                  │  disclosure, with plain bullets
│ ▸ (their next list)                  │
│ ──────────────────────────────────── │
│ Other ways to reach help             │  national lines as a plain list,
│ 1.800.799.SAFE (7233) …              │  tabular figures, tel: links
│ ──────────────────────────────────── │
│ Browse more safely  ›                │
│ Footer                               │
├──────────────────────────────────────┤
│ [ Call 24/7  (303) 318-9989 ]        │
└──────────────────────────────────────┘
```

No donate link above the footer. No photo. No email capture.

### I'm experiencing abuse, 1440

```
┌────────────────────────────────────────────────────────────────────────────────────┐
│ safety strip                                                       [Leave this ✕] │
│ header                                                                             │
│                                    80                                              │
│  Get help ›                                                                        │
│  I'm experiencing abuse   42                    ┌─ aside, 288, stays in view ────┐ │
│  You are not alone; help is available.          │ 24-Hour Crisis Line            │ │
│  ┌ linen note: immediate danger, 911 ───────┐   │ (303) 318-9989                 │ │
│  └──────────────────────────────────────────┘   │ [ Call 24/7 ]                  │ │
│  Speaking to an Advocate                        │ You will be heard, believed    │ │
│  ▾ Who do I speak to?  (open)                   │ and supported.                 │ │
│  ▸ How can an advocate help me?                 │ ─────────────                  │ │
│  ──────────────────────────────────────────     │ On this page                   │ │
│  Safety planning                                │ Speaking to an Advocate        │ │
│  ▸ ▸ ▸ their lists                              │ Safety planning                │ │
│  ──────────────────────────────────────────     │ Other ways to reach help       │ │
│  Other ways to reach help                       └────────────────────────────────┘ │
│  (reading column, 672)                                                             │
│ footer                                                                             │
└────────────────────────────────────────────────────────────────────────────────────┘
```

The aside has no border or fill. A 1px rule on its left edge is enough.

### Donate, 390

```
┌──────────────────────────────────────┐
│ safety strip          [Leave this ✕]│
│ [logo]            ( English|Español )│
│                                      │
│ Donate                    (Title 28) │
│ SafeHouse Denver's services are      │  Voice, their sentence
│ offered 100% free of charge to       │
│ survivors…                           │
│ ┌──────────────────────────────────┐ │  the panel (card, radius 16)
│ │ [ Apple Pay ]   [ Google Pay ]   │ │  wallet slot on top
│ │ ───── or choose an amount ─────  │ │
│ │ (● One time | Monthly )          │ │
│ │ ┌ $50   Answers the call for…  ┐ │ │
│ │ ┏ $100  Opens the door to     ┓ │ │  selected: thistle + 2px plum
│ │ ┗       safety. 1 night of…   ┛ │ │
│ │ ┌ $250  Builds connection…     ┐ │ │
│ │ ┌ $500  Secures a week of…     ┐ │ │
│ │ ▸ More amounts                   │ │  $1,000 $2,500 $5,000
│ │ Other amount  [ $        ]       │ │
│ │ ┌ Get 25% of your donation back.┐│ │  tax-credit note (linen)
│ │ │ $25 back on $100. Most gifts… ││ │
│ │ └───────────────────────────────┘│ │
│ │ [        Donate $100           ] │ │  the one fill
│ │ Secure checkout. No account.     │ │
│ └──────────────────────────────────┘ │
│ What your gift supports              │
│ Homeless Contribution Tax Credit     │  their explainer, with their
│ Matching gifts · Workplace giving ·  │  example calculation as a table
│ Planned giving                       │  in tabular figures
│ Footer                               │
└──────────────────────────────────────┘
```

No sticky call bar here. The crisis line is in the footer and one tap away through the menu.

### Donate, 1440

```
┌────────────────────────────────────────────────────────────────────────────────────┐
│ safety strip                                                       [Leave this ✕] │
│ header (crisis line as text, Donate marked current)                                │
│                                    80                                              │
│  Donate   42                                   ┌─ panel, 5 cols, stays in view ──┐ │
│  SafeHouse Denver's services are offered       │ [ Apple Pay ]  [ Google Pay ]   │ │
│  100% free of charge to survivors…  (7 cols)   │ ──── or choose an amount ────   │ │
│                                                │ (● One time | Monthly )         │ │
│  What your gift supports                       │ $50   Answers the call…         │ │
│  their seven amounts as a plain table:         │ $100  Opens the door to safety. │ │
│  amount │ bold line │ sentence                 │ $250  Builds connection…        │ │
│  ─────────────────────────────────────         │ $500  Secures a week of refuge. │ │
│  Become a Sustainer of Hope                    │ ▸ More amounts   Other [ $   ]  │ │
│  ─────────────────────────────────────         │ ┌ Get 25% back. $25 on $100. ┐  │ │
│  Homeless Contribution Tax Credit (HCTC)       │ [       Donate $100         ]   │ │
│  example calculation table                     │ Secure checkout. No account.    │ │
│  ─────────────────────────────────────         └─────────────────────────────────┘ │
│  Matching gifts · Workplace giving · Planned giving                                │
│ footer                                                                             │
└────────────────────────────────────────────────────────────────────────────────────┘
```

### /es/, 390

```
┌──────────────────────────────────────┐
│ (strip, in Spanish)   [Salir del   ✕]│  lang="es" on <html>
│ [logo]            ( English|Español )│  Español is current
│                                      │
│    ╱‾‾‾‾‾‾‾‾‾‾‾──────────_____       │
│ (their statement, in Spanish)        │  Statement 34. Spanish runs about
│                                      │  20% longer: allow four lines
│ Línea de crisis las 24 horas         │
│ (303) 318-9989                       │
│ (what happens when you call,         │
│  including whether an advocate       │
│  speaks Spanish or an interpreter    │
│  joins: ask SafeHouse)               │
│ ════════════════════════════════════ │
│ (door 1: I'm experiencing abuse)     │  links to /es/ pages where they
│ (door 2: Someone I know…)            │  exist, otherwise marked "en inglés"
│ ──────────────────────────────────── │
│ (safety planning, in Spanish)        │
│ (browse more safely, in Spanish)     │
│ Footer                               │
├──────────────────────────────────────┤
│ [ Llamar 24/7  (303) 318-9989 ]      │
└──────────────────────────────────────┘
```

### /es/, 1440

Same 7 and 5 split as the home page. Two doors instead of three, each taking 6 columns. The giving door is left off until the donate page exists in Spanish. Header nav is reduced to the items that have Spanish pages, plus "English".

Every Spanish string above is a placeholder. The build ships "needs translation" markers until SafeHouse supplies or approves the copy. Do not machine-translate.

## 9. Imagery

- **Help pages carry no photographs at all.** Home, both abuse pages, safety planning, resources, /es/. Typography and the roofline do the work.
- **Never** a bruise, a hand over a face, a cowering figure, a shadow on a wall, a fist, a silhouette at a window, or any stock image of a victim. The live home page's "I'm a survivor" photo is their choice on their site. On the preview it is not used on the first screen, because we cannot confirm consent.
- **Never anything that could place a shelter**: no exteriors, no street views, no interiors, no map, no neighbourhood name. Strip EXIF from every file. No embedded maps.
- **Their own non-victim photos only, on donor and news pages**: staff and board portraits on About, gala and community-event photos on Get involved and in posts. Each needs to be one SafeHouse already publishes. Frame at radius 16, natural colour, no purple tint, no duotone, no overlay text.
- **No illustration set, no icons for services, no purple ribbons.** Functional glyphs only: the × on the quick exit, the disclosure triangle, an external-link mark.
- **The logo** is used as supplied, on paper, at a height of 40px in the header. Ask for a vector. Do not redraw it or separate the house from the wordmark.
- **The roofline** is the one custom mark. An inline SVG path, 2px, `--orchid`, about 430px wide at most, above the home statement and on the share card. Not a divider, not a bullet, not a background pattern, not repeated down the page.
- **Share card:** paper ground, roofline, the statement in Literata, the logo. No photo.

## 10. Motion

Functional only. There is no scroll-driven, entrance, parallax, hover-lift, counter or ambient animation anywhere, and no `IntersectionObserver` used for effects.

| What | Property | Duration | Easing |
| --- | --- | --- | --- |
| Quick-exit overlay | appears | 0ms, always | none |
| Button press | `transform: translateY(1px)` | 80ms | `--ease` |
| Hover and selected state (fill, border, underline) | colour only | 120ms | `--ease` |
| Frequency toggle | background colour of the segment | 120ms | `--ease` |
| Disclosure open | native `<details>`. The marker rotates | 160ms | `--ease` |
| Focus ring | appears | 0ms | none |
| Menu drawer | appears | 0ms. It is shown, not slid | none |

With `prefers-reduced-motion: reduce`, every duration above is 0ms (tokens.css does this). `scroll-behavior` stays `auto`. The 2023 figures are static text. Nothing autoplays. No view transitions between pages: a page that changes instantly is easier to leave.

## 11. Science-led check, as designed

| Rule | Status |
| --- | --- |
| 1. Lead with people | Overridden on help pages, per the playbook's DV section. Applied on About and Get involved with their own consented photos. |
| 2. Concrete impact of one gift | Met: their ladder, one line per amount. |
| 3. "Gift" framing | Button says "Donate" (playbook and Haydn's Dec 2 call). Impact lines keep "Your gift of $100". |
| 5. Precise numbers | Met: 6,202, 7,761, 807, in tabular figures. |
| Three related claims | Met in their own statement: heard, believed, supported. |
| Recommended mid amount | $100 pre-selected, which is also the tax-credit threshold. |
| Explicit renewal | Met: plain "every month until you cancel" under the toggle. |
| Public sharing, names | Not applied anywhere a survivor could reach. |

## 12. AI-slop audit

Run against every banned pattern in `BUILD_STANDARD.md`, on this direction and on the style tile.

| Banned pattern | Result |
| --- | --- |
| Purple, blue or indigo gradients, glowing blobs | Pass. Purple is flat, scarce and theirs. No gradient token exists. |
| Glassmorphism | Pass. No blur, no translucency. The call bar and header are opaque. |
| Centred hero, three icon cards, CTA band | Pass. Left-aligned split statement, three text doors divided by rules with no icons, no CTA band. |
| Emoji or checkmark bullets | Pass. Plain bullets and native disclosures. |
| Inter or system fonts with no point of view | Pass. Literata and Hanken Grotesk, each with a stated job. |
| Sparkles, stars, floating orbs | Pass. None. |
| Stock marketing copy, em-dash prose | Pass. Their sentences only. New strings (safety strip, exit label, Spanish) are flagged for their approval. |
| Uniform rounded cards with soft shadows | Pass. One boxed surface on the site (the donate panel), no shadows. |
| Fake testimonials or stats, abstract 3D | Pass. Their three 2023 figures, no quotes invented. |
| Generic animation | Pass. No decorative motion exists. |
| Standing checks: spacing under the header, phone first screen, stacked path cards, no marquee, headings on every step, accents do not recolour type | Pass as specified: 40 and 80px header gap, a 34px statement, doors stack below 1100px, no marquee, the roofline sits above the type and never touches it. |

Risks the design review should look at first:

1. **Too plain.** A site with no photo and one line of ornament can read as unfinished. The answer is craft in the type and spacing, not more ornament. If Haydn asks for more, add their consented event photos to the donor half of the home page before adding anything drawn.
2. **The roofline drifting into a motif.** Once per page. If it shows up as a divider, remove it.
3. **Hanken Grotesk fails the swap test alone.** Accepted above, with the reason.
4. **Night colours.** Check the logo file on the dark ground. If it has a white box, ask for a transparent version or set it on a paper chip.

## 13. How this differs from Day 1 and Day 2

| | Day 1 WeeCycle | Day 2 Westside CARES | Day 3 SafeHouse Denver |
| --- | --- | --- | --- |
| Idea | Gear handed from family to family | Neighbors, and the hours the door is open | A quiet house: one sentence, one number, one way out |
| First screen | Large photo of people | Five portraits along a fence | No image. Statement and the crisis line |
| Type | Bricolage Grotesque + Atkinson Hyperlegible | Newsreader + Public Sans | Literata + Hanken Grotesk |
| Headline scale | Up to 151px | Up to 84px | Up to 58px |
| Colour | Playful family colours | Crimson `#8F0024` and greens on stucco | Aubergine ink and one plum on paper |
| Signature shape | Photos and tags | The mountain band with grain and a gradient | A single 2px roofline. No band, no mountain, no green, no gradient |
| Coded paths | Several | Green for get help, crimson for give | No colour coding. Order and words do it |
| Structure | Bands and cards | Panels and a timetable | Hairline rules, one boxed panel on the whole site |
| Motion | Scroll-linked accents | Restrained, some reveal | Functional only, 0 to 160ms |
| Dark mode | No | No | Yes, automatic, for safety |
| Always on screen | Donate | Open status | Quick exit and the crisis line |

## 14. Taste-pack study

All fourteen posters in [docs/research/taste-in-tech/](../../../docs/research/taste-in-tech/README.md) were opened and read on Dec 3, 2026. One line each: what SafeHouse takes as a principle, or what it refuses. No palette, mark, pairing or layout is copied.

| Poster | Taken or rejected for SafeHouse |
| --- | --- |
| 01 Anthropic | **Taken:** warm paper instead of white, a bookish serif at weight 500 for voice with a sans for interface, and labelling a low-contrast accent so it stays large (their terracotta is tagged 3.4:1, our orchid is tagged "logo and roofline only"). **Rejected:** Lora and Poppins, terracotta, and a serif for body text. |
| 02 Linear | **Taken:** 1px hairlines instead of shadows, and one accent on an otherwise colourless field. **Rejected:** the void canvas as a default, 14px body (ours is 17 to 18), Inter. |
| 03 Notion | **Taken:** the canvas-heavy ratio. Notion gives its action colour 4% of the surface, and plum gets 5%. A warm ink, not `#000`. **Rejected:** pure white `#FFFFFF` as the page, which glares at night, and a blue action colour. |
| 04 PostHog | **Taken:** every colour has one job, and CTA and link are decided separately. Here both are plum on purpose, and nothing else is. **Rejected:** four saturated hues, the wit and the loudness. Wrong register for a crisis page. |
| 05 Whop | **Taken:** "Zero gradients", and a pale tint of the brand hue as the only soft surface (their blush, our thistle). **Rejected:** the brand colour at 45% coverage, weight 800 display, the volume. Our purple is powerful because it is scarce. |
| 06 Clay | **Taken:** rounded rectangles instead of making every button a pill. Our buttons are 12px and the pill is kept for two toggles. **Rejected:** two pop colours and playful colour blocks. |
| 07 HQ | **Rejected outright.** Its indigo to violet to rose spectrum is the generic purple gradient the brief bans, and violet `#A855F7` is the look a purple brand must stay away from. **Taken:** only the discipline that an accent has one job. |
| 08 Stripe | **Taken:** a precise radius ramp of 4, 8 and 12, which is the lower half of ours. **Rejected:** blurple, cyan, the diagonal mesh and "crisp elevation". No gradient and no shadow exist in our tokens. |
| 09 Granola | **Taken:** the closest mood. Quiet, human, light, soft. A soft serif display at weight 500 with −0.02em tracking, body at 16px on 1.55, an oat paper ground, a ramp of tag, input, card. **Rejected:** Quadrant and Melange, olive and sun yellow, the 68px display (ours stops at 58, because the phone number has to share the first screen), a brand-coloured header band, and the second pop colour. I tried an amber notice colour and removed it. |
| 10 Lovable | **Rejected:** the heart spectrum gradient, a gradient button, magenta, and "creator energy". **Taken:** nothing new. Its warm white agrees with the paper ground. |
| 11 Mercury | **Taken:** tabular figures specified as typography, which is how the crisis number and every dollar amount are set, and the lesson that a dark ground should have a hue. Our night ground `#1B141E` is aubergine, not grey. **Rejected:** dark as the default, the frosted button, periwinkle glow. |
| 12 Ramp | **Taken:** the scarce action colour (their "8% yellow rule", our 5% plum), two-tone type where the second colour is a fainter ink (our `--ink-2`), and `tnum` for money. **Rejected:** weight 400 display, which is too thin on a cheap phone, and the clinical feel. |
| 13 Grok Build | **Taken:** warmth from the ground and tinted hairlines with no saturated accent at all. Our `--line` values are purple-tinted, not grey. A serif labelled "story voice", used only for speech. **Rejected:** three font families, and dark by default. |
| 14 Wispr Flow | **Taken:** warm ivory, an editorial serif with a sans for interface, and the quiet, human, light profile. **Rejected, and steered away from on purpose:** this is the nearest neighbour to where a purple brand lands by default. It pairs a serif with Figtree and uses lilac `#E7E1FA` with butter cream as mood colours. So: no Figtree (Hanken Grotesk), no butter or amber, and our lilac is a selected state, never a surface. Wispr's lilac is atmosphere and its button is black. Ours is the reverse: the purple is the button and the atmosphere is paper. Their 999px pill buttons are also not used. |

What the study checked in [tokens.css](../src/styles/tokens.css), and the result:

| Check | Result |
| --- | --- |
| Spacing is a clean 4px ladder | Pass. 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128. The pack shows 4, 8, 16, 24, 32, 48. Ours adds 12 and 20 for control gaps and the phone gutter, and the larger steps for sections. Fluid values (`--gutter`, `--section`, `--header-gap`) start and end on the ladder. |
| Radius is a matching ladder | Pass. 4, 8, 12, 16, pill. All multiples of 4, in the pack's order of tag, input, button, panel, pill. |
| Control sizes sit on the ladder | Pass. 44 (quick exit), 48, 56, 60 (header), 72 (call bar). |
| Figures are tabular | Pass. `.figures` sets `tabular-nums lining-nums` with `"tnum" 1`, and the tile shows the phone number and amounts aligned. |
| One filled CTA per view | Pass. Section 6. The posters' own button rows show a filled primary beside a second filled button (Anthropic's accent, Clay's pink). We do not follow that: the second and third buttons are outline and text. |
| Ink is AAA, weak accents are labelled | Pass. Section 3. |

No token changed as a result of the study.

## 15. Notes for the builder

- Import `src/styles/tokens.css` first. It declares the three `@font-face` rules against `/fonts/`, which are already in `public/fonts/` with their licences.
- Preload `literata-latin-wght-normal.woff2` and `hanken-grotesk-latin-wght-normal.woff2` only.
- The quick exit, its overlay and its keyboard shortcuts should be one small inline script in the `<head>`, with the button working as a plain link if the script fails.
- The site must make no third-party request on any page. That includes fonts, maps, video, analytics and the newsletter widget.
- Lighthouse mobile 95 or better. With no hero image the LCP element is the statement text, so font loading is the whole budget.
- Things to confirm with SafeHouse, and to list in `HANDOFF.md`: the exit destination, the safety strip and exit wording, all Spanish copy, which photos have consent, whether advocates take calls in Spanish, and a vector logo with a transparent ground.
