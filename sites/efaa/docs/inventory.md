# EFAA inventory (www.efaa.org, Dec 3, 2026)

Crawled Dec 3, 2026, 9:05 to 9:45 AM MT: the six Yoast sitemaps, the WordPress REST API (75 pages, 93 posts, 786 media items, 30 categories, 7 tags, 11 history entries), the rendered HTML of every sitemap URL, and a no-redirect probe of every old path (`scripts/crawl.py`, `scripts/probe-live.py`). Raw data: [`crawl/`](crawl/). The site is WordPress with WPBakery, Yoast, Complianz, Hustle, YIKES Mailchimp, myStickymenu, Hummingbird and UserWay. Google Tag Manager `GTM-MNGCLM` loads on every page.

## Integrations and what each becomes

| On www.efaa.org | Where | Ids and targets | On the rebuild |
| --- | --- | --- | --- |
| Blackbaud donation form (one-time, "tcs") | /donate/give-now/, /donate/double-your-impact/, /donate/summer-match/, /donate/give-now-urgent-appeal/, /donate/healthy-food/ | env `p-7R8tdifWHkKpxDhmjSF0DA`, form `1e631ec3-15f2-4b21-a20f-d46bdd895117`, loader `sky.blackbaudcdn.net/static/donor-form-loader/2/main.js` | Same form on the same pages, and the **One time** half of the /donate/ ledger |
| Blackbaud donation form (monthly, "tcs") | /donate/give-monthly/ | form `20d49f37-473c-4343-81d9-edc4d19cbbae` | Same page; the **Monthly** (default) half of the /donate/ ledger, opened with the chosen amount (`rgamt`) |
| Blackbaud donation form (PayPal/Venmo, "tcs") | /donate/give-now-paypal/ | form `46c2053c-518e-4b52-9d34-0dbd48209ebd` | Same page and form |
| Blackbaud donation form (QR, "tcs") | /donate/qr/ | form `b9d38c29-a501-4d82-b96f-666bbc8c42d9` | Same page and form (printed QR codes keep working) |
| Blackbaud donation form (event, "renxt") | /donate/give-now-event/ | form `deeffb2b-7e76-4a16-8bd3-dd4f65ba2244` | Same page and form |
| Blackbaud donation form (giving tree, "renxt") | /donate/give-now-giving-tree/ | form `9ccfb5b7-19de-4779-8a14-eabcc3652a13` | Same page and form |
| Blackbaud registration (tickets) | /donate/farm-to-table-tickets-2026/, /donate/farm-to-table-tickets/, /donate/friendfest-tickets/ | `a79f8b19-fdd8-4e5c-9bd2-81afaa5c2540`, `f45a497a-436f-43ff-ba8b-44f1a9fc4e76`, `1effa3ea-d1d6-4359-9dc0-053be69a17e4`; loader `reg-form-loader/5/main.js` | Same pages and forms |
| Funraise | /fundraise/ (301 to efaafundraiser.funraise.org), /beth-test-funraise-plugin-page/ (test page) | form `a14d66b5-2466-4a50-b2ce-19167534c184` on the test page only | /fundraise/ 301s to /donate/ (the Funraise campaign has ended); the test page 301s to /donate/ |
| Colorado Gives | Footer welcome bar, /donate/funds/ | https://www.coloradogives.org/organization/EFAA | Linked from /donate/ ("Other ways to give") and the match line |
| Double the Donation (employer matching search) | /donate/funds/, /donate/employer-matching/ | API key in page source | Embedded on those two pages under their own route CSP |
| Jotform: Online Financial Help Request Form | /get-help/*, /recibir-ayuda/* | https://emergencyfamilyassistanceassociation.jotform.com/250554264305048 | Linked (not embedded) from every help page and HelpFacts |
| Jotform: food bank reservation | /get-help/food-bank/ | https://form.jotform.com/231226169903152 | "Make a reservation", the filled button on the food bank page |
| Jotform: food donation form | /donate/food-goods/ (embedded script) | form `262445662383058` | Linked from the page body (no embed script) |
| Gravity Forms: Adopt a Shelf | /adopt-shelf-form/ (301 to /adopt-shelf/) | form 6 | WordPress-only form. /adopt-shelf-form/ follows the live 301; EFAA to rebuild it in Jotform (HANDOFF.md) |
| Contact Form 7 (#4044) | /hours-location/, /horario-y-ubicacion/ | posts to WordPress | Replaced by phone and info@efaa.org, already on those pages |
| Mailchimp (YIKES Easy Forms, form 2) | Footer and a popup over the hero | account `825926a5b694ec1b1ec1db10c`, list `42d0290cac`, fields FNAME, MMERGE16, EMAIL | Footer form posting to the same list on Mailchimp's hosted endpoint; no popup; left out on help pages |
| Volgistics | Volunteer pages | application https://www.volgistics.com/appform/1552133961, login https://www.volgistics.com/vicnet/159503 | Same links ("Apply to volunteer", "Volunteer Login") |
| Text alerts | /get-help/ | `sms:8449271331?body=Join` | Same link on every help page |
| Google Maps embeds | Help and hours pages | iframes | Removed from help pages; the address links to Google Maps |
| Teamup calendar | /get-help/resources/, /recibir-ayuda/recursos/ | iframes | Not embedded (help pages load no third parties) |
| Google Drive PDF embed | /efaa-2026-farm-to-table-know-before-you-go/ | iframe | Not embedded |
| Amazon and Target wish lists | /donate/food-goods/holiday-giving-2026/, /wishlist/ | links | Same links |
| Vehicles for Charity, JustGiving, Pledge 1% | /donate/funds/ | links | Same links |
| Complianz cookie modal, UserWay overlay, Hustle popup, myStickymenu welcome bar, GTM | Every page | | Removed: no tracking means no cookie banner; accessibility is built in; the closure notice moved to the top strip |

Emails published: info@efaa.org, donations@efaa.org, development@efaa.org, volunteer@efaa.org, foodbank@efaa.org, EconomicEmpowerment@efaa.org. Phones: 303-442-3042 (main), 720-422-7813 (mountain services), 303-951-7675 (donations), 720-515-3891 (Digital Navigator). Socials: facebook.com/EFAABoulder, instagram.com/efaa_boulder, twitter.com/efaa_boulder, linkedin.com/company/emergency-family-assistance-association.

## Figures verified

| Figure | Source, read Dec 3, 2026 | Used |
| --- | --- | --- |
| 7,921 Boulder County residents, including 2,778 children | [2025 EFAA Annual Report](https://www.efaa.org/wp-content/uploads/2025/11/2025-EFAA-Annual-Report-8.5x11-for-web.pdf), letter and "Our impact in 2025" | Home |
| 95 households housed; 204 children supported in EFAA housing | Same | Home |
| 589 volunteers, 24,615 hours | Same | Home |
| 89% of expenses to programs ($8,941,291 of $10,096,051) | Same, financial report | /donate/ |
| Home-page counters 7,581 / $2,947,864 / 107 / $3,231,435 | www.efaa.org home page; undated, older than the 2025 report | **Not used** (superseded) |
| Spanish home counters 5,790 / $1,271,375 / 112 / $1,855,092 | /inicio/; older still | **Not used** |
| "$50 can help feed a family for a week, and $100 will supplement a family for a month" | [/donate/healthy-food/](https://www.efaa.org/donate/healthy-food/) (EFAA's own appeal) | Ledger rows for $50 and $100 |
| HCTC: 25% credit (non-rural), $100 cash minimum, $100,000 per taxpayer per year | [doh.colorado.gov/hctc](https://doh.colorado.gov/hctc) and [/information-for-taxpayers](https://doh.colorado.gov/information-for-taxpayers) | Ledger credits, HCTC line |
| HCTC minimum rises to $500 for tax year 2027 | [EFAA /donate/funds/](https://www.efaa.org/donate/funds/) only; the state page does not say it yet | Attributed to EFAA |
| Charity Navigator Four-Star, 95%, FY2025 990 | [charitynavigator.org/ein/840454115](https://www.charitynavigator.org/ein/840454115) | /donate/ |
| Colorado Gives Day 2026 "$250K Match": New Recurring Donation Match, Colorado Gives Foundation, 100% per donation up to $100, new recurring only; "$112,695 left", "5d left" | [coloradogives.org/organization/EFAA](https://www.coloradogives.org/organization/EFAA) | Match line, ends Dec 8 |
| "Your Gift Doubled Through December 31st!" | [/donate/double-your-impact/](https://www.efaa.org/donate/double-your-impact/): the page says the **2025** Niveau Philanthropy $75,000 match "Has Been Met" | **Not used**: no 2026 year-end match found |

## Stories (named people, their own published words)

| Person | Source | Used | Consent |
| --- | --- | --- | --- |
| Telma and her two children | [Damage Can’t Dampen Resolve for a Better Life](https://www.efaa.org/blog/damage-cant-dampen-resolve-for-a-better-life/), Nov 22, 2019 | Home lead, /es/ lead photo | EFAA to reconfirm (2019; the story mentions domestic abuse) |
| Johanna and Ricardo and their children | [Starting a New Life](https://www.efaa.org/blog/johanna-and-ricardo/), Oct 20, 2021 | Donate block | EFAA to reconfirm (2021) |
| Andrew “Que” Jones and his son | [Three years later, I’m helping and so can you](https://www.efaa.org/blog/three-years-later/), Dec 9, 2019 (his own letter) | Home, second story | EFAA to reconfirm |
| Robert; Matt and Rory; Beth | [Robert’s Story](https://www.efaa.org/blog/roberts-story/), [Matt and Rory](https://www.efaa.org/blog/matt-and-rory/), [Beth](https://www.efaa.org/blog/volunteer-spotlight-beth/) | Stories collection (CMS), not on the home page | EFAA to reconfirm |
| Three anonymous voices | 2025 Annual Report, "Voices from our community" | Stored in settings/home.json | Published by EFAA |

## Photos

All are EFAA's own uploads, downloaded at the largest size published (`scripts/photos.py`) and resized to 2,000 px (`scripts/migrate/photos.mjs`). Stock (iStock, Getty, Pexels and look-alike stock such as `monthly-giving-family-resize.jpg`, `father-and-daughter.jpg`, `Lily-photo-resize-crop.jpg`, `computer-class-photo.png`, `16005_EFAA_photo-002`) is excluded everywhere.

| File in src/assets/photos | Source on www.efaa.org | Where EFAA used it |
| --- | --- | --- |
| telma-and-children.jpg | /wp-content/uploads/2019/11/Telma-scaled.jpg | Telma's story |
| johanna-ricardo-family.jpg | /wp-content/uploads/2021/10/johanna13-DEFINITELY-USE-THIS-ONE-1.jpg | Johanna and Ricardo's story |
| johanna-ricardo-birthday.jpg | /wp-content/uploads/2021/10/johanna5-DEFINITELY-USE-THIS-ONE.jpg | Same |
| que-jones-and-son.jpg | /wp-content/uploads/2019/12/ACP_EFAA_1066.jpg | Que Jones's letter (featured image) |
| robert.jpg, matt-and-rory.jpg, beth-volunteer.jpg | 2022/03/Robert-cover-story, 2022/03/Rory-Matt-10-year-volunteer-anniversary, 2019/11/Beth.jpg | Their posts |
| food-bank-shopping.jpg, food-bank-stocking.jpg, food-bank-volunteer-boxes.jpg, lobby-welcome.jpg, resource-navigator.jpg, swing.jpg, staff-outside.jpg | ACP_EFAA_0137, 0364-1, 0341, 1413-1, 0078, 0959, 1574 (2020/06 professional set) | EFAA media library, 2020 professional set (no names published) |
| fhc-graduates-spring-2026.jpg | 2026/11/FHC-Spring-2026-Grads-1.jpg | Economic Empowerment page |
| staff-2026.jpg | 2026/06/EFAA-Staff-Retreat-Group-2resize.jpg | Who We Are |
| financial-assistance-desk.jpg | 2020/05/financial-assistance-1140x400-1.jpg | The header of EFAA's Financial Assistance page. Used for Financial assistance on the home page, /get-help/ and /es/ (added Dec 3, 2026) |
| lights-of-december-2025.jpg, produce-volunteer.jpg, onek-portrait.jpg | 2026/11/2025-12-13-17.42.03, 2018/01/fullsizeoutput_1bf0, 2022/10/EFAA_Stills_OneKCreative_May2022_10 | Holiday Giving 2026 page; a 2018 post; the home page ("When Life Happens, EFAA Is There") |

The 319 images inside migrated pages and posts are in `public/media/` (WebP, 1,600 px max), mapped in `crawl/media-map.json`. Eleven content images were already 404 on www.efaa.org and are dropped (`crawl/media-missing.txt`).

## Spanish

Every Spanish page EFAA published moves under `/es/` with its own copy: /inicio/ → /es/, /recibir-ayuda/* → /es/recibir-ayuda/*, /donar/, /ser-voluntario/, /horario-y-ubicacion/, /acerca-de-efaa/, /declaraciones-politicas-de-privacidad/. Fixed: the Spanish help pages printed the phone as 303.442.3024; it is 303.442.3042 everywhere else. A few interface words had no EFAA Spanish and are machine-assisted; they are listed in HANDOFF.md.

## Already broken on www.efaa.org

Not mapped (they answered 403 or 404 before the rebuild): /blog/feed/, /comments/feed/, /announcement/page/3/, /4/, /10/, /blog/language/espanol/page/3/, /4/, /10/. Two others with an obvious home do get a 301: the 2022 Saturday food bank flyer PDF (→ /get-help/food-bank/) and /recibir-ayuda/programa-de-regalos/ (→ /es/recibir-ayuda/regalos-y-comida/). See `crawl/url-map-leftovers.json`.
