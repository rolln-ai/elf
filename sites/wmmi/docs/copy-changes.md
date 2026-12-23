# Copy changes

Every place this site sets WMMI's words differently from wmmi.org, and why. Everything else is as the museum wrote it, typos included (they are listed in `HANDOFF.md`, "Suggested edits," for the museum to decide). `scripts/copy-check.mjs` and `scripts/check-words.mjs` compare every page with the crawl in `docs/crawl/`.

## Ranges set as "to"

The brief asks for no spaced hyphens or en dashes as ranges. Each range below now reads "to."

| On wmmi.org | Here | Where |
| --- | --- | --- |
| "open Monday – Saturday, 9am – 4pm" (Featured Exhibits) | "open Monday to Saturday, 9am to 4pm" | Featured Exhibits, and the hours line under the header on every page (`site.json`, `hours.regular`) |
| "$7 Child 4 - 12*" (Plan Your Visit; Hours, Tours & Location) and "$7 - Child 4–12" (Tickets) | "Child 4 to 12*", $7 | The admission table on Plan Your Visit, Hours, Tours & Location, and Tickets |
| "Al la carte mornings from 9 - 12p." (the Winter Break STEAM Camp event) | "Al la carte mornings from 9 to 12p." | STEAM Camps and the calendar ("Al la carte" is kept; see Suggested edits) |
| Holiday hours: "Thursday December 24th 9:00 am - 12:00 pm," "Wednesday December 30th 9:00 am - 3:00 pm," "Thursday December 31st 9:00 am - 4:00 pm" (home page) | "Thursday, December 24, 2026, 9:00 am to 12:00 pm" and the same for each row | Holiday Hours on Plan Your Visit and Hours, Tours & Location |
| Event times on the calendar, written "9:00 am12:00 pm" with no space or dash | "9:00 am to 12:00 pm" (and the same for every event) | The calendar, News & Events, and each program page |

Event dates are written in full ("Wednesday, January 13, 2027"), where the calendar writes "Wednesday, January 13" or "January 13th." The calendar on wmmi.org labels its January to December rows 2026, but their weekdays are 2027's (January 13 is a Wednesday in 2027, not in 2026), so the rows here say 2027. This is under Suggested edits too.

## Hyphens used as dashes

Spaced hyphens and double hyphens set as dashes became a colon or a comma.

| On wmmi.org | Here | Where |
| --- | --- | --- |
| "Farmhouse Tour - Reserve your space" (button) | "Farmhouse Tour: Reserve your space" | Plan Your Visit, Hours, Tours & Location, Tickets |
| "Apple Store - eMembership App" and "Google Store - eMembership App" | "Apple Store: eMembership App" and "Google Store: eMembership App" | Membership |
| "Free Children ages 3 and under - with paid Adult" | "Children ages 3 and under, with paid Adult" (Free) | The admission table |
| "KRDO - The Miners' Pumpkin Patch: Smashing Rocks and Gourds" | "KRDO: The Miners' Pumpkin Patch: Smashing Rocks and Gourds" | Media and Press |
| "Tribune - Mining museum names new executive director" | "Tribune: Mining museum names new executive director" | Media and Press |
| "FamilyDaysOut.com suggests you to come visit WMMI--and we couldn't agree more!" | "...come visit WMMI, and we couldn't agree more!" | Media and Press |
| "Come visit us--support Non-Profit Museums" | "Come visit us: support Non-Profit Museums" | Rock N' Gift Shop |
| "The Digital Library is another resource--Click on the Button Below" | "The Digital Library is another resource: Click on the Button Below" | Library |

The kept dashes, all in the museum's own sentences, are listed word for word as `dash:` lines in `docs/copy-check-ok.txt`: the Featured Exhibit's fluorescent display text (three sentences with em dashes), one Resources line, the membership note's "2 – ½" and "4 – ½," the Legacy Gifts beneficiary line, and "GEY1111– Physical Geology."

## Serial commas

Lists of three or more got a comma before "and" in the places below. The museum's own sentences elsewhere keep their commas as written.

| On wmmi.org | Here | Where |
| --- | --- | --- |
| "interactive exhibits, guided tours and educational experiences" | "guided tours, and educational experiences" | Home |
| "Hours, Tours, Admission rates and location for the Western Museum..." (meta description) | "Hours, Tours, Admission rates, and location..." | Hours, Tours & Location (search description) |
| "Unique crafts, jewelry, gems and collectibles" | "jewelry, gems, and collectibles" | Rock N' Gift Shop |
| "to learn more about Mining, Industry and Science" | "Mining, Industry, and Science" | Resources |

## Links

- The Resources page's doubled links (`http://https//www.cde.state.co.us/` and the others) point to the real `https://` addresses. The link words are the museum's.
- The Rock N' Gift Shop's "View Downloadable PDF" points to a file on a staff computer (`file:///C:/Users/... (a staff profile folder)`). It is left off.
- In-Reach Details' "HERE" downloads are not linked: the files weren't in the crawl to review.
- Every inquiry form, the volunteer interest form, the board application, the contact form, and the pumpkin patch survey link to the museum's live page on wmmi.org (`HANDOFF.md`, "What each form, embed, outside link, and booking item became").

## Words this site adds

Short labels the old site doesn't have (the skip link, Menu, the hours line, Map, "Before you arrive," Copy, and the 410 page's heading) are listed with reasons in `docs/labels-ok.txt`. Lines the crawl gives in another form (a heading set in sentence case, a date written out) are in `docs/words-ok.txt`, each with its reason.

## Photo descriptions

Most of the museum's photos have no description or only a page name ("Homeschool Days," "In- Reach"), so the descriptions here are new. Where the museum's own alt names an age ("Children testing buoyancy around a clear container."), the description here says what the photo shows instead. They say what the photo shows and never guess a person's age, gender, or role. The person in the flat cap in the lead photo is "a guide," as the brief asks. "it's large red flywheel" in the museum's Corliss engine alt is not used.

## Home page

To stay under about 450 visible words (`scripts/words.mjs`; 436 now), the home page shortens some sections to their first sentence: education, the Reynolds House, the campus, membership, volunteering, and the fluorescent display. Each full text is on its own page.

## Day 23 fix round

The design and security reviews (`docs/design-review.md`, `docs/security-review.md`) asked for these. Each keeps the museum's words; only the order, the breaks, or the format changes.

| On wmmi.org | Here | Why | Where |
| --- | --- | --- | --- |
| The phone written "719-488-0880" in page copy, the volunteer requirements, and the events stand-in line | "(719) 488-0880", filled from the one phone setting (`{phone}` in the copy) | S8: no copy can disagree with the setting. "(719) 488-0880" is how the museum's footer writes it. The bequest language on Legacy Gifts keeps its own words. | 12 places in `pages.json`, 1 in `involved.json`, and the events fallback |
| Tickets: "Children ages 3 and under, with paid Adult - Free" | "Children under 3 with paid adult", Free | D5: Tickets gets its own row text; the conflict with "3 and under" on the other pages stays in `HANDOFF.md`, "Suggested edits" | Tickets only |
| The Board page's 21-word heading sentence | Head "Application Form", the sentence as its lede | D7: a sentence is not a head; the head words are the museum's link text | Board of Trustees |
| The Archives rules' heading sentence | Head "Notes for Researchers", "There are a few general rules..." as its lede | D7 | Archives, Guides & Collections |
| STEAM Camps: "Dear Camper and Family," as a head, then "Health Guidelines" over the refund policy, mission, and vision | Head "STEAM Camp", "Dear Camper and Family," as its lede, the four policy parts under it with their own heads | D7 and D14: one bay with a head that covers its parts | STEAM Camps |
| One paragraph each on Membership, Archives, PPLD, Research, and Out-Reach Programs | The first sentence as its own paragraph, then the button, then the rest | D1: the first action shares the first screen with the title | Those five page heads |
| Rentals: the planner's contact at the foot of the page only | Also under the first paragraph: "(719) 488-0880, rentals@wmmi.org" | D16 | Event & Venue Rentals |
| Weddings: "check out our new rentals website ([Reynolds Ranch Rentals](...)) with special package prices!" | "check out our new rentals website with special package prices: Reynolds Ranch Rentals", the link on its own line | D18: a sentence's only action gets a full tap area | Weddings |
| Campus page: the outdoor head "WMMI Campus", the same words as the title | "27 Acre Campus", the museum's own words from the page title and text | D14 | Exhibits and Historic Campus |
| Contact: an emails head "Contact", the same as the title | No head; the emails run under the title | D14 | Contact |
| Featured Exhibit, Out-Reach Programs, Board of Trustees: a first head that repeats the title | No head; the first bay runs under the title | D14 | Those pages |
| Donations: "Sponsor" over "Sponsor" | One "Sponsor" | D14 | Donations |
| Tab titles ending "\| WMMI", "\| WMMI Membership", or "\| Western Museum of Mining and Industry" | One suffix: "\| Western Museum of Mining & Industry" | D20 | Every tab title |
