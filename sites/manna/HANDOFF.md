# Manna, The Durango Soup Kitchen: handoff

A volunteer-built rebuild of https://www.mannasoupkitchen.org/ for Elf Days, Day 25 (December 25, 2026). The preview is at **https://manna.elf.rolln.ai/** (also https://elf-manna.vercel.app/), and it is noindexed. Every page on the old site has a home here, every donate, wishlist, and sign-up link still goes to Manna's own accounts, and all 35 old URLs answer cleanly.

- **Manna's public contact:** 1100 Avenida Del Sol, Durango, Colorado 81301. Mail: PO Box 1196, Durango, CO 81302. (970) 385-5095.
- **Donate destination:** Manna's own Donorbox campaign (`https://donorbox.org/manna-soup-kitchen-donation-campaign`), unchanged. The culinary campaign, both Amazon wishlists, the VOMO garden sign-ups, and the Bonfire store are unchanged too.
- **Hosting offer:** Haydn has offered to host this site for Manna for a year, free, at no cost to them. If they accept, cutover happens on this Vercel project and only the domain moves.

## What changed

- **A headline that says what Manna does.** The live home page opened on a rotating "View Upcoming Events!" ring and a dated event. The new first screen is Manna's own sentence, "Anyone who needs food is welcome.", over the take-out window photo, followed by the window's hours, the address, and the phone number. A hungry neighbor sees when and where to get food without opening a menu, on a phone or a desktop.
- **The design: "On the Menu."** The site reads like the take-out window's menu. Each service is a line with a dotted leader that ends in Manna's own word where a price would be ("no cost", "barrier-free", "free"). The only dollar amounts on the home page are what a gift does. The leaders dot out one whole dot at a time as they scroll into view (CSS only, behind `prefers-reduced-motion` and `@supports`). This blends the three strongest overnight concepts: the take-out window photo and the huge welcome on solid orange (Opus), the menu leaders (Fable), and Manna's own Baskervville at full scale with tidy hours (GPT). The concepts are archived at https://elf-manna-concepts.vercel.app/.
- **Manna's own brand, made legible.** Baskervville (the live site's heading face) for display type, and Nunito standing in for Tondo, the rounded sans Manna licenses from Adobe Fonts. The colors are Manna's crimson, orange, and olive, with a darker crimson and olive for large fields. Every text and UI color pair passes WCAG AA (`scripts/contrast.mjs` fails the build otherwise). Orange buttons carry dark text, never white. Each inner page's title band takes its color from its menu group: orange for Services, olive for Programs, deep crimson for Get Involved, and cream for About Us.
- **Donate and Volunteer on every screen.** The live phone header showed only a hamburger and the logo. Now Donate (solid) and Volunteer (outline) sit in the header at every width, with a Menu drawer for all 21 pages.
- **Manna's photography, large.** The professional 2023 and 2024 photo sets of the kitchen, market, Resource Center, and garden run full width instead of in small rounded boxes. No stock photos: the live Legacy Circle and Resilience Housing pages used Unsplash images, replaced here with Manna's own campus photos.
- **Faces with names.** Staff and Board keep the portraits Manna publishes (21 staff, the 8 board members Manna shows one for), saved small in `public/images/people/`, with every bio behind its own disclosure.
- **Fixed on the way:** the broken Squarespace newsletter block ("This newsletter signup form needs a storage option…") is gone, the footer's dead "Our Team" link (`/our-team`, a 404) now reaches the staff page, and the 17-slide garden history carousel is a short, readable history.
- **Fast and private:** self-hosted fonts and images, no cookies, analytics, embeds, or third-party scripts. Lighthouse mobile on the preview: Performance 100, Accessibility 100, Best Practices 100 (home, donate, and resource center; LCP 1.5 to 1.7 s, CLS 0). SEO scores lower only because the preview is deliberately noindexed.

## Run it locally

```sh
cd sites/manna
pnpm install          # pnpm 10, Node 24
pnpm dev              # http://localhost:4321
pnpm build            # url map + contrast check + astro build + finalize-output + copy check + destination check
pnpm check:browser    # Playwright: overflow at 5 widths, axe-core, keyboard menu, and date hiding
pnpm photos           # turn docs/photos/*.jpg into 900 and 1600 px WebP in public/photos/
pnpm og               # regenerate public/og.jpg (1200x630)
node scripts/check-redirects.mjs https://manna.elf.rolln.ai   # prove every old URL (writes docs/redirect-check.md)
```

`pnpm og` and `pnpm check:browser` use Playwright from the Elf Days repo root (`../../node_modules`). In Manna's own repo, add `playwright` as a dev dependency and change the `createRequire` path in those two scripts.

## Edit content (Decap CMS)

**The editor is not active yet.** The CMS configuration is ready at `/admin/config.yml`, with GitHub sign-in through `/api/auth` and `/api/callback`, but `/admin/` is only a status page: there is no Decap client on it, sign-in is switched off (`503`) on preview hosts (`*.elf.rolln.ai` and `*.vercel.app`), and this Vercel project has no Git connection, so a CMS commit would not publish anything. Turning it on is a short, deliberate job, listed under "Own the CMS and auth". Until then, staff edit the same JSON files directly in GitHub.

| File | What it controls |
| --- | --- |
| `src/content/site.json` | Address, phone, every opening-hours line (take-out window, fridge, pavilion, Resource Center by day), outside links, social profiles |
| `src/content/home.json` | Home page headline, menu line, and the copy in each home section |
| `src/content/gifts.json` | "What does my donation do?" lines on the donate page; tick "show on home page" for the home list |
| `src/content/events.json` | Events page and the home page's events list. Each event with a "hide after" date disappears the day after it, in Mountain Time, both at build time and in the browser between builds. Weekly events leave the date empty |
| `src/content/news.json` | News and announcements; the first current item shows on the home page |
| `src/content/supporters.json` | Logos on Our Supporters (corporate sponsors, Team Up, funders, Tour de Farms sponsors) |

Everything else (program pages, staff and board bios, guidelines) is in `src/pages/*.astro` as plain text that a developer or a careful staff member can edit in GitHub.

## Forms, embeds, and outside links

Every form, embed, and outside link on the live site, and what it became:

| Live item | Live page | On the rebuild | Notes |
| --- | --- | --- | --- |
| Donorbox donation form (embed) | `/donate` | Donate buttons link to Manna's Donorbox campaign page | Same account; no embed, so no third-party script on the site |
| Culinary Donorbox campaign | `/culinary-program` | Link | Unchanged |
| Amazon Wishlist (two lists) | `/donate`, home | Links on donate and home | Unchanged |
| Food Drive / Donation Needs PDF | `/donate` | Same file at the same path, `/s/2025-Manna-Food-Drive-Donation-Needs.pdf` | Manna's public flyer; content reviewed, no personal details |
| HCTC Taxpayer Handbook (Google Drive) | `/donate` | Link | Unchanged |
| Good Samaritan Food Donation Act (USDA) | `/donate` | Link | Unchanged |
| YouTube video ("Colorado Gives / Marissa Hunt / 92.9") | `/donate` | Link to the video on YouTube | No embed |
| Garden volunteer sign-ups (VOMO, two) | `/garden` | Links | Unchanged |
| Culinary questionnaire (Squarespace form) | `/culinary-program` | "Email the Culinary Manager" button | Squarespace forms can't move off Squarespace |
| Culinary PDFs (student overview, guest chef, kitchen rental, 2026 events, FAQs) | `/culinary-program` | Same files at the same `/s/` paths, linked beside their sections | Manna's public flyers; content reviewed before re-hosting |
| Manna merch (Bonfire store) | `/culinary-program` | Link | Unchanged |
| Facebook reel | `/volunteer` | Link | Unchanged |
| Newsletter signup (broken Squarespace block) | Home, `/contact` | Footer and contact link to the latest Mailchimp newsletter | Give us Manna's Mailchimp signup URL and it can replace the archive link |
| Instagram posts | `/contact` | Link to Manna's Instagram profile | No feed embed |
| Holiday meal delivery sign-up | `/events` (seasonal) | Not carried over | The crawl found no link behind the button, and the brunch's start time differed between the home page (9am) and the calendar (11am), so the Christmas Brunch (December 25, 2026) is not listed. Add next year's with its sign-up link in the CMS |
| On-site partner sites (Axis Health System, SASO, Alternative Horizons, Planned Parenthood, La Plata County Public Health) | `/resource-center` | Links | Unchanged |
| WAGEES statewide site | `/wagees` | Link | Unchanged |
| Health plan transparency notice | `/manna-staff` | Link | Unchanged |
| USDA Nondiscrimination Statement, Colorado anti-discrimination notices | Footer | Footer links | Unchanged |
| Squarespace cart | `/cart` | 410 Gone | Manna sells nothing on its own site |
| Directions | (none) | Google Maps link to the address | New |

`scripts/check-destinations.mjs` runs in every build. Every link in the built pages must be internal, `mailto:`, `tel:`, an exact approved URL (donate, wishlists, sign-ups, store, newsletter, and documents), or on a reviewed list of partner and social hosts. Anything else fails the build, including look-alike hosts and `http:` or `javascript:` links. To add a new outside link, add it to that script's allowlist.

## Deploy

The Vercel project is `elf-manna` (team `rolln`). It is Git-disconnected and deployed by hand:

```sh
cd sites/manna
vercel link --yes --project elf-manna --scope rolln
vercel build --prod --yes --scope rolln       # runs pnpm build, including every check
vercel deploy --prebuilt --prod --yes --scope rolln
```

- **Custom domain:** `manna.elf.rolln.ai`, a DNS-only CNAME in Cloudflare.
- **Concept gallery archive:** separate project `elf-manna-concepts` (https://elf-manna-concepts.vercel.app/), deployed from `sites/manna/gallery/`.
- **Headers:** `scripts/redirects.mjs` writes `routing.json`, and `scripts/finalize-output.mjs` places `X-Robots-Tag: noindex, nofollow` (unless `INDEXABLE=1`), HSTS, `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and a strict Content-Security-Policy ahead of every redirect and page route.

## URLs and redirects

- [docs/url-map.csv](docs/url-map.csv): all 35 old URLs, including six PDFs kept at their old `/s/` paths. Manna's Squarespace pages had no trailing slash; each gets one exact 301 to the same page with a slash. Nav folders and aliases (`/home`, `/about-us`, `/services`, `/programs`, `/get-involved`, `/our-team`) 301 to one specific page each. `/cart` is 410.
- [docs/redirect-check.md](docs/redirect-check.md): the live check: 8 kept, 26 single-hop 301s to a 200, 1 410, 0 404s, 0 chains, noindex on all 35.
- After cutover, re-run `node scripts/check-redirects.mjs https://www.mannasoupkitchen.org`.

## Own the CMS and auth

1. Copy `sites/manna/` into Manna's own GitHub repository. The OAuth endpoints refuse the shared `rolln-ai/elf` repo and preview hosts.
2. Create a GitHub OAuth App with the callback URL `https://www.mannasoupkitchen.org/api/callback`. `/api/auth` asks for the narrow `public_repo` scope (set `CMS_OAUTH_SCOPE=repo` only for a private repo), and `/api/callback` checks that the signed-in account can push to `CMS_REPO` before it hands over a token.
3. Set `SITE_URL` (Manna's own https origin; sign-in refuses preview hosts), `CMS_REPO`, `CMS_BRANCH`, `GITHUB_CLIENT_ID`, and `GITHUB_CLIENT_SECRET` in Vercel (see `.env.example`).
4. Replace `public/admin/index.html` with a pinned, self-hosted Decap CMS bundle, and add a CSP rule scoped to `/admin/` that allows that script and `connect-src https://api.github.com` (the site-wide CSP allows only `'self'`).
5. Connect the Vercel project to Manna's repository (or add a deploy hook) so a CMS commit actually publishes, and protect the publish branch.
6. Staff who should edit need write access to the repo. Every edit is a Git commit, so history and rollback come free. The build fails if anything but a JPEG, PNG, WebP, GIF, or AVIF lands in the upload folder.
7. Test sign-in, an edit, an image upload, and a publish end to end before telling staff it's ready.

## Cutover to mannasoupkitchen.org

Only with Manna's written go-ahead.

1. Attach `www.mannasoupkitchen.org` and `mannasoupkitchen.org` to the Vercel project, and move DNS from Squarespace.
2. Set `SITE_URL=https://www.mannasoupkitchen.org` and `INDEXABLE=1` in Vercel production, then build and deploy. That removes the robots meta tag and the noindex header on Manna's domain, points `robots.txt` at the sitemap, and drops the preview note in the footer. The build refuses `INDEXABLE=1` for any other `SITE_URL`, and `*.elf.rolln.ai` and `*.vercel.app` stay noindexed regardless.
3. The site sends HSTS with `includeSubDomains` and `preload`. On Manna's domain, start without both (edit the header in `scripts/redirects.mjs`) and add them back only after confirming every `mannasoupkitchen.org` subdomain serves HTTPS.
4. Re-run the redirect check against the new domain and submit `https://www.mannasoupkitchen.org/sitemap-index.xml` in Google Search Console.

## Maintain it

- **Hours change:** edit "Contact, hours, and links" in the CMS. The header drawer, footer, home menu, and service pages all read from it.
- **Events:** add them in the CMS with a "hide after" date. Past events vanish on their own.
- **Photos:** add a JPEG to `docs/photos/`, run `pnpm photos`, and use it with `<Photo name="…" alt="…" />`.
- **Staff and board portraits:** save a 320x400 WebP as `public/images/people/<first>-<last>.webp` (lowercase, hyphens); the Staff and Board pages pick it up by name.
- **Seasonal sections:** the Garden volunteer days and the Culinary events file carry an end date in their page files and leave the page after it. Set next season's dates and sign-up links there.
- **Phone contact on long pages:** the hours, address, and phone are on the first screen and in the footer, and the header scrolls away. There is no sticky call bar on purpose, because the first screen already answers when and where. Add one if Manna hears that people miss it.
- **Updates:** `pnpm outdated` every few months; versions are pinned and the lockfile is committed. As of December 25, 2026, `pnpm audit` reports advisories in `tar` (through `@astrojs/vercel`) and `domutils` and `css-what` (through `astro`'s `svgo`). They run only at build time on repository files and are not in the deployed function; update the parent packages when fixed versions ship.
- **Backups:** the content is the Git repository.

## Suggested edits for Manna

The rebuild keeps Manna's words as Manna wrote them. Typos, slips, and stale details we noticed are listed page by page in [docs/suggested-edits.md](docs/suggested-edits.md). A few to start with:

- Donate: "$25 can provide a month of weekend of meals for a child…" (likely "a month of weekend meals").
- Garden: volunteering "Thursdays from 9 AM - 11 PM" (likely 11 AM).
- The Resource Center phone is 970-828-0155 on `/housing` but (970) 385-5095 on `/resource-center`.
- Careers: "Manna is Not hiring at this time."
- Footer: "© 2024".

## Reviews

- [docs/design-review.md](docs/design-review.md): design red team and the fixes made.
- [docs/security-review.md](docs/security-review.md): security red team and the fixes made.
