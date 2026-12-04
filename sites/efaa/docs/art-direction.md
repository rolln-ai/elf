# EFAA art direction: Front page

> **Colour note (Dec 3, 2026).** The blue-black ink and the blue are replaced by EFAA's teal (ink `#0F2F33`, button `#0E6B62`) with the exact seal gold `#B1841D`. Read [`v2/README.md`](v2/README.md), "Palette 3, deep teal".
>
> **Type note (Dec 3, 2026).** The display face is now Source Serif 4, not League Gothic. Where this document says League Gothic or gives a display size, read [`v2/README.md`](v2/README.md), "v2 typography". Libre Franklin is unchanged.
>
> **v2 note (Dec 3, 2026).** Layout, header, hero, impact, donate block, footer and motion were redone in the v2 design pass. Read [`v2/README.md`](v2/README.md) for those. Colour, type families, photographs, captions and the Spanish rules below still hold. v1 is the git tag `efaa-v1`.

Written Dec 3, 2026 by the Day 3 art-direction thread. Tokens are in [`src/styles/tokens.css`](../src/styles/tokens.css). The working mockup is [`art-direction/concepts/concept-a.html`](art-direction/concepts/concept-a.html), and the reasons it beat two other concepts are in [`art-direction/concepts/README.md`](art-direction/concepts/README.md). The style tile is [`art-direction/style-tile.html`](art-direction/style-tile.html).

## 1. Concept

Every page of this site is a front page, and a family is the lead story. The biggest thing on the screen is a real EFAA photograph of real people. The headline beside it is what one of them said. Everything else on the page is set the way a good local paper sets it: a tall condensed headline, a plain text face, square photos with a caption under each one, thin rules between items, and one blue button.

The home page opens with Telma and her two children on a Boulder sidewalk, and her words: "Now, I can sleep at night." Under that story are three doors, with help first. The site never opens with a statistic, a slogan or an icon.

## 2. Why this belongs to EFAA

| Choice | Why it is EFAA's |
| --- | --- |
| **A person's words as the headline** | EFAA's blog already holds named families with photos and direct quotes: Telma, Johanna and Ricardo, Ambrosia, Lizzie. The live site buries them under a carousel and four counters. This design moves them to the top. |
| **News headline type** | EFAA was founded in 1918. League Gothic revives Alternate Gothic (1903) and Libre Franklin revives Franklin Gothic (1902), both by Morris Fuller Benton. They are the American headline and text faces that were in print the year EFAA started, and they are still what a newspaper uses to say "this happened to a neighbour". |
| **Gold from the logo** | The logo is one colour, an ochre gold, sampled at `#B08018`. The design keeps it as a mark colour and never dilutes it into a tint or a ground. |
| **Blue-black ink and one blue** | Gold with blue on white are the colours of the Colorado flag. The blue is the only action colour, so a donor always knows which thing is the button. |
| **White ground** | The photographs are full colour, shot outdoors in Boulder light. White keeps their colour honest. It also separates this site from every earlier Elf Day build. |
| **Hours in the top strip** | The first question for a family that needs food is whether EFAA is open. The live site answers it in the footer. |
| **English and Español side by side** | EFAA already publishes Spanish pages for every help route. The switch is two plain words at the top right of every page. |

**Swap test.** Remove the photographs and the quotes and this design is an empty newspaper grid. It only works for an organisation that has named neighbours on record, in their own words, since 1918. That is EFAA.

## 3. Colour

| Token | Hex | Job | Share of a view |
| --- | --- | --- | --- |
| `--white` | `#FFFFFF` | Page ground | 82% |
| `--ink` | `#0E1B33` | All text, the 2px rules, input borders | 12% |
| `--blue` | `#123F8C` | The one filled button, focus ring, the bar on the chosen row | 3% |
| `--gold` | `#B08018` | The lead rule, the door underlines, the logo | 2% |
| `--sky` | `#EAF1FB` | The chosen amount row, the "today" cell in the hours table | 1% |
| `--ink-2` | `#44506A` | Captions and fine print | text only |
| `--blue-deep` | `#0C2E6B` | Hover and pressed state of the button | state only |
| `--gold-deep` | `#7A5600` | Gold when it has to be text: the name beside the roundel | text only |
| `--rule` | `#C9D1DE` | Hairlines between rows | decorative |
| `--line` | `#6B7690` | Borders that carry meaning but are not controls | as needed |

Photographs are not in the ratio. They cover 35 to 50% of a first view.

### Contrast pairs (WCAG 2.2, measured)

| Pair | Ratio | Use |
| --- | --- | --- |
| Ink on white | 17.17:1 | Body text. AAA |
| Ink on sky | 15.10:1 | Text in the chosen row. AAA |
| Ink-2 on white | 8.07:1 | Captions, fine print. AAA |
| Ink-2 on sky | 7.10:1 | Fine print in the chosen row. AAA |
| White on blue | 9.93:1 | Button label. AAA |
| White on blue-deep | 12.97:1 | Button label, hover. AAA |
| Blue on sky | 8.73:1 | "Recommended" label. AAA |
| Gold-deep on white | 6.65:1 | The organisation name beside the roundel. AA, bold 16px |
| Gold on white | 3.53:1 | Rules and underlines only. Never text |
| Ink on gold | 4.86:1 | Not used for text. Recorded so nobody tries it at small sizes |
| Line on white | 4.55:1 | Meaningful non-control borders (3:1 needed) |
| Rule on white | 1.54:1 | Decorative hairline. Carries no information on its own |

Rules:

- Gold is never a fill behind text and never a text colour. If gold has to be read, use `--gold-deep`.
- Sky is never a section or page ground. It marks one chosen thing.
- Input and button borders are ink, so every control passes 3:1.
- No gradients, shadows, tints of photographs, or overlays on photographs.
- Retired from the live site: the mustard bands, the teal, the grey overlay on photos, and the three circle icons.

## 4. Type

Two families. Both are SIL Open Font License 1.1 and self-hosted.

| Role | Family | Source | File (Latin subset) | Size |
| --- | --- | --- | --- | --- |
| Display | **League Gothic** (The League of Moveable Type; revival of Alternate Gothic No. 1) | [github.com/theleagueof/league-gothic](https://github.com/theleagueof/league-gothic), fetched from Fontsource | `league-gothic.woff2` | 10 KB |
| Text | **Libre Franklin** (Impallari Type; revival of Franklin Gothic), variable 100 to 900 | [github.com/impallari/Libre-Franklin](https://github.com/impallari/Libre-Franklin), fetched from Fontsource | `libre-franklin.woff2`, `libre-franklin-italic.woff2` | 29 KB, 33 KB |

The files are in `docs/art-direction/concepts/fonts/`. Copy them to `public/fonts/` with each family's `OFL.txt`. Preload `league-gothic.woff2` and `libre-franklin.woff2`. Do not preload the italic. The Latin subset covers Spanish (á é í ó ú ñ ü ¿ ¡).

League Gothic has one weight. Contrast comes from the jump between a tall condensed display face and an ordinary-width text face, and from two text weights, 400 and 650. There is no bold display and no light display.

### Scale

| Token | 390 | 1440 | Face, weight | Line height | Tracking | Use |
| --- | --- | --- | --- | --- | --- | --- |
| `--fs-lead` | 72px / 4.5rem | 152px / 9.5rem | League Gothic 400 | 0.90 | -0.005em | Home h1, the quote |
| `--fs-h1` | 56px / 3.5rem | 96px / 6rem | League Gothic 400 | 0.95 | 0 | Every other page h1 |
| `--fs-h2` | 52px / 3.25rem | 76px / 4.75rem | League Gothic 400 | 0.95 | 0 | Section headings |
| `--fs-h3` | 40px / 2.5rem | 46px / 2.875rem | League Gothic 400 | 1.00 | 0 | Doors, gift amounts, blog titles in a list |
| `--fs-h4` | 20px / 1.25rem | 20px | Libre Franklin 650 | 1.30 | 0 | Attribution, small headings |
| `--fs-deck` | 17px | 20px / 1.25rem | Libre Franklin 400 | 1.50 | 0 | The sentence under a headline |
| `--fs-body` | 17px / 1.0625rem | 18px / 1.125rem | Libre Franklin 400 | 1.55 | 0 | Body |
| `--fs-small` | 15px / 0.9375rem | 15px | Libre Franklin 400 | 1.45 | 0 | Strip, fine print |
| `--fs-caption` | 14px / 0.875rem | 14px | Libre Franklin 400 | 1.40 | 0 | Photo captions. Nothing is smaller |

Rules:

- Sentence case everywhere. League Gothic is never set in all capitals.
- No uppercase tracked labels and no eyebrow lines. If a section needs a label, it is the heading.
- The lead quote hangs its opening quotation mark in the margin (`text-indent: -0.36em`).
- Long quotes (over 40 characters) drop to `--fs-h1`. League Gothic stays above 40px. Below that, use Libre Franklin 650.
- Body copy runs to 34em at most.
- Money, phone numbers, hours and dates use `font-variant-numeric: tabular-nums lining-nums`. Gift amounts are League Gothic at `--fs-h3` with the same setting, so the dollar figures line up down the ladder.
- Italic is for titles of things and for Spanish or English words quoted inside the other language. Never for whole paragraphs.

## 5. Space, radius, layout

- **Space.** 4px base: 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 72, 96. Gutter 20px at 390 and 48px at 1440. Sections are 56px apart at 390 and 96px at 1440.
- **Radius.** `0` for photos, bands and rows. `2px` for checkboxes. `6px` for buttons, inputs and the frequency switch. There is no pill and no card radius, because there are no cards. The 6px on buttons follows the science brief's rounded-button rule. Photos stay square, as printed news photos are, and because the v3 slop list bans radius on everything.
- **Grid.** 12 columns at 1440 with 48px side margins. The lead story splits 43 / 57: photo, then words. The photo bleeds to the left edge of the screen. Below 860px everything is one column and photos bleed to both edges.
- **Rules.** A 2px ink rule opens and closes a story or a form. A 1px hairline separates rows. The 8px gold rule, 96px wide, appears once per page, above the lead headline.
- **No containers.** Nothing sits in a box with a border and a fill. Groups are made with rules and space.
- **Header to headline.** At least 36px between the header rule and the gold mark, 20px at 390.

## 6. The one filled button

Only one element per view has the blue fill.

| Page type | The filled button | Everything else |
| --- | --- | --- |
| Home | **Donate**, in the header | The doors are underlined headings. "Get help" is an outline button |
| Get help, food bank, housing, financial assistance | **Make an appointment** or **Make a reservation**, in the hours card | Donate in the header becomes an outline button on these pages. No donate ask in the page body |
| Donate | **Give $50 monthly**, at the foot of the form | Header Donate is hidden on this page |
| Blog list and blog post | **Donate**, in the header | The post ends with a text link to the next story and one line to Donate |
| Volunteer | **Apply to volunteer** | Header Donate becomes outline |
| /es/ pages | Same rule, in Spanish: **Donar**, **Hacer una cita** | |
| Phones under 860px | The same button. The header is not sticky and there is no sticky bar | The phone number is a link in the top strip |

The outline button is white with a 2px ink border. There is one of those per view at most. Any third action is an underlined text link.

Button copy is the verb EFAA already uses: Donate, Get help, Volunteer. Headlines and impact lines use "gift" ("Your gift doubled"). That follows the conversion playbook's reconciliation of the "gift" finding with Haydn's Dec 2 call for "Donate now".

## 7. Photographs

Photography carries the design. Type and colour serve it.

**What to use**

| Use | File on efaa.org (`/wp-content/uploads/…`) | Who and what |
| --- | --- | --- |
| Home lead | `2019/11/Telma-scaled.jpg` | Telma with her daughter and son. Story: [Damage Can't Dampen Resolve for a Better Life](https://www.efaa.org/blog/damage-cant-dampen-resolve-for-a-better-life/) |
| Donate page, story block | `2021/10/johanna13-DEFINITELY-USE-THIS-ONE-1.jpg`, `johanna5-DEFINITELY-USE-THIS-ONE.jpg` | Johanna and Ricardo with their three children. Story: [Starting a New Life](https://www.efaa.org/blog/johanna-and-ricardo/) |
| Food bank lead | `2020/06/ACP_EFAA_0137-scaled.jpg` | A mother and son shopping the food bank shelves |
| Volunteer lead | `2020/06/ACP_EFAA_0364-1-scaled.jpg`, `ACP_EFAA_0341-scaled.jpg` | Volunteers carrying boxes in the food bank and at the truck |
| Family housing | `2019/12/ACP_EFAA_1066-scaled.jpg`, `2020/06/ACP_EFAA_0959-scaled.jpg` | A father holding his son; a girl on the playground swing |
| Economic empowerment | `2026/11/FHC-Spring-2026-Grads-1.jpg` | The spring 2026 graduating class with their certificates |
| Appointments | `2020/06/ACP_EFAA_1413-1-scaled.jpg`, `ACP_EFAA_0078-scaled.jpg` | The front desk; a case manager with a participant |
| Hours and location | `2022/01/efaa-building.jpg`, `2020/06/ACP_EFAA_1574-scaled.jpg` | 1575 Yarmouth Ave; staff outside the building |
| About | `2024/07/staff-photo-retreat-1.jpg`, the `2020/05/EFAATimeline_*` set | Staff; the archive photographs from 1918 on |

Nine of these are already downloaded and sized in `docs/art-direction/concepts/img/`.

**Never use:** any file named `iStock-*`, `shutterstock_*`, `GettyImages-*` or `pexels-*`, the unnamed stock family in `monthly-giving-family-resize.jpg`, flyers saved as images, or the apple close-up. If a page has no real photograph of people, it runs with no photograph.

**Crop**

- Faces are never cropped and never covered. Set `object-position` per photo so every face is inside the frame at 390 and 1440. Telma's photo uses `50% 10%`.
- Lead photos: 520px tall at 1440, 330px at 390. Story photos keep 3:2 or 4:3. Portrait phone photos may run 3:4 at up to 480px wide. Never stretch a phone photo past its native width.
- No rounded corners, no masks, no duotone, no tint, no overlay, no text on the photo.

**Captions**

- Every photograph of people has a caption directly under it, in 14px ink-2.
- The caption names people exactly as EFAA published them and no further. Telma is "Telma". Her children are "her two children", because EFAA did not publish their names. Johanna and Ricardo's children are "their children".
- Photos from the `ACP_EFAA` set have no published names. Caption what is happening and where ("Shopping at EFAA's food bank, 1575 Yarmouth Ave.") and do not attach a story or a quote to them.
- End with a credit: "Photo: EFAA." If EFAA supplies a photographer's name, use it.
- Alt text describes the people and what they are doing. It does not repeat the caption.
- Before launch EFAA confirms consent is still current for every named family. Telma's story is from 2019. This goes in `HANDOFF.md`.

**Mixed quality**

EFAA's library is a mix of one professional shoot and many phone photos. The news layout is chosen because it makes both look right. A phone photo in a square frame with a caption reads as a real photo of a real neighbour. Put professional frames where the photo is wide (food bank, volunteer, housing). Put phone photos where they are named stories, at portrait or modest sizes. Never place a soft phone photo full-bleed above 700px wide.

**Performance.** Serve AVIF with a JPEG fallback at 480, 800 and 1400 widths. The lead photo is `loading="eager"` with `fetchpriority="high"` and explicit `width` and `height`. Everything else is lazy. Strip EXIF.

## 8. Components

### Top strip

One line, 15px, hairline under it. Left: "**Open today** 9:30am – 4:30pm. Food bank 12:00 – 7:00pm. 1575 Yarmouth Ave, Boulder. 303-442-3042". Right: "English / Español". The current language is bold and not underlined; the other is an underlined link with `lang` and `hreflang`. The hours come from the CMS and show "Closed today" on weekends, on the first Wednesday of each month, and on closure days. Under 860px the strip shows "Get help 303-442-3042" as a `tel:` link on the left and the language switch on the right. A closure notice replaces the hours text in the same line. It is never a modal or a dismissible bar.

### Header

Logo roundel at 72px (56px under 860) with "Emergency Family Assistance Association" beside it in two lines of Libre Franklin 700, 16px, gold-deep. Nav in Libre Franklin 600, 17px: Food bank, Volunteer, About, Blog. Then "Get help" as an outline button and "Donate" filled. A 2px ink rule closes the header. Not sticky. Under 860px: roundel and name, Donate, and the word "Menu" as a text button. The menu opens a full-width list of plain links in League Gothic 40px with hairlines between them. There are no icons and no hamburger glyph.

The roundel is EFAA's own artwork, cropped from `EFAA_Logo-Color.png`. Ask EFAA for a vector. The name beside it is live text so it stays sharp and readable; it is never smaller than 13px.

### Story-led hero

Photo left, bleeding to the screen edge, 43% wide. Words right: the gold rule, the quote as h1 in `--fs-lead`, the attribution in Libre Franklin 650 at 20px, one sentence of deck that ends in a text link to the story. Caption under the photo. No button in the hero. The h1 is always a statement, and on story pages it is always the person's words in quotation marks. Under 860px: photo, caption, rule, quote, attribution, deck.

Inside pages use the same block with `--fs-h1` and a plain statement headline ("Food bank") when there is no quote for that page.

### Three doors, help first

Three columns under the hero, hairline above, 2px ink rule below, hairlines between columns. Each door is one link: a League Gothic 46px heading with a 3px gold underline, and one sentence in 17px. Order: **I need help**, **I want to give**, **I want to volunteer**. No cards, no icons, no arrows. Hover turns the underline to ink. Under 860px they stack, each with a hairline above. At 1440×900 all three doors are inside the first view.

### Story block

For a second and third story further down a page. Photo at 5 columns, words at 6: an h2 quote, attribution, two or three sentences from the story, a text link. Alternate the photo side only when two story blocks follow each other. The home page carries Telma as the lead, Johanna and Ricardo in the donate block, and at most one more.

### Impact ladder

A list of rows, each a radio input. Each row: the amount in League Gothic 46px with tabular figures, then one or two lines in 17px saying what that gift is. Hairlines between rows. The chosen row has a sky fill and a 4px blue bar on its left. The middle amount is pre-selected and labelled "Recommended" in blue 14px 650.

EFAA publishes no per-dollar outcomes. Until it supplies them, each row shows the yearly total and the Colorado tax credit, which are real: "$600 a year. Your Colorado tax credit: $150." When EFAA supplies figures, they go first in the row, in bold. Never invent one.

The site-wide figures EFAA does publish (7,581 people served, $2,947,864 worth of food distributed, 107 families housed, $3,231,435 given in financial assistance) run as one sentence of body copy under a story. They never run as a row of stat tiles.

### Donate one-pager

One page, no steps, no account.

1. Left column: h2 "Help families every month, all year long." and EFAA's two sentences on Sustaining Partners. Then the facts block: an 8px gold bar at the left with the match line in 650 and the tax credit line in 400. Then a story photo with its caption.
2. Right column, opened by a 2px ink rule: "How often" with a two-part switch, **Monthly** selected and **One time**. The selected half is ink with white text. Then the impact ladder ($25, $50, $100 a month; $50, $100, $250 one time), then "Other amount", then wallet buttons from the processor, then the filled button, whose label always states the gift: "Give $50 monthly".
3. Fine print under the button: "Renews each month until you cancel. Questions: donations@efaa.org or 303-951-7675. EFAA is a 501(c)3, Tax ID 84-0454115."
4. Below the form, plain rows for the other ways to give that EFAA lists: mail a check, stock, IRA, donor advised funds, employer matching, legacy giving, donate a car.

Match line: "Your gift doubled through December 31st." comes from a CMS field with an end date and disappears when the date passes or the field is empty. It is inline text. It is never a modal, a banner or a countdown. **Confirm with EFAA that a 2026 match exists before it ships**, because their match page currently describes last year's as met.

Tax credit line: "Gifts of $100 or more earn a 25% Colorado income tax credit. In 2027 the minimum rises to $500." Link to the HCTC page. That page says donors must tell EFAA they intend to claim the credit, so the form has an unchecked box: "I want to claim the Colorado Homeless Contribution Tax Credit". Monthly is the default because EFAA's own monthly page asks for it; the choice stays explicit, visible and stated on the button. The fee-cover option stays unchecked.

### Food bank hours and location card

Not a card with a border. A block opened by a 2px ink rule: h2 "Food bank hours", then a five-row table, Monday to Friday, in tabular figures, hairlines between rows. Today's row has the sky fill and "Today" in blue 650. Beside it: "1575 Yarmouth Ave, Boulder, CO 80304. 16th & Yarmouth in North Boulder, on the SKIP and 204 bus lines." and the phone number. Then the page's one filled button, "Make a reservation", and one line: "Reservations are not required but are highly encouraged." What to bring is a plain list: picture ID, and a current lease or a utility bill from the last 3 months. No embedded map. Link the address to a maps URL.

### Blog list and post

List: h1 "Blog". Each row is a 3:2 photo at 4 columns and, at 7 columns, the title in League Gothic 46px, the date in 15px ink-2 tabular, and one sentence. Hairlines between rows. The whole row is one link; the title is underlined on hover. Posts without a real photo run as text-only rows. No categories as chips. Pagination is "Older posts" and "Newer posts" as text links.

Post: h1 in `--fs-h1` at 9 columns, date under it, then the lead photo at 9 columns with its caption, then body at 34em in 18px/1.55. Pull quotes are League Gothic 46px between two hairlines with the speaker's name in 650. Bilingual posts get an in-page link at the top, "Ver información en español más abajo", and a `lang="es"` section with its own h2. The post ends with a 2px rule, a link to the next story, and one line: "EFAA relies on generous supporters like you. Donate".

### Volunteer

Lead photo from the food bank volunteer set with a statement h1. Opportunities are rows, not cards: the role in League Gothic 46px, then when, where and what is required in 17px. One filled button, "Apply to volunteer". "Volunteer login" for current volunteers is a text link in the page and the footer.

### Footer with newsletter signup

Opened by a 2px ink rule on white. Four columns at 1440: (1) roundel, address, phone, info@efaa.org, Tax ID #84-0454115; (2) appointment hours table; (3) food bank hours table; (4) "Sign up to stay in touch with EFAA" with an email field and an **outline** "Sign up" button that posts to EFAA's Mailchimp list. One field, a visible label, no popup. On help pages the signup is left out. Below: plain links in one line (Employment, Resources, Disclosures & Privacy Policy, Contact us, Volunteer login) and the closure note "EFAA is closed the first Wednesday of every month." The Elf Day preview note sits under that. Partner logos run as a static alphabetical text list on the About page, not as a logo wall or marquee.

## 9. Wireframes

### Home, 1440

```
+------------------------------------------------------------------------------------------+
| Open today 9:30am–4:30pm. Food bank 12:00–7:00pm. 1575 Yarmouth Ave. 303-442-3042   English / Español |
+------------------------------------------------------------------------------------------+
| (efaa) Emergency Family            Food bank  Volunteer  About  Blog   [ Get help ] [#Donate#] |
|        Assistance Association                                                             |
+==========================================================================================+
|                                   |  ▬▬▬▬ (gold)                                          |
|                                   |  “Now, I can                                          |
|   PHOTO: Telma and her two        |    sleep at night.”                    152px          |
|   children, 43% wide, 520 tall,   |                                                       |
|   bleeds to the left edge         |  Telma, who moved into EFAA housing with her two children |
|                                   |  For the first time in a long time, she had her own   |
|                                   |  place to call home. Read Telma’s story               |
+-----------------------------------+                                                       |
| Telma with her two children. Photo: EFAA.                                                 |
+------------------------------------------------------------------------------------------+
| I need help                  | I want to give               | I want to volunteer         |
| ‾‾‾‾‾‾‾‾‾‾‾ (gold)           | ‾‾‾‾‾‾‾‾‾‾‾‾‾‾               | ‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾         |
| Food, help with rent and     | EFAA relies on generous      | Volunteer with us. See the  |
| bills, and family housing…   | supporters like you…         | opportunities…              |
+==========================================================================================+   <- 900px
| Help families every month,        | ───────────────────────────────────────────────────── |
| all year long.            76px    | How often   [■ Monthly ■|  One time  ]                |
| Change doesn’t happen overnight…  | Your gift                                             |
| ▌Your gift doubled through Dec 31 |   $25 /mo   $300 a year… tax credit: $75              |
| ▌$100 or more earns a 25% credit  | ▌ $50 /mo   Recommended. $600 a year… $150   (sky)    |
|                                   |   $100 /mo  $1,200 a year… $300                       |
| PHOTO: Johanna and Ricardo 3:2    | Other amount [ $      ]                               |
| caption with her quote            | [############ Give $50 monthly ############]          |
|                                   | Renews each month until you cancel…                   |
+------------------------------------------------------------------------------------------+
| Food bank hours (table, today in sky) | 1575 Yarmouth Ave… SKIP and 204 bus lines         |
+------------------------------------------------------------------------------------------+
| From the blog: 3 rows, photo + title + date                                               |
+==========================================================================================+
| footer: address | appointment hours | food bank hours | Sign up to stay in touch [Sign up] |
+------------------------------------------------------------------------------------------+
```

### Home, 390

```
+--------------------------------------+
| Get help 303-442-3042  English/Español|
+--------------------------------------+
| (efaa) Emergency Family  [#Donate#] Menu |
+======================================+
| PHOTO: Telma, full bleed, 330 tall   |
+--------------------------------------+
| Telma with her two children. Photo…  |
| ▬▬▬                                  |
| “Now, I can sleep            72px    |
|   at night.”                         |
| Telma, who moved into EFAA housing…  |
| For the first time in a long time…   |
| Read Telma’s story                   |
+--------------------------------------+   <- 844px
| I need help                          |
| Food, help with rent and bills…      |
+--------------------------------------+
| I want to give                       |
+--------------------------------------+
| I want to volunteer                  |
+======================================+
| Help families every month,           |
| all year long.               52px    |
| ▌Your gift doubled… ▌25% credit…     |
| PHOTO: Johanna and Ricardo + caption |
| How often [■ Monthly ■| One time ]   |
|   $25 /mo  …                         |
| ▌ $50 /mo  Recommended …             |
|   $100 /mo …                         |
| Other amount [ $ ]                   |
| [####### Give $50 monthly #######]   |
+--------------------------------------+
| Food bank hours · address            |
| From the blog                        |
| footer, one column                   |
+--------------------------------------+
```

### Get help, food bank, 1440

```
| strip · header (Donate is outline here)                                                   |
+==========================================================================================+
| PHOTO: mother and son at the     |  ▬▬▬▬                                                  |
| food bank shelves, 43%           |  Food bank                                96px         |
|                                  |  People living in the City of Boulder and Mountain     |
|                                  |  Communities of Boulder County with access to a        |
|                                  |  kitchen may qualify to receive food from our food bank.|
| Shopping at EFAA’s food bank…    |                                                        |
+------------------------------------------------------------------------------------------+
| ════ Food bank hours                 | 1575 Yarmouth Ave, Boulder, CO 80304               |
| Monday      12:00 – 4:30pm           | 16th & Yarmouth, on the SKIP and 204 bus lines     |
| Tuesday     12:00 – 4:30pm           | 303-442-3042                                       |
| Wednesday   12:00 – 4:30pm           | [##### Make a reservation #####]                   |
| Thursday    12:00 – 7:00pm  Today    | Reservations are not required but are highly       |
| Friday      12:00 – 4:30pm           | encouraged.                                        |
+------------------------------------------------------------------------------------------+
| What to bring: picture ID · a current lease or a utility bill from the last 3 months      |
| All households can shop in the food bank twice per month.                                 |
+------------------------------------------------------------------------------------------+
| Other food programs: Pet Pantry (fourth Thursday, 3:00–5:00pm) · Other resources          |
| More help: Appointments · Financial assistance · Family housing · Economic empowerment    |
| footer without the newsletter signup                                                      |
```

### Get help, food bank, 390

```
| Get help 303-442-3042  English/Español |
| (efaa) …            [ Donate ]  Menu   |   <- outline
| PHOTO full bleed 330 · caption         |
| ▬▬▬  Food bank                 56px    |
| People living in the City of Boulder…  |
| ════ Food bank hours                   |
| Mon 12:00–4:30 … Thu 12:00–7:00 Today  |
| 1575 Yarmouth Ave · SKIP and 204       |
| [##### Make a reservation #####]       |   <- inside the first two screens
| What to bring · twice per month        |
| Pet Pantry · More help · footer        |
```

### Donate, 1440

```
| strip · header (no Donate button on this page)                                            |
+==========================================================================================+
| ▬▬▬▬                               | ───────────────────────────────────────────────────── |
| Help families every month,         | How often   [■ Monthly ■|  One time  ]                |
| all year long.             96px    | Your gift                                             |
| Change doesn’t happen overnight…   |   $25 /mo   …                                         |
| ▌Your gift doubled through Dec 31  | ▌ $50 /mo   Recommended …                             |
| ▌$100+ earns a 25% Colorado credit.|   $100 /mo  …                                         |
|   In 2027 the minimum rises to $500| Other amount [ $ ]                                    |
| PHOTO: Johanna and Ricardo with    | [ ] I want to claim the Colorado tax credit           |
| their children, 3:2                | [Apple Pay] [Google Pay] [PayPal]   (processor)       |
| “Coming to EFAA was a total 360,”  | [############ Give $50 monthly ############]          |
| said Johanna.                      | Renews each month until you cancel…                   |
+------------------------------------------------------------------------------------------+
| Other ways to give (rows): Mail a check · Stock · IRA · Donor advised funds ·             |
| Employer matching · Legacy giving · Donate a car · Donate food and goods                  |
| Donation questions (EFAA’s F.A.Q. as plain headings and answers) · footer                 |
```

### Donate, 390

```
| strip · header without Donate          |
| ▬▬▬  Help families every month,        |
|      all year long.            56px    |
| ▌Your gift doubled… ▌25% credit…       |
| How often [■ Monthly ■| One time ]     |   <- form before the photo on phones
|   $25 /mo … ▌$50 /mo Recommended … $100|
| Other amount [ $ ]  [ ] tax credit     |
| [wallets]                              |
| [####### Give $50 monthly #######]     |
| Renews each month until you cancel…    |
| PHOTO: Johanna and Ricardo + caption   |
| Other ways to give · questions · footer|
```

### Blog post, 1440

```
| strip · header                                                                            |
+==========================================================================================+
|        ▬▬▬▬                                                                               |
|        Damage can’t dampen resolve for a better life                  96px, 9 columns     |
|        November 22, 2019                                                                  |
|        PHOTO: Telma with her two children, 9 columns, 3:2                                 |
|        Telma with her two children. Photo: EFAA.                                          |
|        Inside Telma’s home there isn’t much furniture…                18px, 34em          |
|        ─────────────────────────────────────                                              |
|        “The speed that EFAA responded to everything was amazing.”     46px                |
|        Telma                                                                              |
|        ─────────────────────────────────────                                              |
|        …body…                                                                             |
|        ═════════════════════════════════════                                              |
|        Next story: Johanna and Ricardo: Starting a New Life                               |
|        EFAA relies on generous supporters like you. Donate                                |
| footer                                                                                    |
```

### Blog post, 390

```
| strip · header                         |
| ▬▬▬  Damage can’t dampen resolve       |
|      for a better life         56px    |
| November 22, 2019                      |
| PHOTO full bleed · caption             |
| body 17px                              |
| ── “The speed that EFAA responded…” ── |
| body · ══ Next story · Donate · footer |
```

### /es/, 1440

```
| Abierto hoy 9:30am–4:30pm. Banco de Comida 12:00–7:00pm. 1575 Yarmouth Ave.   English / Español |
| (efaa) Emergency Family      Banco de Comida  Ser Voluntario  Acerca de EFAA  [Recibir Ayuda] [#Donar#] |
+==========================================================================================+
| PHOTO: Telma and her two         |  ▬▬▬▬                                                  |
| children                         |  Cambiando vidas una familia a la vez         96px     |
|                                  |  Juntos, podemos lograr que nuestra comunidad sea un   |
|                                  |  lugar donde todos puedan prosperar.                   |
| Telma con sus dos hijos. Foto: EFAA.  (caption needs EFAA’s translation)                  |
+------------------------------------------------------------------------------------------+
| Recibir Ayuda              | Donar                        | Ser Voluntario                |
| Fijar una cita…            | Donar comida, apoyar a nuestro banco de comida…              |
+==========================================================================================+
| Banco de Comida: horario (table) · Citas y horario de atención · footer in Spanish        |
```

### /es/, 390

```
| Recibir Ayuda 303-442-3042  English/Español |
| (efaa) …               [#Donar#]  Menú |
| PHOTO full bleed · caption             |
| ▬▬▬  Cambiando vidas una               |
|      familia a la vez          56px    |
| Juntos, podemos lograr que…            |
| Recibir Ayuda / Donar / Ser Voluntario |
| Banco de Comida: horario · footer      |
```

Spanish rules:

- `/es/` pages use only Spanish that EFAA has published (`/inicio/`, `/recibir-ayuda/…`, `/donar/`). Nothing is machine translated. Where EFAA has no Spanish, the block is left out and listed in `HANDOFF.md` as "needs translation".
- Telma's quote has no published Spanish version. The `/es/` home therefore leads with her photo and EFAA's own Spanish line, "Cambiando vidas una familia a la vez", at `--fs-h1`. When EFAA supplies a translated quote, it takes the `--fs-lead` slot.
- The language link goes to the same page in the other language, not to the other home page. Set `lang="es"` on `<html>` and `hreflang` on both links.
- Spanish runs about 20% longer. Door headings may wrap to two lines; the nav wraps to the menu at 1100px on `/es/`.
- Two things to fix in the build and report to EFAA: the Spanish food bank page prints the phone number as 303.442.3024 where every other page says 303-442-3042, and the Spanish home page shows older impact figures than the English one.

## 10. Motion

Functional only.

- Hover and focus: colour and underline changes over 120ms.
- The chosen amount row changes fill and bar at once. The button label updates with the amount.
- The mobile menu opens and closes with no slide.
- No scroll-triggered animation, no reveal on scroll, no parallax, no carousel, no counter that counts up, no marquee, no autoplay video, no cursor effects.
- `prefers-reduced-motion: reduce` sets the one transition to 0ms.

## 11. Accessibility and speed

- WCAG 2.2 AA throughout, and AAA contrast for all body text (section 3).
- One h1 per page. The doors are a `nav` with a label. The ladder is a `fieldset` with a `legend`, real radio inputs and visible labels.
- Focus ring: 3px blue, 3px offset, on every interactive element.
- Targets are at least 48px tall, including each ladder row and the language links.
- Colour is never the only signal: the chosen row also has the bar and the checked radio, "Today" is a word, links are underlined.
- Text reflows at 200% zoom and at 320px wide with no horizontal scroll. Check the lead quote at 320.
- Mobile Lighthouse 95 or better. Two font files preloaded (39 KB together), no third-party scripts, no cookie banner because nothing sets a cookie, one eager image. The donation processor loads only on the donate page.

## 12. Science-led check, as designed

| Rule | Where it is met |
| --- | --- |
| Lead with real people and genuine smiles (#1) | Telma and her children are the first thing on the home page at both widths |
| Identifiable person over statistics | One named family leads. The four site-wide figures are a sentence lower down |
| Words and picture say the same thing (#17) | The headline is the words of the person in the photo. No type on faces |
| Statement headlines (#13) | Every h1 and door is a statement |
| Name the concrete impact of one gift (#2) | The slot exists in every ladder row. **Deferred** until EFAA supplies per-dollar figures |
| Precise numbers (#5) | $2,947,864 and 7,581 are quoted exactly; credit amounts are exact |
| Recommend a mid-level gift (#14) | $50 pre-selected and labelled |
| Honest renewal (#16) | Monthly is stated on the switch, on the button and in the line under it |
| Matching and real deadlines | Match line with an end date; the 2027 change to the tax credit minimum. Both are EFAA's facts. No countdown |
| True social proof (#6) | Real quotes from named participants, with the hard parts of the story left in |
| Three related claims (#8) | The three doors; food, housing and financial assistance |
| One primary CTA per view | Section 6 |
| Help-first doors | "I need help" is first, and the hours are in the top strip |
| "Gift" in copy, "Donate" on the button (#3) | Section 6 |
| Rounded buttons and frames (#9) | Buttons 6px. Photo frames stay square: recorded as a deliberate exception |
| Say who it is for (#15) | The food bank page opens with EFAA's eligibility sentence |

## 13. AI-slop audit

Against BUILD_STANDARD's banned patterns:

| Pattern | Result |
| --- | --- |
| Purple, blue or indigo gradients, glowing blobs | Pass. No gradients. The blue is flat and is only the button |
| Glassmorphism | Pass. No blur, no translucency |
| Centred hero, three icon cards, CTA band | Pass. Asymmetric photo and quote; doors are text columns with no icons; no CTA band |
| Emoji or checkmark bullets | Pass |
| Inter or system fonts with no point of view | Pass. League Gothic and Libre Franklin, chosen for 1918 |
| Sparkles, stars, orbs | Pass |
| Stock marketing copy | Pass. Every line is EFAA's |
| Uniform rounded cards with soft shadows | Pass. No cards, no shadows |
| Fake testimonials or stats, abstract 3D | Pass. Nothing invented; open items are flagged |
| Animation unrelated to the organisation | Pass. No animation |

Against the 16 items of the v3 slop list: all pass. The item-by-item table is in [`art-direction/concepts/README.md`](art-direction/concepts/README.md). Three things the builder must hold, because they are where this design could slide:

1. The doors must stay text. The moment they get a border and a fill they are a card grid.
2. The donate block must keep the photo and the form the same height at 1440, or the left column goes dead under the form.
3. League Gothic must stay sentence case and above 40px. In capitals, or small, it turns into a generic poster face.

## 14. How this differs from Day 1, Day 2 and SafeHouse v1 to v4

| | Day 1 WeeCycle | Day 2 Westside CARES | SafeHouse v1 | SafeHouse v2 | SafeHouse v3 | SafeHouse v4 | **EFAA** |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Idea | Gear handed family to family | Neighbours and the hours the door is open | A quiet house | Bold bands | The house as a container | Five dark posters | A family is the front-page story |
| Ground | Light, playful | Stucco cream | Warm paper | White with purple bands | Dark plum | Dark | Plain white, no bands |
| Colour | Plum ink, orange | Crimson and green | Aubergine and plum | Purple | Plum, lilac, amber | Dark with one accent | Blue-black, one blue, logo gold |
| Display type | Bricolage Grotesque | Newsreader | Literata | Open Sans bold | Lexend | Various, on dark | League Gothic, condensed |
| Text type | Atkinson Hyperlegible | Public Sans | Hanken Grotesk | Open Sans | Lexend | Various | Libre Franklin |
| First view | Photos of families and gear | Portraits of neighbours | A sentence and a number | Headline on a band | A list inside a triangle | Type on dark | A named family's photo and her quote |
| Signature | Hand-drawn underline | Mountain gradient band | One number | Colour bands | Roof triangle | Dark ground | Square captioned photos, hairline rules, a gold rule |
| Radius | Rounded | Soft | Soft | Mixed | Pills | Mixed | 0 on everything but 6px controls |

What it shares with Day 1, on purpose: real photographs of real people lead, which is what Haydn asked to keep.

## 15. Notes for the builder

- Start from `concepts/concept-a.html`. It is the first view, the doors and the donate block at both widths, using these tokens.
- Before building the donate page, ask EFAA: is there a 2026 year-end match and what is its end date; three per-dollar impact figures; consent for Telma's and Johanna's stories; a vector logo; photographer credits.
- The before captures show a cookie consent modal, a "welcome bar", a McGuckin's popup and an accessibility overlay widget. None of them come across. Closure notices go in the top strip. The McGuckin's round-up becomes a blog row.
- Keep `noindex` on every demo host, and add no analytics.
