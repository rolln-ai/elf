# Where the words here differ from mtcarmelcenter.org

Mt. Carmel's words are used as Mt. Carmel wrote them, spelling included. This file lists every kind of change, with each one-off change by page.

- `node scripts/check-words.mjs` compares each line in `src/content` with the saved crawl of the old site (`docs/crawl/`), and the build stops on any other difference.
- Lines that were joined, shortened, or written as a caption are listed in `docs/words-ok.txt`, each with its reason.
- `node scripts/check-words.mjs --dashes --caps` prints every dash and capitals change, page by page.
- Things Mt. Carmel may want to change on purpose are in `HANDOFF.md`, under "Suggested edits".

## Dashes set as other punctuation

The project's writing rules allow no em dash, and no spaced dash between words. Each one became the mark the sentence already implied.

| Page | mtcarmelcenter.org | Here |
| --- | --- | --- |
| /weddings | the most important days of your life – your wedding | the most important days of your life: your wedding |
| /memorial-services | a lot to do in a short time – a time when emotions are high | a lot to do in a short time: a time when emotions are high |
| /event-calendar (caregiver events) | a human being can offer, an em dash, and one of the most depleting | a human being can offer, and one of the most depleting |
| /convent-school-cleanup-grant | Holy Trinity Convent and School – EPA Brownfield Cleanup Grant | Holy Trinity Convent and School: EPA Brownfield Cleanup Grant |
| /our-team | her husband Wayne - now married for 40 years - moved | her husband Wayne, now married for 40 years, moved |
| /our-team | two distinct centers - Mt. Carmel Wellness & Community Center | two distinct centers: Mt. Carmel Wellness & Community Center |
| /our-team | American Red Cross - Pikes Peak Chapter | American Red Cross (Pikes Peak Chapter) |
| /sister-blandina-gardens | Holy Trinity Church – St. Joseph’s Academy – Holy Trinity School - organized | Holy Trinity Church (St. Joseph’s Academy, Holy Trinity School), organized |
| /sister-blandina-gardens | men and women – priests and nuns – whose names | men and women (priests and nuns) whose names |
| /sister-blandina-gardens | on bronze plaques – and who worked tirelessly | on bronze plaques, and who worked tirelessly |
| Event titles | Yoga - Santosha - Finding your practice | Yoga, Santosha, Finding your practice |
| Event titles | FREE MOVIE - ELF | Free movie: Elf |
| Event schedules | Mondays - 5:15 - 6:15 pm; Wednesday - January 20th | Mondays: 5:15 to 6:15 pm; Wednesday, January 20th |
| /sponsorship-opportunities, /waystosupport | Level – Amount | the level is a heading, with its amount beside it |

## Ranges

A dash between two times, days, months, or years reads as "to": "5:15 to 6:15 pm", "Monday to Friday, 9am to 5pm", "Closed November to April", and "2017 to present". Phone numbers keep their hyphens. The ranges hidden inside phone numbers in a few event lines ("719-845 to 4873" in the check's own output) are a quirk of how the check prints them; the site shows "719-845-4873".

Ranges written with a hyphen and no spaces were missed at first and set as "to" after the design review (D3). `check-words` now stops the build on any time range written with a hyphen.

| Page | mtcarmelcenter.org | Here |
| --- | --- | --- |
| /wellness-programs, Ziccardi Strings Youth Orchestra 2027 (four event pages) | 5:30-8:00 pm | 5:30 to 8:00 pm |
| /wellness-programs, /event-calendar/valentines-doormat-painting | 5:15-6:45 pm | 5:15 to 6:45 pm |

## Capitals set in sentence case

The old site set many headings, labels, and notes in capitals by typing them that way. Here they are typed in sentence case, and the design sets capitals where it wants them. Proper names keep their capitals, and "Mt. Carmel" keeps its period. For example:

| Page | mtcarmelcenter.org | Here |
| --- | --- | --- |
| Home, /about-us | FINALLY, A PLACE FOR MIND, BODY AND SPIRIT | Finally, a place for mind, body and spirit. |
| Home | YOUR CONTRIBUTION WILL BE PUT TO GOOD USE RIGHT HERE AT HOME | Your contribution will be put to good use right here at home |
| /our-team, /contact | DIRECTOR OF OPERATIONS, DOWNTOWN EVENT COORDINATOR, TRUSTEE | Director of Operations, Downtown Event Coordinator, Trustee |
| /our-team | ADMINSTRATIVE ASSISTANT/WELLNESS COORDINATOR (MT. CARMEL ...) | Adminstrative Assistant/Wellness Coordinator (Mt. Carmel ...), spelled as Mt. Carmel spells it |
| Event pages | REGISTRATION IS REQUIRED. Call 719-845-4838 to register | Registration is required. Call 719-845-4838 to register |
| Event pages | FREE CLASS, FREE PROGRAM, HYBRID, ZICCARDI HALL, GARDEN ROOM | Free class, Free program, Hybrid, Ziccardi Hall, Garden Room |
| Event pages | CLASS IS FULL, ALL SPOTS ARE FULL, MUST BE 21 OR OLDER | Class is full, All spots are full, Must be 21 or older |
| /sister-blandina-wellness-gardens | PLEASE NOTE: SISTER BLANDINA WELLNESS GARDENS ARE CLOSED FOR THE WINTER SEASON | Please note: Sister Blandina Wellness Gardens are closed for the winter season |
| /waystosupport | LEAVE YOUR LEGACY AT MT. CARMEL | Leave your legacy at Mt. Carmel |
| /photo-album | PHOTOS OF THE 2ND ANNUAL 2022 MT. CARMEL ... GOLF TOURNAMENT | Photos of the 2nd Annual 2022 Mt. Carmel ... Golf Tournament |
| /epa-grant-application | U.S. EPA BROWNFIELD CLEANUP GRANT APPLICATION | U.S. EPA Brownfield Cleanup Grant Application |

About 400 lines, most of them event notes, are recased this way. The check prints the full list with `--caps`.

## One-off changes

| Page | mtcarmelcenter.org | Here |
| --- | --- | --- |
| Home | for seniors, youth and everyone in between | for seniors, youth, and everyone in between (Oxford comma, house rule) |
| /contact | Monday - Friday 9am - 5pm | Monday to Friday, 9am to 5pm |
| /contact | OFFICE: MT. CARMEL WELLNESS & COMMUNITY CENTER 911 Robinson Ave. | Office: Mt. Carmel Wellness & Community Center, 911 Robinson Ave. |
| /contact | the contact form | Call 719-845-4838 or email csegotta@mc-wcc.org, the office's own phone and email from the same page |
| Chapel (/event-spaces, /the-chapel-at-mt-carmel) | Weddings / Funerals/Memorials / Concerts / Lectures, one per line | one line, with commas |
| /event-spaces | To book an event, contact: Sam McDonald / Downtown Event Coordinator / 719-845-4873 | To book an event, contact Sam McDonald, Downtown Event Coordinator, at 719-845-4873. |
| /food-boxes | Navigate to “Ways to Support.” | Navigate to Ways to Support, with the words as a link |
| Gift section | 3. Las Animas County Enterprise Zone, then its sentence | Las Animas County Enterprise Zone: and its sentence, on one line |
| /mezzanine, /outdoor-stage | (unchanged) | capacities are the crawl's own sentences, word for word |
| Mah Jongg Class (both listings), 2026 Christmas Escape | "Class is full!" or "All spots are full!" and the waiting-list line, in the event's text | the same words, word for word, moved to the event's own "Full" and "Waiting list" fields so the calendar, home, and Wellness Programs can show them |
| /event-calendar | one row per day of a run (Christmas Escape, Happy Holidays!) | one row per run, "Dec 21 to 26", with the same words |

## Words that are not on the old pages

These were written for the new site. Each one is listed in `docs/labels-ok.txt` or `docs/words-ok.txt` with its reason, and none of them is a fact, a figure, a quote, or a name.

- **The footer mission.** "Mt. Carmel Wellness and Community Center is a 501(c)(3) nonprofit…" is the old site's own footer, which the crawl did not keep with the page bodies. Its source is `docs/brief.md`, section 1.
- **The history caption.** "The church roof, 2006." says what the photo shows. The year is the About Us page's own.
- **The calendar's empty line.** "Visit the Event Calendar on mtcarmelcenter.org for upcoming events." shows only once every listed date has passed. The old site had no such state.
- **Wayfinding labels.** These include "Skip to content", "Every week", "This event has ended.", the table headers "Level", "Amount", and "Benefits", and the footer's job labels ("Giving, sponsorship, and catering", "Classes", "Venues").
- **The "About this preview" note.** It appears on every page and comes out at cutover (see `HANDOFF.md`).

## Copy that was left as written

Mt. Carmel's own spellings stay as they are on the live site, for example both "Terrance" and "Terrence" on Our Team, and "Emily’ Decorative Plants" on Emily's Garden. So are "ADMINSTRATIVE" on Our Team (set in sentence case as "Adminstrative"), "advertising for mt. Carmel" on Sponsorship, and "Visit The Event Calendar" on Sister Blandina Gardens, which were corrected at first and put back as written after the design review (D19). Each is listed in `HANDOFF.md` under "Suggested edits" for Mt. Carmel to decide. The old home page's gardens notice ("Noraml Hours of Operation") is not carried over. The gardens' hours appear on the garden pages without that heading.
