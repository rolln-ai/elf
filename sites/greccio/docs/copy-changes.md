# Copy changes

Every place where this site's words differ from greccio.org, and why. The rule was to keep Greccio's own words as they wrote them. This site changes only:

- dashes, which the series never uses;
- letter case on Wix headings and buttons;
- links that tracked visitors or pointed at an editor;
- labels that had to stand on their own.

Typos in Greccio's text stay as they are. The ones worth fixing are listed as suggested edits in `HANDOFF.md`.

The checks that hold this list to the build:

- `scripts/check-words.mjs` compares every line of content with the crawl in `docs/crawl/`. A line that is not word for word must be in `docs/words-ok.txt`, with its reason. That file has 27 lines.
- `scripts/check-labels.mjs` does the same for every heading, button, and link label. Its exceptions are in `docs/labels-ok.txt`.
- `scripts/copy-check.mjs` fails the build on any em dash or spaced en dash in the output.

## Dashes

The series uses no em dashes and no spaced dashes. Where Greccio's text used " - " or an em dash as a dash, it is set as "to" for a range, a colon or comma for a break, or a new line for a quote's attribution.

### Pages

| Page | Greccio's text | This site |
| --- | --- | --- |
| Our Story | "leaps of faith – requiring obedience" | "leaps of faith, requiring obedience" |
| GPR Properties | the heading "2000 - 2022" | "2000 to 2022" |

### Posts (from the Wix blog)

| Post | Greccio's text | This site |
| --- | --- | --- |
| Gordon and Thea | "one of their only options—a difficult reality" | "one of their only options, a difficult reality" |
| June 2023 Resident Newsletter | "Mobile Market - June 13th & 27th", "Cool Science - June 24th", "Medicare Seminar - June 23rd", "Debt Reduction & Credit Repair - June 1st", "First Time Homebuyer - June 15th", "Garden Secrets - June 8th" | the same with a colon: "Mobile Market: June 13th & 27th", and so on |
| Greccio Housing Neighborhood News | "designed just for you – our donors" | "designed just for you: our donors" |
| Greccio Housing Neighborhood News | "Village at Solid Rock – a new 77-unit", "Bentley Commons – a 192-unit", "Sunrise at Shiloh Mesa – a proposed", "Preservation Initiative – a $3.6mm effort" | the same with a colon |
| Greccio Housing Neighborhood News | "much more to come – stay tuned!" | "much more to come: stay tuned!" |
| Resource Spotlight: No-Cost Food Pantry | "11:00 am - 1:00 pm" | "11:00 am to 1:00 pm" |
| Neighborhood News, Summer 2023 | "thank you for celebrating Greccio's impact! - Lee Patke, Executive Director" | the attribution on its own line |
| Kassi Haynesworth promoted | "Way to go, Kass – we are very proud of you!" | "Way to go, Kass: we are very proud of you!" |
| Pet Cross mobile vet clinic | the quote, then " - Dr. Lisa Thompson" | the attribution on its own line |
| Countdown to Colorado Gives 2022 | the title "COUNTDOWN TO COLORADO GIVES 2022 - REASONS TO GIVE" | "COUNTDOWN TO COLORADO GIVES 2022: REASONS TO GIVE" |
| Cooking Matters: The Family Kitchen | "5:30pm-7:30pm" | "5:30pm to 7:30pm" |

"Between 20 -120 years old" in Neighborhood News is a hyphen spaced on one side, not a dash, and stays as written.

### Newsletter transcripts (March, April, May, June, and August 2026)

The five 2026 newsletters were images only. Their text versions follow the images word for word, with these changes:

| Issue | Printed | This site |
| --- | --- | --- |
| every issue | "concerns - so they" | "concerns: so they" |
| March | "5:30 - 7:00 PM" | "5:30 to 7:00 PM" |
| March | "5 PM-6:30 PM" | "5 PM to 6:30 PM" |
| April | "quick to make—a must" | "quick to make: a must" |
| May | "4:00 - 6:00", "3:00 - 5:00" | "4:00 to 6:00", "3:00 to 5:00" |
| May, June | "K – 2" | "K to 2" |
| June | "Job Prep - Presented by", "College & Career Prep - Presented by" | "Job Prep: Presented by", "College & Career Prep: Presented by" |
| August | "news—Greccio Housing" | "news: Greccio Housing" |
| class schedules | a date, leader dots, and a topic | "Date: topic" |

The transcripts also leave things as printed:

- Photos and logos are left out.
- A QR code reads "[QR code]".
- A row of bank logos reads "[logos of partner banks and credit unions]".
- The printed slip "Resident Resources@greccio.org" stays as printed.
- Staff and partner names stay as printed.

## Letter case

Wix set many headings and buttons in capitals or Title Case. This site sets them in sentence case without changing a word, as Day 14 allowed. The ones visitors see most:

| Greccio's text | This site | Where |
| --- | --- | --- |
| RESIDENT SUPPORT | Resident support | the resident bar and the footer, every page |
| MAKE A PAYMENT | Make a payment | footer |
| HABITABILITY REQUEST | Habitability request | resident bar, footer |
| REQUEST MAINTAINANCE | Request maintenance | footer; also spelled right (the one spelling fix, because it is a button label) |
| JOIN OUR NEWSLETTER | Join our newsletter | footer |
| JOIN OUR INTEREST LIST | Join our interest list | home page, the Jet Wing Flats listing (design review D14) |
| Property Maintenance | Property maintenance | home page section heading, beside "Resident resources" and "How you can help"; What We Do keeps "Property Maintenance" (design review D19) |
| CAREERS | Careers | footer |
| Resident Resources | Resident resources | main menu |
| Our Story | Our story | main menu (the page title stays "Our Story") |
| Call Our Office, Send an Email | Call our office, Send an email | property pages, Teller County |
| NOW LEASING | Now leasing | Bentley Commons, Sunrise at Shiloh Mesa |
| QUALIFYING INCOMES (30-80% AMI) | Qualifying Incomes (30-80% AMI) | Jet Wing Flats, Hybrook Townhomes |
| JANUARY 2024, FEBRUARY 2024 | January 2024, February 2024 | GPR Properties |
| 2021-2022 CONTRIBUTIONS; INDIVIDUAL, CORPORATE AND CHURCH CONTRIBUTIONS; FOUNDATION and GOVERNMENT GRANTS | the same in Title Case | Ways to Give |
| GRECCIO COMMERCIAL REAL ESTATE SERVICES, INC. | Greccio Commercial Real Estate Services, Inc. | Greccio Commercial |
| how YOU can help | How you can help | home page |
| CENTRAL@GRECCIO.ORG | central@greccio.org | Kittyhawk (an email address works in any case; lower case reads as an address) |

Four post titles were all capitals. They are set in Title Case, as Greccio's other post titles are, without changing a word (design review D17):

| Greccio's title | This site |
| --- | --- |
| GRECCIO EXPANDS TO TELLER COUNTY! | Greccio Expands to Teller County! |
| MARCH NEWSLETTER | March Newsletter |
| COUNTDOWN TO COLORADO GIVES 2022 - REASONS TO GIVE | Countdown to Colorado Gives 2022: Reasons to Give (the hyphen set as a colon, as in "Dashes") |
| GRECCIO GARDEN SPOTLIGHT | Greccio Garden Spotlight |

## Links

- **"Click here."** Two links on greccio.org said only "click here":
  - About, "Click here to learn about all the resources that set Greccio Housing apart." The link is now on "learn about all the resources that set Greccio Housing apart", and the words are the same.
  - Properties, "please click here." (the waitlist email). It is now the button "Waitlist inquiry", which opens the same email with the same subject.
- **"CLICK HERE FOR VIBES TIX"** in the June 2023 newsletter stays as written. It is a post, and its link still works.
- **Donate.** Every Donate link goes to Greccio's Colorado Gives page, https://www.coloradogives.org/organization/Greccio. On greccio.org, some Donate links go to Give Lively and others to Colorado Gives. Changed:
  - the Give Lively "DONATE HERE" links in posts;
  - an ow.ly short link with a Facebook tracking tag, in the Countdown post. Its visible words are now the address it names, "coloradogives.org/organization/Greccio".
  - a Colorado Gives link that opened the page's editor (`?mode=edit`).
- **Tracking.** `fbclid`, `__cft__`, and text-fragment (`#:~:text=`) parameters are stripped from every link.
- **Colorado Real Estate Journal.** On GPR Properties, the link pointed at a FlippingBook file in a storage bucket, with a Facebook tracking tag. The line keeps the source and the title as text, with no link.
- **http.** Links to http addresses are upgraded to https.
- **Greccio's own pages.** Links to greccio.org pages that this site has are local links. Links to Wix member profiles are dropped, and the name stays as text.
- **Posts.** Facebook hashtag links and the Wix "Tags:" lines are dropped.

## Joins and short labels

Some lines in the crawl were split across Wix boxes. Here they are joined into one line with a colon, comma, or semicolon:

- the press lines on GPR Properties, Sunrise at Shiloh Mesa, and Greccio Commercial ("2/27/2024: Fox 21 News, …");
- the apartment sizes on the property pages ("Apartments: 1 Bed, 1 Bath, 525 SF; …").

Each one is in `docs/words-ok.txt` with its reason.

A few labels are new, because the site needs them and Greccio's pages have no words for them:

- Skip to content
- the 404 and 410 page text
- "Read it on issuu"
- "Open the PDF"
- the file sizes beside PDFs
- the transcript headings

Each one is in `docs/labels-ok.txt`.

## Headings

- **What We Do.** The page heading "Greccio's Services" is dropped. The page title is "What We Do", and a second heading right under it said the same thing.
- **What We Do, Enrichment.** The two "Enrichment Program & Services" groups on greccio.org are one group here.
- **Volunteer Opportunities.** On greccio.org, the large words over each photo do not always match the card beside it. "Leasing Help" sits over Clerical Help, "Painting" over Painting Projects, and "Adopt A" over Adopt A Family. This site uses each card's own heading, which is Greccio's name for the opportunity, and drops the words over the photos.
- **Teller County.** The office phone on the live page is the fax number, 719-578-0030. The page shows Greccio's main line, (719) 475-1422, and the footer lists the fax as the fax.
