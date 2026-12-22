# Copy changes

The site keeps Bikes Together's words as bikestogether.org writes them (crawled December 22, 2026; `docs/crawl/`). `scripts/check-words.mjs` compares every line with the crawl, `scripts/check-labels.mjs` does the same for every heading and label, and `scripts/check-legal.mjs` holds the address, phone, email, EIN, and legal name to the crawl word for word. Typos stay as written and are listed under "Suggested edits" in `HANDOFF.md`. This file lists every place the site sets the words differently, and why.

## How words are set, everywhere

- **Capitals.** The old site types many headings in capitals ("LOCATION, CONTACT, AND HOURS," "SERVICE YOUR BIKE"). Here they are stored in normal case, and the display face sets them in capitals with CSS, so screen readers read words, not letters. Running text is in sentence case, as the org writes it.
- **Dashes.** A spaced hyphen used as a dash, or a double hyphen, is set as the punctuation it stands for (below). The one en dash kept is in an org line quoted as written: "No need to sign up beforehand – just show up!" (GEM Nights), listed in `docs/copy-check-ok.txt`.
- **Statements.** Where a block opens with a statement, only its first sentence is set in the display face's capitals; the sentences after it are in Barlow at the lede size (the Get a bike block on the home page, /engage-with-us, /shop). The words and their order don't change.
- **Phone numbers** become tap-to-call links, and figures, prices, and dates are kept on one line. The words don't change.
- **An invisible character** (a zero-width no-break space) inside "Group" in "Interested in a Group Booking or Custom Class..." (/mechanics-classes) is removed.

## Punctuation

| Page | bikestogether.org | Here |
| --- | --- | --- |
| /about | "a resource to get or maintain a bike - no matter what your budget - and a place to build skills" | "a resource to get or maintain a bike, no matter what your budget, and a place to build skills" |
| /mechanics-classes | "All skill levels are welcome - no prior mechanical experience necessary!" | "All skill levels are welcome: no prior mechanical experience necessary!" |
| /mechanics-classes, /product-page/4-part-bicycle-mechanics-gift | "use, maintain and repair their own bikes -- and the bikes of their friends and neighbors, too -- and get or stay connected" | "use, maintain and repair their own bikes (and the bikes of their friends and neighbors, too) and get or stay connected" |

## Words left out, and why

| Page | Left out | Why |
| --- | --- | --- |
| Every page | The pop-up "We are moving to Sun Valley..." | No pop-ups. Its words are the move line at the top of every page, until the reopening. |
| Every page | The footer's "MARIPOSA SHOP HOURS // November 1-21, 2026" and the hours under it | The old shop's hours, now past. They are never shown as the new shop's (HANDOFF.md). |
| Every page | The footer's "Enter Email*" and "Submit" | No forms here; "sign up for our newsletter" links to bikestogether.org. |
| / | The class and GEM notices, the volunteer notice's longer text, the footer's reopening line, and the Sun Valley photo caption | The home page's word budget (about 450). Each is on its own page; the move line at the top gives the reopening. |
| / | The clinics line after "Bikes Together brings bike repair to you!" | The same budget. The whole line is on /copy-of-gem-community-events. |
| /mechanics-classes | "Click the link to register for that class session." and "(The class will say "Out of Stock" if it is full)." | No store links for classes here: the store items are out of stock between sessions. The dates are listed, and the page says to email Molly. |
| /mechanics-classes | "If you could benefit from a scholarship, please fill out this form (to be posted when classes are up) and we will be in touch!" | The form isn't posted. The next sentence, to email molly@bikestogether.org, stays. |
| /mechanics-classes | "at 1060 Osage St, Denver, CO 80204" after "Two-hour sessions are held once a week, for 4 weeks" | The old shop. The next sessions will be in Sun Valley. |
| /mechanics-classes | "Check out our proposed 2026 date ranges below and contact" became "Contact" | The 2026 date ranges are over. |
| /donate-a-bike | "Stop by anytime we're open, place your donation by the green bike rack. Stop inside for a tax receipt and a hello!" | The green rack is at the old shop. The line is in the CMS, switched off. |
| /contact | The Learn + Repair appointment times, and "Get low-stress bike routes to Bikes Together from anywhere in Denver with Bike Streets!" | The old shop's times, and a listing that gives the old address. Both are in the CMS, switched off. |
| /contact | The list of November hours | As above. The reopening line takes their place. |
| /contact and every footer | "and hours" in "Location, contact, and hours," and the "Hours" heading, while the CMS lists no opening hours | A heading that promises hours the page doesn't give. The footer reads "Location and contact" (`docs/labels-ok.txt`); both come back as the org writes them as soon as an editor adds the new shop's hours. |
| /move, after January 20, 2027 | The Move Logistics block and "Classes, Learn and Repair appointments and in-store refurbished bike sales will not be available during this time..." | The closure is over. The campaign and the Sun Valley shop stay. |
| /donate-a-bike | The heading "Donate Bikes + Bike Items" under the page's title "Donate Bikes + Parts" | Two headings that nearly repeat each other. The page's title stays, and its drop-off block keeps the org's "Bike Donations." |

## Words added

| Page | Added | Why |
| --- | --- | --- |
| Every page | The move line: "BT is closed for moving. We plan to re-open January 20, 2027 in our new location at 2617 W Holden Pl. Move details" | The pop-up's own words, with a link to /move. It hides after January 20, 2027. |
| Every page | Until the new hours are posted: the reopening line, with the phone and a link to /contact | The brief: never present the old shop's hours as the new shop's. |
| Every page | The "About this preview" note in the footer | Required on the demo. `INDEXABLE=1` removes it at cutover. |
| / | "Call (720) 403-8757" first in Learn + Repair | The shop's phone, one tap from Get or fix a bike in the header. |
| /about | Three sentences from the 2025 Program Impacts sheet | The org's own words, beside a link to the sheet (`docs/words-ok.txt`). |
| / and Sun Valley bands | "In the past five years, we've nearly doubled the number of people served each year, to 2,600 in 2025." | The 'New Hub' Campaign Booklet, linked beside it (`docs/words-ok.txt`). |
| /donate-a-bike | Links on "PeopleForBikes" and "Call2Recycle" | The page names both for e-bike batteries; the links go to their home pages. |
| /product-page/4-part-bicycle-mechanics-gift | "Purchase a voucher" goes to the live Wix store page | No cart here (HANDOFF.md). |
| Headings and labels not in the crawl | Listed with a reason in `docs/labels-ok.txt` | For example "Get or fix a bike," the brief's own label for the header button. |

## Descriptions for search engines

Each page uses the description bikestogether.org gives it, where it has one. Three pages had none, and their descriptions are written from the page's own words:

- /community-events: "GEM (Gender Equity Mechanics) at Bikes Together: free GEM Nights and GEM Mechanics Classes by and for folks marginalized by bike culture due to their gender..."
- /move: "Bikes Together is moving to a shop four times bigger at 2617 W Holden Pl in Sun Valley, Denver, and plans to reopen January 20, 2027..."
- /product-page/4-part-bicycle-mechanics-gift: "A $300 gift voucher for the 4-Part Bicycle Mechanics Series at Bikes Together in Denver."

## Photo descriptions

Alt text is written for this site from `docs/photos.md`: what each photo shows, with a person's name only where the staff page gives it. Three staff portraits (Colin Alber, Jordan Van Wyck, and Ellen Viedt) were reworded into two shorter sentences each, with the same facts.

## Links

- The Derailer Bicycle Collective link on /about drops its YouTube tracking values: `https://www.youtube.com/watch?v=HyNo-P7BNp0`.
- Links to bikestogether.org pages are links to this site's same page, at the same address.
