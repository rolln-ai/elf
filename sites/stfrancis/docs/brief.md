# Shared brief: St. Francis Center (Elf Days, Day 11)

Prepared Dec 11, 2026 (America/Denver) from a crawl of https://www.sfcdenver.org/ the same morning. Every designer works from this file. Use only what is here, in `docs/crawl/`, and in `docs/photos/` (see `docs/photos.md`). If a fact is not here with a source, don't use it.

- **Organization:** St. Francis Center (they also write "SFC" and "Saint Francis Center"), Denver, Colorado. Its Day Center is at **2323 Curtis Street, Denver, CO 80205**, in the Five Points / Curtis Park edge of downtown.
- **Live site:** https://www.sfcdenver.org/ (WordPress 6.4 with the "Square" theme, Elementor, Slider Revolution, and Modern Events Calendar; 49 pages and 3 event pages in its sitemap).
- **Status:** "St. Francis Center is a nonprofit institution with roots in the Episcopal Church" (home page). "All gifts to SFC are tax-deductible to the extent provided by law" (https://www.sfcdenver.org/donate/financial/), and it posts its Form 990 public copies (2023, 2024, and 2025) on https://www.sfcdenver.org/who-we-are/news-publications/. "In 1992, SFC incorporated as a non-profit organization" (https://www.sfcdenver.org/who-we-are/history/).
- **Slug and preview host:** `stfrancis`, `https://stfrancis.elf.rolln.ai/` (or `elf-stfrancis.vercel.app` until that host is attached).
- **Before captures:** `src/content/days/stfrancis/captures/` (taken about 4:03 AM, Dec 11, 2026). The phone's first screen is a cropped photo of a key fob with a small orange "Housing Solutions" label, then four icon cards. There is no headline, no Donate button, and no way to tell what St. Francis Center does.
- **Crawl:** one Markdown file per page in [`crawl/`](crawl/), named after the path (`programs-services__day-services.md` is `/programs-services/day-services/`). Headings, paragraphs, list items, buttons, links, forms, embeds, and images are kept in page order. `[IMG]` lines give each image's URL. `crawl/_images.json` lists every image with the pages it appears on, `crawl/_links.txt` every link, and `crawl/_index.json` every page crawled. The site fetches fine with plain HTTP, but everything you need is local; don't load sfcdenver.org while designing. Links in a prototype may point there.

## Why St. Francis Center

St. Francis Center has been Denver's daytime refuge for people experiencing homelessness since 1983, and it now also runs five supportive housing communities, street outreach, and an employment program, with a 2025 photo shoot of real guests holding the keys to their new apartments that a homepage should be built around. It moves Elf Days to the Denver metro and to homelessness and housing, after three days in Leadville (youth and family services), Grand Junction (animal welfare), and Colorado Springs (community public art). Its current site hides all of that: the first screen is a slider of text-baked banner images with no headline and no button, the phone header has no Donate, four icon cards follow, a Colorado Gives Day banner for Dec 8 is still up, the home page runs a statement of values in place of a call to action, and the phone layout scrolls sideways.

## 1. Mission and identity, in their words

- **Mission (https://www.sfcdenver.org/who-we-are/):** "The mission of St. Francis Center is to offer refuge and peace for our community members who experience homelessness, helping them meet their basic needs and transition out of homelessness."
- **Mission, home page version:** "SFC's mission is two-fold – offering refuge and peace for our community members experiencing homelessness and helping people meet their basic needs to transition out of homelessness." (It has a spaced en dash; quote the who-we-are version, or the part after the dash.)
- **What they are (home page):** "St. Francis Center is a nonprofit institution with roots in the Episcopal Church. It has been a transformation hub for people experiencing homelessness in Metro Denver for more than 40 years, offering a wide array of programs to guide individuals transitioning from homelessness to stability."
- **The seal's motto (logo):** "A Place of Peace."
- **Who they welcome (https://www.sfcdenver.org/who-we-are/):** "St. Francis Center's focus has always been to offer a place of refuge for people who are homeless and to provide services with dignity and respect. We continue that tradition today, welcoming all who come whatever their religious or political affiliation."
- **Who the Day Center is for (https://www.sfcdenver.org/programs-services/):** "St. Francis Center is open to adult men and women in the metro Denver area, providing a safe and welcoming environment for people during the day when other shelters are closed or overcrowded."
- **Four key areas (home page, verbatim; the page says "four" and lists five):** "Day shelter services that meet immediate, basic needs. Housing solutions that offer barrier-free permanent supportive housing. Short-term, non-congregate shelter operated in a hotel setting. Employment services that foster economic mobility. Outreach to individuals living unsheltered in the community." The Nov 19, 2026 press release lists the same four areas as "day shelter services to meet immediate, basic needs; permanent, supportive housing and case management and employment services; non-congregate shelter; and outreach to those living on the streets." Don't say "four" over a list of five.
- **Goal (home page):** "Our goal is to provide everyone we meet, or who comes through our doors with the tools needed to achieve stable housing and economic security."
- **Donate page line:** "Help St. Francis Center continue to be a point of transformation for people who are homeless." (home page card) and "Your support of St. Francis Center will help us continue our 40-year history of providing a point of transformation for people who are homeless." (https://www.sfcdenver.org/donate/)
- **2025 campaign line (home page graphic, `photos/brand/campaign-2025-graphic.png`):** "Providing a place of tranformation for people who are homeless" (their typo, "tranformation"; if a concept uses this line, spell it "transformation" and list the fix in its README).
- **A resident's words (https://www.sfcdenver.org/2025-impact-report/, pull quote beside David's story):** "Home is a safe place to go, where I belong, and is my own." This is the only quote you may use. Attribute it to the 2025 Impact Report's success story ("A SFC Success Story"); the story names David. Don't put it beside a different person's face.
- **Core values (https://www.sfcdenver.org/st-francis-center-core-values/), headings verbatim:** "A Community of Peace and Hope," "Quality and Professionalism," "Safety and Wellness," "Justice, Equity, Diversity, and Inclusion," and "Together in Service, Together in Advocacy." The first value's first line: "We offer a place where all are welcomed with dignity, trust, and respect." Don't set the values as five equal cards or numbered circles; one line used where it fits beats all five.

### Headline: what the org does, in their words

Lead with what they do, not the name or the motto. Pick one per concept:

1. **"Refuge and peace for our community members who experience homelessness."** From the mission (who-we-are). A concept may set this clause as the headline and follow it with the rest of the mission ("helping them meet their basic needs and transition out of homelessness").
2. **"A transformation hub for people experiencing homelessness in Metro Denver."** From the home page's first paragraph. The clearest description of the whole organization.
3. **"Helping people meet their basic needs to transition out of homelessness."** The second half of the home page mission; good when the first screen is about the path to housing.
4. **"A place of peace."** The motto on the seal. It's a promise, not a description, so use it as a second line or a closing, not as the only headline.

## 2. Audiences and top tasks

| Audience | Top task | Where it lives today |
| --- | --- | --- |
| Donors | **Donate** online | "DONATE HERE" on `/donate/financial/` goes to https://secure.etransfer.com/StFrancisCenter/donate.cfm (eTransfer). `/donate/` itself only has two buttons, FINANCIAL and IN-KIND. |
| Donors | Give by phone or mail | 303.244.0745; check to St. Francis Center, Attn: Andrew Spinks, 2323 Curtis Street, Denver, CO 80205 (`/donate/financial/`) |
| Donors | Colorado tax credit (HCTC) | `/donate/financial/`: gifts of $250 or more a year qualify for a 25% Colorado Homeless Contribution Tax Credit |
| Neighbors with things to give | **In-kind donations** (urgent and ongoing needs list, drop-off at the "Donation Station") | `/donate/in-kind/` |
| People who need help | **Get help**: first visit, intake hours, Day Center hours, what's offered | `/need-help/`, `/programs-services/day-services/` |
| Volunteers | **Volunteer** (apply online, 18+ for guest contact, 3-month commitment) | `/volunteer/`; application at https://www.volgistics.com/ex/portal.dll/ap?ap=2145380031 |
| Curious neighbors, groups, donors | **Take a tour** (30 minutes, first Friday of each month) | `/events/sfc-tour/`, registration at `/sfc-events/sfc-tour-9am/` and `/sfc-events/sfc-tour-2pm/` |
| People looking for housing | How housing works (OneHome coordinated entry) | `/programs-services/housing/` |
| Job seekers | Employment Services orientation | `/programs-services/employment-services/` |
| Job seekers (staff) | Job openings | `/who-we-are/staff/job-openings/` |
| Supporters | Newsletter signup (Mailchimp) | form on `/who-we-are/news-publications/` |
| Event-goers | Spring PATH Lunch and fall Gala | `/donate/special-events/` (the 2026 gala, Oct 16, has passed) |

**The actions that belong at the top of every concept:** Donate and **Get help** (Need Help?), plus Volunteer. Pick one solid button for the header and phone dock (Donate is the safest; a concept may argue for Get help, since guests use this site too), and make the others text links. A person who needs help today must find the address and today's hours within one tap.

## 3. Facts you may use, each with its source

Use these as written. Don't round, don't restate as a different claim, and don't add a year the source doesn't give. **Never set numbers as a row of big figures (a stat strip).** Use one or two in a sentence where they help a reader act.

### The organization

- "Since 1983, SFC has delivered solutions that address homelessness at every stage" (home page).
- "St. Francis Center, a ministry of the Episcopal Diocese of Colorado, was established by Fr. Bert Womack in June 1983 and initially operated from a leased building on 22nd & Lawrence streets in downtown Denver." In 1986 a loan "made it possible to purchase and begin renovation on our present location at 2323 Curtis Street." (https://www.sfcdenver.org/who-we-are/history/)
- "St. Francis Center is a seven days a week, year-round operation and we could not exist without the support of our volunteers." (https://www.sfcdenver.org/volunteer/)
- "In addition to approximately 300 annual volunteers, St. Francis Center has a dedicated staff of 90+" (https://www.sfcdenver.org/who-we-are/staff/)
- "Everyone is welcome. There are no special requirements, nor proof of identification necessary to register." (https://www.sfcdenver.org/need-help/)
- Leadership (https://www.sfcdenver.org/who-we-are/staff/): Nancy Burke, Chief Executive Officer; Ben Kapnik, Chief Operating Officer; Andrew Spinks, Chief Development Officer; Sarah Taylor, Director of Volunteers and Community Engagement.

### 2025 results (https://www.sfcdenver.org/who-we-are/, "In 2025, St. Francis Center:")

- "Served an average of 496 different guests each day"
- "Served 11,548 different individuals over the course of the year"
- "Retained housing for our residents at a 96% rate"
- "Provided support that led to 595 individuals transitioning to permanent, supportive housing"
- "Facilitated 489 full-time job placements"

From the 2025 Impact Report (https://www.sfcdenver.org/2025-impact-report/): "In 2025, our team assisted more than 9,000 people through our Day Center, while our Street Outreach team conducted more than 10,000 encounters with individuals experiencing homelessness." The report's fact strip (image alt text) also lists "208 Apartments owned/supported by SFC" and "167 Individuals Reunited with Families."

Pick one or two of these for a sentence. Don't pair the 496 a day with the Day Center page's older "approximately 600" (see section 7).

### Housing (https://www.sfcdenver.org/programs-services/housing/ and /who-we-are/history/)

- "St. Francis Center helps adults transition out of homelessness and into permanent housing."
- **Cornerstone Residences at St. Francis Center**, "opened in 2010, is a 50 unit housing facility for people transitioning out of homelessness and poverty."
- **Saint Francis Apartments at Cathedral Square**, at Washington St. and Colfax Ave. (the housing page says 49 units; the history page says 50; don't give a count).
- **The Warren Residences**, at Gilpin and 14th Ave., in the historic Warren Methodist Church, converted in 2020 (the housing page says "50 residents in community"; the history page says "49 studio apartments"; don't give a count).
- **St. Francis Apartments West**, 221 Federal Boulevard, opened January 2025: "The 60-unit supportive housing complex serves older adults experiencing homelessness and co-morbidities."
- "Our Senior Housing program provides case management for 20 individuals."
- "To be considered for our housing opportunities, individuals must go through the OneHome (Coordinate Entry) process to determine potential eligibility for our housing properties."
- "Beyond helping people physically move into housing, we continue to provide case management and support to ensure that they will be successful."

### Day Center (https://www.sfcdenver.org/need-help/ and /programs-services/day-services/)

- Services, verbatim from `/need-help/`: "Showers, restrooms, and hygiene items," "A mailing address for postal and package delivery," "Storage for personal items (available first come, first serve)," "Access to clean clothing, shoes and accessories," "Case workers for problem solving, housing information, and identification assistance," "Transportation aid for medical and employment related purposes," "Behavioral health and Wellness resources," "Access to service providers like Medicaid, Veteran's Representatives and Department of Human Services," "Phone access," "Full-service employment program," "Writing Clinic through the University of Denver Writing Center," and "Open art and music sessions."
- "Storage: SFC provides storage for 550 people" (`/programs-services/day-services/`).
- Day Center hours (`/need-help/`): Monday, Tuesday, Thursday, Friday: 7am to 3pm. Wednesday: 7am to 1pm (closes at 12pm on the 3rd Wednesday of each month for staff meetings). Saturday and Sunday: 7am to 2pm.
- Intake hours (`/need-help/`): Monday, Tuesday, Thursday, Friday: 7am to 2:30pm. Wednesday: 7am to 1pm (12pm on the 3rd Wednesday). Closed on weekends. "Guests are seen on a drop-in basis. We do not make appointments."
- First visit: "First time visitors to St. Francis Center (SFC) will need to complete a short, confidential registration process with our Intake Department. During the process, your photo will be taken for your SFC Access Card."

### Outreach (https://www.sfcdenver.org/programs-services/outreach/)

- "SFC's Outreach Program serves people who are experiencing homelessness and congregating in visible areas in Downtown Denver, such as on the 16th Street Mall, surrounding parks, and hidden campsites not intended for human habitation."
- "The primary focus for the Outreach team is to build relationships with those living on the streets," with goals including "Honoring one's humanity."

### Employment (https://www.sfcdenver.org/programs-services/employment-services/)

- "Our program helps adults develop skills, gain work experience, and connect with full-time employment."
- "ORIENTATION REQUIRED: Tuesdays and Thursdays at 9:00 a.m. at the Day Center" (set it in sentence case).

### Non-congregate shelter

- "In 2025, St. Francis Center began providing non-congregate shelter services at the Comfort Inn in Northfield. These services continued in 2026 at the Stone Creek NCS facility also located in Northfield." (history page)
- A Nov 19, 2026 press release (linked from `/who-we-are/news-publications/`) announces "the May 2027 closure of the Stone Creek hotel." So the hotel shelter is real today but ending. Mention it only as one of the current programs, never as the headline.

### Giving

- "Your financial gift, regardless of the amount, will enable St. Francis Center to continue to provide vital resources to those in our community who are homeless" (`/donate/financial/`).
- "Did you know all contributions to St. Francis Center of a least $250 per year are eligible for a 25% Colorado HCTC income tax credit?" (`/donate/financial/`; note "a least" is their typo).
- Ways to give (`/donate/financial/`): online, by phone (303.244.0745), by mail, workplace giving, car donation (Vehicles for Charity), memorial and tribute gifts, event sponsorship.
- In-kind drop-off (`/donate/in-kind/`): "Please bring donations to the back alley of 2323 Curtis St., Denver, CO, 80205, where you will see a large double door that says "Donation Station". Ring the bell, and someone will come open the door to receive your donations." Hours: Monday, Tuesday, Thursday, and Friday 8am to 3pm; Wednesday 8am to 1pm (12pm on the 3rd Wednesday); Saturday and Sunday 8am to 2pm.
- Urgent needs, first items (`/donate/in-kind/`): men's underwear (boxer briefs, small to large), men's jeans (30 to 36 waist), and towels "(all kinds)"; the full list is in the crawl.
- **Don't use a "cents of every dollar" figure.** The site gives three different ones (see section 7).

### Volunteering (https://www.sfcdenver.org/volunteer/)

- "We offer a hospitable, safe and accepting environment to more than 300 different volunteers who work with us annually."
- "Individual volunteers must be 18 years of age or older in order to volunteer in positions with direct contact with guests."
- "Volunteers are asked to commit to volunteering for at least 3 months."
- "The possibilities for volunteering are as many and varied as the volunteers who donate their time and skill."
- Steps: "an application, tour & interview, and training."

### Tours (https://www.sfcdenver.org/events/sfc-tour/)

- "St. Francis Center provides tours of our Day Center on the first Friday of every month from 9am-2pm." Each tour is 30 minutes; the calendar lists a 9am and a 2pm tour. "Group size is limited to 10 people per group."

### A story

- "Before gaining housing, David moved between shelters and his car, relying on St. Francis Center as a safe place to shower and feel supported. Through the Day Center and Housing Solutions Program, he transitioned into his own apartment" (2025 Impact Report; the source continues with an em dash; stop at "apartment" or end the sentence there). The report's headline: "David has been stably housed for three years." His quote is in section 1.

## 4. Contacts

| What | Detail | Source |
| --- | --- | --- |
| Day Center address | 2323 Curtis Street, Denver, CO 80205 | /who-we-are/contact/ |
| Main number | 303-297-1577 | /who-we-are/contact/ (the Day Services page says 303.297.1576; see section 7) |
| Fax | 303-294-0965 | /who-we-are/contact/ |
| TTY/TDD | 800-659-2656 | /who-we-are/contact/ |
| General email | info@sfcdenver.org | /who-we-are/contact/ |
| Donations (Development) | 303.244.0745 | /donate/financial/ |
| Volunteers, tours, drives | Sarah Taylor, saraht@sfcdenver.org, 720.510.3007 (press zero, ask for Sarah) | /volunteer/ |
| Sponsorships | Andrew Spinks, andrew@sfcdenver.org | /donate/special-events/ |
| Employment Services | 303.244-0763 as written (its tel link dials 303-813-0005) | /programs-services/employment-services/ |
| Off-Site Storage | 2314 North Broadway, Denver, CO 80205; 720-957-2665 | /programs-services/supplemental-storage/ |
| Social | https://www.facebook.com/StFrancisCenter/, https://twitter.com/StFrancisCenter, https://www.youtube.com/channel/UCth-RxfRxzgD618PLdc39dw | footer, /for-further-education-and-advocacy/ |

Use the general email and main number in a footer. Use Sarah Taylor's contact on volunteer and tour links only.

## 5. Brand assets

- **Logo:** the round seal, a tree with two doves inside a ring reading "ST. FRANCIS CENTER" and "A PLACE OF PEACE" (`photos/brand/logo.jpg`, black and olive on white; `photos/brand/StFranLogo_bw.png`, transparent). The header lockup (`photos/brand/stfrancis_logo.png`, 242x102, white) pairs a line-drawn version of the seal with "SAINT FRANCIS CENTER" stacked in a classic roman serif. It's too small to reuse; rebuild the lockup with a webfont and the large seal, or set the name in type beside the seal.
- **Colors, from the current site and its 2025 materials:**
  - Campaign teal `#38A9A3` (the 2025 graphics, the Impact Report pull quote, and the Colorado Gives Day banner).
  - Housing orange `#E37E4A` (the 2025 slider frames and labels).
  - Key-fob green, a deep bottle green near `#0F5F45` to `#014534` (the green house-shaped key fob in the 2025 photos; sampled `#014534` and `#023F37`).
  - The older theme teal `#5BC2CE` with a darker `#4EA3AD`, a soft mint `#A1D4AA` (the green rule under headings), and charcoal `#303436`.
  - The seal's olive and black.

  Check contrast: white text on `#38A9A3` is only about 2.9:1, and on `#E37E4A` about 2.9:1, so neither passes AA for body text. Darken them for text grounds, or use them for large display type, rules, and fills behind dark text. The deep green passes easily with white.
- **Type:**
  - Wordmark: a classic roman serif in small caps (the "SAINT FRANCIS CENTER" lockup). The font file isn't on the site.
  - 2025 Impact Report: a high-contrast serif for headlines and the pull quote (close to Playfair Display).
  - 2025 campaign graphics: a geometric sans (close to Montserrat, which the site also loads).
  - Current site text: Cabin Condensed (headings), PT Sans Narrow, Roboto, and Roboto Slab, all from Google Fonts. These read as dated theme defaults, not brand.

  A concept should keep the brand's character (a classic serif with dignity, the teal and orange of the current campaign, the green of the key fob), may pick a modern webfont close to the wordmark or the Impact Report serif, and should justify its body face. A neutral hairline editorial look read as "boring" on Day 8.
- **Brand objects worth knowing:** the green, house-shaped key fob with the seal on it (in three of the 2025 photos, and on the current home page), the maroon awning reading "St. Francis Center" on Curtis Street, and the SFC Access Card each guest gets at intake.

## 6. Photo inventory

See [`photos.md`](photos.md): 46 photos with sizes, sources, the pages they appear on, descriptions for alt text, and a "Strongest full-bleed candidates" list. The strongest are the 2025 Marc Piscotty photos (keys, the Day Center desk) and the 2017 set of guests, volunteers, and the Curtis Street building. Rules there: credit Marc Piscotty, never use the two Gemini AI images or the theme's demo stock, and don't name anyone in a photo.

## 7. What's broken or confusing on the current site

- **No headline, no button on the first screen.** The hero is a Slider Revolution carousel of four PNG banners with text baked into the images (for example a key fob close-up with an orange "Housing Solutions" label). A visitor can't tell what St. Francis Center does until the "St. Francis Center" heading far below.
- **No Donate in the phone header,** only a hamburger. On desktop, "Donate" is a dropdown, not a button. The donate page itself has two all-caps buttons (FINANCIAL, IN-KIND) and the heading "Donate" twice; the actual online form is two clicks away on `/donate/financial/`.
- **Four icon cards** (Programs & Services, Need Help?, Donate, Volunteer) with circled icons, the generic template pattern.
- **Out-of-date content on the home page:** a "Please remember St. Francis Center on Colorado Gives Day, December 8th" banner, three days after the day. `/donate/special-events/` still promotes the Oct 16, 2026 gala as upcoming. COVID-era update pages (2020 to 2021), the 2019 and 2020 gala pages, and a 2019 ballot-measure page (`/initiative-300/`) are still live.
- **The phone layout scrolls sideways:** the full-page phone capture is 395 px wide on a 390 px screen.
- **An AI-generated image** (`Gemini_Generated_Image_...png`) illustrates the financial donation page.
- **Numbers that disagree:** guests per day (496 on /who-we-are/ for 2025, "approximately 600" on /programs-services/day-services/); Cathedral Square units (49 vs 50) and Warren Residences (50 residents vs 49 studios); share of funds spent on programs ("Eighty-six cents of every dollar" on /donate/financial/, "a full 91%" on /donate/in-kind/, "82% of expenses" in the 2025 Impact Report); the main number (303-297-1577 on /contact/, 303.297.1576 on /day-services/); the Employment Services number shown (303.244-0763) doesn't match its tel link (303-813-0005).
- **The footer "Hours" link** jumps to a text fragment for "Sunday: 7:00 a.m. – 5:00 p.m.," which matches no current hours.
- **Empty or orphan pages:** `/1854-2/` (an untitled page holding a 2021 gala flyer), `/2020-gala-save-date/`, and `/events/locations/`.
- **Typos and leftovers:** "tranformation" (2025 graphic), "a least $250" and a stray "six" after "HCTC website" (`/donate/financial/`), and a superscript "rd" that drops onto its own line on `/programs-services/day-services/`. Two different Volgistics application URLs (`/ex/portal.dll/ap?ap=2145380031` and `/appform/2145380031`) are linked from `/volunteer/`.
- **The home page reads as an About page:** a 70-word history paragraph, the mission, a five-item list, a goal, and a 90-word justice, equity, diversity, and inclusion statement, with no next step for a guest, donor, or volunteer.

## 8. URL map

`docs/url-map.csv` lists all 49 sitemap pages, the 3 event pages, 2 events-plugin system pages, and 2 linked PDFs, with a proposed status for each (most `kept`; COVID updates and past-event pages proposed as 301s to their parent, `/1854-2/` as 410). The build confirms each row.
