# Full Circle of Lake County: handoff

A volunteer-built rebuild of https://www.fullcircleleadville.org/ for Elf Days, Day 8 (Dec 8, 2026). The preview is at **https://fullcircle.elf.rolln.ai/** (also https://elf-fullcircle-site.vercel.app/) and is noindexed. It is built to drop in: every page, form, embed, and link on the old site has a home here, and every old URL answers.

- **Full Circle's public contact:** frc@fullcircleleadville.org, (719) 486-2400, 115 E 7th St., Leadville, CO 80461 (mail to P.O. Box 622).
- **Donate destination:** Full Circle's own Colorado Gives pages, unchanged (`donateUrl` and `givesUrl` in `site.json`).
- **Hosting offer:** Haydn has offered to host this site for Full Circle for a year, free, at no cost to them. If they accept, the cutover steps below happen on this Vercel project and only the domain moves.

## What changed

- **Design: image-led, with the purpose up front.** The home page opens on Full Circle's aspens photo with what they do as the headline ("Youth development, family supports, and immigrant services."), and one Get help button. Their vision line ("We envision an inclusive community where youth and families thrive.") follows and brightens as you scroll. Four photo and color cards (Get help, Youth programs, Become a mentor, Give) stick and stack as you scroll, each with one button. Then come program photos that drift with the scroll, the staff portraits, and the 7th Street building. Type is Young Serif and Atkinson Hyperlegible Next, self-hosted. All motion is CSS scroll-driven animation and switches off for anyone who sets reduced motion; browsers without it get the same page, still. Design notes and the reference scan are in [docs/references/](docs/references/README.md).
- **People first.** First screens lead with Full Circle's own photos of people: kids on their bikes on the home page, Stacy Contreras on the Family Resource Center page, Adriana Rodriguez for partner agencies, and staff in front of their mural. Get help and Donate sit in the header at every width, and again in a small dock once you scroll. Become a mentor is in the menu and on the home page.
- **Bilingual.** The Spanish pages (`/nuestros-valores`, `/desarollo-juvenil`, `/apoyo-de-familias-e-imigrantes`) are kept at their old paths, linked from an Español link in the header (it reads English on the Spanish pages), and marked `lang="es"`.
- **Open now.** The header says whether the office is open, from the hours in `site.json` (Mountain Time).
- **Colorado Gives Day.** A Gives Day note shows on the home and Donate pages only on the date in `site.json` (`givesDay`, Dec 8, 2026), in Mountain Time. It hides itself afterward, so nothing needs a redeploy.
- **All of Full Circle's content is kept**, in their words: 20 program and about pages, the staff page with all nine bios, the board, the financial audit, the four blog posts, In the News, Donate, Join the Community, and the thank-you page.
- **New pages, in our words:** Accessibility and Privacy. The About this preview note in the footer goes away at cutover.
- **Removed, because it was stale or broken:** five former staff contacts (Reuben Hansen, Margarita Perea, Obed Tarango, Luciano, and Giulia; the mentor contact is now Zulay Castrillon, as on the staff page), links to a Squarespace staging site, the Mentor Testimonials section (its link was dead), an "Available Member" placeholder on the board page, and Squarespace template filler.
- **The site sets no cookies and runs no analytics or third-party script.** Google Calendar and the board application Google Form load only on their own pages.

## Run it

```sh
cd sites/fullcircle
pnpm install       # pnpm 10, Node 22 or newer
pnpm dev           # http://localhost:4321
pnpm build         # astro build, then scripts/copy-check.mjs
```

`scripts/copy-check.mjs` fails the build if our own words use an em dash or skip a serial comma. Full Circle's own sentences (from `docs/crawl/`) are allowed as written. Reviewed exceptions are in [docs/fc-verbatim.txt](docs/fc-verbatim.txt).

## Edit content

Decap CMS is at `/admin`. Until Full Circle connects its own repository (see [Own the CMS and auth](#own-the-cms-and-auth)), it opens with a placeholder repository and cannot save.

| File | What it holds |
| --- | --- |
| `src/content/settings/site.json` | Name, contact, address, hours (for people and for search engines), vision and mission in both languages, language access text, Donate and Colorado Gives links, Refer a Youth, board application, mentor hours, audit links, the Google Calendar id, the Gives Day date, and social links |
| `src/content/settings/home.json` | Home page headline, vision line, top photo, and the lines on the four cards |
| `src/content/settings/nav.json` | The five menu groups and their links |
| `src/content/settings/staff.json` | Staff: name, team, role, email, photo, languages, and bio |
| `src/content/settings/news.json` | In the News items and their links |
| `src/content/pages/*.md` | Every program and about page, at `/<file name>`. Frontmatter sets the title, lede, photo, buttons, side panels, form, embed, and related links |
| `src/content/posts/*.md` | Blog posts, at `/blog/<file name>`. `by-the-numbers.md` is the impact report shown at `/blog` |
| `src/assets/photos/` | Full Circle's photos. Astro serves them as AVIF and WebP at the right size |

## Forms and embeds

Every form on the old site is rebuilt here. The three Salesforce forms keep **the same field ids, record types, and lead sources**, so entries land in Full Circle's Salesforce exactly as they do now.

| Form | Page | Goes to | On the preview |
| --- | --- | --- | --- |
| Self Referral Form | [/family-resource-center](https://fullcircle.elf.rolln.ai/family-resource-center) | Salesforce Web-to-Lead (org `00D3i000000EuAV`) | Shown, but switched off |
| Partner Agency Staff Referral Form | [/for-frc-partner-agencies](https://fullcircle.elf.rolln.ai/for-frc-partner-agencies) | Salesforce Web-to-Lead | Shown, but switched off |
| Become a Mentor | [/mentor-match](https://fullcircle.elf.rolln.ai/mentor-match) | Salesforce Web-to-Lead | Shown, but switched off |
| Subscribe to Our Newsletter | [/immigrant-services](https://fullcircle.elf.rolln.ai/immigrant-services) | Email to `FORMS_TO` (was a Squarespace form) | Takes entries, then says the form isn't connected yet |
| General Interest | [/jointhecommunity](https://fullcircle.elf.rolln.ai/jointhecommunity) | Email to `FORMS_TO` (was a Squarespace form) | Same |
| Board of Directors Application | [/bod](https://fullcircle.elf.rolln.ai/bod) | Full Circle's Google Form, embedded | Live, it is their form |
| Calendar of Events | [/calendar-of-events](https://fullcircle.elf.rolln.ai/calendar-of-events) | Full Circle's Google Calendar, embedded | Live |
| Refer a Youth | links from the youth pages | Full Circle's Google Form | Live link |
| Mentor Hours & Activities | [/mentor-hours](https://fullcircle.elf.rolln.ai/mentor-hours) | Full Circle's Salesforce site | Live link |
| Donate | [/donate-here](https://fullcircle.elf.rolln.ai/donate-here) | Colorado Gives | Live links |

- **Why the Salesforce forms are off on the preview:** so no test entry from a demo ever reaches Full Circle's Salesforce. While off, the page has no Salesforce address or org id at all, and each form shows a short note with Full Circle's phone, email, and a link to the same form on fullcircleleadville.org. Set `FORMS_LIVE=1` at cutover to switch them on. After a submission, Salesforce sends people to `/thankyoupage` on whatever `SITE_URL` is, so the build refuses `FORMS_LIVE=1` unless `SITE_URL` is Full Circle's own domain. These forms carry sensitive answers and go straight to Salesforce, never through this site. Salesforce's Web-to-Lead spam filter or reCAPTCHA is worth turning on.
- **The two email forms** need an email service, because Squarespace handled them before. Set `RESEND_API_KEY` (or `SENDGRID_API_KEY`), `FORMS_FROM` (a sender on a domain verified with that service), and optionally `FORMS_TO` (defaults to frc@fullcircleleadville.org). Without a key, a submission lands on a page that gives Full Circle's email and phone instead. Both forms have a hidden honeypot field for spam bots.
- **Spam protection on the email forms:** the Vercel project has a firewall rule, "Rate limit form posts", that allows 5 posts to `/api/forms/` per 10 minutes from one IP address and refuses the rest. **Don't set an email key on any project that lacks this rule.** If the site moves to another Vercel project, add the same rule there first. Anyone can type any address into the newsletter form, and it only emails staff, so confirm with a new subscriber (or use the list tool's double opt-in) before adding them.
- If Full Circle uses Mailchimp or Constant Contact for the newsletter, the newsletter form can post there instead. Tell whoever maintains the site.

## Deploy

The Vercel project is `elf-fullcircle-site` (team rolln). It is Git-disconnected and deployed by hand:

```sh
cd sites/fullcircle
vercel link --yes --project elf-fullcircle-site --scope rolln
vercel pull --yes --environment production --scope rolln
vercel build --prod --scope rolln
node scripts/finalize-output.mjs        # puts the header routes ahead of the redirects
vercel deploy --prebuilt --prod --scope rolln
```

`finalize-output.mjs` matters. Without it, a 301 goes out without `X-Robots-Tag` or the security headers.

- **Domain:** `fullcircle.elf.rolln.ai`, CNAME (DNS only) to `732b5afdc5391b67.vercel-dns-016.com`.
- **Headers:** `vercel.json` sets `X-Robots-Tag: noindex, nofollow` on the demo hosts, HSTS, `nosniff`, frame denial, a referrer policy, a permissions policy, and a CSP. Scripts come from this site only, plus one inline line by hash. Frames come only from Google Calendar and Google Forms. Forms may post only to this site and to Salesforce.
- **If the inline theme script in `src/layouts/Base.astro` changes,** update its `sha256` in the CSP in `vercel.json`, or the theme switch stops working.
- **The concept gallery** (the five design concepts from the morning) is a separate project, `elf-fullcircle`, at https://elf-fullcircle.vercel.app/, deployed from `gallery/`.

## URLs

- [docs/url-map.csv](docs/url-map.csv): each old URL, where it came from, its status, the new path, and why. Sources: every URL in the old sitemap, the pages the live site already redirects, the six news PDFs, and the Squarespace sitemap address.
- [docs/redirect-check.md](docs/redirect-check.md): the live check. 53 checked, 29 answer 200 at the same path, 20 take one 301 to a page that answers 200, 4 answer 410, 0 return 404, 0 chains, and 53 of 53 carry noindex.
- **The six news PDFs** (`/s/*.pdf`) already return 404 on the old site and are not in the Wayback Machine. In the News now links each story at its publisher, and the old PDF paths 301 to `/in-the-news`.
- **410 Gone:** `/commercial`, `/residential`, `/experiential`, and `/cart` are Squarespace template pages that never held Full Circle content.
- Rebuild the redirects after changing the map: `node scripts/redirects.mjs`. Check a deploy with `node scripts/check-redirects.mjs <base-url>`.

## Own the CMS and auth

`src/pages/admin/config.yml.ts` reads `CMS_REPO`, `CMS_BRANCH`, and `CMS_PATH_PREFIX`. `src/pages/api/auth.ts` and `src/pages/api/callback.ts` run GitHub OAuth for Decap. Full Circle needs its own GitHub repository (copy this folder into it; its `.gitignore` keeps `.vercel/` and `.env` files out) and a GitHub OAuth app whose callback is `https://<domain>/api/callback`, with `CMS_REPO`, `GITHUB_CLIENT_ID`, and `GITHUB_CLIENT_SECRET` set in Vercel. Sign-in stays off until all three are set. [.env.example](.env.example) lists every setting by name. Only images and PDFs may go in `public/media/uploads/`; the build stops on anything else. Anyone with write access to that repository can publish. The demo is deliberately not pointed at the shared Elf Days repository.

## Cutover

1. Point `fullcircleleadville.org` and `www` at the Vercel project. The site sends HSTS with `includeSubDomains`, so before pointing the bare domain here, check that every fullcircleleadville.org subdomain serves HTTPS.
2. Set `SITE_URL=https://www.fullcircleleadville.org`, `INDEXABLE=1`, and `FORMS_LIVE=1`, plus the email form keys above (after the firewall rule is in place), and rebuild. That removes the robots meta, the demo banner, and the About this preview note, and switches the Salesforce forms on.
3. Remove the two `X-Robots-Tag` header rules in `vercel.json` (they match only the demo hosts, so this is tidying). `robots.txt` and the sitemap follow `SITE_URL` on their own.
4. Submit one test entry on each form and check it arrives.
5. Submit `/sitemap-index.xml` in Google Search Console.

## Suggested edits for Full Circle

Full Circle's own words are kept as written, including these. Each is a one-line fix in the file named:

- **Email address to check first:** Maira Martinez's address is listed as `Mairia@FullCircleLeadville.org` (staff page and contact page). If her address is `Maira@`, mail to the listed one may bounce. Her bio also calls her "Saira".
- `mentors.md`, `mentor-hours.md`: "as often as practicle" could read "practical".
- `bod.md`: "Housing Coaltion Facilitator" could read "Coalition", and "Lake County Build a generation" could read "Build a Generation".
- `immigrant-services.md`: "effects immigrants" could read "affects immigrants".
- `family-services.md`: "paretns" could read "parents", and "consist Active Parenting Classes" could read "consist of Active Parenting Classes".
- Blog, Program Highlight: "our may generous" could read "our many generous".
- Blog, Letter from Stephanie: "on incoming CEO" could read "our incoming CEO", and "$800,000 dollars" could drop "dollars".
- `staff.json`: the quote is credited to "Henry For", likely Henry Ford. Linda Leal's email is written `Linda@FullCircleleadville.org`; it works either way, but the others use `FullCircleLeadville`.
- The Family Resource Center hours on `/for-frc-partner-agencies` say "Wednesday 11 am-4 pm", and on `/family-resource-center` the same line reads "Wednesday 1 9m-4 pm".
- Corrected only in our own headings: "Desarrollo" and "Inmigrantes". The page URLs keep the old spelling so links still work. In the immigrant services referral list, "applicationassistance" was split into two words and the list got commas.

## Open questions (for Full Circle)

- **Hours.** The footer and the header's open-now status use the site-wide hours: Monday to Thursday 8:00am to 4:00pm, Friday closed. The Family Resource Center pages list different hours (Monday, Tuesday, and Thursday 8 to 4, Wednesday 11 to 4, Friday 8 to 2), and those pages keep them. Which is current?
- **Email forms.** Where should newsletter sign-ups and General Interest entries go: an inbox, Mailchimp, or Salesforce?
- **News PDFs.** If Full Circle still has the six PDFs, they can go back under `public/s/` at their old paths and the redirects can come out.
- **Spanish labels.** On the Spanish pages, the header buttons (Get help, Become a mentor, Donate), Menu, and the open-now note are still in English. What wording would Full Circle's bilingual staff use? We didn't want to machine-translate them.
- **Staff without photos.** Linda Leal and Maira Martinez have no photo on the old site, so their cards show initials.

## Checks

| Check | Result |
| --- | --- |
| Copy check | `pnpm build`: 0 findings |
| Redirects | 53 of 53, 0 failures ([docs/redirect-check.md](docs/redirect-check.md)) |
| Links | Every internal link resolves; every external link answers (CPR's article is behind a Cloudflare bot check, fine in a browser) |
| axe-core 4.11.0 | 0 violations at any impact on 31 pages at 390 and 1440 ([docs/axe.json](docs/axe.json)) |
| Design review | 2 high, 6 medium, 8 low; all fixed except D6 (waits on DNS) and D7's Spanish labels (waits on Full Circle). [docs/design-review.md](docs/design-review.md) |
| Security review | 0 high, 1 medium, 7 low, 3 info; all fixed or accepted. [docs/security-review.md](docs/security-review.md) |

## Files

- [concepts/](concepts/): the five morning concepts (Opus, GPT-6.2 Sol, Gemini 4 Neon, Muse, and Fable, which hit its usage limit). This build started from the calm revision of the Opus concept. Later on Dec 8 the home page was redesigned: Gemini 4 Neon did a structure pass, and the final version is image-led (see [docs/references/](docs/references/README.md)).
- [docs/brief.md](docs/brief.md): the day's brief. [docs/crawl/](docs/crawl/): the old site's text. [docs/photos/](docs/photos/): the old site's photos.
- [usage.json](usage.json): the token ledger for this build.
