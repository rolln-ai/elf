# Westside CARES: inventory of the live site

Crawled from https://www.westsidecares.org/ on Wednesday, December 2, 2026, between about 2:05 and 2:30 AM America/Denver, before any design work. The before captures were taken first (`src/content/days/westsidecares/captures/` in the hub repo, commit `ca2fb4e`).

What each item becomes on the rebuild is recorded in [`../HANDOFF.md`](../HANDOFF.md), "What every old item becomes". Every public path, with its status on the rebuild, is in [`url-map.csv`](url-map.csv). The plain list is [`old-urls.txt`](old-urls.txt).

## How the crawl was done

| Source | What it gave |
| --- | --- |
| `/robots.txt` | No `Sitemap:` line. Disallows `/wp-content/`, `/wp-includes/`, `/wp-admin/`, `/old-site/` for Googlebot and bingbot (with a 60-second crawl delay). |
| `/sitemap.xml` | A 301 to `/wp-sitemap.xml` (WordPress core sitemaps; no Yoast or AIOSEO). `/sitemap_index.xml` is 404. |
| `/wp-sitemap.xml` | Three children: posts (33), pages (22), categories (4). 59 URLs, all fetched, all 200. |
| WordPress REST API `/wp-json/wp/v2/` | 22 published pages, 33 posts, 343 media items, 4 categories, 0 tags, 0 comments. Users and menus need auth (401). No custom post types beyond core (no events CPT). |
| Every page's HTML | Header and footer navigation, every in-content link, form, iframe, script, background image. |
| Probes | Category-base archives, date and author archives, pagination, feeds, attachment pages, `?p=` / `?page_id=` / `?cat=` / `?attachment_id=` URLs, legacy paths found in links, mixed-case variants, short links. |

The crawl snapshot (trimmed REST data, sitemap list, which page uses which upload, and the list of links that were already broken) is committed in [`crawl/`](crawl/) so the URL map can be rebuilt with `python3 scripts/build-url-map.py`.

**Platform:** WordPress with the Neve theme and WPBakery Page Builder. Plugins seen in the REST namespaces and page source: WPForms (Pro), GTranslate, Pretty Links, Akismet, Wordfence, WP Mail SMTP, BackWPup, Orbit Fox, Media Library Organizer.

## Pages (22)

| Path | Title | Last modified |
| --- | --- | --- |
| `/` | Home | 2026-10-26 |
| `/get-help/` | Get Help | 2022-05-27 |
| `/get-help/food/` | Food | 2026-04-13 |
| `/get-help/clothing-hygiene-mail/` | Clothing, Hygiene, Mail & More | 2024-05-16 |
| `/get-help/health/` | Health | 2026-04-21 |
| `/get-help/rent-utilities/` | Rent & Utilities | 2023-12-13 |
| `/get-help/seasonal/` | Seasonal Programs | 2026-05-26 |
| `/get-help/referrals/` | Referrals | 2026-10-29 |
| `/give-help/` | Give Help | 2023-07-13 |
| `/donate/` | Donate | 2025-12-01 |
| `/donate/financial/` | Financial donations | 2026-09-17 |
| `/donate/in-kind/` | In-kind support | 2022-04-05 |
| `/volunteer/` | Volunteer | 2025-10-30 |
| `/volunteer/inquiry/` | Volunteer Inquiry (the one form) | 2026-02-03 |
| `/about/` | All About Westside CARES | 2026-05-26 |
| `/about/service-area-hours/` | Service Area and Hours (holiday closures list) | 2026-12-01 |
| `/about/membership-leadership/` | Membership & Leadership (29 faith communities, board, 12 staff) | 2026-10-26 |
| `/about/history/` | History | 2026-05-28 |
| `/about/annual-reports-990s/` | Annual Reports & 990s | 2026-11-13 |
| `/about/news-videos/` | Newsletters & Videos | 2026-10-29 |
| `/about/events/` | Events | 2026-05-26 |
| `/about/events/saint-arnold/` | Feast of Saint Arnold | 2026-06-09 |

## Posts (33)

Posts used the permalink `/%category%/%postname%/`, so they live under `/news/`, `/events/`, `/home-page/` and `/uncategorized/`. Dates run from 2013-11-22 to 2021-03-02; nothing has been posted since. Categories: News (22), Home Page (24), Events (12), Uncategorized (11). No tags. No comments.

Four "Home Page" posts were widgets on an older home page, not articles: Location (2013), Hours of Operation (2014), the 2014 "Who We Are" Vimeo video, and 2019 Scheduled Closures. The other 29 are articles and announcements. The full list with dates, categories and old paths is in [`crawl/posts.json`](crawl/posts.json) and in `url-map.csv`.

## Archives, feeds and other WordPress URLs

| Kind | Count | Live status |
| --- | --- | --- |
| Category archives `/category/<slug>/` (+ 6 paginated pages) | 4 | 200 |
| Category-base archives `/news/`, `/events/`, `/home-page/`, `/uncategorized/` | 4 | 200 |
| Category feeds `/category/<slug>/feed/` | 4 | 200 |
| Year archives (2013–2015, 2017–2021), month archives (linked in the old sidebar), day archives (one per post date) | 8 / 22 / 30 | 200 |
| Author archives `/author/kmilligan/` (3 pages), `/author/dmitguard/` | 2 | 200 |
| Paginated listings `/page/2/`, `/page/3/`, `/2019/page/2/` | 3 | 200 |
| Feeds `/feed/`, `/feed/atom/`, `/comments/feed/` (and `/feed/rss/`, a 301) | 4 | 200 |
| Per-page and per-post comment feeds `<path>/feed/` | 54 | 200 |
| WordPress sitemaps (`/wp-sitemap.xml` and 3 children, `/sitemap.xml`) | 5 | 200 / 301 |
| Shortlinks `/?p=<id>`, `/?page_id=<id>`, `/?cat=<id>` | 55 + 22 + 4 | 301 to the page |
| Attachment pages (one per media item, e.g. `/fosa/`, `/about/membership-leadership/attachment/tss/`) and `/?attachment_id=<id>` | 343 + 343 | 200 / 301 |
| Legacy paths the live site already redirects (`/give-help-get-help/...`, `/about/service-area/`, `/news/westside-cares-welcomes-new-ceo/`, `/index.php`, `/home/`, `/donate`) | 9 | 301 |
| Pretty Links short link `/lojr` (linked from Rent & Utilities) | 1 | 307 |
| Mixed-case section paths (`/GET-HELP/`, `/Get-Help/`, …) | 10 | 200 (slugs were case-insensitive) |
| Site search `/?s=` | 1 form | 200 |
| `/wp-login.php`, `/wp-admin/`, `/xmlrpc.php`, `/wp-json/` | — | WordPress admin and API |

## Files

| Kind | Count | Notes |
| --- | --- | --- |
| PDFs linked from pages and live | 36 (about 60 MB) | Annual reports (2020–2025), Forms 990 and financial reviews, 12 quarterly newsletters (2024–2026), service rack card, volunteer flyer, Helping Hands referral guide, IRA and car-donation info, FOSA impact reports, the COVID-era resource guide, the backpack-challenge flyer. All re-hosted at the same path. |
| PDFs linked from pages but already 404 on the live site | 21 | All in posts from 2018–2021 (census, ADU, JustFaith, press releases, COVID flyers). Listed in [`crawl/broken-links.json`](crawl/broken-links.json). |
| PDFs in the media library that no page links to | 38 | Older newsletters (2020–2023), annual reports (2017–2019), 990s, FOSA sponsor forms, a 2022 closings list. |
| Video (`.mp4`) and audio (`.mp3`) in the media library, linked from no page | 5 + 1 | Three 2020 neighbor stories, `wsc13.mp4`, `faithcommunities.mp4` (160 MB), and a 2022 Pikes Peak Gives radio spot. |
| Images in the media library | 263 (220 JPEG, 38 PNG, 5 WebP) | About 140 (counting each image once, across its sizes) are used on current pages. 56 more are volunteer, pantry and clean-up photos attached to the Volunteer page but no longer displayed. |
| Images linked from posts but already 404 | 16 | Listed in `crawl/broken-links.json`. |

## Forms (every one on the site)

| # | Form | Where | Provider | Fields and behavior |
| --- | --- | --- | --- | --- |
| 1 | **Volunteer Inquiry** | `/volunteer/inquiry/` (linked as "EMAIL DEB: VOLUNTEER INQUIRY FORM" from `/volunteer/`) | WPForms Pro, form #2294, invisible Google reCAPTCHA v2, a WPForms honeypot field ("Phone Westside Opportunities"), WP Mail SMTP | Name (first, last) *, Email *, Phone, Best way to reach me (Email / Phone), Interested in * (A 4 hour shift once a week in our central office; Front-of-house (direct service) opportunities; Back-of-house (operational support) opportunities; Leadership and governance; Food pantry management and assistance; Seasonal programming assistance; I'm open to help wherever there is greatest need), Available * (Mondays–Thursdays 9:00am – 1:00pm; Other), a spam question "In which state is Westside CARES located?" *, Message * (shown only after a Colorado answer; any other answer shows "We're not interested in SPAM…"). Submit label "Send message". Recipient not visible publicly; the page says "Deb or Kristy will get back to you". |
| 2 | **Email newsletter sign-up** | Linked from the footer ("Subscribe to Our Email List"), `/give-help/`, `/about/news-videos/` | Mailchimp hosted landing page, https://mailchi.mp/westsidecares/westside-cares-quarterly-newsletter | Off-site. No form on westsidecares.org itself. |
| 3 | **Online donation** | Header DONATE → `/donate/`, "DONATE NOW" on `/donate/` and `/donate/financial/` | PayPal hosted donate button, https://www.paypal.com/donate/?hosted_button_id=M2GPCVYNBNTYC | Off-site. One-time or recurring. |
| 4 | **Colorado Gives** | Footer logo on every page; named on `/donate/financial/` | https://www.coloradogives.org/organization/Westside-Cares | Off-site donation page (Colorado Gives Day is December 8, 2026). |
| 5 | **Give Pikes Peak (Indy Gives)** | Footer logo on every page | https://campaign.givepikespeak.org/nonprofit/westside-cares | Off-site donation page. |
| 6 | **Empty Stocking Fund** | Footer logo on every page | https://emptystockingfundco.org/westside-cares/ | Off-site donation page. |
| 7 | **Vehicle donation** | `/donate/financial/` | Vehicles for Charity, https://www.vehiclesforcharity.org/Donate/WSC.html | Off-site. FAQ PDF on site. |
| 8 | **Feast of Saint Arnold tickets** | `/about/events/` | Eventbrite, https://www.eventbrite.com/e/feast-of-saint-arnold-xiv-family-friendly-summer-fest-tickets-1982718946743 | Off-site. The event was June 13, 2026 (past). |
| 9 | **Site search** | Sidebar of every post and archive (33 pages) | WordPress search, `/?s=` | GET form. |
| 10 | **Language switcher** | Fixed bottom-right on every page | GTranslate (Google Translate), English and Spanish | Client-side script. |

No contact form, help-request form, event registration form, or donation-receipt form exists on the site. The site asks people to visit in person ("We prefer in-person inquiries") or call 719-389-0759. The Homeless Contribution Tax Credit (HCTC) is done by check with "HCTC" in the memo and a phone call to extension 104; it is not a form.

## Embeds

| Embed | Where | Provider |
| --- | --- | --- |
| Google Map of the office | `/about/service-area-hours/` | Google Maps iframe |
| Service-area map image | `/get-help/` and every Get Help, Give Help and About page (accordion) | Their own PNG, `/wp-content/uploads/2021/12/WSC-ServiceArea.png` |
| YouTube: "Westside CARES Volunteer Video 2026", "Volunteer Appreciation Video 2022", "Volunteer Love 2021", "Why We Love Westside CARES!" | `/about/news-videos/` | YouTube iframes (`YyRz4D2l6r4`, `Ea8hC1P-QpQ`, `nuN5jHYZRWU`, `fbJa-q1mpVA`) |
| YouTube: "Kristy Milligan, 2025 Recipient of CSLI Cathy O. Robbins Award" | `/about/membership-leadership/` | YouTube iframe (`JwDZoU5c4vc`) |
| Vimeo: "Westside Cares 081414" (Meraki Creative) | post `/home-page/westside-cares-video-who-we-are-3/` | Vimeo link (`103474779`) |
| Photo carousel: 21 portraits of neighbors from an October 2026 photo shoot | `/` | WPBakery image carousel |
| Hero: building photo with the logo over it | `/` | Background image `2025/03/WSC-FrontBldg-Mar2025-scaled.jpg` |
| Closure banner ("We do our best to post closure alerts in the top green banner") | every page | A green strip under the header; empty on Dec 2, 2026 |
| Google reCAPTCHA | `/volunteer/inquiry/` | Google |
| Google Fonts (Open Sans, Roboto) | every page | Google Fonts |

There is no calendar embed and no event feed. Events are typed into the Events page by hand.

## Outside links

Donate and shop (the CTAs that must survive):

- PayPal donate: https://www.paypal.com/donate/?hosted_button_id=M2GPCVYNBNTYC
- Colorado Gives: https://www.coloradogives.org/organization/Westside-Cares
- Give Pikes Peak: https://campaign.givepikespeak.org/nonprofit/westside-cares
- Empty Stocking Fund: https://emptystockingfundco.org/westside-cares/
- Shop WSC Gear (header menu and footer): https://www.bonfire.com/store/westsidecares/ (and a second Bonfire campaign linked from the shop photo on `/donate/financial/`: https://www.bonfire.com/grace-nd/)
- Amazon wish list: https://www.amazon.com/registry/wishlist/1SZXAN2OQT1WZ/ (also as the short link http://a.co/9gdz7Yu)
- King Soopers Community Rewards: https://www.kingsoopers.com/o/store-services/community-rewards
- Vehicles for Charity: https://www.vehiclesforcharity.org/Donate/WSC.html
- Mailchimp newsletter sign-up: https://mailchi.mp/westsidecares/westside-cares-quarterly-newsletter

Social (footer, every page; and `/about/news-videos/`): Facebook https://www.facebook.com/westsidecares, Instagram https://www.instagram.com/westsidecares/, Threads https://www.threads.net/@westsidecares, LinkedIn https://www.linkedin.com/company/westside-cares/, YouTube https://www.youtube.com/channel/UCIAiEhSF2JsEM6bGOjwXYqA, Google Maps listing. X/Twitter is not a rendered link; see [`contacts.md`](contacts.md).

Other outside links (148 distinct outside URLs in all, counting the ones above, every one carried into the rebuilt pages where its page goes): pantry directions (Google Maps short links), Benefits in Action SNAP phone line, Food Trucks Against Homelessness, Fountain Valley Healthcare, LEAP (Colorado Department of Human Services), 211 and about 30 referral resources on `/get-help/referrals/`, 29 member faith community websites, 47 Feast of Saint Arnold sponsors, feastofsaintarnold.com, a Facebook event for the May 31, 2026 creek clean-up, 15 Facebook photo albums of past events, six recommended books on `/volunteer/`, D11 weather closures, and links inside the old posts. Checked on Dec 2, 2026: every donate, shop, wish list, newsletter and ticket link answered 200, except PayPal (403), Facebook (400), LinkedIn (429) and King Soopers (timeout), which block automated requests rather than being down.

## Problems already on the live site

Recorded so the rebuild doesn't carry them forward, and so nobody mistakes them for losses:

- 21 PDFs and 16 images linked from old posts return 404 (`crawl/broken-links.json`).
- Three internal links return 404: `/covid-testing57090/`, `/updatedbehavioral-health-resourcesfinal-002/` (both in the COVID-19 Resources post) and `/news/2019-holiday-closures/`.
- A malformed link `http://=/` on `/about/events/` ("2020 Feast of St. Arnold … Read all about it here!") and an editor-only `/wp-admin/post.php?post=2175&action=edit` link in the COVID-19 Resources post.
- On `/about/membership-leadership/`, four faith communities link to another community's website: Bear Creek Christian Church → asuuc.net (All Souls), and Temple Beit Torah, First United Methodist Church, and Temple Shalom → wilsonumc.org (Wilson Community Church). The rebuild keeps the names and drops those wrong links rather than guessing the right ones; see HANDOFF.
- On `/about/events/saint-arnold/`, the sponsor "Springs Dentistry" links to an unrelated Westside CARES post.
- The X/Twitter social icon is commented out in the footer markup, so the site shows no X link.
- The footer caption reads "©2025 Westside CARES" while the image alt text reads "©2022 Westside CARES".
