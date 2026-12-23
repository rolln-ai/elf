# Western Museum of Mining & Industry: shared brief (Day 23)

Written December 23, 2026, from a crawl of https://wmmi.org/ that night (78 URLs: every row of `wmmi.org/sitemap.xml` plus the header and footer links). Everything below is the museum's own words or facts from its own pages, each with its source. Don't add facts that aren't here or in the crawl.

- Crawl: `docs/crawl/page--*.md` (visible text, in page order, with images and links) and `docs/crawl/full-text/page--*.txt` (every page's whole text, including the lightbox, accordion, and tab text the site hides until clicked). `_index.json` lists each URL with its status, title, word count, forms, and embeds; `_images.json` every image with its alt text and pages; `_links.json` every link.
- Photos: `docs/photos/` and `docs/photos.md`.
- Before captures: `src/content/days/wmmi/captures/before-*.webp` (Dec 23, 2026, 4:05 AM Denver).
- Old URLs: `docs/url-map.csv` (79 rows, status `tbd` until the build decides each).

## 1. Who they are and the mission, in their words

The Western Museum of Mining & Industry (WMMI) is a museum and 27-acre historic campus at the north edge of Colorado Springs, at 225 North Gate Blvd. It is a 501(c)(3) (EIN 84-0603781, Western Museum of Mining & Industry, Colorado Springs).

- **Mission (home page):** "The Western Museum of Mining and Industry (WMMI) is committed to preserving and interpreting the rich mining history of Colorado and the American West." (https://wmmi.org/)
- **Mission (Mission and History page):** "The mission of the WMMI is to educate the public about the history and continuing contributions of mining, ranching and other supporting industries in the American West." (https://wmmi.org/who-we-are/mission-history.html)
- **Mission (Board page):** "a 501(c)3 non-profit educational organization whose mission is to educate the public about the heritage and continuing importance of the mining industry in the American West." (https://wmmi.org/who-we-are/board-members.html)
- **Vision:** "The Vision for WMMI is to Inspire present and future generations to become informed and thoughtful environmental stewards through experiential and engaging learning." (https://wmmi.org/who-we-are/mission-history.html)
- **Their registered line:** "Become a part of America's Living Mining Heritage®" (https://wmmi.org/get-involved/membership.html)

Three different mission wordings appear on three pages. The rebuild picks one per page and lists the others for the museum to settle (section 7).

## 2. Headline options: what WMMI does, in its own words

Use one of these, word for word (you may break lines and choose the case). None of them is the org's name or vision. Don't fix their punctuation; list it as a suggested edit instead.

1. "Experience a unique and interactive museum designed to educate the public about the importance of mining and industry." (home page first screen, https://wmmi.org/)
2. "Preserving and interpreting the rich mining history of Colorado and the American West." (home page mission, shortened from "…is committed to preserving and interpreting the rich mining history of Colorado and the American West.", https://wmmi.org/)
3. "Explore Colorado's rich mining history through historic machinery, interactive exhibits, guided tours and educational experiences." (home page, under the h1, https://wmmi.org/; no serial comma before "and educational experiences")
4. "Working machinery, a model mining drift and gold panning stations" (home page, from "Open since 1970, WMMI proudly features working machinery, a model mining drift and gold panning stations in the 12,200 square foot exhibit hall, plus historic buildings and machinery on our beautiful 27 acre campus.", https://wmmi.org/; no serial comma)
5. "Our rich, western history comes to life with interactive exhibits, knowledgeable and entertaining docents, Gold Panning and more." (home page "Plan your visit" card, https://wmmi.org/)

## 3. Audiences and top tasks

| Audience | What they came to do | Where it goes now |
| --- | --- | --- |
| Families, visitors, and tourists (the biggest group) | See hours, prices, and where it is; buy tickets | Tickets: https://fareharbor.com/wmmi/items/77485/ (the "Purchase Tickets" button on https://wmmi.org/plan-your-visit/tickets.html). Hours and admission: https://wmmi.org/plan-your-visit/ |
| Donors (December especially) | Give | "Donate" in the top bar goes to https://wmmi.org/get-involved/donations.html. Its "Make a Donation" button is a FareHarbor donation item: https://fareharbor.com/wmmi/items/169719/ (a Bloomerang hosted form is also linked; see section 8) |
| Members | Join or renew | https://wmmi.org/get-involved/membership.html; join on FareHarbor: https://fareharbor.com/embeds/book/wmmi/items/77488/?full-items=yes&flow=41147 |
| Volunteers and docents | Learn what's open, apply | https://wmmi.org/get-involved/volunteer.html (interest form on the page; 719-488-0880 or volunteer@wmmi.org) |
| Teachers and school groups | Book a field trip, in-reach or out-reach lesson, or kit | https://wmmi.org/education/school-trips.html and the forms under https://wmmi.org/education/ |
| Families with kids | STEAM Camp, Homeschool Days, Super Saturdays, the October pumpkin patch | https://wmmi.org/education/steam-camps.html, https://wmmi.org/education/homeschool-days.html, https://wmmi.org/news-events/ |
| Adults and history fans | Monthly lectures, Reynolds House tours, research library | https://wmmi.org/news-events/monthly-lecture.html, https://fareharbor.com/wmmi/items/477325/, https://wmmi.org/research/ |
| Planners | Rent the library, theater, machinery hall, Hay Barn, or campus; weddings; birthday parties | https://wmmi.org/news-events/rental-facilities.html |

**Top of every page:** today the top bar holds "Donate" and "Museum Tickets." For the concepts, **Museum Tickets** is the one solid header button (most visitors are coming to visit), and **Donate** is a clear second action in the header (outline or text). Volunteer, Membership, and Field trips are text links lower on the page.

## 4. Facts you may use (each with its source)

Put any number in a sentence, never in a stat strip.

**The place**
- "Open since 1970, WMMI proudly features working machinery, a model mining drift and gold panning stations in the 12,200 square foot exhibit hall, plus historic buildings and machinery on our beautiful 27 acre campus." (https://wmmi.org/)
- "Explore Colorado's rich mining history through historic machinery, interactive exhibits, guided tours and educational experiences." (https://wmmi.org/)
- Fully accredited: "the museum has been open since 1970 and is a fully-accredited member of the American Alliance of Museums." (https://wmmi.org/who-we-are/board-members.html)
- "In 2024, the museum saw visitors from all 50 states and 45 countries, as well as class visits from over 5,000 Colorado school children. In addition to guided tours, the museum offers two changing exhibits and associated lectures each year, a functional stamp mill (one of only 13 such mills in the United States) and blacksmith shop, and events such as the Super Saturdays and the annual Pumpkin Patch in October." (https://wmmi.org/who-we-are/board-members.html)
- History: "The Museum began with artifacts from Mr Frederick Farrar and Mrs Katherine Thatcher Farrar. In 1970, The Museum of the West was incorporated as a private non-profit to preserve the rich mining history of Colorado and the American West." "Static and WORKING machinery were brought to Colorado Springs and are on display at the 27-acre indoor/outdoor exhibit site with live demonstrations to show the challenges and struggles of early Miners." (https://wmmi.org/who-we-are/mission-history.html, hidden in lightboxes)

**The machines and exhibits** (https://wmmi.org/plan-your-visit/outdoor-exhibits-and-historic-campus.html unless noted)
- "1895 Corliss Steam Engine and other WORKING machines." On a school tour, "students will have the opportunity to see a fully operational, 35-ton Corliss Steam Engine in action!" (https://wmmi.org/education/school-trips.html)
- "See WORKING 19th Century Steam Engines including this 1906 single cylinder counter-flow engine. We also demonstrate a Downie Steam Pump, Orr & Sembower Steam Engine and Edison Dynamo along with our famous 1895 Corliss Steam Engine." (Skinner Automatic Steam Engine & Westinghouse D.C. Generator)
- Steam Hoist Engine: "Miners were lowered into the shafts at speeds of several hundred feet per minute! Their lives depended upon the engineer and this machine. Hear about the perils of early miners."
- Walk Through Mine Drift: "Created with the help of engineers from the Colorado School of Mines, this Model Mine Drift helps you experience the loud, cramped and difficult work space of a miner."
- Panning for Gold: "Try your luck at Gold Panning. Learn the history and the ancient art that prospectors used to hunt for profitable mining sites. Our "Keep what you Find" panning troughs are seeded."
- What's Mined is Yours: "Why Must We Mine?? If it can't be grown, it must be mined. Everything humans produce, use and consume is derived directly or indirectly from mining."
- Fluorescent Minerals: "See the state's largest collection of Fluorescent Minerals. Enter our darkened room and explore the wonder of these glowing minerals." The newly unveiled display (https://wmmi.org/plan-your-visit/exhibits.html) describes specimens from electric-blue fluorite to vibrant-green willemite under UV light, remounted by "Museum staff and volunteers" who "invested hundreds of painstaking hours." That page's own sentences use em dashes; quote them exactly or not at all.
- Mining in America Interactive Exhibit; Chilean Rescue Pod (from the 2010 Copiapó accident: "trapped 33 men 700 meters (2,300 ft) underground for a record 69 days").
- Yellow Jacket II Stamp Mill: "Discover the historic Yellow Jacket II Stamp Mill, used to crush ore in the search for gold. The mill opens seasonally during the warmer months, depending on weather and temperatures." (https://wmmi.org/)
- Outdoor machinery named in the site's alt text: 1920 Osgood Steam Shovel, Cornwall Steam Engine.
- Reynolds House: "Tour the historic Reynolds House, the lone survivor of Victorian-era farmhouses in northern El Paso County. This Queen Anne-style Victorian farmhouse was built in the mid-1890s and is now on the Colorado Register of Historic Properties." 30-minute tours, "Space is limited; please reserve your spot." (https://wmmi.org/)
- Research library: "over 8,000 publications in our museum's research library. Members of the museum may access and check out publications during normal business hours." Geological Survey and American Mineralogist collections. (https://wmmi.org/research/)

**Visiting** (https://wmmi.org/plan-your-visit/ and https://wmmi.org/plan-your-visit/tickets.html)
- Hours: "WMMI, Colorado Springs, is open Monday – Saturday, 9am – 4pm." (https://wmmi.org/plan-your-visit/exhibits.html; the only page that states regular hours). The home page also lists holiday hours through January 1; don't show dated hours in a concept.
- Admission: $14 Adult; $12 Military/First Responders/Teachers; $12 Seniors 60+/AAA; $9 Student 13+; $7 Child 4–12; Free for children 3 and under with a paid adult; Members free. "Individuals under the age of 16 must be accompanied by a parent or guardian." Online: "booking fees are included in the final price."
- "Handicap accessible parking. Service animals allowed. When machines are operating, it can be quite loud. Hearing protection recommended for those with sensitivities."
- Address: 225 North Gate Blvd, Colorado Springs, CO 80921 (footer and https://wmmi.org/get-involved/legacy-gifts.html). Map link the site uses: https://maps.google.com/maps?q=225+N+Gate+Blvd+Colorado+Springs+CO+80921+US

**Giving, membership, volunteering**
- Donations: "You can make a difference! Support Western Museum of Mining and Industry in its mission of educating the public about the important history of mining and industry as it pertains to the Great American West." "Your donation helps us uphold our mission of educating the public about the history and continuing contributions of mining in the American West through its collection, restoration, and exhibition of artifacts related to mining and its support industries." Artifact donations: the Museum Curator, 719-488-0880 or curator@wmmi.org. (https://wmmi.org/get-involved/donations.html)
- Membership: "Membership has its privileges. Help be a part of our important mission and preserve Colorado History." (https://wmmi.org/) Members "include friends from more than 20 states." Levels for 2026: Individual $45, Family $80, Grandparent $80, Family Plus $125; all include free admission and free monthly lectures (Feb to Nov). (https://wmmi.org/get-involved/membership.html)
- Volunteer (home page): "Want to pay it forward? Give back? Share your skills? WMMI offers a wide variety of opportunities to volunteer: from landscaping and maintenance to Tour Guides, receptionists, archivists and much more. We have flexible schedules and wonderful camaraderie." (https://wmmi.org/) Volunteer page: Events, Administrative Support, Grounds & Maintenance, Tour Guides, Education "In-reach" Support, Programming Support. "All candidates must be 18 or older and undergo a formal application and interview process." (https://wmmi.org/get-involved/volunteer.html)
- Legacy gifts: bequest language with the address and "Attention Legacy Coordinator." (https://wmmi.org/get-involved/legacy-gifts.html)

**Learning**
- Field trips for groups of about 15 or more; the tour "meets Colorado Model Content Standards" and has three parts: mining exhibits and gold panning, the Industrial Revolution and the Corliss engine in action, and a short film. (https://wmmi.org/education/school-trips.html)
- In-Reach lessons in the Schisler-Molloy Museum Library (Birdseed Mining, Pikes Peak Regional History, Simple Machines, Artifact Analysis, Mine Models, Mineral Identification, Rock Identification), docent-led Out-Reach ("If you can't come to the WMMI, we can come to you!", $100 per session), and Outreach Kits ($60 a week). Title One schools get a discount. (https://wmmi.org/education/in-reach-details.html, https://wmmi.org/education/outreaches.html)
- STEAM Camp "sponsored by Orica": "It's fun to learn when learning is fun!" Winter Break camp December 28 to 30 (dated: don't show it on a concept). (https://wmmi.org/education/steam-camps.html)
- Homeschool Days: monthly, "a different STEM or Colorado History topic where we explore in the classroom, in the museum and throughout the historic Museum Campus." (https://wmmi.org/education/homeschool-days.html)
- Monthly Speakers' Bureau Lectures: $5, free for members. (https://wmmi.org/news-events/monthly-lecture.html)

**No testimonials.** The site has no visitor quotes. Use none.

## 5. Contacts

- 225 North Gate Blvd, Colorado Springs, CO 80921. Phone (719) 488-0880 (`tel:7194880880`).
- volunteer@wmmi.org, education@wmmi.org, member@wmmi.org (memberships and donations), curator@wmmi.org, GiftShop@wmmi.org, marketing@wmmi.org (media), rentals@wmmi.org, operations@wmmi.org.
- Contact form: https://wmmi.org/contact.html. Newsletter: https://signup.e2ma.net/signup/1986604/1923180 (the "Join Our Mailing List" page, https://wmmi.org/get-involved/mailing-list.html).
- Social: Facebook https://www.facebook.com/MiningMuseum, Instagram https://instagram.com/westernmuseumminingindustry, X https://twitter.com/COMiningMuseum, LinkedIn https://www.linkedin.com/company/western-museum-of-mining-and-industry/.
- Staff (https://wmmi.org/who-we-are/team.html) are named, but the Team page lists two people as Executive Director (Grant Dewey and Colton Manchester), and a December 7, 2026 news link says "Mining museum names new executive director." **Name no staff member on the home page.**

## 6. Brand

- **Logo:** `photos/brand/logo-stacked.png` (1076×427, transparent): a cog with a copper rim and black teeth around a maroon disc with a cream crossed pick and shovel, over the wordmark "WESTERN MUSEUM OF" (copper) and "MINING & INDUSTRY" (black) in flared small caps. `photos/brand/logo-footer.png` is a 200 px version from the footer. Show the logo as it is; don't animate the cog.
- **Colors** (sampled from the logo file and the live CSS):

| Token | Hex | Where it comes from |
| --- | --- | --- |
| maroon | `#7D0C00` | the site's buttons |
| deep maroon | `#4A0700` | the site's footer and small headings |
| logo maroon | `#5E0000` | the logo's disc |
| copper | `#7D4500` | the logo's rim and "WESTERN MUSEUM OF" |
| cream | `#E9E3B8` | the logo's pick and shovel |
| logo black | `#231F20` | the logo's teeth and "MINING & INDUSTRY" |
| ink | `#222222` | the site's headings |
| white | `#FFFFFF` | the site's ground |

- **Contrast (WCAG):** white on maroon 10.9:1, white on deep maroon 15.9:1, cream on maroon 8.4:1, cream on logo black 12.5:1, copper on white 7.7:1, copper on cream 5.9:1, white or cream on copper 7.7:1 and 5.9:1 (fine for body text and buttons). **Fails:** copper on black 2.1:1, maroon on black 1.5:1, logo maroon on black 1.2:1. Never set maroon or copper text on black, and don't put a maroon button on a black ground without a cream or white border.
- **Type:** the live site sets headings in **Unbounded** (weight 500) and text in **DM Sans** (500); both are Google Fonts. The logo's wordmark is a flared, Roman small-caps serif (closest Google Fonts: Marcellus SC, Cinzel). Each concept is assigned its display face in the concept task.

## 7. What's broken or confusing on the current site

1. **The first screen sells a slogan and a sign.** The h1 area reads "Get in on the action!" over a photo of the museum's own entrance sign and a miner statue. No person appears until about three-quarters of the way down the home page (desktop full capture).
2. **Large blank stretches.** On desktop, an empty band of about 800 px sits between "Check us out on Museum Live!" and Farmhouse Tours, and a gray panel holds only a logo. On phones the page runs about 8,000 px.
3. **The home page's main content is dated.** Its first list is holiday hours (Nov 25 to Jan 1), and it embeds a muted, autoplaying, controls-off YouTube video.
4. **Hours are hard to find.** The "Hours, Tours & Location" page shows admission prices but not the hours or the address; the regular hours appear only on the Featured Exhibit page.
5. **Three mission statements** (home, Mission and History, Board), and the history itself is hidden in three lightbox captions.
6. **A stat strip** ("1970 Open Since," "27 Acres on Campus") with icons.
7. **Two Executive Directors** on the Team page.
8. **Three different donation paths** (a FareHarbor item, the FareHarbor storefront, and a Bloomerang form), and the Donations page buries its button below sponsorship and artifact text.
9. **Stale and broken pages:** the Western Saloon Night page still advertises "Saturday, August 3rd" 2024; ten sitemap URLs under the Sponsors page and one Winter STEAM Camp event URL return 404; the gift shop's "View Downloadable PDF" links to `file:///C:/Users/... (a staff profile folder)` on a staff computer; resource links are doubled (`http://https//…`).
10. **A private page is public:** `/education/education-volunteer.html` says it is "private and meant only for the use of WMMI Educational Volunteers, Interns, and Staff" and lists booked school groups by name. It is in the sitemap. Never show or rebuild its contents.
11. **Stock images** sit beside their own photos (a conference room, pebbles, a treasure chest, a school desk, tomatoes, lockers, a rope, abstract graphics).
12. **Typos and slips** (list as suggested edits; don't fix silently): "WWMI" (STEAM Camp page), "it's large red flywheel" (image alt), "se have a large selection" (gift shop), "Smithsonian Institute" (Team), "Why Must We Mine??" (double question mark), missing serial commas in the headline options above.

## 8. Forms, embeds, and outside links (inventory)

| Thing | Where | Notes |
| --- | --- | --- |
| Tickets (FareHarbor) | https://fareharbor.com/wmmi/items/77485/ | arrival-time windows; link out |
| Donation (FareHarbor) | https://fareharbor.com/wmmi/items/169719/ | link out |
| Donation (Bloomerang hosted form) | a `crm.bloomerang.co/HostedDonation?ApiKey=…` link on the Donations and Financials pages | the key is redacted in the crawl; don't link it in a concept |
| Membership (FareHarbor) | https://fareharbor.com/embeds/book/wmmi/items/77488/?full-items=yes&flow=41147 | |
| Reynolds House tour (FareHarbor) | https://fareharbor.com/wmmi/items/477325/ | |
| Homeschool Days, STEAM Camp, lectures, Western Saloon Night (FareHarbor) | links in `_links.json` | dated; don't show dates |
| Contact form | https://wmmi.org/contact.html | |
| Volunteer interest form | https://wmmi.org/get-involved/volunteer.html | |
| Tour, Out-Reach, Outreach Kit, and Pumpkin Patch field trip inquiry forms | under https://wmmi.org/education/ | |
| Board application form (with file uploads) | https://wmmi.org/who-we-are/board-members.html | |
| Pumpkin patch survey | https://wmmi.org/pumpkin-patch-survey/ | seasonal |
| Newsletter (Emma) | https://signup.e2ma.net/signup/1986604/1923180 and a footer form | on a preview, link out; never post to the real list |
| YouTube embeds | home page (Museum Live!), Machine Videos page | no embeds in concepts |
| Library catalogue | http://opac.libraryworld.com/ ("WMMI LIBRARY") | |
| eMembership card apps | Apple and Google store links on Membership | |

Concepts link out to these; they embed nothing and submit nothing.
