# Shared brief: Roice-Hurst Humane Society (Elf Days, Day 9)

Prepared Dec 9, 2026 (America/Denver) from a crawl of https://rhhumanesociety.org/ the same morning. Every designer works from this file. Use only what is here, in `docs/crawl/`, and in `docs/photos/` (see `docs/photos.md`). If a fact is not here with a source, don't use it.

- **Organization:** Roice-Hurst Humane Society ("Roice-Hurst"), Grand Junction, Colorado (Mesa County, on the Western Slope). It also serves Delta County.
- **Live site:** https://rhhumanesociety.org/ (WordPress with the Divi theme; 76 pages, 88 blog posts, 155 event pages, and 533 tag archives in its sitemap).
- **Status:** a "local non-profit organization" whose gifts are "tax-deductible" (https://rhhumanesociety.org/ and https://rhhumanesociety.org/support/wishlist/). Colorado charity registration number 20023003687 (https://rhhumanesociety.org/support/). Don't print either number on a page.
- **Slug and preview host:** `roicehurst`, `https://roicehurst.elf.rolln.ai/` (or `elf-roicehurst.vercel.app` until that host is attached).
- **Before captures:** `src/content/days/roicehurst/captures/` (taken at about 4:10 AM, Dec 9, 2026). The desktop first screen shows the cookie banner over a Colorado Gives Day slide for Dec 8.
- **Don't load the live site while designing.** rhhumanesociety.org stopped answering (TCP timeouts from here and from an outside fetcher) at about 4:20 AM, soon after our crawl and photo downloads. It's a small WordPress host, so treat it gently: everything you need is in this folder, and the photos were finished from the Wayback Machine.
- **Crawl:** one Markdown file per page in [`crawl/`](crawl/), named after the path (`about__staff.md` is `/about/staff/`). Headings, paragraphs, list items, buttons, forms, embeds, and images are kept in page order. `[IMG]` and `[BG]` lines give each image URL. `crawl/_images.json` lists every image with the pages it appears on, and `crawl/_links.txt` lists every link.

## Why Roice-Hurst

Roice-Hurst has cared for pets in western Colorado since 1963, and its people-first programs (a pet pantry, crisis boarding, low-cost vaccines, spay/neuter help, and behavior counseling) are exactly the "keep pets with their people" story a homepage should tell. It moves Elf Days to the Western Slope and onto animal welfare, after three days in Lakewood (the arts), Loveland (youth gardening), and Leadville (youth and family services). Its current site hides that story: on a phone the first screen is a past-dated Colorado Gives Day graphic with tiny baked-in text and a cookie banner, with no Adopt, Donate, or Volunteer in sight, while dozens of warm photos of staff, volunteers, and their dogs and cats sit unused deep in the site.

## 1. Mission and identity, in their words

- **Mission:** "Promoting bonds between pets and their people." (https://rhhumanesociety.org/about/, also the home page's main heading)
- **Vision:** "We envision a community that is healthier for and thanks to its pets." (https://rhhumanesociety.org/about/)
- **Values:** "Compassion Collaboration Stewardship Leadership Excellence" (https://rhhumanesociety.org/about/)
- **What they do, short:** "Our goal is to not only find loving homes for pets – but to keep them there. We offer a variety of programs to help pets stay happy, healthy, and united with the families who love them." (home page, "MORE THAN A SHELTER", and https://rhhumanesociety.org/programs/ with an em dash)
- **What they do, long:** "Roice-Hurst Humane Society is a nonprofit animal shelter and adoption center based in Grand Junction, Colorado, that provides individualized enrichment, veterinary care, and adoption services for dogs and cats, as well as a variety of innovative support services for pet owners with a goal of keeping owned pets united with the people who love them." (https://rhhumanesociety.org/about/)
- **"Socially conscious":** "Roice-Hurst Humane Society is so much more than an animal shelter in western Colorado. We are proud to be a Socially Conscious Shelter." (home page) and "As a socially conscious shelter, we work hard to match pets with loving homes, however long that may take." (home page, Adopt block) and "Roice-Hurst is a socially-conscious shelter, which means every treatable, behaviorally safe pet will find a home." (https://rhhumanesociety.org/rehome/)
- **Animal Resource Center:** "Through our Animal Resource Center, we also provide resources and services to keep owned pets happy, healthy, and united with the people who love them." (https://rhhumanesociety.org/campus/)
- **Belief:** "We believe that animals are a crucial component of whole-person wellness, and therefore the wellness of our entire community." (https://rhhumanesociety.org/about/)
- **Donor line:** "Support the pets and people who need it most." and "Your kindness changes lives right here in western Colorado!" (home page)

### Headline: what the org does, in their words

Lead with what they do, not the name or the vision. These are verbatim and free of dashes (pick one per concept; each is quoted from the source named):

1. **"Promoting bonds between pets and their people."** (mission, /about/ and home). Short, and it is literally what they do.
2. **"To help pets stay happy, healthy, and united with the families who love them."** (home and /programs/: "We offer a variety of programs to help pets stay happy, healthy, and united with the families who love them.") You may set the clause from "help pets" on as the headline.
3. **"Not only find loving homes for pets, but keep them there."** This one is from "Our goal is to not only find loving homes for pets – but to keep them there." The source joins the halves with a spaced en dash, which our house rules forbid in our layout. If a concept uses it, set it as two lines with no dash and record the change in the concept README as a suggested edit. Don't add words.

## 2. Audiences and top tasks

People in Mesa and Delta Counties: would-be adopters, pet owners who are struggling (money, housing, a crisis, behavior), people who lost or found a pet, volunteers and fosters (many of them kittens in season), and donors. Spanish speakers have "Sábados en Español / Spanish Saturdays" every third Saturday, 12 to 4 p.m. (https://rhhumanesociety.org/spanishsaturdays/).

| Audience | Top task | Where it lives today |
| --- | --- | --- |
| Adopters | **See available pets** and visit (Tue to Sun, 12 to 4) or call | `/adopt/` (Shelterluv embed `https://new.shelterluv.com/embed/100002532`) |
| Donors | **Donate** (one-time or recurring) | `/donate/` (Neon CRM form `https://rhhumanesociety.app.neoncrm.com/forms/donate`); check by mail to PO Box 4040, Grand Junction, CO 81502 |
| Donors | Give to Jake's Fund (Colorado Gives) | `/about/jakesfund/`, https://www.coloradogives.org/organization/RHHumaneSociety |
| Donors | Supplies from the wish list | `/support/wishlist/`, Amazon and Chewy lists |
| Volunteers | **Volunteer** application | `/volunteer/` (Better Impact: https://bttr.im/1t7hj; group inquiry https://bttr.im/k37a8) |
| Fosters | Foster application | `/foster/` (https://bttr.im/rq8hh), foster@rhhumanesociety.org |
| Pet owners in need | Pet Pantry, Crisis Pet Care, Spay/Neuter help, Low-Cost Vaccine Clinic, Behavior Counseling | `/programs/` and each program page (Gravity Forms; ClinicHQ booking for vaccines) |
| Owners who must rehome | Rehome help and Adopt-a-Pet listing | `/rehome/` |
| Lost or found a pet | What to do, by species and county | `/resources/lost/`, `/resources/found/`, `/kittenseason/` |
| Community | Pop-Up Pack Walks (Mondays at noon), Shelter Pet Yoga, Pet Talks, Pet Loss Grief Group, Animal Welfare Kids Camp | `/calendar/`, `/packwalk/`, etc. |

**The actions that belong at the top of every concept:** Adopt (see available pets), Donate, and Volunteer (or Foster). Pick one solid button for the header and phone dock (Donate or Adopt), and make the other two text links. "Get help with my pet" (the programs) is the fourth path and belongs high on the page, since it is the story that makes Roice-Hurst different.

## 3. Facts you may use, each with its source

Use these as written. Don't round, don't restate as a different claim, and don't add a year the source doesn't give. **Never set numbers as a row of big figures (a stat strip).** Use one or two in a sentence where they help a reader act.

### History

- "In 1963, Roice-Hurst Humane Society was founded by a grassroots citizens group led by Pat Hurst and Joe Roice, who were concerned for the welfare of animals in, at that time, a predominately agricultural area." (https://rhhumanesociety.org/about/)
- "Joe Roice donated the first shelter, a chicken coop on his land." (https://rhhumanesociety.org/about/)
- "For more than 62 years, Roice-Hurst Humane Society has carried out the important work of helping pets and people in western Colorado." (https://rhhumanesociety.org/about/)
- "Founded in 1963, Roice-Hurst Humane Society is western Colorado's oldest pet welfare organization." (https://rhhumanesociety.org/campus/) The home page's meta description says "the oldest animal welfare organization in the Grand Valley."

### Numbers

- "In 2025, Roice-Hurst's impact included 729 pets adopted, 874 spay/neuter surgeries performed on-site, 38,385 volunteer hours, 1,279 owned pets vaccinated, 1,156 Pet Pantry uses, and 1,039 nights of crisis boarding provided." (https://rhhumanesociety.org/campus/)
- "We care for more than 1,000 lost and homeless pets each year" (https://rhhumanesociety.org/support/wishlist/)
- The mobile clinic has helped "spay/neuter more than 3,800 pets" over "the last seven years" (https://rhhumanesociety.org/campus/)
- "At the height of kitten season, we can have more than 120 kittens in our system at once." (https://rhhumanesociety.org/kittenseason/)
- "Raising just one litter of bottle baby kittens from birth to adoption can cost close to $1,000" (https://rhhumanesociety.org/kittenseason/)

### Adopting

- Hours: "Open Tuesday-Sunday from 12pm-4pm Closed Mondays" (https://rhhumanesociety.org/about/contact/)
- "Please bring a dog leash or cat carrier to meet the pet so you can safely take them home if it's a match!" (https://rhhumanesociety.org/adopt/)
- "Our adoption fees range from $85 to $300." The package includes vaccinations, a spay/neuter appointment, microchipping, deworming, a free health exam, 30 days of pet insurance, and "30 days of free behavior counseling at Roice-Hurst" (https://rhhumanesociety.org/adopt/; the page totals it as "$900!")
- Pets for Patriots partner for U.S. veterans (https://rhhumanesociety.org/adopt/)
- Off-site adoption partner: J&M Aquatics and Pet Center, 2851 1/2 North Ave (https://rhhumanesociety.org/adopt/)

### Programs (each one line, in their words)

All from https://rhhumanesociety.org/programs/ unless noted:

- **Pet Pantry:** "When tough times hit and pet food and supplies just won't fit in the budget, Roice-Hurst's Pet Pantry helps keep pets fed and united with their families."
- **Low-Cost Pet Vaccination Clinics:** "Roice-Hurst provides low-cost pet vaccines and microchipping services, ensuring pets stay healthy and have the best chance of reuniting with their families if ever becoming lost."
- **Crisis Boarding:** "When a crisis threatens to sever the bond between people and their beloved pets, Roice-Hurst provides crisis pet boarding for up to 30 days while the family gets back on their feet."
- **Spay/Neuter Assistance:** "Roice-Hurst offers partial vouchers to cover the cost of spay/neuter surgery for owned cats and dogs when pet owners cannot cover the full cost of surgery."
- **Pet Rehoming:** "Making the decision to rehome a pet is difficult and heartbreaking. When it's necessary for a pet to find a new family, we are here to help with empathy and support."
- **Foster:** "Foster care is a temporary arrangement in which a shelter pet is cared for in a volunteer's home prior to adoption. It's all the fun of having a pet without the long-term commitment!"
- **Pet Behavior Counseling:** "Behavior challenges are a common cause of separation between pets and their people. Roice-Hurst's experienced behavior team is trained to help navigate these challenges."
- **Homeward Hounds** (paused): "Homeward Hounds is a collaboration between Roice-Hurst Humane Society and HomewardBound of the Grand Valley that allows houseless pet owners to sleep securely in a private room with their pets." The page now says the program "is currently unavailable" because of the closure of HomewardBound's North Avenue shelter (https://rhhumanesociety.org/programs/homewardhounds/). Don't present it as running.
- **Spanish Saturdays:** "every third Saturday of each month," a Spanish interpreter at the shelter "to facilitate pet meet and greets, adoptions, pet resource assistance, and any other pet-related matters" (https://rhhumanesociety.org/spanishsaturdays/)
- **Pop-Up Pack Walks:** "Walk with shelter dogs every Monday at noon! Meet us at the location of the week to enjoy the company of shelter pets and meet like-minded friends." (https://rhhumanesociety.org/packwalk/; Dec 14 is Fruita, Dec 21 is Palisade, Dec 28 is Primary Care Partners)
- **Volunteer tasks:** "walking dogs, socializing cats, cleaning, yard work, building maintenance, administrative work, transporting pets in the car, adoption events, assisting with spay/neuter surgery days, and even at-home tasks!" (https://rhhumanesociety.org/volunteer/). Junior volunteers are 12 to 15 with an adult chaperone. A Hiking Program takes select shelter dogs off-site.
- **Animal Care Campus:** "a 3,000-square foot expansion ... adding a dedicated veterinary clinic, new adoption center, volunteer hub, and improved outdoor areas" (https://rhhumanesociety.org/campus/). The page says "We anticipate a full opening in early summer 2026" and that 80% was raised. Its current status isn't stated anywhere else, so don't say it has opened or that it is still under way.

### Real stories (attribute exactly as the site does)

- **Jake's Fund:** "In 2011, a 10-year-old lab mix named Jake arrived at Roice-Hurst Humane Society after spending six months at a local boarding kennel, waiting for a family who never came back." Volunteer Linda Bailey adopted him; he died weeks later, and the fund "specifically set aside to pay for extraordinary veterinary costs for sick and injured shelter pets" was named for him. "Your legacy has helped hundreds of pets with serious medical problems over the past decade." (https://rhhumanesociety.org/donate/ and /about/jakesfund/)
- **Happy Tails** (https://rhhumanesociety.org/happytails/): "Chief was adopted in 2010 and became a lifesaving search dog, responding to emergencies all over the country!" / "Billie Jude was adopted in 2021 and is now living her best life as an adventure cat. She has explored five different states so far!" / "Pancake was found after being hit by a car. After his transformative recovery, he was adopted by a family who has been adopting pets from Roice-Hurst for 38 years!"
- **Faith:** "an unexpectedly pregnant senior dog rescued from inhumane living conditions" who gave birth in foster care; "Faith's foster mom decided to adopt all three girls!" (https://rhhumanesociety.org/holiday/, a 2024 appeal)
- **Coraline,** "Cat Executive Officer Emeritus," "found protecting her litter of kittens near an oil field" (https://rhhumanesociety.org/about/staff/)
- **Staff with their pets:** the Staff page pairs every person with a pet ("Zebulon Miracle & Juniper," "Hannah Fager & Worm," "Jenna Kretschman & Maddux," and so on). That pairing is itself the mission, and it's a real, usable pattern.
- **Quote you may use** (press release, Dec 13, 2025, https://rhhumanesociety.org/spanishsaturdays/): "The love and companionship of a pet transcends language barriers," Zebulon Miracle, Roice-Hurst Humane Society CEO.

There are no published adopter or donor testimonials on the site. Don't invent any.

## 4. Contacts and places

- **Shelter:** 362 28 Road, Grand Junction, CO 81501. Phone 970-434-7337. info@rhhumanesociety.org. Open Tuesday to Sunday, 12 to 4 p.m., closed Mondays. (https://rhhumanesociety.org/about/contact/)
- **Admin offices:** 740 Gunnison Ave, Grand Junction, CO 81501, by appointment only.
- **Mail:** PO Box 4040, Grand Junction, CO 81502.
- **Foster:** foster@rhhumanesociety.org
- **Delta:** "Animal sheltering for the City of Delta is now provided by Second Chance Humane Society." Roice-Hurst offers Delta pet owners a Pet Pantry and spay/neuter help; other programs run from Grand Junction. (https://rhhumanesociety.org/delta/)
- **Social:** Facebook https://www.facebook.com/RoiceHurst, Instagram https://www.instagram.com/roicehursthumanesociety/, TikTok https://www.tiktok.com/@roicehursthumanesociety, YouTube https://www.youtube.com/channel/UCF6TWOqcpWyaNsqlZfvmr5A
- **Newsletter:** Mailchimp form (list `rhhumanesociety.us17.list-manage.com`, on the home page)
- **Stray dogs** are Mesa County Animal Services, not Roice-Hurst: dispatch 970-242-6707 (https://rhhumanesociety.org/resources/found/). A concept that mentions lost or found pets must not suggest bringing found dogs to the shelter.

## 5. Brand assets

- **Logo files:** `docs/photos/brand/rh-face-logo-1080.png` (the face mark, best quality), `logo-wordmark-transparent-400.png` (the header wordmark), `favicon-rh-face-192.png`. No SVG exists; a concept may redraw the mark as SVG only by tracing it faithfully.
- **Logo:** a face mark built from a lowercase "r" and "h" (the "h" forms ears and a head, with eyes, a nose, and whiskers), in navy and deep red, next to the "Roice-Hurst Humane Society" wordmark in navy. Files are in `docs/photos/brand/` (see `photos.md`). The face mark alone appears as `RH-Face-Logo.png` (https://rhhumanesociety.org/wp-content/uploads/2024/03/RH-Face-Logo.png).
- **Colors** (from the site's theme CSS):
  - navy `#0f3580` (headings, header bar, the Donate button)
  - a second navy `#253b7b`
  - deep red `#a02f36` in the theme CSS (the Jake's Fund button); the logo PNG's red is `#9B1B1F` and its navy `#253B7B`, with a gray `#939598`
  - soft teal `#82c0c7` (used in their Colorado Gives graphics)
  - white
  - Divi's default link blue `#2ea3f2` is a theme leftover, not brand.
- **Type:** Montserrat throughout (Google Fonts, all weights), with Century Gothic in one module. The wordmark is a rounded geometric sans. Montserrat is the brand's display face; a concept may pair it with a second face, but should keep Montserrat (or the wordmark's rounded geometric feel) recognizable, and must keep navy and red as the brand colors. A neutral, hairline editorial look read as "boring" on Day 8.
- **Voice:** warm, plain, and a little playful ("Get warm fuzzies," "Start the new year on the right paw," "Cat Executive Officer Emeritus").

## 6. Photo inventory

See [`photos.md`](photos.md) for every downloaded photo (in `docs/photos/`), with size, source, an alt note, and a full-bleed verdict. Its "Strongest full-bleed candidates" section is the short list for heroes and full-width bands.

The photos were finished from the Wayback Machine (the live site went down mid-download), so a few are the cropped sizes the site served, not the originals. The short list for heroes and full-width bands, in `docs/photos/`:

- `campus-shelter-front-entrance.jpg`: the shelter's front entrance with its red sign, in daylight
- `corporate-vineyard-adoption-event-booth.jpg`: an adoption booth under red shade sails with vines, mesas, and the branded van (a very Grand Valley picture)
- `staff-killian-odom-and-cypher.jpg`, `staff-leigh-ashman-and-rune-2400.jpg`, `staff-amber-dawson-and-big-rufus.jpg`, `staff-caitlyn-murphy-and-spoinkey.jpg`, and `staff-zebulon-miracle-and-juniper.png` (1000 px): staff with their pets, the staff page's own pairing
- `volunteer-girl-and-dog-at-kiddie-pool.jpg`: a young volunteer with a dog standing in a blue pool
- `happytails-pancake-and-adopter.jpg` and `happytails-billie-jude-adventure-cat-with-owner.jpg`: adopters with their Roice-Hurst alumni (named on /happytails/)
- `corporate-concert-crowd-with-border-collie.jpeg`: a benefit concert at golden hour
- `legacy-white-dog-at-sunset-pond.jpg` and `donate-newborn-kitten-in-gloved-hands.jpg`: quieter images for giving

Note: the old home page hero (`Copy-of-Website-Main-Scroll-1`) is a stock cutout and `1-2.jpg` is a pet-food product shot. Neither is theirs, so neither is in `photos/`.

Rules for photos:

- Use only files in `docs/photos/`. No stock, no AI images, no illustrations standing in for their pets and people.
- Lead with people **and** pets together (staff, volunteers, kids, adopters), not a pet alone in a kennel. Science-led rule 1 is "lead with people."
- Don't name an animal unless the source page names the one in that photo.
- On phones, don't put text over faces (human or animal): show the photo first and the copy below it on a solid brand color.
- Their sponsor logos, event flyers, and Canva graphics have text baked in. Don't use them as photos.

## 7. What's broken or confusing on the current site

- **Phone first screen:** logo, a hamburger, then a five-slide carousel of Canva graphics (the first one a Colorado Gives Day ask for Dec 8, already past) with tiny baked-in text, a blank gap, and a cookie banner covering the bottom half. No Adopt, Donate, or Volunteer is visible.
- **Carousel text is in images,** so screen readers and search engines get nothing, and phones get unreadable type.
- **The home page hides its best story.** "MORE THAN A SHELTER" is one long paragraph, a YouTube embed, and six bare buttons (Pet Pantry, Spay + Neuter, Crisis Boarding, Vaccine Clinic, Homeward Hounds, Pet Behavior) with no description. Homeward Hounds is paused, and the **Pet Behavior button is a 404** (http://www.rhhumanesociety.org/behaviorcounseling ends on https://rhhumanesociety.org/behaviorcounseling, 404). The others reach their pages through two or three redirects.
- **Navigation:** seven menus and about 45 items; the vaccine clinic appears under both Programs and Events; Jake's Fund and the 2027 Calendar sit under Support.
- **Conflicting hours:** the home page and Contact say Tuesday to Sunday 12 to 4; an old mega-menu block says "by appointment only," call "between 11am and 4pm"; Volunteer says come in "between 8am-5pm any day."
- **Stale pages:** "Make Futures Bright in 2024" (/holiday/), Strategic Initiatives "for the years 2021-2025," the Animal Care Campus "anticipate a full opening in early summer 2026," Homeward Hounds paused, smile.amazon.com wish-list links (AmazonSmile closed in 2023), and an old `z2systems.com` donation link in the mega menu.
- **Mislabeled link:** on /support/, "Non-Cash Gifts" links to wooftrax.com instead of /support/smartgiving/.
- **Accessibility:** most images have empty alt text, including all 24 sponsor logos; the home page has several H1s and repeats the mission heading.
- **Sitemap bloat:** 533 tag archives and 155 event pages, many for past events.
- **Typos to list as suggested edits** (keep verbatim in quotes): "initatives," "approprate," "neighboorhood," "Don't's."

## 8. Forms, embeds, and outside links to keep (inventory)

Neon CRM donate form (`/forms/donate`), appeal form (`/forms/appeal`), direct mail form (`/forms/directmail`), donor log-in (`/constituent/dashboard`); Shelterluv adoptable pets embed; Adopt-a-Pet rehome embed (code RHHS76512); Better Impact volunteer and foster applications; ClinicHQ vaccine booking; Gravity Forms for Pet Pantry, Crisis Pet Care, Behavior Counseling, Happy Tails, Pack Walk waiver, and Contact; Zeffy for the 2027 Calendar and Kids Camp; Mailchimp newsletter; Colorado Gives (Jake's Fund); Amazon and Chewy wish lists; Canva links for the Foster Handbook and checklist; YouTube video on the home page (https://www.youtube.com/embed/iyL5liz02O4). A homepage concept only needs to link the ones it shows; the full build carries all of them.
