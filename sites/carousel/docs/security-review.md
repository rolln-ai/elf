# Security and privacy review for the Carousel of Happiness

- **Reviewer:** Claude Opus 5.6 (`claude-opus-5-6`), working alone as the independent red team. I did not build the site.
- **Date:** December 29, 2026
- **Reviewed:** commit `abe099e9`. The branch moved to `3749d228` during the review, which added the handoff documents and one small change to `Week.astro`. I read those too.
- **Hosts:** [carousel.elf.rolln.ai](https://carousel.elf.rolln.ai/), [elf-carousel.vercel.app](https://elf-carousel.vercel.app/) (home page headers only), and the [concept gallery](https://elf-carousel-concepts.vercel.app/)
- **Status:** closed for the preview on December 29, 2026. The builder (Claude Opus 5.6) fixed the findings and added the table below. The rest of this file is the reviewer's, except that S1 and S7 were shortened so they don't point to private items.

## Verdict

**The preview is safe to show. S4 and S5 must be closed before cutover.** (As first written, S1 and S7 had to be fixed before merging, S2 and S3 before anyone else edited the content, and S6 before cutover.)

I found no child's name and no secret in the repository's tracked files or in the branch's history. No page links to the lapsed press address. There are no Critical or High findings, 7 Medium, 5 Low, and 4 Info.

## What was done about it

| Finding | Now |
| --- | --- |
| S1 | **Fixed in the files.** The private items are out of the repository, and wait to go to the Carousel with the handoff email. Earlier commits on the branch still hold the old wording until the merge is squashed and the branches are deleted |
| S2 | **Fixed.** Every address, phone number, and mailing address in `site.json` is pinned. So are the P.O. box, tax ID, and phone numbers in page text |
| S3 | **Fixed.** `scripts/links.json` holds every outside link as page, words, and address. Links inside the site must have a page, and redirects may go only to this site, the store, and the preview's concept gallery. 12 of the reviewer's changes were tried again on a copy, and all 12 stopped the build |
| S4, S5 | **Written into the cutover steps** in [HANDOFF.md](../HANDOFF.md). They can't be tested until WordPress moves. Confirmation and cancelled-order pages now go to the store instead of saying the page has come down |
| S6 | **Fixed.** Cart, checkout, and customer account addresses, and everything below them, go to the store |
| S7 | **Mostly fixed.** The four unused files are gone, and the ramp photo is cropped to leave the child out. The staff and board photo still includes two children. The Carousel shows it on its own Board page, and we ask about it in the private notes |
| S8 | **Fixed.** Cropped, and the bench plaque is blurred |
| S9 | **Fixed.** `pnpm audit` finds no known problems |
| S10 | **Fixed.** News posts can't hold HTML, only the site's own styles are allowed, and a change to `site.js` or `sprig.svg` needs approval |
| S11 | **Fixed.** `<` is escaped in the hours data |
| S12 | **Credited** on the page. Permission is a question for the Carousel |
| S13 | **Fixed.** The token files are deleted after each deploy |
| S14, S15, S16 | **Written into** [HANDOFF.md](../HANDOFF.md) |

## What was tested, and how

- **Live requests:** about 130 signed-out GET and HEAD requests to our own hosts, without following redirects. They covered headers, `robots.txt`, the sitemap, redirects, 404 and 410 pages, and path tricks.
- **Link check:** I copied the tracked files and the built output to a temporary folder outside the repository. There I made 30 changes to the built pages, and ran full builds with 10 changes to the source.
- **Cutover:** 8 combinations of `SITE_URL`, `STORE_ORIGIN`, and `INDEXABLE`, then one full build with the shop on its own subdomain.
- **Photos:** I looked at contact sheets of every picture in `docs/photos`, the concept screenshots, the "before" captures, and most of the concept assets, cut-outs, and site images. I zoomed in on signs, plaques, badges, banners, and groups of people. The pictures in `public/photos` are made from `docs/photos`, so I checked those originals and the largest published copy of the one with readable plaques. A script checked all 564 tracked images under `sites/carousel` for metadata.
- **Repository:** every commit from `origin/main` to the branch and both concept branches, searched for keys, tokens, email addresses, phone numbers, and crawl files.
- **Packages:** `pnpm audit`, the lockfile, and the version pins.

## What was not tested

- **Some live addresses.** My requests for `/wp-login.php`, `/wp-admin/`, and similar paths made Vercel's firewall challenge this Mac's address. Everything on `carousel.elf.rolln.ai` then returned 403 to me, and still did at my last try. `/.env`, `/.git/config`, source maps, `/docs/`, `/server/`, `/_image`, `/events/`, and `/schedule/` were checked only against the built files and route rules. **Live checks from this Mac, including `check-redirects.mjs`, may fail until the challenge ends.** I did not change the firewall.
- **A real browser.** I judged what the security policy blocks from the built HTML, not from a browser console.
- **Anything outside our hosts.** I did not open the Carousel's site, its DNS records, the PDFs, the payment forms, or any press link. I can't say that an approved link still goes to the right place today.
- **POST requests,** and Vercel account settings such as who has access.

## Findings

### Medium

#### S1. Our public notes pointed to things the Carousel should hear about privately

- **Evidence:** two files in the public repository described problems on the current site that the Carousel hadn't been told about yet.
- **Why it matters:** until they fix them, our file is a ready-made list of where to look.
- **Fix:** send those items privately, use neutral reasons in `redirects.mjs`, squash the merge, and delete the pushed branches.

#### S2. One edit to `site.json` puts any outside link on every page

- **Evidence:** [check-output.mjs](../scripts/check-output.mjs) takes `site.demo.repo` and `site.demo.hub` from `site.json` and trusts them. I set both to a made-up outside address and ran the full build. **It passed, with both links in the footer of every preview page.** The shown phone number (`phone`) and the mailing address for checks (`mail`) aren't pinned either. A wrong number and a wrong P.O. box both passed, though the phone link still dialed the right number.
- **Why it matters:** the check exists to stop a swapped link. The mailing address is also a place where money goes.
- **Fix:** add `demo.repo`, `demo.hub`, `demo.email`, `phone`, `mail`, `street`, and `city` to the pinned values. Check that each phone and email link shows the number or address it opens. Pin the P.O. box and tax ID wherever they appear in page text.

#### S3. Approved links can be swapped with each other, and redirects aren't checked

- **Evidence:** the check matches a few exact button labels. These all passed:
  - "Donate now" going to Facebook
  - "Donate a vehicle" and "Give through Every.org" going to King Soopers
  - "Buy a punch card" going to single tickets
  - The second Rabbit membership going to the fourth
  - The member "Sign in" going to a donation form
  - "Ask for a date" going to group visits
  - "Donate once" with one hidden character added, going to Facebook
  - "Give now" going to a page that doesn't exist

  The redirect rules aren't checked at all. I pointed the old `/wp-content/uploads/` addresses at a made-up outside site, and the build passed.
- **Why it matters:** the likely mistake is a copy-and-paste slip between two approved links, not an attack. It would send a donor or a parent to the wrong form without any warning.
- **Fix:** list every outside link as page, label, and destination, and fail on anything that doesn't match. Check that every internal link has a built page or a redirect. Read the finished `.vercel/output/config.json` and allow redirects only to this site, `STORE_ORIGIN`, and, on the preview, the concept gallery. Add the cases above to the self-test.

#### S4. The shop can loop after cutover even when the build passes

- **Evidence:** the build correctly refuses the same address for the site and the shop, with or without `www`. It can't see WordPress's own settings. WordPress normally sends visitors to the address saved in its settings. If that still says `carouselofhappiness.org`, then `shop.` sends the donor to the main address, our redirect sends them back to `shop.`, and it never ends.
- **Why it matters:** tickets, gifts, memberships, and bookings would all stop at once. Step 3 of the [handoff](../HANDOFF.md) can look fine beforehand, because the main address still opens the old site at that point. `check-redirects.mjs` compares shop addresses without opening them, so it would pass too.
- **Fix:** in step 3, have the WordPress manager change both address settings and any saved links. Require that each test page on `shop.` returns 200 without ever visiting the main address. Add a cutover check that opens each shop destination once, with the Carousel's permission, and fails if it returns to the main address. Write down how to undo the DNS change.

#### S5. Payment notices and return pages may still use the main address

- **Evidence:** `/?give-listener=stripe` and `/?wc-api=x` return our home page with a 200. `/wc-api/` and `/wp-json/` have no route, so they would be 404s. `/donation-confirmation/`, `/donation-complete/`, `/thank-you/`, and `/order-cancelled/` return 410, "That page has come down." The old site's pages show signs of WooCommerce, MemberPress, and a donation plugin. I did not see its settings.
- **Why it matters:** payment services report paid orders and renewals to a saved address. If that is the main address, a gift or renewal could be charged but never recorded. A 200 can also make the service think the notice arrived. A donor who has just paid could be told the page is gone.
- **Fix:** before cutover, list every payment notice address, return page, and receipt link, and move each to the shop's address. Test one single gift, one renewal, one refund, and one cancelled order. Redirect the confirmation and cancellation pages to the shop instead of returning 410. A redirect is only a backstop for visitors. It is not a fix for payment notices.

#### S6. The cart, checkout, and customer account addresses are missing

- **Evidence:** `/cart/`, `/checkout/`, `/my-account/`, and `/my-account/lost-password/` return 404. The crawl has pages for the first three, but [url-map.csv](url-map.csv) doesn't list them. The [handoff](../HANDOFF.md) says the cart's old address goes to the same page. Paths below known pages are lost too, such as `/account/subscriptions/`, `/shop/page/2/`, and anything under `/login/`.
- **Why it matters:** after cutover, saved carts, password reset emails, order emails, and account bookmarks would fail.
- **Fix:** add the three pages to the map. Send `/cart`, `/checkout`, `/my-account`, `/account`, `/login`, `/shop`, and `/product-tag`, with everything below them, to the same path on the shop. The query string already carries over. Add these to the live check, and correct the handoff.

#### S7. Children's faces are in the public repository without being needed

- **Evidence:** three unused photos showed children who could be recognized, and one unused cut-out was of a carving modeled on a real child. Two photos in use also included children. No name is attached to any of them.
- **Why it matters:** the Carousel published these photos, but we don't know what the parents agreed to, and a public repository keeps copies for good.
- **Fix:** delete the unused files, squash the merge, and delete the branches. For the two in use, crop the children out or get the Carousel's yes.

### Low

#### S8. Memorial plaques are readable in one photo

- **Evidence:** in `docs/photos/wolf-owl.webp`, a private person's full name is readable on the bench plaque at center left. Part of a service member's name and a date are readable on the flag case at upper left. Both can still be read in `public/photos/wolf-owl-1184.webp`, which is used on [Meet Wolf & Owl](https://carousel.elf.rolln.ai/meet-wolf-owl/).
- **Why it matters:** they are likely public memorials, but the families may not expect a searchable copy.
- **Fix:** crop to the wolf and owl, or blur both plaques, in the original and the published copies.

#### S9. Known problems in build packages

- **Evidence:** `pnpm audit` reports 35 advisories: 23 high, 9 moderate, and 3 low. They are in `tar` 7.5.24 (through `@astrojs/vercel`), `domutils` 3.2.2, and `css-what` 7.0.0 (both through `astro` and `svgo`). None is in the files visitors download.
- **Why it matters:** they need a hostile archive, document, or selector during a build, and this build reads none from visitors. The real risk is low, but the count will worry the next owner.
- **Fix:** use the override from the [WMMI review](../../wmmi/docs/security-review.md) for the `svgo` chain. For `tar`, 8.1.6 or later clears every advisory. Test an override, or wait for `@astrojs/vercel` to update. Repeat the audit and the full build.

#### S10. The build check misses styles and disguised scripts

- **Evidence:** a news post containing a `<style>` block that hides every button passed. So did a full-screen cover holding a "Donate now" link to Facebook, an outside address in a `<style>` block, an outside import in `sprig.svg`, and a changed phone number in the search engine data. Five ways of changing a link in `site.js` passed, including `link['href'] = ...`.
- **Why it matters:** only someone who can already edit the repository could do this. The live policy blocks outside styles, images, and scripts, but not a script in our own file that changes a link.
- **Fix:** refuse HTML in news posts. Allow only the site's own `<style>` block and known `style` values. Compare `site.js` and `sprig.svg` with a saved hash, so any change needs a deliberate update.

#### S11. The hours data can break out of its script tag

- **Evidence:** [Base.astro](../src/layouts/Base.astro) escapes `<` in the search engine data, but not in the `#hours` data. A `</script>` in a `special` entry in `hours.json` ended the tag early and put live HTML on every page. The check caught my example only because of its quotation marks.
- **Why it matters:** staff will edit this file most often.
- **Fix:** add the same `.replace(/</g, '\\u003c')`, and check that hours contain only dates and whole numbers.

#### S12. A photographer's mark is on a photo credited to the Carousel

- **Evidence:** `rider-hugging-rooster.webp`, published as `rider`, carries a professional photographer's mark at the lower right. So does the unused `family-in-dragon-boat.webp`. The footer says "Photos: Carousel of Happiness."
- **Why it matters:** the Carousel's permission may not cover a new site or a public code repository.
- **Fix:** ask the Carousel what the photographer allowed. Credit the photographer, or replace the photo. Don't crop out the mark.

### Info

#### S13. A Vercel token file is on this Mac

`.vercel/.env.production.local` holds a value named `VERCEL_OIDC_TOKEN`. I read only the names, not the values. Git ignores the file, and it is in no commit or built page. **Fix:** delete it after deploying, and never include `.vercel` when copying the project to the Carousel.

#### S14. Staff sign-in addresses will stop working at cutover

`/wp-login.php`, `/wp-admin/`, and `/xmlrpc.php` returned 403 from Vercel, and we have no redirect for them. That is safer than sending login traffic along. **Fix:** give staff the new sign-in address before cutover, and update any app or service that connects to WordPress.

#### S15. Two small header exceptions

The move from HTTP to HTTPS is Vercel's own 308, and has no `noindex`. `/gone/` returns 200 when opened directly, though it is `noindex` and not in the sitemap. Neither shows anything private. **Fix:** none needed. Note both in the handoff.

#### S16. The handoff leaves out some ownership details

[HANDOFF.md](../HANDOFF.md) covers backups, the order of the move, email records, and having two owners. It should also say:

- **Accounts:** who owns the domain registrar, DNS, WordPress hosting, WordPress administrator access, payment services, the volunteer Google Form, Every.org, the podcast, and social accounts. Use two-step sign-in and named accounts, and remove people who have left.
- **DNS:** export every record before changing any. Keep MX, SPF, DKIM, and DMARC, plus any verification records. Lower the wait time (TTL) a day ahead, and save the old website records for undoing the change.
- **Email from the shop:** receipts and password resets come from WordPress. After the move, send one of each to an outside mailbox to confirm they arrive.
- **What stays exposed:** WordPress, its plugins, customer accounts, and payment data still need updates and backups. The new site doesn't make them safer.
- **Hosting:** who pays for and controls the Vercel project after the free year, and who removes our access.
- **Security header:** browsers remember to use HTTPS for 30 days. The rule doesn't cover subdomains, so the shop needs its own certificate and its own rule.

## What passed

- **Lapsed press link:** the lapsed press address appears in no page, source link, approved list, or redirect. It is described only in the private notes.
- **Payment links today:** all 80 outside addresses in the build are approved, and every current donate, ticket, membership, adoption, and booking label matches its destination.
- **Headers:** every response the site itself sent me before the firewall challenge had the full set, including pages, 404, 410, redirects, scripts, images, `robots.txt`, and the sitemap. Scripts may come only from this site, forms and frames are blocked, and nothing in the built pages needs an outside source. `style-src 'unsafe-inline'` is needed for the built-in styles, and is acceptable here.
- **Search:** `noindex` was on every response the site sent me, on both site hosts, and on the gallery pages I checked. Canonical and sitemap addresses use the preview host. The build refuses `INDEXABLE=1` anywhere but the Carousel's own domain. After a test cutover, all of them switched correctly.
- **Redirects:** double slashes, encoded slashes, backslashes, `@`, line breaks, and `redirect_to` values never sent me to another site. Upper-case shop addresses work. Encoded path tricks were refused, or stayed on the Carousel's own site. The builder's check passed all 350 addresses today. I didn't repeat it.
- **Shop address:** outside, look-alike, `http`, and same-site values were all refused.
- **Bad content:** scripts, inline handlers, forms, and unapproved outside links in a news post each stopped the build.
- **Repository:** no secrets, crawl files, or photo pool in any commit on the three branches. The only email addresses and phone numbers in the branch's changes are the Carousel's public ones, the project contact, and made-up test values.
- **Images:** none of the 564 has EXIF, GPS, XMP, or IPTC data.
- **Visitor privacy:** `site.js` stores nothing, sends nothing, and writes text safely. There are no cookies, trackers, forms, or outside fonts on the site.
- **Packages:** direct versions are exact, the lockfile has integrity hashes, and pnpm 10 blocks install scripts unless they are allowed.
- **Deployment:** the built output holds only pages, images, one font, one script, and text files. The server folder is empty. There are no source maps, `.env` files, docs, or crawl files.
