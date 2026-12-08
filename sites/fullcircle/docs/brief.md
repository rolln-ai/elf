# Shared brief: Full Circle of Lake County (Elf Days, Day 8)

Prepared Dec 8, 2026 (America/Denver) from a crawl of https://www.fullcircleleadville.org/ the same morning. Every designer works from this file. Use only what is here, in `docs/crawl/`, and in `docs/photos/`. If a fact is not here with a source, don't use it.

- **Organization:** Full Circle of Lake County, Inc. ("Full Circle"), Leadville, Colorado.
- **Live site:** https://www.fullcircleleadville.org/ (Squarespace, about 46 public pages, many of them unfinished template pages).
- **Status:** registered 501(c)(3) (their words on https://www.fullcircleleadville.org/donate-here). IRS EIN 84-1386727 per ProPublica Nonprofit Explorer (outside source; don't print it on a page).
- **Slug and preview host:** `fullcircle`, `https://fullcircle.elf.rolln.ai/` (or `elf-fullcircle.vercel.app` until that host is attached).
- **Before captures:** `src/content/days/fullcircle/captures/` (taken at 4:15 AM, Dec 8, 2026).
- **Crawl:** one Markdown file per page in [`crawl/`](crawl/). Headings, paragraphs, list items, buttons, and image alt text are kept in page order. Lines starting `[IMG]` list each image's Squarespace URL.

## Why Full Circle

Full Circle has served Leadville and Lake County since 1991 with youth mentoring, family supports, and immigrant services, and it moves Elf Days into the mountains and onto a cause (a bilingual family resource center for an immigrant community) after three Front Range days on low vision, the arts, and youth gardening. Its current site buries the things people come for: the phone first screen is a photo of the building with no Donate, Volunteer, or Get help in sight, and the help form is three menu levels down. About half its pages and images are unfinished Squarespace template filler (Lorem ipsum, "Dream it. Build it.", stock cabins, and fake headshots), while its real photos of kids on summits, ice rinks, and aspen trails, and its staff laughing in front of their mural, are strong and almost unused.

## 1. Mission and identity, in their words

- **Mission:** "Full Circle of Lake County empowers our community through youth development, family supports, immigrant services, and resource connection." (https://www.fullcircleleadville.org/)
- **Vision:** "We envision an inclusive community where youth and families thrive." (https://www.fullcircleleadville.org/)
- **Misión (Spanish):** "Full Circle of Lake County potencia a nuestra comunidad a través del desarrollo de la juventud, el apoyo a la familia, los servicios para inmigrantes y la conexión con recursos." **Visión:** "Imaginamos una comunidad inclusiva donde los jóvenes y las familias prosperen." (https://www.fullcircleleadville.org/nuestros-valores)
- **Values** (home page, each with a paragraph in `crawl/home.md`):
  - **Connection:** "We work collaboratively with community members, partners, and funders to achieve our mission. We aim to offer inclusive environments that foster strong relationships. We strive to bring people together to build a more resilient community"
  - **Equity:** "We are committed to social change that advances the health, wellbeing, and fairness for all people, especially our immigrant community. …"
  - **Community Voice:** "We strive to include and amplify diverse voices at decision-making tables, and language justice is a priority. We share power with youth and families who are impacted by our programs and aim to build our team from within our own community."
  - **Empathy:** "We offer prevention-based programs and services that are trauma-informed, built on a foundation of respect and inclusiveness. …"
- **Language access** (site footer, every page): "Full Circle of Lake County has staff available to provide all services in both English and Spanish to anyone who requests it. Should you need service support in another language, please reach out to us via our social media messaging or at frc@fullcircleleadville.org so that we can set up the appropriate interpretation for your needs."
- **Donate page headline:** "YOU Make HOPE Possible in Lake County!" and "Thank you for helping keep hope close to home." (https://www.fullcircleleadville.org/donate-here)
- **Work at Full Circle:** "Full Circle is built around the ideal that every youth and family in Lake County should know they have a supportive ally who's dedicated to ensuring they'll thrive." (https://www.fullcircleleadville.org/join-our-team)
- **Place:** Leadville and Lake County, a high mountain town. The building at 115 E 7th St. is a long grey clapboard building with red-orange trim, a painted mural on the front, and round interpretive signs (see photos). The mural was covered by the Leadville Herald Democrat, "New Mural Adorns Full Circle's Building," January 12, 2022 (listed on https://www.fullcircleleadville.org/in-the-news).

## 2. Audiences and top tasks

Most of the people Full Circle serves are Lake County families, many of them Spanish-speaking immigrant families, plus youth from 4th grade through high school. Staff bios say most of the team is bilingual and from Leadville.

| Audience | Top task | Where it lives today |
| --- | --- | --- |
| A family that needs help (rent, basic needs, diapers, benefits, a resource) | Ask for help: fill out the Self Referral Form or call (719) 486-2400. A team member calls back within two business days. | `/family-resource-center` (Squarespace form), phone in footer |
| Immigrant neighbors | Citizenship test practice, legal referrals, DACA nights, Know Your Rights, driver's license workshops | `/immigrant-services` |
| Parents | Active Parenting classes (English and Spanish), 1:1 coaching, home visiting | `/family-services` |
| Youth and their parents | Join a group (4th and 5th grade by referral; 6th, 7th and 8th, and high school open to any Lake County student) | `/mentoring`, `/middle-school`, `/high-school` |
| Teachers, school and health staff | Refer a 4th or 5th grader to the mentor program | Google Form https://forms.gle/HWjaEogGEse3eWUA7 (header link "Refer a Youth to Mentor Program") |
| Volunteers | **Become a mentor** (the main volunteer path) | `/mentors`, application form on `/mentor-match` |
| Current mentors | Report mentor hours | Salesforce form https://fullcircleleadville.my.salesforce-sites.com/mentorUpload/FC_Site_MentorUpload |
| Donors | **Donate** through Colorado Gives (one-time, scheduled, or monthly) | https://www.coloradogives.org/donate/FullCircleofLakeCounty and https://www.coloradogives.org/organization/FullCircleOfLakeCounty |
| Partner agencies | Refer a client to the Family Resource Center | `/for-frc-partner-agencies` (Squarespace form) |
| Board candidates, job seekers | Join the board, see open jobs | `/bod`, `/join-our-team` |

**The three actions that belong at the top of every concept:** Donate, Become a Mentor (their volunteer path), and Get help (Self Referral Form or the phone number). Spanish access ("Español") should be visible from the first screen, since language justice is one of their stated values.

## 3. Facts you may use, each with its source

Use these as written. Don't round, restate as a different claim, or add a year the source doesn't give.

### History

- Mentoring since 1991: "Since 1991 Full Circle has recruited and trained volunteer mentors from the community who are passionate about building strong, positive, and sustainable relationships with the youth of Lake County." (https://www.fullcircleleadville.org/mentors)
- "Since beginning as a two-generation mentoring project back in 1991, Full Circle of Lake County has been well known around town as a youth-serving organization." (https://www.fullcircleleadville.org/blog/program-highlight-youth-development-programs)
- "Full Circle has offered High School prevention programs since the 1994-1995 school year." (https://www.fullcircleleadville.org/high-school)
- "The Family Resource Center is Full Circle's newest addition." (https://www.fullcircleleadville.org/family-resource-center)

### Numbers (from the undated "By the Numbers" report on https://www.fullcircleleadville.org/blog)

The page says "this year" and gives no year. Its sitemap entry was last modified Nov 13, 2025. If you use a number, say "this year" as they do or leave the year out, and link the report. **Never set these as a row of big numbers (a stat strip).** Put one or two in a sentence where they help a reader act.

- 254 youth engaged across mentoring and out-of-school time
- 30 active mentors showing up week after week
- 584 households supported via the Family Resource Center
- 57,668 diapers distributed to Lake County families
- 558 resource connections so families didn't navigate alone
- $299,923.67 in cash-value resources returned to our community (housing and other basic needs $267,942.12; cash stipends to participants $7,950.00; diapers and baby essentials $24,031.55; partner-linked supports not included)
- 311 pro-social youth-directed activities; 78% average participation
- 85% of youth report growth in 3 or more of 5 social-emotional focus areas; 100% report connection to a trusted adult
- Mentors contributed 689 volunteer hours; mentor pairs met for 213 activities
- Active Parenting: 27 graduates. Immigrant support: 25 participants.
- "Where We're Going Next": "Expand mentor training and recruitment to reduce the youth waitlist" and "Offer additional youth programming options aligned with student interests and schedules"

### Real quotes and stories (attribute exactly as the site does)

- "Because of you, I could breathe again." / "I'm forever grateful you helped my baby with diapers when she was just 3 months old. Thank you for keeping this program going through the hardest times." Attributed to "Lake County parent, speaking about Full Circle's diaper program." (https://www.fullcircleleadville.org/donate-here)
- "A 4th-grader faced the free-throw line, hesitant. Her mentor guided her through small steps: bend, breathe, bounce, shoot. The ball swished through, and something clicked. That same afternoon she began a homework planner." (https://www.fullcircleleadville.org/blog; the original joins the second sentence with an em dash: keep their words, but our own layout text must not use em dashes)
- Youth focus-group answers to "What were the most important skills you gained from this program?": "to not give up and keep trying;" "be more social;" "socializing;" "be a supportive friend;" "being more respectful;" "how to be a better person". (https://www.fullcircleleadville.org/blog/program-highlight-youth-development-programs)

### Programs

**Youth development** (all rooted in CASEL's five SEL competencies: Self-Awareness, Self-Management, Social Awareness, Relationship Skills, Responsible Decision Making; https://www.fullcircleleadville.org/our-approach)

- **4th & 5th Grade SEL Adventure Groups:** open to 4th and 5th graders in Lake County referred by a teacher or a social or health care professional; meet weekly after school and on some Fridays; transportation and snacks provided; eligible for Mentor Match. (https://www.fullcircleleadville.org/mentoring)
- **Middle School Adventure Groups:** 6th grade, and 7th and 8th grade. After school and some Fridays; indoor and outdoor recreation, arts and crafts, movie nights, Random Acts of Kindness lessons and kindness projects, community service. Open to any Lake County student in those grades; transportation and snacks provided. (https://www.fullcircleleadville.org/middle-school)
- **High school:** W(rec)k-Less (prosocial activities "from swimming to outdoor sports, from arts & crafts to movie nights"), Youth Action Squad (YAS: community surveys on health and safety, findings shared with school leadership, local government, and law enforcement), and Be Awesome (weekly lunchtime leadership group). Open to any Lake County high school student. (https://www.fullcircleleadville.org/high-school)
- Other group names on the site: Cloud City High School groups, SELOOST 7/8th Girls, SELOOST 7th/8th Boys, SELOOST 6th Girls, SELOOST 6th Boys, Mentoring Adventure Girls, Mentoring Adventure Boys (blog post above), and Latinas In Political Strength (LIPS) on the Spanish youth page (https://www.fullcircleleadville.org/desarollo-juvenil). LIPS has no description; leave it out unless you need the full list.

**Mentoring Program** (https://www.fullcircleleadville.org/mentors)

- "Our Mentoring Program aims to train adult volunteers to guide Lake County youth by building trust and modeling positive behavior."
- Goals: Strong Relationships, New Experiences, Positive Influence, Build Community (each with a one-line description on the page).
- Am I qualified? At least 18; pass background checks; "Possess warmth, openness, patience and a willingness to listen"; and more.
- Responsibilities: commit to at least one year; meet with youth at least 4–6 hours per month; weekly contact; one training per year; monthly mentor-youth activities.
- What we provide: orientation, training, monthly communication with staff, mentor support meetings, monthly planned activities, specials at participating establishments, free equipment use from partners.
- Match pairs "spend about 1 hour per week together."

**Family supports** (https://www.fullcircleleadville.org/family-services)

- Active Parenting Classes in English and Spanish, 6 weeks, usually 5:30–8pm. "Dinner and childcare are provided." (The page still says "beginning in 2022"; don't repeat a date.)
- 1:1 Parent Coaching for parents who finished a class series.
- Growing Great Kids Home Visiting Program for families of children birth to 36 months.
- Diaper program (https://www.fullcircleleadville.org/donate-here).

**Family Resource Center** (https://www.fullcircleleadville.org/family-resource-center)

- Main client services: Family Goal Planning, Resource Support, Resource Connections, Financial Assistance.
- "To get the process started quickly, please fill out the Self Referral Form below. A member of our Family Resource Center Team will contact you within two business days to begin next steps."
- "At this time it is best to call ahead to schedule a time with one of our coordinators or complete the form and one of them will call you."
- Donate page meta description also lists "SNAP and unemployment benefits application assistance, basic needs support."

**Immigrant Services** (https://www.fullcircleleadville.org/immigrant-services)

- "Our fully bilingual staff" facilitate workshops for citizenship testing practice and updates to legislation that affects immigrants, and provide referrals to legal services, housing assistance, food assistance, basic needs supports, and income recovery application assistance.
- "Full Circle is committed to bringing valuable informational opportunities for our immigrant neighbors into the Leadville/Lake County community, including DACA Information Nights, Know Your Rights trainings, and Drivers License Information Workshops."

### Donating (https://www.fullcircleleadville.org/donate-here)

- Gifts go through Colorado Gives. Buttons: "Schedule My Colorado Gives Gift," "Become a Monthly Supporter," and "Donate."
- "Your gift is processed safely through the Colorado Gives platform, and you'll receive a tax receipt right away."
- "Your steady support creates the kind of stability families count on" followed by "diapers when money is tight, trusted adults for local youth, and warm, welcoming spaces that feel like home." (the original joins these with an em dash)
- Today, Dec 8, 2026, is Colorado Gives Day. The page's "schedule your gift" language is tied to it. A concept may use it, but should still read correctly after today (for example, a plain Donate button that always works).

### Funders named on the site

Tony Grampsas Youth Services, Colorado Health Foundation, El Pomar Foundation, Caring for Colorado Foundation, The Summit Foundation, Vail Ski Resort/Beaver Creek Ski Resort and EpicPromise Foundation (https://www.fullcircleleadville.org/blog/program-highlight-youth-development-programs). The /our-approach page also shows logos for the Colorado Department of Human Services and "Partner of Food Bank of the Rockies." Also: "This institution is an equal opportunity provider" (keep this line wherever the food bank partnership appears).

### In the news (https://www.fullcircleleadville.org/in-the-news)

- Leadville Herald Democrat, May 18, 2023: "Full Circle Hires Contreras as Director"
- Leadville Herald Democrat, Jan 12, 2022: "New Mural Adorns Full Circle's Building"
- Colorado Public Radio, July 23, 2020: "In Leadville, Coronavirus Exposes Existing Inequalities And A Desire For Change"
- Urban Institute, April 2021: "Eviction Prevention and Diversion Programs: Early Lessons from the Pandemic"
- Leadville Herald Democrat, Oct 7, 2020: "UNC to Offer Multiple Months of Rent Help"
- Caring for Colorado Foundation, 2021: COVID-19 Relief and Recovery Funding Report

## 4. Contacts

- **Address:** Full Circle of Lake County, 115 E 7th St., Leadville, CO 80461. Mail: P.O. Box 622.
- **Phone:** (719) 486-2400
- **Family Resource Center email:** frc@fullcircleleadville.org
- **Social:** Instagram https://www.instagram.com/fullcirclelakecounty and Facebook https://www.facebook.com/fullcirclelakecounty. (The site's Twitter icon links to twitter.com itself, not an account. Drop it.)
- **Hours:** the site gives three different sets. Show the footer set unless Haydn decides otherwise, and flag it:
  - Footer, every page: "Monday-Thursday: 8:00am-4:00pm Friday: CLOSED"
  - Home page: "Monday - Friday 8:30a.m - 5p.m."
  - Family Resource Center page: Monday and Tuesday 8 am–4 pm, Wednesday "1 9m-4 pm" (a typo), Thursday 8 am–4 pm, Friday 8 am–2 pm. The partner page gives Wednesday as 11 am–4 pm.
- **Staff** (https://www.fullcircleleadville.org/staff). Photos are in `photos/` where they exist.
  - Eudelia Contreras, Chief Executive Officer, Eudelia@FullCircleLeadville.org
  - Jennifer Young, Chief Strategy Officer
  - Lisa Sandoval, Chief Financial Officer
  - Stacy Contreras, Family Resource Center Manager
  - Adriana Rodriguez, Immigrant Support and Basic Needs Coordinator, adriana@fullcircleleadville.org
  - Linda Leal, Family Support and Basic Needs Specialist (no photo)
  - Angel Martinez, Youth Development Manager
  - Zulay Castrillon, Mentor Program Specialist
  - Maira (also written "Saira") Martinez, Youth Development Specialist (no photo; name differs within her own bio)
  - Program pages still name earlier contacts (Reuben Hansen, Margarita Perea, Obed Tarango, "Luciano," "Giulia"). Don't use those names; route program questions to the main phone.
- **Board** (https://www.fullcircleleadville.org/bod): Kit Trainor (Co-President), Fatima Lizardo (Secretary), Amber Rossman (Immediate Past-President, term ended 12/25), Bianca Gonzales, Jessica Wolinsky, Vianca Gonzales, Colter Christianson, Cipriano Gurrola Navarro.

Staff bios are personal and long. A homepage may name and picture staff (they are the face of the place), but quote bios only briefly and never invent a line for them.

## 5. Brand assets

- **Logo:** a round mark of eight purple figures holding hands in a circle around a spiral, inside a ring. The seal version sets "FULL CIRCLE OF LAKE COUNTY" around the top and "YOUTH & FAMILY SERVICES" around the bottom. Files: `photos/brand/logo-mark-purple.png` (mark only, transparent, 1739 px) and `photos/brand/logo-seal-purple.png` (seal with words, transparent, 2113 px). Redraw it as SVG if you need it crisp; don't change its shape.
- **Logo purple:** `#5C2774` (sampled from the PNG). This is their one fixed brand color.
- **Other colors they live with** (not a guide, just what's in their world): the building's grey clapboard and red-orange trim; the front mural's rainbow bands of lilac, teal, coral, mustard, and deep blue mountains; winter whites and ice blues in their activity photos; aspen gold in the bike photo.
- **Type on the current site:** Poppins for body and nav, Esteban in places. No type is part of their identity, so you're free to choose.
- **Flyers** in `photos/brand/flyer-*.jpg` (Spanish mentor appreciation invite, child care providers flyer, hiring post, "Future Town Leadville" poster, parenting workshop post). They show the hand-drawn, bilingual, community-flyer voice of the place. Reference only; don't put them on a homepage.

## 6. Photo inventory

All in [`photos/`](photos/), resized to at most 2400 px on the long edge (JPEG). The largest original of each is at its Squarespace URL in `crawl/` (add `?format=2500w`). These 24 are the organization's own photos. **Use only these.**

| File | Size | What it shows (alt-text notes) | Where it appears today |
| --- | --- | --- | --- |
| `building-front-winter.jpg` | 2048×1536 | Full Circle's long grey clapboard building with red-orange trim and round signs on the facade, snow on the roof edge and the ground, blue sky. No people. | Home hero |
| `building-signs-migratory-species.jpg` | 2400×1800 | Close-up of the round painted signs on the building: the Full Circle of Lake County seal and bilingual "Migratory Species / Especies Migratorias" panels. No people. | Staff page |
| `youth-hike-summit-rocks.jpg` | 2048×1536 | Five kids in jackets, seen from behind, stand on a rocky mountain summit looking out over a wide valley and clouds. | Home ("Our Vision" block) |
| `youth-bikes-aspens.jpg` | 2016×1512 | About eight youth in helmets stand with mountain bikes on a path through bright gold aspens, smiling at the camera. | Our Approach |
| `youth-sledding-tubes.jpg` | 1440×1920 | Kids piled on snow tubes at the bottom of a sledding hill, pines and blue sky behind. | Home Instagram feed |
| `ice-skating-huck-finn-rink.jpg` | 1440×1080 | Wide shot of kids skating on an outdoor rink under a bright blue sky, town buildings and mountains behind. Their caption: skating "at Huck Finn." | Home Instagram feed |
| `ice-rink-wide.jpg` | 2400×1800 | Same outdoor rink, wider, skaters and a few skate trainers on blue ice. | Join the Community |
| `girls-laughing-on-ice.jpg` | 1800×2400 | Two middle school girls sitting on the ice laughing, one in a grey hoodie, one in a white jacket. Their caption: "Middle school girls laughing on the ice at the ice rink during a 7/8th Grade Girls Group ice skating activity." | Blog post |
| `boy-skating-with-trainer.jpg` | 1440×1440 | A grinning boy in a blue hoodie pushes a blue skate trainer on an outdoor rink at dusk, snowbanks behind. | Donate page |
| `boys-in-pine-forest.jpg` | 1440×1440 | Three boys in a pine forest, the nearest smiling up at the camera in a grey T-shirt. | Blog |
| `two-boys-thumbs-up.jpg` | 1883×2400 | Two boys indoors at what looks like a pool facility, one in glasses giving a thumbs up. | Blog |
| `boy-holding-kitten.jpg` | 1099×2400 | A boy in a hoodie holding a small kitten wrapped in a towel. | Donate page |
| `youth-group-circle-indoors.jpg` | 1280×960 | A group of teens and a leader sitting in a circle on couches and the floor in a bright room with arched windows. | Blog post |
| `fourth-fifth-grade-collage.jpg` | 1080×1080 | Four-photo Instagram collage of 4th and 5th graders: a sleepover pile, girls on phones, two girls playing chess, boys in a gym. Purple border. | Home Instagram feed |
| `thank-you-vail-beaver-creek-collage.jpg` | 1080×1080 | Instagram thank-you collage to Vail and Beaver Creek (#EpicPromise): summit hike, climbing wall, a group outdoors, the ice rink. Has text baked in. | Home Instagram feed |
| `eudelia-contreras-portrait.jpg` | 410×435 | CEO Eudelia Contreras smiling, seated on a dark couch with patterned pillows. Small file. | Home Instagram feed (hiring news) |
| `staff-eudelia-contreras.jpg` | 1800×2400 | Eudelia Contreras laughing with cotton candy in front of the building's rainbow mountain mural. | Staff |
| `staff-jennifer-young.jpg` | 1800×2400 | Jennifer Young in a straw hat tossing pink cotton candy in front of the mural. | Staff |
| `staff-lisa-sandoval.jpg` | 960×1280 | Lisa Sandoval smiling with a cone of cotton candy in front of the mural. | Staff |
| `staff-stacy-contreras.jpg` | 1800×2400 | Stacy Contreras laughing, holding cotton candy, in front of the mural. | Staff |
| `staff-adriana-rodriguez.jpg` | 960×1280 | Adriana Rodriguez in green taking a bite of a heart-shaped cotton candy, mural behind. | Staff |
| `staff-angel-martinez.jpg` | 1800×2400 | Angel Martinez with his arms up, looking up at tossed cotton candy, mural behind. | Staff |
| `staff-zulay-castrillon.jpg` | 1800×2400 | Zulay Castrillon smiling with cotton candy in front of the mural. | Staff |
| `staff-cotton-candy-mural.jpg` | 1800×2400 | A staff member in a Full Circle T-shirt and glasses eats cotton candy in front of the mural. Not named on the site. | Blog |

**The mural** behind the staff photos is a painted rainbow over layered blue and purple mountains. Large hand-lettered words arc over it; the visible letters read "…PERTENECES" and "YOU BELO…" (probably "you belong" in English and Spanish). That's a reading of a photo, not their published copy, so don't quote it as text unless Haydn confirms it.

**Don't use any other image from their site.** About 65 images on fullcircleleadville.org are leftover template stock from Squarespace, Unsplash, and Stocksy: mountain lakes and cabins (`Aro_Ha_*`), silhouettes at sunset, campfires, white interiors (`Stocksy_*`), a coffee cup, a marshmallow board, a hammock, a cutting board, and three stock headshots (`Rectangle_25/26/27`). None of them are Full Circle's people or place. Sponsor logos were not copied; they are on the live /our-approach page if a funders list ever needs them.

## 7. Forms, embeds, and outside links (inventory)

Every one of these has to land somewhere in a full build. A homepage concept only needs to show where the main ones go.

| Thing | Type | Where |
| --- | --- | --- |
| Self Referral Form (Family Resource Center) | Squarespace form | `/family-resource-center` |
| Partner Agency Staff Referral Form | Squarespace form | `/for-frc-partner-agencies` |
| Become a Mentor application | Squarespace form | `/mentor-match` |
| Newsletter signup ("Subscribe to Our Newsletter") | Squarespace form | `/immigrant-services` and others |
| General Interest / quarterly newsletter form | Squarespace form | `/jointhecommunity` |
| Refer a Youth to Mentor Program | Google Form | https://forms.gle/HWjaEogGEse3eWUA7 |
| Board interest form (embedded) and application | Google Forms | `/bod`, https://forms.gle/sutm3whSni7zPZwu6 |
| Calendar of Events | Google Calendar embed | `/calendar-of-events` |
| Mentor hours | Salesforce site | https://fullcircleleadville.my.salesforce-sites.com/mentorUpload/FC_Site_MentorUpload (an older `secure.force.com` link is still on /mentors) |
| Donate | Colorado Gives | https://www.coloradogives.org/donate/FullCircleofLakeCounty and https://www.coloradogives.org/organization/FullCircleOfLakeCounty |
| 2025 financial audit | Google Drive PDF | linked from `/financial-audit` |
| News PDFs | Squarespace files under `/s/` | `/in-the-news` |
| Instagram feed | Squarespace Instagram block | Home |
| Language picker ("English") | header widget | every page |

## 8. What's broken or confusing on the current site

1. **The phone first screen is a photo of the building and nothing else.** The only text, "Welcome to Full Circle," is purple on a busy photo and hard to read. Donate, Volunteer, and Get help are all hidden in the menu.
2. **On desktop the nav is two rows of tiny text** with ten items, and the header Donate link skips their own donate page and goes straight to Colorado Gives.
3. **Getting help is buried.** The Self Referral Form sits at the bottom of `/family-resource-center`, three levels down under "Family & Immigrant Services" in the menu. There is no "I need help" path anywhere at the top.
4. **Unfinished template pages are public and indexed.** `/programs`, `/youth-development`, `/youth-developme-copy`, `/desarollo-juvenil`, `/apoyo-de-familias-e-imigrantes`, and `/nuestros-valores` show Squarespace filler ("It all begins with an idea. Maybe you want to launch a business…", "Dream it. Build it. Grow it. Sell it.", "Shop Now"). `/commercial`, `/residential`, and `/experiential` are Lorem ipsum design portfolios. `/contact` lists email@example.com and (555) 555-5555. `/4th-5th` says "Explain how the program works…".
5. **About 65 of the site's images are template stock** (see section 6), including fake staff headshots and cabin interiors.
6. **Spanish is half built.** Spanish pages exist but are mostly placeholder or empty (`/mentores`, `/noticias`), though every service is offered in Spanish.
7. **Three different sets of hours** (section 4) and a typo ("1 9m-4 pm").
8. **Stale content:** parenting classes "beginning in 2022," "Through 2023 we will continue to formalize our Immigrant Services offerings," program contacts who no longer appear on the staff page, a blog last updated in 2023 apart from the impact report.
9. **Broken or odd links:** buttons to `fullcirclebeta.squarespace.com/...` (a staging domain), a Twitter icon that links to twitter.com, a duplicated home page at `/work-1`, a hidden mentors duplicate at `/a7a9dc08-…`, and a staff page where Zulay Castrillon and Maira Martinez each appear twice.
10. **No page titles or meta descriptions** on most pages ("Services 3," "General 1," "Services 4" are real page titles).
11. **The Instagram feed on the home page is from 2023** and pulls emoji-heavy captions into the page.
12. **The impact report is good and invisible.** The best content on the site (the "By the Numbers" report with the free-throw story) lives at `/blog` with no link that says what it is.

## 9. House rules for every concept

- Use only the words, facts, and photos above. Never invent copy, stats, quotes, names, prices, or dates.
- Oxford commas always. No em dashes in anything we write (headings, buttons, alt text, README). Where the org's own sentence has one, leave the quote alone or quote around it.
- No stat strips, no stock photos, no fake quotes, no AI-slop patterns (see BUILD_STANDARD.md, "No AI-slop design").
- Lead with people (docs/science-led-design.md, rule 1): the first screen shows Full Circle's own kids, families, or staff.
- Donate, Become a Mentor, and Get help visible at the top on desktop and phone. A visible way to Spanish.
- Noindex on any preview. No outreach. No merging. No hub changes.
