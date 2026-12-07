# Design review

## Round 4

The manager's round 4 review (on deploy `dpl_8kc4SfMBCuETknmV6Qji4UKAjZUC`) verified every round 3 fix and found 0 blockers, 1 major, and 6 minors. All are fixed in commit `2eb67e4`, deploy `dpl_ALqY7tpGYz3YqoP2AhU3md2q8UAV`.

| # | Finding | Fix | Check it |
| --- | --- | --- | --- |
| Major 1 | On 6 pages the "Keep going." row had one card stretched across the container (1344 by 1149px at 1440). | Each of the 6 pages now has three targets: /volunteer-position-descriptions, /previous-impact-report, /faqs, /harvest-fall-fest, /events-calendar, and /lead-handbook. The row also keeps at least 3 columns, so a short row can never stretch. The sweep now loads all lazy media and fails on any card over 700px wide that is not `.wide`, at 768 and up. It runs over every built page plus all 67 sitemap URLs (70 URLs) at 320, 390, 768, 1440, and 1920. | [/faqs](https://lyg.elf.rolln.ai/faqs), [/harvest-fall-fest](https://lyg.elf.rolln.ai/harvest-fall-fest) at 1440 |
| Minor 1 | /lead printed raw Google Forms URLs. | Named links: New student registration, New student guardian form, Student reference form, Returning student registration, Returning student guardian form, and Student reference form. The sweep fails on any link whose text is a raw URL; it found and fixed two more, in /s/stories/horticultural-therapy and /s/stories/what-is-an-oxymel. | [/lead](https://lyg.elf.rolln.ai/lead) |
| Minor 2 | "Click here" button on /internship. | "Read what our interns are saying". /lead's "Click here to Flower Bomb" is now "Flower Bomb". The sweep fails on "click here" link text. | [/internship](https://lyg.elf.rolln.ai/internship) |
| Minor 3 | Two /the-farm cards repeated grid photos. | The card photo dedupe set now includes every photo in the page body, as well as the head photo and earlier cards. | [/the-farm](https://lyg.elf.rolln.ai/the-farm) |
| Minor 4 | One lone tile ended "Around the farm in photos". | "The Omelette" and "The Chickens" share one tile ("The Omelette and the chickens", the run photo), so the grid is 15 photos, 5 rows of 3. On phones (2 across), an odd last tile spans the row. | [/the-farm](https://lyg.elf.rolln.ai/the-farm) at 1440 |
| Minor 5 | No-JS Gives content after Dec 8. | Unchanged in HANDOFF.md and the PR: a redeploy on or after Dec 9, 2026 (Mountain Time) removes it for everyone. Nothing is scheduled. | HANDOFF.md |
| Minor 6 | The phone H1 case depended on word length. | One rule: at 600px and narrower, every display H1 is mixed case at weight 700, sized from its widest word in that case. Wider screens keep 900 caps. The 30px floor and the H1-over-H2 check still pass, with 0 word breaks at all five widths. | [/internship](https://lyg.elf.rolln.ai/internship) at 320 |

Also fixed on /faqs: "FAQs for the The Bloom'n Hearts Project" and an email address with spaces (see content-edits.md).

H1 size in px (and the largest visible H2), local build:

| Page | 320 | 390 | 768 | 1440 |
| --- | --- | --- | --- | --- |
| / | 38.9 (H2 max 33) | 48.4 (H2 max 42) | 52.0 (H2 max 45) | 66.6 (H2 max 57) |
| /internship | 40.3 (H2 max 26) | 50.1 (H2 max 26) | 72.0 (H2 max 36) | 69.6 (H2 max 36) |
| /donate | 43.3 (H2 max 26) | 53.8 (H2 max 26) | 72.0 (H2 max 36) | 72.0 (H2 max 36) |
| /the-farm | 61.7 (H2 max 26) | 72.0 (H2 max 26) | 72.0 (H2 max 36) | 72.0 (H2 max 36) |
| /s/stories/phytonutrients | 30.0 (H2 max 26) | 37.3 (H2 max 26) | 57.5 (H2 max 36) | 72.0 (H2 max 36) |
| /green-adventures | 34.8 (H2 max 26) | 44.0 (H2 max 26) | 44.0 (H2 max 36) | 44.0 (H2 max 36) |
| /plan-your-visit | 48.6 (H2 max 26) | 60.5 (H2 max 26) | 72.0 (H2 max 36) | 72.0 (H2 max 36) |
| /lead | 44.0 (H2 max 26) | 44.0 (H2 max 26) | 44.0 (H2 max 36) | 44.0 (H2 max 36) |

## Round 3

The manager's round 3 review (on deploy `dpl_9a46JDtu8i31rfJgwbHPh3Y52yNc`) found 1 blocker, 2 majors, and 6 minors. All are fixed in commit `a2f711b`, deploy `dpl_8kc4SfMBCuETknmV6Qji4UKAjZUC`.

| # | Finding | Fix | Check it |
| --- | --- | --- | --- |
| Blocker 1 | H1s shrank to 9 to 22px on phones (/internship 9.4px at 320). Two causes: the photo head's two-column factor applied on phones, where the head is one column, and tied last words counted as one long word. | Every display heading now sizes from the width of its longest word (or its tied last pair) in em, using measured Unbounded 900 glyph widths (`src/lib/fit.ts`, plus 3%). The column factor applies only above 820px. A tie is made only when the pair is no wider than the longest word, or still sets at 30px or more at 320. An H1 whose longest word would set under 31px at 320 (Phytonutrients, Horticultural, Sponsorships, Accessibility, Adventures in the name tag) switches to sentence case at weight 700 on phones, about 20% narrower, so no word breaks. Section H2s are capped at 36px (26px on phones), and home H2s at 86% of the home H1. `scripts/sweep.mjs` now fails on an H1 under 30px at 400px or narrower, or any visible H2 as large as the H1. | [/internship](https://lyg.elf.rolln.ai/internship) at 320 (32px) |
| Major 2 | /the-farm had a sentence as a heading ("This year, we have had nearly 100 volunteers ... FARM!!"). | Heading "Volunteers at the farm", then the paragraph "Nearly 100 volunteers, from five different organizations and on their own, have worked at the farm." No year added (LYG gives none). The same scan found three more, now paragraphs: /employment-opportunities, /lead ("Registration" heading, then the sentence), and /lead-handbook. The sweep fails on any H2 or H3 over 70 characters or ending in "!". | [/the-farm](https://lyg.elf.rolln.ai/the-farm), [/lead](https://lyg.elf.rolln.ai/lead) |
| Major 3 | Photo walls: /the-farm 27,967px with 40 photos in one column, /the-farm-garden 15,468px. | /the-farm: 12 volunteer photos in a 4:3 grid (3 across, 2 on phones) with a link to LYG's page for the rest, then "Around the farm in photos", LYG's 16 labeled farm photos as a captioned grid, and a link to /the-farm-garden. /the-farm-garden: each photo sits beside its section. Alt text and lazy loading kept; crops sit at 50% 35% so faces stay in frame. Now 6,087px and 8,193px at 1440. The tallest page is /community-programs at 9,733px; none is over 12,000, and the sweep flags any that is. | [/the-farm](https://lyg.elf.rolln.ai/the-farm), [/the-farm-garden](https://lyg.elf.rolln.ai/the-farm-garden) at 1440 |
| Minor 1 | Empty right 40% at 1440 on four opening pages. | Photo and text side by side on /volunteer-opportunities, /programs-1, /buy-lyg-produce, and /plan-your-visit. On /plan-your-visit, Tours & Trips and Community Programs sit side by side. One column on phones. | [/plan-your-visit](https://lyg.elf.rolln.ai/plan-your-visit) at 1440 |
| Minor 2 | Phone series bar. | At 640px and under: "Volunteer preview. Official site →", one line at 320, with the link to lovelandyouthgardeners.org. Checked in interactions. | [/](https://lyg.elf.rolln.ai/) at 320 |
| Minor 3 | No gap before the strip arrow. | A non-breaking space before the arrow. | [/](https://lyg.elf.rolln.ai/) at 390 |
| Minor 4 | A "Keep going" card repeated the page's head photo (/internship). | A card skips any photo already used by the page head or an earlier card and takes the target's next photo, else the brand tile. | [/internship](https://lyg.elf.rolln.ai/internship) |
| Minor 5 | No-JS Gives note. | HANDOFF.md and the PR now say plainly: a redeploy on or after Dec 9, 2026 (Mountain Time) removes the Gives content for everyone. Nothing is scheduled. | HANDOFF.md |
| Minor 6 | Farm stand line after the season. | "Questions about 2027? Email the Farm Programs Manager at fpm@lovelandyouthgardeners.org." While a season runs, the old line returns. | [/buy-lyg-produce](https://lyg.elf.rolln.ai/buy-lyg-produce) |

H1 size in px (and the largest visible H2) on the pages the review measured, from the local build:

| Page | 320 | 390 | 768 | 1440 |
| --- | --- | --- | --- | --- |
| / | 38.9 (H2 max 33) | 48.4 (H2 max 42) | 52.0 (H2 max 45) | 66.6 (H2 max 57) |
| /internship | 32.1 (H2 max 26) | 40.0 (H2 max 26) | 72.0 (H2 max 36) | 69.6 (H2 max 36) |
| /donate | 34.0 (H2 max 26) | 42.2 (H2 max 26) | 72.0 (H2 max 36) | 72.0 (H2 max 36) |
| /cultivating-community | 31.5 (H2 max 26) | 39.1 (H2 max 26) | 72.0 (H2 max 36) | 68.2 (H2 max 36) |
| /farm-work-days | 33.1 (H2 max 26) | 41.1 (H2 max 26) | 72.0 (H2 max 36) | 71.7 (H2 max 36) |
| /garden-and-art-tour | 39.2 (H2 max 26) | 48.7 (H2 max 26) | 72.0 (H2 max 36) | 72.0 (H2 max 36) |
| /get-involved | 41.4 (H2 max 26) | 51.5 (H2 max 26) | 72.0 (H2 max 36) | 72.0 (H2 max 36) |
| /s/shop | 35.8 (H2 max 26) | 44.5 (H2 max 26) | 87.8 (H2 max 36) | 92.0 (H2 max 36) |
| /the-farm | 50.4 (H2 max 26) | 62.7 (H2 max 26) | 72.0 (H2 max 36) | 72.0 (H2 max 36) |
| /my-little-and-me | 64.0 (H2 max 26) | 72.0 (H2 max 26) | 72.0 (H2 max 36) | 72.0 (H2 max 36) |
| /s/stories/phytonutrients | 30.0 (H2 max 26) | 37.3 (H2 max 26) | 57.5 (H2 max 36) | 72.0 (H2 max 36) |
| /green-adventures | 34.8 (H2 max 26) | 44.0 (H2 max 26) | 44.0 (H2 max 36) | 44.0 (H2 max 36) |
| /sponsorship-opportunities | 33.3 (H2 max 26) | 41.3 (H2 max 26) | 67.3 (H2 max 36) | 59.4 (H2 max 36) |
| /buy-lyg-produce | 50.3 (H2 max 26) | 65.1 (H2 max 26) | 72.0 (H2 max 36) | 72.0 (H2 max 36) |

## Round 2

The manager's round 2 review (on deploy `dpl_FH1pVvf2eyJZU7XXQpT96hC2U34V`) found 21 of 22 round 1 fixes holding, and 1 blocker, 3 majors, and 10 minors. All are fixed in commit `8caf28c`, deploy `dpl_9a46JDtu8i31rfJgwbHPh3Y52yNc`.

| # | Finding | Fix | Check it |
| --- | --- | --- | --- |
| Blocker 1 | Card and calendar titles broke inside words ("CAMP REGISTRA/TION", "HORTICULTURAL THER/APY"), because the tie of the last two words was wider than the card. | Card titles size to the card with a container query: each title carries the em width of its longest word (`src/lib/fit.ts`, measured in Chrome for Unbounded 900 caps), so that word always fits. The last two words are tied only when the pair is at most 1.4 times the longest word, and the size then counts the pair. Card titles use `overflow-wrap: normal; word-break: normal; hyphens: manual`. Display headings tie only when the pair is at most 1.7 times the longest word. The sweep now fails when any word's text covers two lines, on every page at 320, 390, 768, 1440, and 1920. | [/](https://lyg.elf.rolln.ai/), [/s/stories](https://lyg.elf.rolln.ai/s/stories), [/events](https://lyg.elf.rolln.ai/events) |
| Major 2 | The five new openings repeated the scraped body two or three times. | Each body keeps only what its opening does not cover (listed in [content-edits.md](content-edits.md)). The sidebars on these pages are gone. "Keep going." links only pages the opening and body do not already link. | [/programs-1](https://lyg.elf.rolln.ai/programs-1), [/events](https://lyg.elf.rolln.ai/events), [/volunteer-opportunities](https://lyg.elf.rolln.ai/volunteer-opportunities), [/plan-your-visit](https://lyg.elf.rolln.ai/plan-your-visit), [/buy-lyg-produce](https://lyg.elf.rolln.ai/buy-lyg-produce) |
| Major 3 | The Plan your visit H1 was 14px at 320. | It sizes to the full width with a 40px floor: 54px at 320 and 68px at 390. | [/plan-your-visit](https://lyg.elf.rolln.ai/plan-your-visit) at 320 |
| Major 4 | The Farm stand board showed the finished 2026 season as current. | `site.json` holds the season end (Aug 12, 2026). After it the board reads "Last season, 2026", says "The 2026 market ran June 2 to August 11. 2027 dates are coming.", and labels the market day as last season's. Checked in interactions. | [/buy-lyg-produce](https://lyg.elf.rolln.ai/buy-lyg-produce) |
| Minor 1 | H1 and H2 echoes on /the-farm, /plan-your-visit, /internship, and /volunteer-position-descriptions. | `dedupe-heads.mjs` now matches near-matches (ignores "LYG", reads "&" as "and", and "position descriptions" as "roles"). It removed 4 more headings, including "LYG Events Calendar"; the headings below moved up one level. | [/the-farm](https://lyg.elf.rolln.ai/the-farm) |
| Minor 2 | The /internship photo repeated. | /internship now has a photo head, and the body copy of that photo is removed. | [/internship](https://lyg.elf.rolln.ai/internship) |
| Minor 3 | Story photos left an empty band; the Garden Tour poster had a white mat. | The `<picture>` in each card is a full-height block, so photos cover the slot. Plans, drawings, and posters show whole on a sprout-green ground. | [/s/stories](https://lyg.elf.rolln.ai/s/stories) |
| Minor 4 | Top bar links under 44px at 390. | Series bar links have 44px tap areas, and the phone Gives strip is one 44px link. Checked in interactions at 320 and 390. | [/](https://lyg.elf.rolln.ai/) at 390 |
| Minor 5 | The phone header stack was tall at 320. | One line per bar: "Preview of LYG's site. About" and "Gives Day, Dec 8: first month matched →". | [/](https://lyg.elf.rolln.ai/) at 320 |
| Minor 6 | The shop's last card sat alone. | Donation is a full-width row with a magenta "Give on Square" band. | [/s/shop](https://lyg.elf.rolln.ai/s/shop) |
| Minor 7 | The impact report was a narrow text dump. | A harvest photo from LYG's photos, then two columns: Highlights and Harvest, then Programs, Events, and Volunteers and sponsors. Numbers stay in sentences. | [/impact-report](https://lyg.elf.rolln.ai/impact-report) |
| Minor 8 | Step 1 repeated the address. | "Allow extra time: Construction is underway nearby." | [/plan-your-visit](https://lyg.elf.rolln.ai/plan-your-visit) |
| Minor 9 | The 15 MB 2022 report PDF. | Compressed to 2.3 MB (9 pages, text kept), and the link label says so. The 15 MB copy remains in this branch's history from earlier commits. | [/previous-impact-report](https://lyg.elf.rolln.ai/previous-impact-report) |
| Minor 10 | Visitors without JavaScript still see Gives Day content after Dec 8. | Documented in HANDOFF.md: every Gives element is also gated at build time, so any rebuild on or after Dec 9 drops it for everyone. No rebuild is scheduled. | HANDOFF.md |

## Round 1

The manager ran an AI-slop and design review on the first full preview (deploy `dpl_DTYSewpHxJnN2wewigHsHeXyEgxx`). The fixes went out in commit `14879cf`, deploy `dpl_FH1pVvf2eyJZU7XXQpT96hC2U34V`, at https://lyg.elf.rolln.ai/. Round 2 is next.

### Blockers

| # | Finding | Fix | Check it |
| --- | --- | --- | --- |
| 1 | The home "What happens here" stat strip was a KPI strip in other clothes. | Deleted. One fact moved into the motto aside as a sentence ("More than 2,000 young people have grown with LYG since the first seeds went in, in May 1996."), with a link to the 2025 impact report. | [/](https://lyg.elf.rolln.ai/#motto-h) |
| 2 | Colorado Gives Day text would outlive Dec 8 on the home calendar, the giving sentence, and the donate page. | Every Gives element carries `data-until`. The home festival card carries `data-from` and is built hidden. `/js/site.js` removes the first and shows the second after Dec 8 (Mountain Time). Builds after Dec 8 leave them out. New interaction checks fix the clock at Dec 10 and find no "Colorado Gives Day" text on /, /donate, or /events, and the festival card in place. | [interactions.txt](interactions.txt) |
| 3 | Raw scraped markdown on /plan-your-visit, /events, /volunteer-position-descriptions, /repair-to-grow, the oxymel story, /community-programs ("DATES -"), and /history ("DevelopmentTimeline"). | Cleaned and logged in [content-edits.md](content-edits.md). `scripts/copy-check.mjs` now fails on `](`, a line that is only `[` or `]`, `**`, `__`, or a line starting with `# `, in LYG's text too. It caught one more (`**Thos**e`), now fixed. | `node scripts/copy-check.mjs` |

### Major

| # | Finding | Fix |
| --- | --- | --- |
| 4 | Card rows mixed photo and no-photo cards. | Each card in a row now has the same media slot: an LYG photo (the card's own, the target page's head photo, or its first photo), or a brand tile (a small HELLO name tag on crew teal). Rows: /about-us, home archive, /s/stories, /events, /get-involved, /volunteer-opportunities, /the-farm, and every "Keep going" row. |
| 5 | Cards showed scraped SEO meta descriptions and "Go". | `src/data/cards.ts` gives each target a plain sentence from LYG's own page text and a specific call to action ("Read our history", "Meet the team", "See market days"). |
| 6 | Footer Volunteer and Donate did not match the header buttons. | A footer link rule was overriding `.btn`. It now skips buttons, so they match the header. |
| 7 | The page head photo repeated in the body. | Removed from the body on 13 pages (logged). |
| 8 | A first H2 repeated the H1, and the key pages opened the same way. | 21 repeated headings removed. Five pages get their own openings: Programs is a job board of pinned postings, Plan your visit is route steps beside LYG's parking map, Farm stand is a market-day chalkboard, Events is a dated list, and Volunteer is the crew sign-up sheet. |
| 9 | The home news row led with the memorial post. | Retitled "Farm notes from the archive." with the history, winter sowing, and oxymel stories. Story pages say "From the archive". |
| 10 | At 1920 the hero text sat at the screen edge. | Hero and photo-head copy align to the 1440 container while the color field bleeds. |
| 11 | /s/shop cards had mixed band heights and small h2 titles. | One card system: a fixed 40px band, Unbounded titles (the h2 cards now share the h3 card style), and equal heights in each row. |

### Minor

| # | Finding | Fix |
| --- | --- | --- |
| 12 | The hero caption covered the photo on phones. | Under 420px it sits below the photo. |
| 13 | Hand-drawn underlines collided with the next line. | Thinner and closer to the word, with more line height on marked headings. |
| 14 | The Chickens chip padding was uneven. | Even 10px padding and a 15px label. |
| 15 | Tap targets under 44px at 390. | Footer links, Get directions, "See where it leads", and the header name link are 44px tall. |
| 16 | The menu button said "Menu" when open. | It says "Close" when open (checked in interactions). Under 400px the label stays in the accessible name. |
| 17 | Retired programdirector@ links. | Removed from the two archived stories (the names stay). |
| 18 | Content photos had empty alt text. | 132 photos got alt text from [src/data/alts.tsv](../src/data/alts.tsv). Story cards use their story's first photo alt. |
| 19 | Name-tag heroes said "HELLO we are". | The tag says HELLO and the program name alone. |
| 20 | The Grow panel's Work Days label. | Now "Everyone". |
| 21 | The Gives strip was long on phones. | Under 620px it reads "Colorado Gives Day, Dec 8: first month matched →". |
| 22 | No series top bar. | "Volunteer-built preview. Official site: lovelandyouthgardeners.org. About this preview", with a short phone version, linking to `#about-preview` in the footer, as on Days 1 to 6. |

### Also in this round

- Four pages were empty after the scrape (LYG builds them with Square widgets). /impact-report now carries LYG's 2025 report as text from LYG's own PDF, /previous-impact-report links the 2022 and 2021 PDFs (self-hosted), /deanna-dow carries the award text from LYG's About page, and the empty /joanna-rago-innovation-award takes one 301 to /history.
- The layout sweep now also flags one-word orphans on display headings, card titles, and ledes. Headings and card titles tie their last two words when the pair fits.
- The empty .roster CSS is gone.

## Builder's own pass before review

- All six job panels showed at once because `.job-panel { display: grid }` beat the `hidden` attribute. Fixed with `[hidden] { display: none !important }`, and the interaction test now checks the computed display.
- "CHICKENS" broke onto two lines in the six-tile row. The tile title size now fits it at 320 and 1440.
- LYG's horticultural therapy story used a cartoon from another artist, and the phytonutrients story used an iStock photo. Both images are removed from the site.
- Inline `--cols` on card grids beat the phone breakpoints. Grids now cap columns through `--c`.

## Round 6: a calmer home page

Haydn found the home hero busy, then found the "Pick a farm job" band did nothing visible (its panel sat below the six job cards) and repeated those cards, and the "Where Sell leads" panel looked cramped.

- The hero carries one message: kicker, H1 with the swoosh under RUN, lede, and the crew photo with its caption. The "LYG CREW SINCE 1996" pennant and the kicker flag are gone, the copy centers vertically, and the hero is at most 700px tall (it was 780px).
- The "Pick a farm job" picker (name tag and six chips) is gone. The six job cards under "Every job leads somewhere." are the only picker. A card click shows its panel right under the row, moves focus to it, and scrolls only as far as needed. A deep link scrolls to its panel without a focus ring. The URL hash is unchanged, `/#job-sell` still opens Sell, and without JavaScript each card links to its own panel and all six panels show.
- The job panel drops its name tag and empty left column. "Where Grow leads" is a real heading with the job in marker, and the three paths sit side by side with who it is for, the title, the line, and the button at the bottom. Titles wrap balanced. Phones stack them with rules between.
- Known minor (d) is fixed: on phones the home H1 is mixed case at 700, like every other display H1.
- No copy was added. Removed: the pennant text, "Pick a farm job", "HELLO my job on the farm is" on the home page, and "See where it leads".
- The interaction test now covers the cards instead of the chips.

- In-between widths: the sweep now also runs at 821, 901, and 1024, which turned up overflows the earlier widths missed. Fixed: the /plan-your-visit H1 sizes to its column from 901px; feature-section H2s on /the-farm-garden size to their column, so "Vermicompost" and "Demonstration" never break; the newsletter band stacks below 1020px, so "Get the crew news." fits; section H2s scale down between 821 and 960px, so they stay below a long H1; and name-tag H1s (/green-adventures, /csa-shares) size to the tag's column above 820px.

Deploy `dpl_ARFKeDUYBLZfwwJk5PWabHVFsd9j`. Captures: `docs/captures/before/round6-home-{hero-1440,hero-390,jobs-1440}.png` and `docs/captures/after/round6-home-{hero,jobs}-{1440,390}.png`. Live checks: interactions 40 of 40; axe on all 62 pages at 390 and 1440, 124 runs with 0 violations; layout sweep over 70 URLs (every built page plus the 67 sitemap URLs) at 320, 390, 768, 821, 901, 1024, 1440, and 1920 with 0 findings.
