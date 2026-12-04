# Inventory: cooperativecare.org

Taken Dec 4, 2026. The live site is a 2025 WordPress and Elementor build with one page and no navigation menu. The Joomla site before it (2018 to 2022) had about 150 pages, which now answer 404. The old site's text and photos were recovered from the Wayback Machine (`scripts/migrate/stories.py`). Today's status of every old path is in [live-status.csv](live-status.csv), probed from this machine on Dec 4, and the manager's box crawl recorded the same statuses.

## Live site (WordPress, 2025)

| Item | What it is | What it becomes |
| --- | --- | --- |
| Top strip | Address, phone, "Email Us" (no link) | The sign on the hero photo, plus the header, footer, and Contact. "Email Us" now links `info@cooperativecare.org`, taken from PCCC's Colorado Gives profile |
| "What We Do" headline | PCCC's own sentence | The home h1 |
| Colorado Gives 365 banner and DONATE NOW | Link to `https://www.coloradogives.org/donate/Pueblo-Cooperative-Care-Center` | The give card on Home and /give/. The same link, unchanged |
| Mission paragraph | PCCC's text | Home lede, About |
| Eight services with 360×180 photos | PCCC's text and photos | Services list on Home, /get-help/ (each anchored: `#food`, `#clothing`, `#vouchers`, `#prescriptions`, `#transportation`, `#hygiene`, `#showers`, `#now`) and /what-we-do/ |
| "Help Our Cause" block with the trunk photo | PCCC's text and photo | Give door, /give/goods/ |
| Contact information and hours | Mon to Thu 9am to 1pm, closed Fri, weekends, and holidays | The sign, the hours card, `src/content/settings/site.json` |
| "Send Us A Message" form | WordPress form (name, email, phone, message) | **Not rebuilt as a form.** Contact shows phone, email, and address. PCCC can add a form service later (HANDOFF) |
| Google Maps links | `maps.app.goo.gl/Lm4UjwfugiPrEbUP8` | Kept as "Get directions". No embedded map |
| USDA statement link | Google Drive PDF | Kept in the footer, same link |
| "Website Proudly Donated by Pueblo Web Design" | Credit | Not carried over. Open question for PCCC |
| Cookie consent modal | Third-party consent | Removed. The site sets no cookies (/privacy/) |
| UserWay accessibility overlay | Third-party widget | Removed. The site is built to WCAG 2.2 AA instead (axe 0 serious) |
| Facebook | facebook.com/PuebloCooperativeCareCenter | Footer and Contact |

## Off-site, PCCC's own

| Item | Where | What it becomes |
| --- | --- | --- |
| Colorado Gives profile | coloradogives.org/organization/Pueblo-Cooperative-Care-Center | Source of the 2025 figures, mission, background statement, and EIN. Linked from /give/ |
| Colorado Gives Day 2026 match | "$250K Match, New Recurring Donation Match, up to $100 per each donation", seen live Dec 4 | One line in the give card: "New monthly gifts are matched up to $100 on Colorado Gives." It hides itself after Dec 8 |
| YouTube: "NOW Client Testimonial 07-2021" (`zlm5OfIrEBk`, channel Pueblo Cooperative Care Center) | Linked from the Colorado Gives profile | Home and /get-help/, click to load from youtube-nocookie |
| YouTube: "Pueblo Cooperative Care Center" (`RIn537zH9OE`) | PCCC's channel | Not used. Its poster is the logo only |
| YouTube: "Pueblo Cooperative Care Center Helps the United Way" (`rBBydHB8YYY`, posted by PWD Ops) | Linked from the profile | Not used. Not PCCC's own upload |

## Legacy Joomla site (recovered from the Wayback Machine)

- **29 stories** (2018 to 2019 news, Madison's Mission, Guardian Angel Rescue Mission, Power-Up Kidz Sacks, the Toilet Paper Challenge, Blueprint to End Hunger) are on /stories/ with their original text and dates. Six have PCCC's own photo. The others show a dated brand tile, because the Wayback image downloads were throttled.
- **Volunteer roles** (Client Intake, Interviewer, Food Sorter, Pantry Server and Sacker, Clothing Sorter, Olive's Closet, Driver, Warehouse, Data Entry, Community Service, Senior Employment): on /volunteer/ with anchors.
- **History** ("How It All Started", "Today"): on /about/.
- **Staff and board** (2020 lists): not shown, because they are six years old. Their URLs go to /about/. Open question.
- **Annual reports, 990s, and audits (2007 to 2016)**: linked from /about/#records to their Internet Archive copies.
- **People photos** used: volunteers in blue shirts, the staff group, the large team photo, Madison, Power-Up Kidz Sacks, the inside of the center, a mother and baby, and a girl with a grocery sack.
- **Not PCCC content**: `/about-us/178-are-you-ready-to-transform-your-life` is template filler text about medicine. It redirects to /about/.

## URLs

163 old paths are in [url-map.csv](url-map.csv): 2 kept, 161 redirect with one 301 to a specific page. See [redirect-check.md](redirect-check.md).
