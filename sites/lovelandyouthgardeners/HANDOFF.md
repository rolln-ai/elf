# Loveland Youth Gardeners: handoff

A volunteer-built rebuild of https://www.lovelandyouthgardeners.org/ for Elf Days, Day 7 (Dec 7, 2026). The preview is at **https://lyg.elf.rolln.ai/** and is noindexed. Status: **first full preview, waiting on the design review.** Not merged, not published on the hub.

- **LYG's public contact:** director@lovelandyouthgardeners.org, 970 235 0021, LYG Good Enough Farm, 2500 East 1st Street, Loveland, CO 80537. Mail: PO Box 1004, Loveland, CO 80539.
- **Donate:** LYG's own destinations, unchanged: [Colorado Gives](https://www.coloradogives.org/donate/lovelandyouthgardeners), [PayPal](https://www.paypal.com/ncp/payment/JVNBX6QZU7E92), [RoundUp](https://www.roundup.org/nonprofits/loveland-youth-gardeners-co-loveland-g30m7g6), [Square](https://square.link/u/vazVvSNX), and [Bloom Boosters on Square](https://square.link/u/gIDKL1pi).
- **Volunteer:** [youth programs sign-up](https://bttr.im/0skou) and [general sign-up](https://bttr.im/qm486) on Better Impact. Questions go to office@lovelandyouthgardeners.org.
- **Vercel:** project `elf-lovelandyouthgardeners` (team rolln), Git-disconnected. Current deploy `dpl_DTYSewpHxJnN2wewigHsHeXyEgxx`. DNS: `CNAME lyg.elf → 78c7f6360dca2f14.vercel-dns-016.com` in Cloudflare, DNS only.

## What changed

- **Design: "The Crew"** (concept C, [concepts/opus-2/concept-c](concepts/opus-2/concept-c/README.md)). Teal crew tee, magenta name tag, pennants, and Unbounded poster type. See [docs/art-direction.md](docs/art-direction.md).
- **The headline says who LYG helps:** "Loveland youth run this farm." The lede names kids and teens from Loveland and Larimer County and what they do.
- **People lead.** A full-width group portrait opens the home page and most inner pages. No caption, pennant, or button covers a face at any width from 320 to 1920.
- **Pick a farm job.** Grow, Build, Cook, Sell, Bees, or Chickens. Each job shows three real paths (a program, a shift, or a way to buy) with who it is for. It is a radiogroup with arrow keys, and each job is also a plain link that works without JavaScript.
- **Volunteer and Donate in the header at every width.** On phones they sit in their own row under the logo.
- **Newsletter inline,** in a band above the footer on every page. LYG's pop-up modal is gone. The band links to LYG's Constant Contact sign-up page and current issue. Nothing on this site collects an email address.
- **Colorado Gives Day note** uses only LYG's own claim (a recurring gift made Dec 8 has its first month matched). It is left out of any build after Dec 8, 2026, and the browser removes it on Dec 9 if an old build is still up.
- **Impact in the crew's words.** "What happens here" lists LYG's own figures (550 young people in 2025, 2,000+ since 1996, 383 program hours, nearly 100 volunteers, 85% of summer produce given away) with a sentence each, not a stat strip.
- **All of LYG's content is kept.** All 59 of LYG's pages at their old paths, including all 15 stories, a stories index, the shop page, donate, contact, plus new Privacy and Accessibility pages. LYG's four linked PDFs are served at their old `/uploads/...` paths.
- **Shop.** [/s/shop](https://lyg.elf.rolln.ai/s/shop) lists LYG's seven Square items. Each button opens the live product page on lovelandyouthgardeners.org. There is no checkout here.

## Fixes to LYG's site

- **Contact email typo.** LYG's contact page links "director@lovelandyouthgardeners.org" to `mailto:director@lovlenadyouthgardeners.org`, which bounces. Fixed here. **LYG should fix this on its live site now.**
- The donate page's "Make a donation with PayPal here" button goes to Colorado Gives. Here each button says where it goes.
- "GOGives" on the home page is a typo for Colorado Gives.
- The farm page says "Loveland Youth Gardeners A the proud stewards". Fixed to "are".
- The L.E.A.D. page links to a Square editor sandbox (`sandbox.square.online/app/website/editor-frame/lead`). It points to the Farm Programs Manager's email here.
- Testimony names started with a stray en dash. Removed.
- LYG's horticultural therapy story uses another artist's cartoon, and the phytonutrients story uses an iStock photo. Both are left out here.
- Headings started at h3, h4, or h6 under the page title, and three were empty. Levels are normalized.

## Edits to LYG's words

The series writing rules require serial commas and ban em dashes and spaced hyphens. Each light edit is listed in [docs/content-edits.md](docs/content-edits.md) (before and after). LYG's own word choices are otherwise kept as written. A few sentences trip the serial-comma check without being lists; they are listed in [docs/copy-allow.txt](docs/copy-allow.txt).

## URLs

199 old URLs are checked against the live demo: the 67 sitemap URLs, Wayback Machine paths that once answered 200, likely typed paths, and LYG's linked PDFs. **66 answer 200 at the same path and 133 take exactly one 301** to the most relevant page. 0 404s, 0 chains, and every response, redirects included, carries `X-Robots-Tag: noindex, nofollow`. Only `/index.html` lands on the home page. See [docs/redirect-check.md](docs/redirect-check.md) and [docs/url-map.csv](docs/url-map.csv).

At cutover, the seven Square product URLs redirect to the matching program pages. If LYG keeps selling on Square Online, the shop page's links need a new Square domain (or the product redirects need to come out).

## Checks

| Check | Result |
| --- | --- |
| copy-check (serial commas, em dashes, spaced hyphens, banned words) | 63 pages, 0 findings |
| axe-core 4.10.3, 28 pages at 390 and 1440 | 0 violations |
| Interactions (picker, menu, header buttons, Gives date) | 34 of 34 |
| Lighthouse mobile: /, /lead, /donate | 100 / 100 / 100 performance, 100 accessibility |
| Layout sweep, 63 pages at 320, 390, 768, 1024, 1440, 1920 | 0 findings |

Details: [docs/lighthouse.md](docs/lighthouse.md). Captures: [docs/captures/before](docs/captures/before) (LYG's site with its newsletter modal) and [docs/captures/after](docs/captures/after).

## Cutover (when LYG wants it)

1. Point lovelandyouthgardeners.org at the Vercel project and set `SITE_URL=https://www.lovelandyouthgardeners.org` and `INDEXABLE=1`.
2. Remove the `X-Robots-Tag` header rules and the robots.txt `Disallow`.
3. Decide on the Square store (see URLs above).
4. Remove the "About this preview" note in `src/components/Footer.astro`.

## Open questions for LYG

- Do you want to keep Square Online for registrations and program fees, or move them?
- Are the 2026 figures in the season sheet the ones you want to lead with, or is there a 2026 impact report coming?
