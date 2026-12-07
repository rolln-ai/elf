# Inventory: safehouse-denver.org, before the rebuild

Crawled Dec 3, 2026, 2:17–2:25 AM (America/Denver) with `scripts/crawl.py`: the Squarespace `sitemap.xml`, every page in it, every same-site link one level deep, and the Squarespace extras (nav folders, `/cart`, `/search`, `/home`, `/test`, `/contact-us-1`, `/news?format=rss`, `/news?offset=`, `/news?author=`, `/s/` files). Raw HTML and Squarespace `?format=json` were saved locally (`docs/crawl/raw/`, not committed, 19 MB); the extracted text of every page is in [crawl/text/](crawl/text/) and every status code in [crawl/results.json](crawl/results.json). The before captures are in `src/content/days/safehousedenver/captures/`.

- **Platform:** Squarespace 7.1, `lang=en-US`, no Spanish pages.
- **Phones:** 24-Hour Crisis Line (303) 318-9989, General Information Line (303) 318-9959, both in the top bar and the footer on every page.
- **Existing quick exit:** an "ESCAPE SITE" button bottom right (custom code). On click it opened google.com in a new tab and `location.replace('http://google.com')`; any Escape key press (one) did the same. No skip link, no Shift shortcut, no overlay.
- **Third parties on every page:** Squarespace scripts (`assets.squarespace.com`, `static1.squarespace.com`, `definitions.sqspcdn.com`), images from `images.squarespace-cdn.com`, and the Constant Contact sign-up widget (`static.ctctcdn.com`). `/eoy-appeal` also loads the Mightycause / Colorado Gives donation widget (`downloads.mightycause.com`). No Google Analytics, GTM or Meta Pixel strings were found. Cookies were not inspected on the live site.

## Pages and what each becomes

Every old path is kept (same path, now with a trailing slash) or 301s in one hop. Full list: [url-map.csv](url-map.csv), checked in [redirect-check.md](redirect-check.md).

| Old page | New page | Notes |
| --- | --- | --- |
| `/` | `/` | Their statement "You will be heard, believed and supported", the crisis line, three doors (help first), services, 2023 figures, latest news |
| `/im-experiencing-abuse` | `/im-experiencing-abuse/` | All their copy: help starts here, 911 line, Speaking to an Advocate Q&A, all seven safety-planning lists, the leaving checklist, services list, their survivor quote. Adds the national hotlines (from thehotline.org) |
| `/someone-i-know-is-experiencing-abuse` | same | All their copy and the three "How to help" steps |
| `/what-is-dv` | same | All their copy. The two statistics are re-attributed (see "Figures verified") |
| `/services` (+ `#crisis-line`, `#counseling`, `#shelter`, `#stay`, `#safety`) | same, same anchors | All sections and sub-sections, as disclosures |
| `/resources` (+ `#community-education`) | same, same anchor | Three trainings with suggested donations, external resources list |
| `/donate` | `/donate/` | One-page donate flow plus everything on the old page (ladder, Sustainers of Hope, HCTC explainer and example, matching, workplace codes, planned giving) |
| `/in-kind-donations` | same | Needs list, guidelines, both Amazon wish lists, the 2026 holiday wish list PDF |
| `/community-events-and-initiatives` | same | Events become a CMS collection that hides past events; King Soopers code XY832 |
| `/eoy-appeal` | same | Their Colorado Gives Day appeal and Cecilia's story, verbatim |
| `/about` | same | Mission, history, strives-to, works-by, 2023 figures |
| `/careers` | same | Their EEO statement. The live page shows Squarespace template placeholders ("Job Title / FOUNDER", "SALES MANAGER"); those are not carried over. The page says no positions are posted |
| `/contact-us` | same | The same four-field form (Name, Email, What are you contacting us for?, Message) |
| `/news` + 11 posts | `/news/` + same slugs | All 11 posts migrated with their dates, bylines, images and words (`scripts/migrate/news.py`) |
| `/search` | `/search/` | A plain index of every page (no search service) |
| `/home`, `/contact-us-1`, `/test`, nav folders, `/cart`, `/sitemap.xml`, `/news?format=rss` | 301s | See url-map.csv for each reason |
| — | `/browse-safely/` (new) | How Quick exit works and what it can't do, in NNEDV Safety Net's and the Hotline's words, credited |
| — | `/es/` (new) | Spanish crisis page. Hotline quotes are verbatim and credited; SafeHouse text is a marked machine-assisted draft |

## Forms

| Form | Where | Becomes |
| --- | --- | --- |
| Contact Us (Squarespace form: Name, Email, What are you contacting us for?, Message) | `/contact-us`, `/contact-us-1` | Same fields at `/contact-us/`, posted to `/api/forms/contact/` (honeypot, same-origin check, size limit). With no email provider configured it sends nothing and shows the information line. A one-line note says email may not be safe and to call instead |
| Constant Contact newsletter sign-up (`static.ctctcdn.com`, form id `e9c62cf6-…`) | Footer of every page | **Not carried over** onto any page, so help pages load nothing from Constant Contact (playbook: no email capture on help pages). HANDOFF lists how to add a first-party sign-up on donor pages only |

## Embeds

| Embed | Where | Becomes |
| --- | --- | --- |
| Mightycause / Colorado Gives donation widget (`coloradogives.org/forms/Safehousedenver?id=bzolxf`) | `/eoy-appeal` | A link to the same form, plus a link to their Colorado Gives page. No third-party script loads |
| Squarespace video component scripts | several pages | No videos were embedded in any post or page body; nothing to carry over |
| Google Drive PDFs (packing checklist, emotional safety checklist) | `/services` | Downloaded and re-hosted at `/files/packing-checklist.pdf` and `/files/emotional-safety-checklist.pdf`, so opening them leaves no Google Drive history |

## Outside links (all carried over exactly, except where noted)

| Link | Where it appears now |
| --- | --- |
| DonorPerfect one-time form `https://form-renderer-app.donorperfect.io/give/safehouse-denver-inc/general-copy` | `/donate/` only (panel button and "Go straight to the donation form") |
| DonorPerfect monthly form `…/become-a-monthly-donor` | `/donate/` only (Monthly toggle, Sustainers of Hope link) |
| DonorPerfect EOY 2025 form `…/eoy-appeal-2025`, DonorPerfect weblink `wl.donorperfect.net/…E9871…` | Inside their news posts, as published |
| Colorado Gives `https://www.coloradogives.org/organization/Safehousedenver` and the form above | `/eoy-appeal/` |
| Amazon holiday wish list (with its `ref_` parameter) and ongoing needs list | `/in-kind-donations/` |
| Holiday wish list 2026 PDF `/s/SAFEHOUSE-DENVER-HOLIDAY-WISHLIST-2026-docx.pdf` | Same path, re-hosted |
| HCTC two-pager `/s/HCTC-Two-Pager-StorySpring.docx` | Same path, re-hosted |
| Givebutter Warren Miller tickets `https://givebutter.com/wmiller2027` | Event entry |
| King Soopers Community Rewards | **Unwrapped:** the live link is a Check Point email-security redirect (`protect.checkpoint.com/…`) around `http://www.kingsoopers.com/i/community/community-rewards`; the rebuild links the real page over https |
| Workplace giving: CHC (1099), Colorado Combined Campaign (4060), CFC (24771), DECC | `/donate/#workplace`, with codes |
| Project Safeguard, Violence Free Colorado, NNEDV, NCADV, Love Is Respect, SPARC, NRCDV, BWJP | Safety plan and Resources |
| Facebook, Instagram, LinkedIn | Footer, as named text links |
| `https://safehouse-denver.org/services/crisis-line.html` (in their safety lists) | Already 404 on the live site. The lists now link `/services/#crisis-line`, and the old path 301s there |

## Staff names and emails

The playbook (Safety Net guidance) asks for role-based contacts. The live site publishes two staff names with direct email and phone on public pages. The rebuild routes those to role contacts and does not republish them:

| Live page | Published there | On the rebuild |
| --- | --- | --- |
| [/in-kind-donations](https://www.safehouse-denver.org/in-kind-donations) | Program Resource Coordinator's name and direct email (`droberts@safehouse-denver.org`) | "Questions? Call the General Information Line" (303) 318-9959 |
| [/resources](https://www.safehouse-denver.org/resources) | Community Engagement Manager's name, direct line (303) 302-6130 and email (`hschreck@safehouse-denver.org`) | `communityed@safehouse-denver.org` (their role address) or the information line |
| [/community-events-and-initiatives](https://www.safehouse-denver.org/community-events-and-initiatives) | Community Engagement Manager's name and email | The information line or the contact form |

- In-kind questions (Program Resource Coordinator's email) → the General Information Line.
- Community Education and community events (Community Engagement Manager's email and direct line) → `communityed@safehouse-denver.org` (their role address, already published) and the information line / contact form.

News post bylines (staff who wrote the posts) are kept as published.

## Figures verified

Every number shown on the rebuild, checked Dec 3, 2026 against the live source page or the cited primary source. Full quotes and URLs: [research-notes.md](research-notes.md).

| Figure | Shown where | Source checked | Result |
| --- | --- | --- | --- |
| 6,202 crisis line calls, 7,761 nights of shelter, 807 survivors served (2023) | Home, About | https://www.safehouse-denver.org/ (Dec 3, 2026) | Confirmed, labelled "In 2023" |
| 30 beds plus cribs, 250+ adults and children a year, founded 1977, 16-bed start | About | https://www.safehouse-denver.org/about (Dec 3, 2026) | Their text, as published |
| Donate ladder $50–$5,000 and what each covers | Donate, home door | https://www.safehouse-denver.org/donate (Dec 3, 2026) | Their text, verbatim |
| HCTC: 25% state credit, HB22-1083, administered by DOLA | Donate | https://doh.colorado.gov/hctc (Division of Housing, DOLA) and SafeHouse /donate, Dec 3, 2026 | Confirmed: 25% for urban nonprofits (30% rural). HB26-1015 (signed 2026-06-02) extends it through tax year 2030 |
| HCTC $100 minimum, quarterly submission | Donate | State donor guide says both are each nonprofit's own policy | Shown as SafeHouse's rule (their /donate says $100). **Their HCTC news post says "$500 or more"** — conflict flagged in HANDOFF |
| HCTC table ($1,000 → $250 credit → $750, etc.) | Donate | Their image on /donate | Arithmetic of the 25% rule; matches |
| "24 people per minute … more than 12 million" | What is DV? | Live page credits NCADV; NCADV has merged into the Hotline and its archived page says "nearly 20 … 10 million". The 24/12 million wording is on https://www.thehotline.org/stakeholders/domestic-violence-statistics/ (CDC NISVS 2010) | **Re-attributed** to the National Domestic Violence Hotline, with its exact wording |
| "1 in 3 women and 1 in 4 men" | What is DV? | Same Hotline page: "Over 1 in 3 women (35.6%) and 1 in 4 men (28.5%) … rape, physical violence, and/or stalking by an intimate partner in their lifetime" | **Replaced** SafeHouse's looser sentence with the Hotline's exact wording and source link |
| 72 DV-related deaths in 2024, "a 24% increase" | Only inside their "Word of Thanks" news post, as published | Colorado DV Fatality Review Board 2025 report and the Attorney General's press release | 72 confirmed. The 24% is an increase in victims and collateral fatalities, not all 72 deaths; the post's wording matches the AG press release. Kept verbatim in the post; not used anywhere else; precise wording suggested in HANDOFF |
| $130,642 raised, 180 supporters; $4.8 million lost by Colorado victim-services agencies | Their news post / EOY appeal, as published | Their own pages | Their published claims; not repeated elsewhere |
| National hotline numbers (1.800.799.SAFE (7233), text START to 88788, StrongHearts 844.762.8483, Deaf Hotline 855.812.1001) | Help pages, Browse safely | https://www.thehotline.org/ (Dec 3, 2026) | Confirmed |
| Colorado Gives Day, Tuesday, December 8 | EOY appeal | https://www.coloradogives.org/ | Confirmed |
