# Forms inventory

Every form, embed and interactive tool on weecycle.org, and where each one lives on the new site.

## How this was collected

On Dec 1, 2026 I crawled weecycle.org in a real Chrome window, because Cloudflare answers scripted requests with a 403 challenge. The crawl covered all 35 content pages in [url-map.csv](url-map.csv), a missing-page probe, and one page of every templated type: event, recurring series, event category, organizer, partner, the four partner taxonomies, category archive and venue. On each page it recorded:

- every `<form>`: its action, method and fields, with labels, required flags and options
- every `<iframe>`
- every link to a form or payment provider: Qgiv, Bloomerang, Google Forms, forms.gle, Amazon, Bonfire
- the anchor ids near each form

The templated pages (392 events, 77 partners and so on) carry only the footer sign-up form, plus a Google Maps iframe on event pages. The new distribution calendar links each address to Google Maps instead.

Rebuilt forms post to `/api/forms/<form>/` (`src/pages/api/forms/[form].ts`). That function validates each submission against the definitions in `src/lib/forms.ts`, then emails it to `info@weecycle.org` with reply-to set to the person who filled it in. Every rebuilt form needs one email provider key before it can send. That key is WeeCycle's own credential, so it is not set on the preview. Until it is set, a submission goes to a page that gives WeeCycle's email and phone number instead (`/forms/<form>/unavailable/`). The setup is in [cutover-runbook.md](cutover-runbook.md), "Form email".

## Summary

| # | Form or tool | Old location | Provider | New site | Blocked on WeeCycle |
| --- | --- | --- | --- | --- | --- |
| 1 | Contact form | `/contact/` | Gravity Forms #4, posted to `/contact/` | Rebuilt, `/contact/#contact-form` | Email provider key |
| 2 | Baby Gear and Supplies Donation Receipt | `/get-involved/gear-donations/#donation-forms` and the pick-up page | Gravity Forms #2 | Rebuilt at the same anchor, `/get-involved/gear-donations/#donation-forms` | Email provider key |
| 3 | Car Seat Donations | `/get-involved/gear-donations/car-seat-donations/` | Bloomerang interaction form 179308544 | Rebuilt at the same URL | Email provider key |
| 4 | EZCP Tax Credit Form | `/get-involved/ezcp-tax-credit-form/` | Bloomerang interaction form 465446912 | Rebuilt at the same URL | Email provider key |
| 5 | "Get the Latest News" sign-up | Footer of every page | Bloomerang email registration widget, with reCAPTCHA | Rebuilt in the footer, `#newsletter` | Email provider key. Bloomerang list import is manual (see below) |
| 6 | Gear pick-up donation | `/get-involved/gear-donations/baby-gear-pick-up-donation-page/` | Qgiv iframe, `/for/weecyclegearpickupdonationform/embed/91905/` | Linked from `/get-involved/gear-donations/#pick-up`. The old URL 301s there | No |
| 7 | Donate | `/donate/`, `/get-involved/donate/` | Qgiv iframe, `/for/weecycle/embed/80709/` | Linked, unchanged (D13) | No |
| 8 | Our Village monthly giving | `/get-involved/our-village/` | Qgiv iframe, `/for/ourvillage/…/recurring/` | Linked, unchanged (D13), `/donate/#village` | No |
| 9 | Year-end giving | `/weecycle-year-end-giving/` | Qgiv iframe, `/for/v5thab/…/onetime/` | Linked, unchanged (D13); the campaign band and Donate Today use it | No |
| 10 | Diaper Packing Project | `/get-involved/dnaw-diaper-project/` | Qgiv iframe, `/for/2025diaperneedawarenessweek/embed/82656/` | Linked as "Host a Diaper Packing Get Together" on `/get-involved/#diaper-packing-project` | No |
| 11 | Host a Diaper Drive | `/get-involved/diaper-month/` | Google Form | Linked as "Host a Diaper Drive" on `/get-involved/#diaper-packing-project` | No |
| 12 | Host a Gear Drive | `/get-involved/gear-donations/` | Google Form | Linked, unchanged ("Learn More", and "Host a drive" on Get Involved) | No |
| 13 | Colorado Gives Day | `/colorado-gives-day/`, `/2025-colorado-gives-day/`, `/weecycle-colorado-gives-day/` | ColoradoGives (Mightycause) iframe, `coloradogives.org/forms/Weecycle` | Linked as "Colorado Gives Day" under `/donate/#more-ways`. The old URLs 301 there | No |
| 14 | Together We(e) Rock donation | `/together-wee-rock/` | Qgiv iframe, `/for/weecycle2025togetherweerock/embed/82246/` | Not carried. A 2025 post-concert page; the old URL 301s to `/donate/` | No |
| 15 | Diaper Month store and virtual drive | `/get-involved/diaper-month/` | Qgiv event `diapermonth2026` (store and registration) | Not carried. September 2026 campaign, now over; the old URL 301s to the Diaper Packing Project | No |
| 16 | Word of Thanks gift | `/get-involved/word-of-thanks/` | Link to a ColoradoGives story | Not carried. 2023 campaign; the old URL 301s to `/donate/` | No |
| 17 | Sweepstakes entry | `/official-rules/` | Google Form (`forms.gle`) | Not carried. 2024 sweepstakes ended; the old URL answers 410 | No |
| 18 | Partner Login | `/partner-login/` | WordPress password-protected page, posts to `wp-login.php?action=postpass` | Page kept at the same URL. It links to `partnerLoginUrl`, which still points at the WordPress page | Yes. Needs a new home for the ordering portal |
| 19 | Volunteer sign-up | Volunteer page | Bloomerang Volunteer links | Linked, unchanged | No |
| 20 | Amazon Wishlist | Get Involved, Donate | Amazon registry link | Linked, unchanged | No |
| 21 | Impact video | `/impact-video/` | YouTube iframe | Not a form. The old URL 301s to `/about-us/#impact` | No |
| 22 | Shop | Header of every page except Donate | Bonfire store link | Header nav and footer, plus `/shop/` 301 | No |

## Rebuilt forms, field by field

The labels, required flags and order match the live forms. Two small differences apply to all of them. Every rebuilt form has a hidden honeypot field in place of a CAPTCHA, because the site's security policy allows no third-party scripts. Every rebuilt form also shows "Fields marked * are required."

### 1. Contact form (`contact`)

Old: Gravity Form #4 on `/contact/`, posting back to `/contact/` with a CAPTCHA.

| Field | Old name | Required |
| --- | --- | --- |
| Name: First, Last | `input_1.3`, `input_1.6` | Yes |
| Phone | `input_2` | Yes |
| Email | `input_3` | Yes |
| Message (350 characters max) | `input_4` | No |

New: `/contact/#contact-form`. The section heading "Contact form" is a new interface label.

### 2. Baby Gear and Supplies Donation Receipt (`receipt`)

Old: Gravity Form #2 at `#donation-forms` (also `#Donation-Forms`) on `/get-involved/gear-donations/`, and again on the pick-up page.

| Field | Old name | Required |
| --- | --- | --- |
| Name: First, Last | `input_1.3`, `input_1.6` | Yes |
| Email | `input_2` | Yes |
| Phone | `input_3` | Yes |
| Address: Street Address, Address Line 2, City, State, ZIP Code | `input_4.1` to `input_4.5` | Yes, except Line 2 |
| List of Items Donated | `input_9` | Yes |
| Total Estimated Yard Sale Value | `input_10` | Yes |
| Donated Items: Item Description and Yard Sale Value rows, with "Use the "+" symbol to add additional items" | `input_6[]` | No |

New: same anchor, `/get-involved/gear-donations/#donation-forms`. `#donation-receipt` and `#Donation-Forms` still land on the same section. Three item rows show by default, and "+" adds rows up to 20. Without JavaScript the three rows still work. The old form's note "This receipt will be sent to the email address provided above." is kept, and the function emails the donor a copy.

### 3. Car Seat Donations (`car-seat`)

Old: Bloomerang interaction form on `/get-involved/gear-donations/car-seat-donations/`. Bloomerang emailed the donor "your results" to print and attach to the seat.

| Field | Required |
| --- | --- |
| Contact Information: First Name, Last Name, Email | Yes |
| Phone | No |
| Country, Address, City, State, Province, ZIP Code, Postal Code | No |
| Has this car seat ever been in an accident? (No, Yes, Unsure) | No |
| Comments | No |
| I would like to receive or continue receiving updates from WeeCycle: by email, by postal mail, by phone | No |

New: same URL, with WeeCycle's intro text. Bloomerang's country list is a 250-entry dropdown; here it is a text field filled in with "United States". The donor gets an emailed copy to print, as before.

Before launch, WeeCycle should check one thing. Bloomerang's results email may have carried more than the answers, such as a printable layout or an ID. The rebuilt copy is a plain-text list of the answers. Submit the old form once, or look at a recent results email, to confirm the plain copy is enough to attach to a seat.

### 4. EZCP Tax Credit Form (`tax-credit`)

Old: Bloomerang interaction form on `/get-involved/ezcp-tax-credit-form/`.

| Field | Required |
| --- | --- |
| Donor Information: First Name, Last Name, Email, Phone | Yes |
| Country, Address, City, State, ZIP Code | Yes, except Country and Province |
| Province | No |
| Last 4 of SSN/FEIN | Yes, exactly 4 digits |
| Comments | No |
| Updates by email, by postal mail, by phone | No |

New: same URL, with all of WeeCycle's copy about the EZ credit. The SSN/FEIN digits go only to `FORMS_TO`. They never appear in a subject line or in any copy sent back to the donor. This form sends no donor copy, because the old one did not promise one.

### 5. Get the Latest News (`newsletter`)

Old: Bloomerang email registration widget (`218112.js`) in the footer of every page, with reCAPTCHA.

| Field | Required |
| --- | --- |
| First Name, Last Name, Email | Yes |

New: footer of every page (`#newsletter`). Bloomerang's widget added people to WeeCycle's mailing list directly. The rebuilt form emails each sign-up to `FORMS_TO` instead, so someone has to add them to Bloomerang by hand. Two ways to automate that:

- Point `FORMS_TO` for this form at a Bloomerang import address, if WeeCycle's account has one.
- Allow `https://*.bloomerang.co` scripts in the security policy and use the widget again. That needs WeeCycle's Bloomerang widget id and re-testing Lighthouse.

## Where the old form URLs go

| Old URL | Now |
| --- | --- |
| `/get-involved/gear-donations/#donation-forms` | Same URL and anchor |
| `/get-involved/gear-donations/car-seat-donations/` | Same URL (`kept`) |
| `/get-involved/ezcp-tax-credit-form/` | Same URL (`kept`) |
| `/get-involved/gear-donations/baby-gear-pick-up-donation-page/` | 301 to `/get-involved/gear-donations/#pick-up` |
| `/contact/` | Same URL; form at `#contact-form` |
| `/get-involved/dnaw-diaper-project/`, `/get-involved/diaper-month/` | 301 to `/get-involved/#diaper-packing-project` |
| Colorado Gives Day pages (4) | 301 to `/donate/#more-ways` |
| `/partner-login/` | Same URL (`kept`) |

All of these are rows in [url-map.csv](url-map.csv) and pass `pnpm check:redirects` ([redirect-check.md](redirect-check.md)).

## Open questions for WeeCycle

- **Email provider.** WeeCycle's SPF record already includes `sendgrid.net`, so a SendGrid API key from WeeCycle's account is the shortest path. Resend also works.
- **Car seat results email.** Confirm the plain-text copy is enough to print and attach (see form 3).
- **Newsletter list.** Choose between manual import and the Bloomerang widget (see form 5).
- **Partner portal.** It is still a password-protected WordPress page. Keep WordPress on a subdomain or move ordering elsewhere, then update `partnerLoginUrl` in the CMS.
- **Diaper packing numbers.** The Get Involved page (from weecycle.org's Get Involved page) says a $500+ donation covers "60 diaper packages". The old Diaper Packing Project page says "120 diaper packages" (3,000 diapers). Both are WeeCycle's own words; please confirm which is current.
