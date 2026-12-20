# Copy changes

Every place where this site's words differ from coloradofarmtotable.org, and why. The rule was to keep CFTT's own words as they wrote them. This site changes only:

- hyphens used as dashes, which the series never uses;
- letter case on Wix headings and buttons;
- lines that expired, or that pointed at a form or a page this preview does not carry;
- heading levels and lists, so each page reads in order;
- photo descriptions (alt text), which Wix left empty or set to a file name.

Typos in CFTT's text stay as they are. They are listed as suggested edits in `HANDOFF.md`.

The checks that hold this list to the build:

- `scripts/check-words.mjs` compares every line of content with the crawl in `docs/crawl/`. A line that is not word for word must be in `docs/words-ok.txt`, with its reason. That file has 5 lines.
- `scripts/check-labels.mjs` does the same for every heading, button, and link label. Its exceptions are in `docs/labels-ok.txt`.
- `scripts/copy-check.mjs` fails the build on any hyphen set as a dash, and on any em dash or spaced en dash that is not one of CFTT's own sentences listed in `docs/copy-check-ok.txt`.

## Dashes

### CFTT's own em and en dashes, kept

CFTT's sentences that use an em dash or a spaced en dash keep it, word for word, such as About's "and zucchini—grown exclusively for the hungry," Harvest Circle's "1 in 8 Coloradans face food insecurity—that’s more than 660,000 people," Dan Mackeben's bio's "He first lived in – and fell in love with – Colorado," and T.J.'s "a front-end loader—a" in "Your Gift Gets Us Moving." All 41 are listed in `docs/copy-check-ok.txt` as `dash:` lines. Each must match a page exactly and be in the crawl, so none can drift.

### Hyphens set as dashes, rewritten

Where CFTT's text used " - " as a dash, it is set as "to" for a range, a colon for a break, or two lines.

| Page | CFTT's text | This site |
| --- | --- | --- |
| /a-b-c-veggies | "Freshly harvested and raw - thinly slice" | "Freshly harvested and raw: thinly slice" |
| /a-plants-life | "an awesome group of volunteers - we’ve been germinating" | "an awesome group of volunteers: we’ve been germinating" |
| /food-security | "and most importantly - an awesome team of volunteers" | "and most importantly: an awesome team of volunteers" |
| /july-volunteer-spotlight | "That’s for sure - Penny has been volunteering" | "That’s for sure: Penny has been volunteering" |
| /vermicomposting101 | "between 55F - 85F" | "between 55F to 85F" |
| /volunteers-needed-today | "The times for each shift are 7:50 AM – 11 AM." | "The times for each shift are 7:50 AM to 11 AM." |
| /partners | "Sangre de Cristo Electric - Operation Round Up" | the same on two lines |
| /volunteer-spanish-language | the heading "Cultivar Alimentos - Cultivar Relaciones Nutrir la Comunidad - Alimenta al Hamriento" | the same words as the lede on three lines, each keeping its separator at the line's end (December 20, 2026, design review D4). The page's heading is now "Ser voluntario," cut from CFTT's own first sentence there |
| /post/cabbage-broccoli-and-zucchini-oh-my | "corn & squash - free to all!" | "corn & squash: free to all!" |
| /post/cftt-delivers-nearly-100000-pounds-of-fresh-produce-to-coloradans | the quote's attribution after a dash | the attribution on its own line: "Aubrey Tamietti, AVHH Coordinator." |
| /post/cooling-herbs-for-summer | "Everyone is in bloom - plants and animals alike." | "Everyone is in bloom: plants and animals alike." |
| /post/cooling-herbs-for-summer | "mucopolysaccharides - chains of sticky sugars that create a mucilage in the plant - which are destroyed by heat" | "mucopolysaccharides: chains of sticky sugars that create a mucilage in the plant, which are destroyed by heat" |
| /post/cooling-herbs-for-summer | "Keep us here - all simply in the springing of the year…" (a poem) | the same on two lines |
| /post/earth-to-table-fundraiser-to-benefit-cftt-on-june-5 | "Location: Chaffee County Fairgrounds - 10165 CR 120, Salida, CO" | the same on two lines |
| /events (Earth to Table 2025, past) | "Chaffee County Fairgrounds - 10165 CR 120, Salida, CO" | "Chaffee County Fairgrounds: 10165 CR 120, Salida, CO" |
| /post/foraging-for-fun | "in hopes of obtaining treasures - fungi, crystals" | "in hopes of obtaining treasures: fungi, crystals" |
| /post/foraging-for-fun | "important to encourage regrowth - cut stems back" | "important to encourage regrowth: cut stems back" |
| /post/it-s-harvest-time-again | "It's that time of year - harvest time on the CFTT farm." | "It's that time of year: harvest time on the CFTT farm." |
| /post/it-s-harvest-time-again | "on selected dates - WE NEED YOU!" | "on selected dates: WE NEED YOU!" (the "8:00-110:00 a.m" typo is kept) |
| /post/t-j-needs-a-new-tractor | "From T.J. McDaniel - Farm Manager" | the same on two lines |
| /tribute | "during her tenure - serving as volunteer farm hand" | "during her tenure: serving as volunteer farm hand" |

## Letter case

Wix set these headings and buttons in capitals. Here they are in sentence case, with no word changed:

| Page | CFTT's text | This site |
| --- | --- | --- |
| Header and footer menu | "OUR IMPACT" | "Our impact" |
| /about | "OUR HISTORY", "VISION", "VALUES" | "Our History", "Vision", "Values" |
| Home | "OUR HISTORY" (a link) | "Our history" |
| /board-application | "DOWNLOAD APPLICATION" | cut with the PDF (December 20, 2026; see "Lines removed") |
| /impact | "pounds DONATED", "NUTRITIONAL SERVINGS", "VOLUNTEER HOURS", "In Kind volunteer Support" | "pounds donated", "nutritional servings", "volunteer hours", "in kind volunteer support" |
| /members-and-partners | "HARVEST CIRCLE: THE UNIFIED VISION", "THE COLORADO HUNGER PROBLEM", "THE STARK REALITY", "WHEN CHILDREN DON'T EAT, THEY CAN'T LEARN" | "Harvest Circle: the unified vision", "The Colorado hunger problem", "The stark reality", "When children don't eat, they can't learn" |
| /volunteer | "HERE'S EVERYTHING YOU NEED TO KNOW FROM THE GROUND UP" | "Here's everything you need to know from the ground up" |

Footer links "Our Team" and "Our Partners" take title case from CFTT's own "our team" and "our Partners."

## Lines removed

| Page | What was removed | Why |
| --- | --- | --- |
| /post/colorado-gives-day-is-tuesday-december-10 | "From November 1 through December 10, every donation you make will be boosted with a $1M+ Incentive Fund…" and the monthly-match paragraph | Colorado Gives Day 2024 has passed; expired match lines are dropped. Its "Donate Now" became "Donate," to general giving |
| /post/your-gift-gets-us-moving-help-tj-get-a-tractor-for-colorado-farm-to-table | "Every gift made now through Dec. 8 is boosted by a $1M+ Incentive Fund." and the monthly-match paragraph | expired match lines |
| /post/t-j-needs-a-new-tractor | the monthly-match paragraph and its "Donate Now" to the organization page | expired match line. The letter itself is whole, and the campaign's "Donate Now" is on the page |
| /post/earth-to-table-fundraiser-to-benefit-cftt-on-june-5 | "Get your tickets here!" (ticketbud) | the June 5, 2025 event is past |
| /colorado-gives-day | "Help feed Coloradans by using the form at right, or donate at Colorado Farm to Table." | the Colorado Gives form is a Donate link here, so there is no form at right |
| /volunteers-needed-today | "Please click on the links below to sign up!" and each "Click here to sign up" | the June 2023 shifts have passed. The dates stay as a list, under a dated note |
| /february-14-2024 | the contents entry "2024 Informative Brochure" | its page answers 410 (a picture of text) |
| /june-15-2023, /june-30-2023 | the contents entries "Recipe" | their pages answer 410 (pictures of recipe cards) |
| /october-25-2023 | the contents entry "Appreciation Brunch in November" | its page answers 410 (a picture of a flyer) |
| /creative-corner-on-the-farm | a stray ".jpg)" left by Wix | page furniture, not words |
| /committee-members | the headings "CFTT:" and "Committee Members" | joined into the page heading "CFTT: Committee Members" |
| Posts and articles | Wix bylines, read times, view counts, "Recent Posts," and pictures of text (the 30 years banner, a sunset title card) | page furniture. A picture of text can't be read by a screen reader |
| Committee pages | the stock photos repeated under each name | see "Lists" below |
| /about | the "CFTT 990 Forms" heading and its five links | withheld, December 20, 2026 (security review S1 and S2): the packets include e-file authorization and contributor details. Nothing replaces them. The annual reports and the newsletter link stay |
| /board-application | "Please fill out the following and return it to" a board member's own mailbox, and the "Download application" link to the PDF, which gives the same instruction | withheld, December 20, 2026 (security review S3): applicants' details should go to a role inbox CFTT chooses. "Apply" still links CFTT's own board page |
| /colorado-gives-update | "Click here for details." | December 20, 2026 (design review D9): on CFTT's site it links the SDCEA's page, and the crawl has no address for it, so the sentence would tell readers to click text that goes nowhere |
| /creative-corner | "Submit your writing HERE" and the row of hyphens under it | December 20, 2026 (design review D9): the link was a person's own mailbox, and the hyphens are a Wix divider, not words |
| /impact | the "2024 Impact" list (pounds donated, the gain over 2023, servings, volunteer hours, and in-kind support) and the "2025" display figure | December 20, 2026 (design review D2): the list was a stat strip, which the brief rules out, and its figures are older than the page's 2025 sentences. Listed for CFTT in `HANDOFF.md` |
| /colorado-gives-2025 | the page (a head and one button) | December 20, 2026 (design review D23): it redirects to /colorado-gives-day |

## Lines cut

- **Home:** "Nearly 100 dedicated volunteers show up consistently throughout the year to help with many tasks including planting, harvesting, sorting, and delivery." is a reword, not a cut: it drops "Equally vital are the" and "who" from "Equally vital are the nearly 100 dedicated volunteers who show up…" (the 30 years post), so it stands alone. /impact now quotes that paragraph whole (December 20, 2026, design review D19 and D2). Listed in `docs/words-ok.txt`.
- **Home intro:** "Colorado Farm to Table is a volunteer-powered nonprofit farm in Salida that grows fresh produce for distribution to food banks throughout Colorado." is one of CFTT's sentences, shortened, never reworded.

## Lines joined and moved, no word changed

December 20, 2026:

- **Line breaks set as paragraphs** (design review D8). "Meet TJ McDaniel" (16 breaks), "Tips for Garden Harvesting," and "The Importance of Pollinators" had Wix line breaks that became paragraph breaks mid-sentence. They are joined again. A compare with whitespace set aside shows the same words in the same order. CFTT's "a v ariety" stays as written.
- **/volunteer-spanish-language** (design review D4): "Muchas gracias por su interés..." moved from the head to the first paragraph, and the English page's two photos added to the body.
- **/contact** (design review D22): the greenhouse sentence moved out of the farm's paragraph to its own heading, "The Greenhouse," and Facebook and Instagram moved up beside the mailing address.
- **/recipe-for-sauerkraut** (design review D23): the ingredient and material lines, typed with "•," are a real list. The words are the same.
- **/donations-appreciated** (design review D9): "Colorado Farm to Table, Inc. | Donate | Colorado Gives 365" is a link again, to general giving, as on CFTT's site. On /colorado-gives-update the same kind of line links CFTT's Colorado Gives organization page.

## Lines added

Listed in `docs/words-ok.txt`, each with its reason:

- "CFTT: Newsletter Signup," the heading on /newsletter-signup, from CFTT's own menu label (the old page held only the embedded form).
- "From June 2023." and "These shifts have passed, and the sign-up links are gone." on /volunteers-needed-today.
- "The farm, Hwy 291, Salida," the place line of the past 2024 gleaning day, from CFTT's footer.

Labels with no source, each listed with its reason in `docs/labels-ok.txt` (December 20, 2026): "All Posts," "Events," "Staff," "Ser voluntario," and "The Greenhouse." The empty Events page links the past events by their own titles, the newsletter sign-up with CFTT's "Sign up for our newsletter!", and the Volunteer page by its heading, "How to Volunteer with CFTT." /volunteers-needed-today links the same heading under its dated note.

## Headings and lists

So that headings run in order (one h1, then h2, then h3) and a list is a list:

| Page | CFTT's markup | This site |
| --- | --- | --- |
| Committee pages (board recruitment, distribution, donor management, finance, financial donor, and marketing) | each member's name as a heading, over a stock photo | a list of names, without the photos |
| /2023-giving | headings at level 4 | levels 2 and 3 |
| /a-plants-life | "From Seedling to Harvest Season on the Farm" at level 5 | level 2 |
| /for-the-love-of-worms | "Q & A with John Anderson…" at level 3, and "BY JESSICA DEAN" as a heading | level 2, and the byline as a line of text |
| /tribute | "Story and Art by Jessica Dean" as a top heading | a line of text |
| /post/volunteer-and-make-a-difference | three headings at level 3 | level 2 |
| /volunteers-needed-today | the whole shift notice as one level 6 heading | a sentence, a list of dates, and the "Description" heading over its text |
| /creative-corner | the title "Creative Corner on the Farm," the same as another page | "Creative Corner," the page's own title in the crawl |

## Photo descriptions

Wix left most photos with no description, a file name ("Laurie-Kari-CFTT_edited_edited.jpg"), or a label ("CFTT volunteers," "Acorn Mountains photo"). Each photo used here has a plain description of what it shows, with people named only where CFTT names them. No description names a tractor model.
