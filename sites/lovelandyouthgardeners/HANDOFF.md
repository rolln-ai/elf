# Loveland Youth Gardeners: handoff

A volunteer-built rebuild of https://www.lovelandyouthgardeners.org/ for Elf Days, Day 7 (Dec 7, 2026). The preview is at **https://lyg.elf.rolln.ai/** and is noindexed. Status: **merged to `main` and published on the hub at https://elf.rolln.ai/ on Dec 7, 2026.** Review rounds 1 to 5 closed (round 5 CLEAN), and round 6 cleaned up the home page at Haydn's request; see [docs/design-review.md](docs/design-review.md). The handoff email draft is `handoff/lovelandyouthgardeners-email.md`. Haydn sends it and the X post.

- **LYG's public contact:** director@lovelandyouthgardeners.org, 970 235 0021, LYG Good Enough Farm, 2500 East 1st Street, Loveland, CO 80537. Mail: PO Box 1004, Loveland, CO 80539.
- **Donate:** LYG's own destinations, unchanged: [Colorado Gives](https://www.coloradogives.org/donate/lovelandyouthgardeners), [PayPal](https://www.paypal.com/ncp/payment/JVNBX6QZU7E92), [RoundUp](https://www.roundup.org/nonprofits/loveland-youth-gardeners-co-loveland-g30m7g6), [Square](https://square.link/u/vazVvSNX), and [Bloom Boosters on Square](https://square.link/u/gIDKL1pi).
- **Volunteer:** [youth programs sign-up](https://bttr.im/0skou) and [general sign-up](https://bttr.im/qm486) on Better Impact. Questions go to office@lovelandyouthgardeners.org.
- **Vercel:** project `elf-lovelandyouthgardeners` (team rolln), Git-disconnected. Current deploy `dpl_ARFKeDUYBLZfwwJk5PWabHVFsd9j` (round 6). DNS: `CNAME lyg.elf → 78c7f6360dca2f14.vercel-dns-016.com` in Cloudflare, DNS only.

## What changed

- **Design: "The Crew"** (concept C, [concepts/opus-2/concept-c](concepts/opus-2/concept-c/README.md)). Teal crew tee, magenta name tag on inner pages, pennant kickers, and Unbounded poster type. See [docs/art-direction.md](docs/art-direction.md).
- **The headline says who LYG helps:** "Loveland youth run this farm." The lede names kids and teens from Loveland and Larimer County and what they do.
- **People lead.** A full-width group portrait opens the home page and most inner pages. No caption or button covers a face at any width from 320 to 1920.
- **Every job leads somewhere.** Six job cards (Grow, Build, Cook, Sell, Bees, Chickens) under the hero. A card opens its panel with three real paths (a program, a shift, or a way to buy), each with who it is for and a button. Each card is also a plain link that works without JavaScript.
- **Volunteer and Donate in the header at every width.** On phones they sit in their own row under the logo.
- **Newsletter inline,** in a band above the footer on every page. LYG's pop-up modal is gone. The band links to LYG's Constant Contact sign-up page and current issue. Nothing on this site collects an email address.
- **Colorado Gives Day note** uses only LYG's own claim (a recurring gift made Dec 8 has its first month matched). Every Gives element (header strip, home calendar card, home giving sentence, donate section, events row) is left out of any build after Dec 8, 2026, and the browser removes it after Dec 8 if an old build is still up; the Fall Harvest Festival card takes its calendar slot. **Visitors without JavaScript** keep seeing the Gives content from the current build until the site is rebuilt. A redeploy on or after Dec 9, 2026 (Mountain Time) removes it for everyone: `vercel build --prod`, `node scripts/finalize-output.mjs`, `vercel deploy --prebuilt --prod` from this folder. Nothing is scheduled; someone has to run that redeploy.
- **No stat strip.** One figure sits in a sentence beside the farm motto ("More than 2,000 young people have grown with LYG since the first seeds went in, in May 1996."), with a link to the 2025 impact report, which is now a readable page.
- **Pages that do a job open differently.** Programs is a job board, Plan your visit is route steps beside LYG's parking map, Farm stand is a market-day board (showing the finished 2026 season as last season's), Events is a dated list, and Volunteer is the crew sign-up sheet. Below each opening, only the parts of LYG's page it does not already cover remain.
- **Series top bar** like Days 1 to 6: "Volunteer-built preview. Official site: lovelandyouthgardeners.org. About this preview".
- **All of LYG's content is kept.** All of LYG's pages with content at their old paths, including all 15 stories, a stories index, the shop page, donate, contact, plus new Privacy and Accessibility pages. LYG's linked PDFs (including the 2021, 2022, and 2025 impact reports) are served at their old `/uploads/...` paths. The 2022 report is compressed from 15 MB to 2.3 MB.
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
- Raw markdown and Square widget leftovers (broken links, stray `**`, "DevelopmentTimeline") are cleaned; see [docs/content-edits.md](docs/content-edits.md).
- Four pages show nothing readable without Square's scripts. The 2025 impact report is now page text from LYG's own PDF, the earlier reports link their PDFs, the Deanna Dow award page uses the award text from LYG's About page, and the empty Joanna Rago Innovation Award page redirects to /history (LYG may want to write that page).
- 132 content photos had no alt text. Each now has a short description.

## Edits to LYG's words

The series writing rules require serial commas and ban em dashes and spaced hyphens. Each light edit is listed in [docs/content-edits.md](docs/content-edits.md) (before and after). LYG's own word choices are otherwise kept as written. A few sentences trip the serial-comma check without being lists; they are listed in [docs/copy-allow.txt](docs/copy-allow.txt).

## URLs

199 old URLs are checked against the live demo: the 67 sitemap URLs, Wayback Machine paths that once answered 200, likely typed paths, and LYG's linked PDFs. **65 answer 200 at the same path and 134 take exactly one 301** to the most relevant page. 0 404s, 0 chains, and every response, redirects included, carries `X-Robots-Tag: noindex, nofollow`. Only `/index.html` lands on the home page. See [docs/redirect-check.md](docs/redirect-check.md) and [docs/url-map.csv](docs/url-map.csv).

At cutover, the seven Square product URLs redirect to the matching program pages. If LYG keeps selling on Square Online, the shop page's links need a new Square domain (or the product redirects need to come out).

## Checks

| Check | Result |
| --- | --- |
| copy-check (serial commas, em dashes, spaced hyphens, banned words, raw markdown) | 62 pages, 0 findings |
| Redirect check, 199 old URLs including all 67 sitemap URLs | 65 at 200, 134 one-hop 301s, 0 404s, 0 chains, 199 of 199 noindex |
| axe-core 4.10.3, all 61 built pages plus the 404, at 390 and 1440 | 124 runs, 0 violations |
| Interactions (home job cards and panels, menu, header buttons, Gives dates including a Dec 10 clock, top bar tap targets and phone series bar, past market season) | 40 of 40 |
| Lighthouse mobile: /, /programs-1, /donate | 100 / 100 / 100 performance, 100 accessibility |
| Layout sweep, 62 built pages plus all 67 sitemap URLs (70 URLs) at 320, 390, 768, 821, 901, 1024, 1440, 1920 (overflow, mid-word breaks, orphans, H1 at least 30px on phones and larger than every H2, sentence headings, pages over 12,000px, cards over 700px wide, raw URL or "click here" link text) | 0 findings |

Details: [docs/lighthouse.md](docs/lighthouse.md). Captures: [docs/captures/before](docs/captures/before) (LYG's site with its newsletter modal) and [docs/captures/after](docs/captures/after).

## Cutover (when LYG wants it)

1. Point lovelandyouthgardeners.org at the Vercel project and set `SITE_URL=https://www.lovelandyouthgardeners.org` and `INDEXABLE=1`.
2. Remove the `X-Robots-Tag` header rules and the robots.txt `Disallow`.
3. Decide on the Square store (see URLs above).
4. Remove the "About this preview" note in `src/components/Footer.astro`.

## Open questions for LYG

- Do you want to keep Square Online for registrations and program fees, or move them?
- Would you like a Joanna Rago Innovation Award page? Your current page is empty, so this preview sends it to Our roots.
