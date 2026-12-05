# Inventory: ensightskills.org (Dec 5, 2026)

Crawled Dec 5, 2026, from about 12:15 to 1:00 PM MT, with curl and Playwright (`scripts/probe-live.mjs`). The live site runs WordPress with the Twenty Twenty-One theme and All in One SEO 5.0.6.2. It answered HTTP 200 throughout.

## Sources of old URLs

| Source | Count |
| --- | ---: |
| `post-sitemap.xml` | 130 posts |
| `page-sitemap.xml` | 30 pages |
| `category-sitemap.xml` | 23 categories |
| `post_tag-sitemap.xml` | 232 tags |
| `wpa-stats-type-sitemap.xml` (a stats plugin's archive) | 14 |
| Links inside page and post content | 309 internal paths, including 14 documents |
| Wayback Machine CDX (every capture with status 200) | 827 paths |
| **Unique old paths after removing admin, feeds, and trackbacks** | **1,017** |

Live status of those 1,017 paths today: 730 answer 200, 47 answer 301, 1 answers 302, and 239 already answer 404. The full table is in [`old-urls.txt`](old-urls.txt) and [`url-map.csv`](url-map.csv). The map adds 167 paths that are not in the crawl: nine standard WordPress URLs (`/wp-login.php`, `/hello-world/`, and others) and the `?p=` shortlink of each of the 158 crawled pages, for 1,184 in all.

## Navigation (header menu, Dec 5)

- Welcome to Ensight! We are here to help! → About, Team Members, Denny Moyer (Founder and Strategic Advisor), Corey Bernhardt, Cori Layton, Accessibility Statement, Supporters, Volunteer, Public Financials (Form 990) and Annual Report
- Low Vision Rehabilitation → Programs and Services, Education, What are Eye Diseases?, Helpful Links
- Curtis Strong Center → **https://curtisstrongcenter.org** (an outside domain; it returned 403 to our crawler, so it may only block bots)
- How to Refer
- For Patients & Families → Resources
- Donate, Blog, Contact

Footer: "Ensight Skills Center | Proudly powered by WordPress". No address, phone, or email in the footer.

## Forms

| Form | Where | What it does | In the rebuild |
| --- | --- | --- | --- |
| PayPal giving campaign | `/donate/` | An iframe, `https://www.paypal.com/giving/campaigns?campaign_id=NGMQ2HTWGHUMA` (382×550). There is also an empty PayPal `<form>` that holds only a tracking pixel. | **Kept exactly.** The same PayPal campaign iframe on `/donate/`, plus a direct link to the same campaign URL. The gift ladder links there. No new payment flow. |
| Newsletter (Constant Contact) | Home, About, Contact, Programs, many posts ("CLICK to sign up for our newsletter") | A link to Constant Contact's hosted opt-in page | **Kept.** The same opt-in URL (without the Facebook click id), as a "Sign up for the newsletter" button in the footer and on Contact. |
| Site search | Every page (theme search box) | WordPress `?s=` search | **Not rebuilt in v1.** Blog has category and tag archives. See open questions. |
| Comments | 57 posts | WordPress comment form, Akismet | **Dropped.** No public comments are visible on any post. A static site has no comment form. |

## Embeds and widgets

| Item | Where | In the rebuild |
| --- | --- | --- |
| **Ensight's own video**, "Ensight Skills Center and Curtis Strong Center Video" (YouTube `mnu2FkuPdCU`) | Home | **Prominent on Home** in its own section, click to load (youtube-nocookie). |
| "Denny Overcoming Obstacles" (Ensight, `cQ8j7hMK-40`), "Vision Loss: coping with emotions and learning to thrive with Penn Street" (Ensight, `KHlyvxaJygA`), "Interacting with the Public when you Have Low Vision" (Ensight, `_Z5lq9ThO4Q`) | `/low-vision-education-for-family/` | **Kept** on Patients and families, click to load. |
| Other YouTube videos inside blog posts (APH, WIRED, BBC Click, Macular Disease Society) | 5 posts | **Kept** in their posts, click to load. |
| WP Accessibility contrast and font-size toggle | Every page, right edge | **Dropped** on purpose. The rebuild is built at AAA contrast and large type, and overlays like this are not needed. Recorded in HANDOFF. |
| GTranslate language menu (flag and "EN") | Header | **Dropped.** Machine translation. Browsers translate pages on request. Recorded in HANDOFF as an open question. |
| Google Tag Manager, Site Kit, MonsterInsights (Google Analytics) | Every page | **Dropped.** Elf Day demos carry no analytics. Ensight can add its own after cutover. |
| Ultimate Social Media Icons | Every page | **Replaced** by plain text links to Facebook, Instagram, LinkedIn, and YouTube in the footer. |

## Outside links that matter

| Link | Where | In the rebuild |
| --- | --- | --- |
| PayPal campaign `NGMQ2HTWGHUMA` | Donate | Kept (see Forms) |
| Constant Contact opt-in | Many | Kept |
| `https://curtisstrongcenter.org` | Header | Kept as the "Curtis Strong Center website" link on the Curtis Strong Center page |
| VisionRefer (`visionrefer.org`) | How to Refer | Kept |
| Eventbrite tickets for the 2023 Halloween Eye Ball | Halloween Eye Ball | Kept on that page, labelled as the 2023 event |
| Facebook, Instagram, LinkedIn, YouTube | Programs page, posts | Kept in the footer. X: `@ensightskills` is in the site's meta tags only |
| Fort Collins Lions Club, funders, eye-care practices | About, Supporters, Resources | Kept as text links on those pages |

## Documents

| Document | In the rebuild |
| --- | --- |
| Form 990s, 2014–15 to 2022–23 (9 PDFs) | Kept at their exact `/wp-content/uploads/` paths |
| Annual Report 2024 (`Annual-Report-2024.pptx`) | Kept at its exact path |
| Fax referral form (`/wp-content/uploads/2010/10/FAX-Referal-Form-pdf.pdf`) | Kept at its exact path, linked from Get services and How to Refer |
| 2023 corporate sponsorship PDF | Kept at its exact path |
| Privacy policy (`2026/01/Privacy-Policy.docx`) | Becomes a real page at `/privacy-policy/`. The .docx gets one 301 there. |
| Donor privacy policy (`2025/04/Privacy-Policy-for-Donors-1.docx`) | Kept as the file (its text is not yet on a page), and linked from Donate |

## Contact facts (Ensight's own words)

- **Public email: `info@ensightskills.org`.** It appears 167 times in the crawled HTML: in the How to Refer page (the visible text; the link itself wrongly points to `info@abvisc.org`), and in the site's schema data. The accessibility statement lists `lynda@ensightskills.org` with a broken mailto.
- Fort Collins: 1101 Oakridge Drive Suite C, Fort Collins, CO 80525. Corner of Oakridge Drive and Lemay Ave. By St. Luke's Medical Center. Phone 970-407-9999. Fax 970-207-9844. Monday – Wednesday, 9:00 a.m.–3:00 p.m. (Mondays and Wednesdays open at 8:30 for patients).
- Greeley (Curtis Strong Center): 1900 16th Street, Suite 102, Greeley, CO 80631. Phone 970-353-9417. Fax 970-207-9844. Tuesday – Thursday, 9:00 a.m.–3:00 p.m. (Wednesdays open at 8:30 for patients).
- Denver: "Ensight has multiple Denver locations where we hold appointments." Call 1-303-757-4500.
- Low Vision Rehabilitation page (Aug 2026) adds: Denver and Boulder County (303) 757-4500; Northern Colorado (970) 407-9999; Weld County 970-353-9417.
- Tax exempt number 84-1598698 (Donate thank-you page).
- X: `@ensightskills` (meta tags). Facebook: `facebook.com/EnsightSkillsCenterColoradolowvisionrehab/`.

## Facts that differ from the brief

- **The CEO is Melody Bettenhausen.** The staff page lists "Melody Bettenhausen, CEO/President" and "Denny Moyer, Founder/Strategic Advisor". Denny's page title is "Denny Moyer, Founder and Strategic Advisor" and says "the past CEO". Older pages still say "Our CEO Denny Moyer". The rebuild uses the staff page's current titles and leaves the older pages' text as written (listed in HANDOFF).
- `/new/the-curtis-strong-center/` is linked from Home's "What is Ensight?" paragraph. It answers 404 today. The rebuild gives it one 301 to `/curtis-strong-center-low-vision-specialists/`.
- Ensight **does** mention Colorado Gives Day: its Nov 23, 2026 post carries a Colorado Gives Day graphic ("Early giving is open. Let's start a wave of generosity. Give now through December 8th."). Its giving link is still the PayPal campaign. The rebuild uses only those words, links to PayPal, and hides the line after Dec 8.

## Figures Ensight has published (used on the site)

From "Celebrating 25 years of service!" (Jul 15, 2026), "Over just the past year alone": 4,989 phone contacts; 6,944 client interactions; 351 home visits; 415 service appointments; 402 support group and activity participants; 302 volunteer hours.

From "Thank You for Seeing Us Through" (Nov 23, 2026): $25 helps put a talking watch or high-contrast kitchen tools into a client's hands; $50 supports a hands-on technology training session; $100 helps cover part of a low vision assessment; $250 helps provide an electronic magnifier that makes reading possible again.

## Images already broken on the live site

43 image files referenced by pages or posts answer 404 on the live site (for example `2021/04/keyboard.jpeg` on the accessibility statement and `2018/08/7544458042_6e415dd286_b.jpg` on Education). They are left out of the rebuilt pages and marked 410 in the URL map.
