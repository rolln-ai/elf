# Meals on Wheels Boulder: shared brief (Day 13)

Meals on Wheels of Boulder, Inc. in Boulder, Colorado. Live site: https://mowboulder.org/ (WordPress, a 2019 custom theme by DD9 on Bootstrap 4). Crawled on Dec 13, 2026, 10 seconds between pages as its robots.txt asks: all 81 pages and posts in the sitemaps (every one HTTP 200), the 2025 Annual Report PDF, and the December 2026 home-delivered menu. Every page's text is in `crawl/<slug>.md` (header and footer once, in `crawl/_chrome.md`), the PDFs as text in `crawl/annual-report-2025.txt` and `crawl/home-delivered-menu-dec-2026.txt`, the photos in `photos/` (inventory: [`photos.md`](photos.md)), and the old paths in [`url-map.csv`](url-map.csv).

Use only what is here, each with its source. Don't invent copy, numbers, quotes, names, or prices. Quote the org's words; tighten by cutting, never by rewriting meaning.

## Why Meals on Wheels Boulder

Meals on Wheels of Boulder has cooked and delivered meals to Boulder neighbors since 1969, takes no state or federal money so it can serve anyone "regardless of age or income," and pairs every meal with a volunteer's daily well-being check, the check that, in its own 2025 story, saved a client's life. Its current site opens on a carousel of what look like stock restaurant plates, covers half the phone screen with a cookie banner, hides Donate behind the menu on phones, and has a "Donate" page that says the online form has "technical difficulties" and a volunteer page that still reads "Lorem ipsum." It is also a new region and cause for the series: the last three days were a community art group in Colorado Springs, a homeless day center in Denver, and respite care for children with disabilities in Timnath; Boulder hasn't had a day since Day 3, and this is the first day about older adults aging at home.

## 1. Mission, in their words

> The mission of Meals on Wheels of Boulder is to provide nutritious meals and a daily well-being check to Boulder residents, regardless of age or income.

(`/about-us/`; `/meals-menus/meal-delivery/` says "fresh, nutritious meals"; the 2025 AR says "to deliver nutritious and delicious meals with a daily wellbeing check-in to Boulder neighbors in need, regardless of age or income.")

**Who they serve (`/about-us/`):** "We serve the lonely, isolated, often invisible members of our community who are not able to shop for or prepare their own meals. Our clients are able to maintain health longer, age in place in their own homes and enjoy improved quality of life, independence and dignity."

**Home page "About" (`/`):** "We provide nutritious meals and a daily serving of love to Boulder residents who might not otherwise have access to good nutrition and who can go days without the warmth of human interaction." And: "Since Meals on Wheels of Boulder accepts no state or federal government funding, we are able to serve anyone regardless of age or income. Your Boulder neighbors want to live in their own homes, to age in place. Meals on Wheels of Boulder and you make this possible."

**Slogan:** "Bringing Health and Humanity to the Table" (home hero, `/about-us/`, and the site's tagline in its schema). The hero also adds "Making Life Easier."

## 2. The headline: what they do, in their words

Lead with what the org does, not its name or slogan. Options, best first:

1. **"Fresh, nutritious meals and a daily well-being check to Boulder residents regardless of age or income."** (home hero subhead, starting "We provide..."; also the mission on `/meals-menus/meal-delivery/`). Says what, the check, who, and the promise. Recommended; it can be cut to "Fresh, nutritious meals and a daily well-being check, regardless of age or income."
2. "We deliver fresh and nutritious meals for Boulder residents regardless of age or income." (`/meals-menus/`, first line under Meal Delivery)
3. "Nutritious meals and a daily serving of love" (home "About", first clause). Warm, but "a daily serving of love" alone hides the well-being check; it works best as the second line.
4. "Bringing Health and Humanity to the Table" is the slogan, a benefit, not a description. It can come second, as the promise.

## 3. Audiences and top tasks

| Audience | Top task | Where it goes today |
| --- | --- | --- |
| **Donors** (Boulder neighbors, recurring donors, legacy and IRA givers, companies) | Donate | Qgiv: `https://secure.qgiv.com/for/mealsonwheelsofboulder` (one-time, plus DAFpay); recurring "Nourishing Neighbors Network": `https://secure.qgiv.com/for/recurringdonorformealsonwheelsofboulder`. Also checks by mail, phone 720-780-3381, Colorado Gives, QCDs, stock, vehicles (`https://careasy.org/mealsonwheelsofboulderinc`), property (`https://givingproperty.org/mowboulder`), bricks (`https://www.bricksrus.com/donorsite/mowboulder`), mortgage campaign (`https://mowboulder.salsalabs.org/Debtcancellationcampaign`), legacy (`/legacy/`), merch (`https://www.bonfire.com/store/meals-on-wheels-of-boulder-merch-for-meals/`). |
| **People who need meals,** and the adult children, neighbors, and caseworkers looking for them | Get meals: enroll, or call | Online form `/meals-menus/enroll/enroll-general/` (a long form with reCAPTCHA: client, emergency contact, caseworker, and optional grant questions). Or call (720) 780-3380, "9 am – 2 pm". Cost is a sliding scale, discussed by phone. |
| **People home from the hospital** | Project Homecoming: 5 free meals | `/meals-menus/project-homecoming/` and its form `/meals-menus/project-homecoming/enroll-ph/` |
| **Clients** | This month's menu | `/meals-menus/menus/` (PDFs in English and Spanish: home-delivered menu and "Tasty Tidbits") |
| **Volunteers** (drivers above all, packers, kitchen, café, market, groups, companies) | Volunteer | `/volunteer/`: Volgistics sign-up `https://www.volgistics.com/appform/1380644485`, existing volunteer login `https://www.volgistics.com/vicnet/373365`, court-ordered service form `https://www.volgistics.com/appform/1409470401` |
| **Neighbors and lunch-goers** | Eat lunch, shop | Eat Well Café `/eat-well-cafe-boulder-lunch/`; The Niche Market `/boulder-corner-niche-market/` (pies, quiche, soup) |
| **Everyone** | Newsletter | Constant Contact signup widget in the footer ("JOIN OUR NEWSLETTER") |

**Header and phone dock:** Donate is the primary action. The second slot is the meals path ("Get meals" to enroll, with the phone number one tap away). Volunteer goes high on the page: their 2025 AR lists "Struggle to find enough drivers to fill all delivery routes" as a challenge, and `/volunteer/` says "Currently we really need *Drivers *Subdrivers * Eat Well Café volunteers".

**This audience reads with older eyes.** Clients are mostly over 60 ("90% of our home delivery clients are 60 years old or older," `/about-us/`), and their survey quotes say "I cannot drive much or cook due to my eyesight." Many family members search on phones. Large type, high contrast, big tap targets, and the phone number in plain sight matter more here than on any earlier day.

## 4. Facts you may use (each with its source)

### What they do

- "Every meal is made by a professional chef, nutritionally planned, and includes an entrée, vegetable, salad, and dessert. We can prepare meals to meet special dietary requirements." (`/meals-menus/meal-delivery/`)
- "Meals are delivered to your home by volunteers between 10:45 a.m. – 12:45 p.m. each weekday. Frozen meals are available for weekends." (`/meals-menus/meal-delivery/`)
- "We use a sliding scale based on an individual's monthly income. Please call us to enroll so that we can discuss this with you personally." (`/meals-menus/meal-delivery/`)
- "Good nutrition and a daily well check from our volunteer delivery driver help maintain health and fosters continued independent living." (`/meals-menus/`)
- Menus: "Each meal has protein, vegetables, and carbohydrates, usually featured in an entrée, vegetable, salad, and dessert." Chefs "can easily customize meals to fit dietary restrictions including low-gluten, vegetarian, low-fat, low-sodium, and more." An extra frozen meal goes out "on the few holidays for which we are closed." (`/meals-menus/menus/`)
- December 2026 menu, for flavor (real dishes, `crawl/home-delivered-menu-dec-2026.txt`): Piri Piri Chicken, Madras Lentils with Rice, Salmon with Dill, Beef & Macaroni, 3 Bean Chili with Cornbread, Vegetarian Taco Casserole, Eggplant Parmesan, and "No Home Delivery, Christmas" on the 25th.
- **Project Homecoming:** "If you have just been discharged from a hospital or rehabilitation facility, you are eligible to receive 5 free meals, delivered right to your home. The service is free, with no strings attached!" For "after a surgery or accident," "following the birth of a baby," or "during long term treatments." (`/meals-menus/project-homecoming/`) Its intro elsewhere: "Meals on Wheels of Boulder supports you on your road to recovery." (`/meals-menus/`)
- **Eat Well Café:** "located at 909 Arapahoe Avenue inside the West Age Well Center in Boulder. Open Monday - Friday, 11am - 1pm." "All ages and appetites are welcome." "For $7.99 (plus tax)": a "Fixed-price menu: choice of two entrees, including side salad or cup of soup, dessert, and beverage." "Write-In Winner: Best Business Lunch 2025." A guest: "This café is the best-kept secret in Boulder!" (`/eat-well-cafe-boulder-lunch/`)
- **The Niche Market:** "Open to the public! A social venture - 100% of proceeds benefit Meals on Wheels of Boulder." On the first floor of their building at 3701 Canfield St. "Monday – Friday, 9 am – 6 pm Closed Saturday and Sunday." Sells Think Goodness Foods "quiches, homemade soups, fruit pies, and more!" "Shop for good." (`/boulder-corner-niche-market/`)
- **Their building:** "On May 1, 2020, we moved into our new home!" at 3701 Canfield St.; they are "still fundraising for paying off our mortgage." Patio bricks: "Your brick will become a permanent part of our new home." (`/give/build-meals-on-wheels/`)
- **No government money:** "We do not accept Federal or State funding in order to serve anyone in need regardless of age or income." (`/newexperience/`; also the home page and the 2025 AR)

### The 2025 story (`/2026/01/our-impact-for-2025/`, quote exactly if used)

A client "confined to a wheelchair with no family, friends, or even an emergency contact" missed her meal before a holiday weekend: "Our driver noticed she wasn't coming to the door." Client Services called, then asked police for a wellness check, and the officer said, "You saved her life. This call saved her life!" The post ends: "It is what we do. We, our donors, volunteers, staff, and board, are the support system they need when they are alone and vulnerable. Together, we save lives." This is the best evidence for "a daily well-being check." Don't pair it with a photo as if that photo were her.

### Volunteering (`/volunteer/`)

- "Join our family of volunteers preparing, serving and delivering nutritious meals to our vulnerable Boulder neighbors."
- "Whether you can give two hours or ten hours a week, we need you!" and "help keep the wheels turning!"
- Route drivers: "Deliver a nutritious, delicious meal and a warm "hello" to those who are unable to leave their homes. Each route is an average of 8 stops and takes about 1.5 to 2 hours (10:30 a.m. to 12:30 p.m.)." Drivers must be 21 or over; kitchen and market volunteers 18 or over; route drivers commit to 6 months.
- Other roles: Early Morning Food Preparation (7:30 to 9:30 a.m.), Mid-Morning Packers, Meal Runners, Niche Market Cashier, Market Prep, Dishwasher, Office, Eat Well Café roles, and corporate and group teams.
- Questions: Kelley, volunteers@mowboulder.org, (720) 780-3383.
- A driver's story (`/stories-showcase/`): "I began volunteering for MOW in 1994 and my 1st route was at the Presbyterian Manor. Since it was just down the block and walkable from the Senior Center I called my route Meals on Heels." (John, a volunteer driver; the full story goes on.)

### History

- Founded in 1969 (`/about-us/`, `/volunteer/`). "Since 1969, we have delivered over 2.5 million meals!" (`/newexperience/`, 2022) has since grown: see Numbers.
- Moved into 3701 Canfield St. on May 1, 2020 (`/give/build-meals-on-wheels/`); "Celebrated 5 years in our new home" (2025 AR).
- "Meals on Wheels of Boulder has won Best Nonprofit in the 2024 People's Choice Awards." (`/2024/10/best-nonprofit-2024-peoples-choice-award/`)

### Numbers (use one or two, with their year; never as a stat strip)

- **Since 1969:** "2.9 million Meals prepared and delivered or served since 1969" (`/about-us/`); "2,913,275 Meals since 1969!" (2025 AR).
- **2025** (2025 AR and the 2025 impact graphic on `/2026/01/our-impact-for-2025/`): "Delivered/served over 96,000 meals"; "393 volunteers strong" with "60 new volunteers"; "18,503+ hours donated"; "26 daily routes, plus 1 monthly route."
- **Clients:** "90% of our home delivery clients are 60 years old or older." "26% of our home delivery clients contribute $1.50 or less/meal." (`/about-us/`)
- **Daily:** "393 active volunteers helped pack and deliver 300+ hot meals five days a week" (`/about-us/`).
- **Staff:** "She leads a staff of eighteen: four chefs, kitchen staff, client services team, a marketing and development department, volunteer management, and grocery store and café management teams." (2025 AR, about President and CEO Francea Phillips)
- **Colorado Gives Day 2026:** "$124,684 raised by 473 donors!" (`/2026/12/colorado-gives-day-early-giving-through-december-8th/`)
- **Watch out:** the AR says "1,977+ Community Clients Served" and "1,083 Free Meals Provided"; the impact graphic says "1,975+ People Served" and "2,944 $1 or less meals provided." The 2022 pages give older figures (78.8K meals, 2.6 million since 1969, 400+ volunteers). Use the 2025 AR's numbers, and avoid the two that disagree unless you quote one with its source.

### Real words (quote exactly; attribute as the org does)

The org publishes these with first names and roles (`/stories-showcase/`). Attribute them the same way ("Martha, a client"), never beside a photo as if that person were the speaker.

- "Thank you and all the staff. I couldn't stay in my home if it weren't for MOW! And my home is my life! Bless you all!" (Martha, a client)
- "The love and attention that goes into each meal is wonderful." (Ken, a client)
- "MOW and the drivers saved my life during COVID. We were so isolated and (my daughter) had cancer and the drivers kept me connected to the outside world." (Carol, a client)
- "Your meals keep me alive. I really mean that! I am very grateful to all of MOW staff and volunteers." (A client)
- "I am very appreciative of MOW including how the chefs cook for my many restrictions. You're extended family!" (Elena, a client)
- "It [Project Homecoming] is by far, the best thing I've done for my recovery." (Rita, Project Homecoming client)
- From the 2025 Client Survey (anonymous, 2025 AR): "I live alone, and I'm 94.5 years old." "Getting these meals makes me feel more independent." "It's a hot meal, ready to eat, delivered to my door." "Their reliability in almost every kind of weather, and the cheerful delivery by the volunteer drivers."
- A volunteer (2025 survey, 2025 AR): "I know I'm helping others, and I also love the group of folks I work with (staff and other volunteers)."

One short line can work on a home page if it is quoted exactly and attributed. Don't wrap a lede in quote marks.

## 5. Contacts

| What | Detail | Source |
| --- | --- | --- |
| Address | 3701 Canfield St., Boulder, CO 80301 | footer, `/contact/` |
| Main phone, enroll | (720) 780-3380 ("9 am – 2 pm" for sign-ups) | `/contact/`, `/about-us/` |
| Email | info@mowboulder.org | `/meals-menus/meal-delivery/`, 2025 AR |
| Donations by phone | 720-780-3381 | `/give/donate/` |
| Volunteers | Kelley Forrester, Manager of Volunteer Services, volunteers@mowboulder.org, (720) 780-3383 | `/volunteer/`, `/about-us/` |
| Gifts, IRA, stock | Francea Phillips, President and CEO, Francea@mowboulder.org, (720) 780-3380 | `/give/` |
| Development, DAFs, newsletter | Shoshana Fanizza, Development and Marketing Director, shoshana@mowboulder.org | `/give/`, `/about-us/` |
| The Niche Market | (720) 780-3387, nichemarket@mowboulder.org | `/boulder-corner-niche-market/` |
| Eat Well Café | 909 Arapahoe Ave. (West Age Well Center); Sara Steinman, Sara@mowboulder.org, 303-441-3149 | `/eat-well-cafe-boulder-lunch/` |
| Fax | (303) 441-4146 | `/contact/` |
| Tax ID | 84-0594180 | footer, `/give/` |
| Social | https://www.facebook.com/MOWBoulder/, https://www.instagram.com/mealsonwheelsboulder/, https://twitter.com/BoulderMOW, https://www.linkedin.com/company/1017661/ | footer |

## 6. Brand assets

- **Logo** (`photos/brand/`): three line-drawn ring shapes, each two or three concentric strokes: an orange plate, an amber fork whose handle loops in a spiral like a road, and a small green wheel. The wordmark "meals on wheels" is a rounded, friendly humanist sans in warm taupe, with "on" set small and raised, and "BOULDER" in spaced orange caps below. The full logo is a JPEG (`logo-mowboulder.jpg`); the mark alone is a cleaner PNG from the 2025 AR (`logo-mark-rings.png`). No SVG exists. Use the files, or redraw the mark faithfully as SVG; never restyle it. The Niche Market and Eat Well Café have their own logos, both built from the same rings.
- **Colors** (from the theme's stylesheet, `wp-content/themes/mowboulder/css/style.css`):
  - Orange `#CB4828` (primary: Donate, headings, links, the plate ring). White on it: 4.67:1, which passes for text but only just; use it for buttons and large type, not long body copy. Charcoal on it: 3.37:1 (large type only).
  - Amber `#E1941E` (warning buttons, the fork ring). White on it: 2.48:1, fails. Charcoal on it: 6.34:1.
  - Green `#27A12A` (success buttons, the wheel ring). White on it: 3.38:1 (large bold type only). Charcoal on it: 4.66:1.
  - Warm charcoal `#262222` (body text). 15.7:1 on white.
  - Warm taupe `#6B5D5D` (secondary text, the wordmark). White on it: 6.27:1.
  - Supporting neutrals: stone `#D6D3CE` and warm paper `#EEEBE9` (charcoal on paper: 13.3:1), a brick red `#A33D3D` (white on it: 6.38:1), and a dusty blue `#58A0BA` (info; white on it fails at 2.94:1).
- **Type:** headings are **Heebo** 500 and 700; body is **Roboto** 300, 400, and 700, often in tracked uppercase in the nav. Roboto is close to the "system fonts only" tell; the logo's rounded humanist wordmark is the more distinctive voice. A concept should keep the brand's warmth (the three rings, orange, amber, and green on warm neutrals, a friendly rounded sans) and may choose a more distinctive display face in that spirit, with a body face chosen for legibility at large sizes.
- **Brand objects worth knowing:**
  - The **three rings**: a plate, a fork, and a wheel. Meals and wheels in one mark.
  - **"A daily serving of love,"** and the hand-decorated lunch sacks and valentines volunteers make for clients (`happy-sacks.jpg`, `valentine-cards.jpg`).
  - The **delivery window,** 10:45 a.m. to 12:45 p.m., and the route: about 8 stops in 1.5 to 2 hours.
  - **"Meals on Heels":** a volunteer's walking route, in his own words.
  - The **monthly menu,** in English and Spanish, and "Tasty Tidbits."
  - **Think Goodness Foods** quiches, pies, and soups; the Niche Market's seasonal promotions ("Merry Quiche-mas," "Souptober").
  - The **engraved patio bricks:** "MEALS ON WHEELS OF BOULDER EST. 1969."
- **Video:** the home page and `/about-us/` embed their About video on YouTube (`https://www.youtube.com/embed/cMfHyBeLieQ`), "Thank you to Chris Alstrin for creating our About Us video!" Staff "What I love about Meals on Wheels of Boulder" videos are on `/2024/10/fall-meals-campaign-through-october/`.

## 7. Photo inventory

See [`photos.md`](photos.md): 48 of the org's own photos with sizes, sources, alt notes, and a "Strongest full-bleed candidates" list. The best are the professional 2022 delivery series in the snow (a driver in a bright knit hat laughing with clients at their doors and in a living room), the 2025 AR cover of a client laughing in his doorway with his meal, the volunteer at the door with a tray (the site's share image), and the kitchen and packing-line shots. Rules there: never use the stock food photos or the unverified portraits it lists, don't name anyone, and never set text over a face.

## 8. What's broken or confusing on the current site

- **A carousel of food for a hero.** Three auto-advancing slides, the first a top-down spread of restaurant plates that reads as stock. No people on the first screen, on any device. The plain description sits in small type inside a white box over the photo.
- **A cookie banner covers about a third of the phone's first screen,** with three buttons, on a site with no ads.
- **No Donate on the phone's first screen.** Desktop has "DONATE NOW"; the phone header has only the logo and a menu button.
- **Seven dropdowns in tracked caps** (GIVE, VOLUNTEER, MEALS & MENUS, EAT WELL CAFÉ, THE NICHE MARKET, EVENTS, ABOUT), with an emoji in a menu item ("The Niche Market 🥧🍲").
- **The home page repeats itself:** four colored buttons (Project Homecoming, Volunteer, The Niche Market, Annual Appeal), then three equal cards (Give, Volunteer, Meals), then two text bands, news cards, and a wall of about 30 sponsor and partner logos.
- **Getting meals takes three clicks** (Meals & Menus, Enroll, Enroll Now) to reach a long form, and the phone number isn't on the first screen.
- **Broken or stale pages:** `/give/donate/` says "We are experiencing some technical difficulties with our online donation form. Please contact us to make a donation." `/volunteer/apply-to-volunteer/` reads "Lorem ipsum dolosit amet." `/get-involved/` and `/give-today/` are headings with nothing under them. `/assets/` is a public Bootstrap test sheet titled "Assets [Admin Use]."
- **Numbers disagree from page to page** (see section 4), and the most-visited pages still use 2021 and 2022 figures.
- **Three donation systems:** Qgiv for gifts, Salsa Labs for the mortgage campaign, and PayPal links in old posts.
- **Small, light body text** (Roboto 300 in warm taupe `#6B5D5D`) for an audience that is mostly over 60.

## 9. Forms, embeds, and outside links to keep (inventory)

| What | Where today | Notes |
| --- | --- | --- |
| Donate (one-time, DAFpay) | Qgiv `secure.qgiv.com/for/mealsonwheelsofboulder` | the main Donate target |
| Recurring gifts | Qgiv `.../recurringdonorformealsonwheelsofboulder` | "Nourishing Neighbors Network" |
| New client enrollment | `/meals-menus/enroll/enroll-general/` (WordPress form, reCAPTCHA) | keep the form or link it; phone alternative |
| Project Homecoming enrollment | `/meals-menus/project-homecoming/enroll-ph/` | same |
| Volunteer sign-up, login, court-ordered service | Volgistics (three links above) | |
| Newsletter | Constant Contact widget (`static.ctctcdn.com`) in the footer | on a preview host, link out rather than post to their real list (Day 11 lesson) |
| Menus | PDFs in `/wp-content/uploads/` (English and Spanish, monthly) | |
| Annual reports | PDFs for 2021 to 2025 (`/about-us/finances-reports/`) | |
| About video | YouTube `cMfHyBeLieQ` | plus many story videos on posts |
| Mortgage campaign | Salsa Labs `mowboulder.salsalabs.org/Debtcancellationcampaign` | |
| Bricks, vehicles, property, merch, legacy (FreeWill) | bricksrus, careasy, givingproperty, bonfire, freewill | outside links |
| Colorado Gives | `coloradogives.org` | seasonal |
