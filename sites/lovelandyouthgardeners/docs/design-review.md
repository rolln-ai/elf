# Design review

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
