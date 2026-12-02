# Handoff: Westside CARES website

A volunteer-built rebuild of https://www.westsidecares.org/ for Elf Day (day 2, December 2, 2026). It is a **private, noindexed preview**: nothing here touches westsidecares.org, its domain, or its donation flow, and nothing should change before Colorado Gives Day (December 8, 2026).

Status: work in progress on branch `t3/day-02-westsidecares`. Sections marked _(to finish)_ are completed as the build lands.

## What every old item becomes

Source: the inventory in [`docs/inventory.md`](docs/inventory.md), crawled Dec 2, 2026. Nothing on the old site is dropped without a line here.

### Pages

Every one of the 22 WordPress pages keeps its path, so links in flyers, newsletters and partner sites keep working.

| Old page | On the rebuild |
| --- | --- |
| `/` Home (logo over building photo, Get Help / Give Help buttons, 21-portrait carousel) | `/` rebuilt around their own portrait series, the mission line, the three paths (Get Help, Donate, Volunteer), hours and address, and any closure alert. The carousel becomes a static, readable set (no auto-rotation). |
| `/get-help/` and its six service pages | Kept at the same paths. The repeated "Service Area / Service Hours / Closures / Flyer" accordion becomes one shared, always-visible block. Pantry schedule, health team, SNAP, hot meal, rent and utility rules, clothing/mail services, seasonal programs and the referral directory are CMS content. |
| `/give-help/` | Kept. Links to Volunteer, Donate, In-kind needs, About, Newsletters and the Mailchimp sign-up. |
| `/donate/`, `/donate/financial/`, `/donate/in-kind/` | Kept. Every giving route stays: PayPal, Colorado Gives, check by mail, stock (Raymond James, via Maryann), HCTC tax credit, IRA QCD, bequests, vehicle donation, Bonfire shop, King Soopers rewards, Amazon wish list, food/toiletry/clothing needs, Goodwill note, seasonal programs. |
| `/volunteer/` | Kept, with the "no immediate openings" message, group/short-term ideas (the red-hand flyer PDF), greatest need, supply drives, and the six book recommendations. |
| `/volunteer/inquiry/` | Kept, with the Volunteer Inquiry form rebuilt (see Forms). |
| `/about/` and its seven sub-pages | Kept: mission, vision, values; Service Area and Hours (closures list is CMS data and past dates hide themselves); Membership & Leadership (29 faith communities, executive board, staff, Kristy's 2025 Cathy O. Robbins Award); History; Annual Reports & 990s; Newsletters & Videos; Events; Feast of Saint Arnold (sponsor list). |

### Posts, archives, feeds, files

| Old item | On the rebuild |
| --- | --- |
| 29 article posts (2013–2021) under `/news/`, `/events/`, `/uncategorized/`, `/home-page/` | All migrated as News posts at `/news/<same-slug>/`. Posts already under `/news/` keep their path; the rest get one 301. Dead links inside them (already 404 on the live site) are dropped, keeping the link text. |
| 4 "Home Page" widget posts (Location, Hours of Operation, Who We Are video, 2019 Scheduled Closures) | One 301 each to the page that now carries that information (Service Area and Hours, or the Videos section). The 2014 Vimeo video is listed with the other videos. |
| Category, category-base, date, author and paginated archives | One 301 each to the News page (by year where it applies), the Events page, or the staff list. |
| `/feed/` | Kept: an RSS feed of News. Atom and category feeds 301 to it. Per-page comment feeds 301 to their page. `/comments/feed/` is 410 (the site never had comments). |
| WordPress sitemaps | 301 to the rebuild's `/sitemap-index.xml`. |
| `?p=`, `?page_id=`, `?cat=`, `?attachment_id=` URLs | One 301 each to the specific page. |
| 343 attachment pages | One 301 each to the page that shows the file, the re-hosted PDF, or the page for that kind of document. 10 are 410: images that no page uses (listed in `docs/url-map.csv`). |
| 36 live PDFs linked from pages | Re-hosted at the same `/wp-content/uploads/...` path. |
| 38 orphaned PDFs, 5 videos and 1 audio file in the media library (linked from no page) | Not re-hosted. One 301 each to the page for that kind of document (newsletters, annual reports, events, videos). They remain in Westside CARES's WordPress media library and export. |
| Images under `/wp-content/uploads/` | Not mapped one by one (hundreds of size variants, and `robots.txt` already blocks `/wp-content/` from search engines). The images the pages use are re-served, optimized, from the rebuild's own asset paths. |
| `/wp-login.php`, `/wp-admin/`, `/xmlrpc.php`, `/wp-json/` | Not carried over (WordPress admin and API). The rebuild's editor is `/admin/`. |
| Legacy redirects (`/give-help-get-help/...`, `/about/service-area/`, old CEO post slug, `/index.php`, `/home/`, `/donate`), Pretty Link `/lojr`, mixed-case section URLs | One 301 each, straight to the final page (no chains). |
| Site search (`/?s=`) | Dropped. Search covered only the 2013–2021 posts. The rebuild has a News archive grouped by year and a full navigation instead. |

The full map: [`docs/url-map.csv`](docs/url-map.csv) (1,070 old paths: 76 kept, 983 single-hop 301s, 11 410s). The plain list: [`docs/old-urls.txt`](docs/old-urls.txt).

### Forms

| Old form | On the rebuild |
| --- | --- |
| Volunteer Inquiry (WPForms #2294, reCAPTCHA, honeypot, "which state" question) | **Rebuilt** at `/volunteer/inquiry/` with the same fields, choices and spam question, plus a honeypot and a minimum fill time instead of Google reCAPTCHA. It posts to this site's own `/api/forms/volunteer/` and emails Westside CARES once they add an email provider key (`SENDGRID_API_KEY` or `RESEND_API_KEY`, `FORMS_FROM`, `FORMS_TO`, default `info@westsidecares.org`). Until then it does not pretend to send: it shows the office phone and email instead. |
| Mailchimp newsletter sign-up | **Linked out** to the same Mailchimp page from the footer, Give Help, and Newsletters & Videos. |
| PayPal donate button | **Linked out** to the same hosted PayPal button (header Donate, `/donate/`, `/donate/financial/`). |
| Colorado Gives, Give Pikes Peak, Empty Stocking Fund | **Linked out** to the same campaign pages, by name rather than only as logos. |
| Vehicles for Charity, Eventbrite (FOSA tickets) | **Linked out**, unchanged. The 2026 FOSA ticket link stays with that (past) event entry. |
| Site search | Dropped (see above). |
| GTranslate English/Spanish switcher | Replaced by an "Español" link on every page that opens the same page through Google Translate. No third-party script runs on the site. |

### Embeds

| Old embed | On the rebuild |
| --- | --- |
| Google Map iframe (Service Area and Hours) | The address with an "Open in Google Maps" link and their own service-area map image. No map iframe, so the strict Content-Security-Policy holds and no Google cookies load. |
| Five YouTube videos, one Vimeo video | Each shown as a poster with its real title; the player loads only when someone presses play (privacy-enhanced `youtube-nocookie.com`). |
| Home photo carousel | A static set of their portraits. |
| Closure banner | A CMS-controlled alert strip with an optional end date, so it disappears on its own. |
| Google reCAPTCHA, Google Fonts | Not used. Fonts are self-hosted. |

### Outside links

Every donate, shop, wish-list, newsletter, ticket and social link listed in the inventory is kept. All referral, pantry-direction, faith-community and sponsor links move with their page. Exceptions, each deliberate:

- **Four faith-community links that point at another church's website** on the old Membership page (Bear Creek Christian Church → All Souls UU's site; Temple Beit Torah, First United Methodist Church and Temple Shalom → Wilson UMC's site). The names stay; the wrong links are left off until Westside CARES supplies the right ones.
- **"Springs Dentistry"** in the FOSA sponsor list linked to an unrelated old post. The name stays, without that link.
- **The X/Twitter link** stays off, as on the live site (it is commented out there). See [`docs/contacts.md`](docs/contacts.md).

## Run it locally _(to finish)_

## Edit content _(to finish)_

## Deploy _(to finish)_

No Vercel project has been created yet. The preview will live at `https://westsidecares.elf.rolln.ai/` once Haydn says to deploy.

## Own the CMS and auth _(to finish)_

## Old URLs and redirects _(to finish)_

## Domain and search _(to finish)_

## Known gaps _(to finish)_
