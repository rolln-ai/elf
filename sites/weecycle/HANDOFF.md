# Handoff: WeeCycle website

This rebuild was made as a gift for WeeCycle on Giving Tuesday, Dec 1, 2026. The copy, photos and numbers come from weecycle.org, WeeCycle's own Qgiv donation forms, and its 2026 year-end campaign. The exceptions are short interface labels written for this site: "What you need to know", "Who to contact", "Impact by year and annual reports", "More ways to get involved", the filter labels in the partner directory, the preview banner and the "About this preview" note, and the 404 page. The demo is noindexed so it never competes with your current site in search.

> Status: the design and security red-team reviews are done and their findings are fixed or explicitly deferred ([docs/design-review.md](docs/design-review.md), [docs/security-review.md](docs/security-review.md)). On Nov 30, 2026 the site was then rebuilt to a new art direction ([docs/art-direction.md](docs/art-direction.md), build notes in [docs/art-direction-build-notes.md](docs/art-direction-build-notes.md)). A fresh design review of that rebuild ([docs/design-review.md](docs/design-review.md)) found two phone failures, and both are fixed. Donate today now sits at 984px on a phone. Haydn accepted the 8,780px phone home height as built, retiring the old 7,500px target, so no WeeCycle copy or event rows were cut. He also decided two open questions. Orange now means money only, so the Get Involved door is ink. During the holiday campaign, `/donate/` uses the year-end form. On Dec 1 Haydn asked for a more balanced design with more modern fonts, so the site was rebuilt to [docs/art-direction-type-balance.md](docs/art-direction-type-balance.md): Bricolage Grotesque and Atkinson Hyperlegible Next, a 7/5 home hero, paper doors, and no labels on photos. That pass also removed the "Donate" strikethrough glitch. Build notes and measurements are in [docs/art-direction-type-balance-build-notes.md](docs/art-direction-type-balance-build-notes.md). An Opus design review of that pass found two layout must-fixes (layout B heroes leaving the H1 floating, and no Get Involved door on the first screen at 1440); both are fixed, see the build notes. After Haydn's 9:58 AM note ("Better but it still feels like the weecycle site could use more modernization"), a modernization pass ([docs/art-direction-modernization.md](docs/art-direction-modernization.md)) made photos bleed to the screen edge, added a kraft band per page and one ink band on home, a narrow figures cut for dates and numbers, live elements built from WeeCycle's own content (the next distribution, the impact count-up, a wall of all 77 partners) and scroll-linked motion that honours reduced motion. Results for every acceptance check are in [docs/art-direction-modernization-build-notes.md](docs/art-direction-modernization-build-notes.md). A design review of that pass found one must-fix (the Donate hero band cut a volunteer's head at 1440), now fixed. After Haydn's 11:17 AM review, every journey step has a heading ("Inspected and Cleaned", "A family's story"), the drifting partner wall became a static linked index of all 77 partners, and the spacing at the top of pages and between sections was loosened. Later the same afternoon the journey's photos and captions were tied to the active step (one caption at a time; "Inspected and Cleaned" now shows WeeCycle's clothes-sorting photo), and the home hero was rebalanced (smaller headline, looser rhythm, cards stacked below 1100px). On Dec 1 Haydn asked for three more things before handoff, and all of them are on the preview. First, the Bonfire merchandise shop is linked as "Shop" in the header and footer, as on weecycle.org, and `/shop/` redirects there. Second, every form on weecycle.org is accounted for in [docs/forms-inventory.md](docs/forms-inventory.md). The five WordPress and Bloomerang forms are rebuilt with the same fields, and the other embeds are linked. Third, the cutover is written up step by step in [docs/cutover-runbook.md](docs/cutover-runbook.md), with one switch (`PUBLIC_INDEXABLE`) that turns search indexing on. Haydn then asked that every Elf Day design lead with tested, evidence-backed ideas, and said WeeCycle leading with people is exactly right. [docs/science-led-pass.md](docs/science-led-pass.md) maps the 18 rules in the Elf Day brief (`docs/science-led-design.md` at the repo root) to these pages: what changed, what already met them, and the wording changes left for WeeCycle to decide ("Gift" instead of "Donate", and a suggested monthly amount). Late on Dec 1 the demo moved to its own Elf Day address, https://weecycle.elf.rolln.ai/. The old vercel.app address redirects there, and the site stays noindex on both. A quiet note in the footer links the open-source code, offers help, and links the Elf Day series (see "The demo note"). The current preview is deploy `dpl_9QjXrRbHmca37FN6im96uMvzkkD8`. The review of the earlier design system is in [docs/design-review-pre-art-direction.md](docs/design-review-pre-art-direction.md).

## What you received

- Demo: https://weecycle.elf.rolln.ai/ (temporary preview, noindexed). The first preview address, https://elf-weecycle.vercel.app/, answers one 301 to the same path there.
- Elf Day series hub: https://elf.rolln.ai/
- Code: `sites/weecycle/` on branch `t3/weecycle-custom-site` of https://github.com/rolln-ai/elf. Copy that folder into a repository WeeCycle owns (see "Move it to your own GitHub" below).
- CMS: [Decap CMS](https://decapcms.org/) at `/admin/`. It is open source and git-based. Content lives in the repo as Markdown and JSON files.
- Auth: GitHub sign-in, handled by two small functions in this project (`/api/auth/` and `/api/callback/`). No paid identity service.
- Hosting: any static host works. The preview runs on Vercel.
- Old URLs: all 708 published weecycle.org paths, plus the `/shop/` shortcut, are mapped and checked (see "Old URLs and redirects").
- Forms: the contact, donation receipt, car seat, EZ tax credit and newsletter forms are rebuilt and email `info@weecycle.org` once WeeCycle adds its SendGrid key ([docs/forms-inventory.md](docs/forms-inventory.md)).
- Cutover: [docs/cutover-runbook.md](docs/cutover-runbook.md) covers DNS, the Vercel project, environment variables, search, CMS sign-in, rollback and the decisions still open.
- Editors: [docs/cms-editor-guide.md](docs/cms-editor-guide.md) is the short guide for WeeCycle staff who will edit the site.

### Why this stack

WeeCycle needs to update a holiday campaign, impact numbers, distribution dates, a partner list and a few stories. None of that needs a database or user accounts for the public. A static site with a git-based CMS fits that. Pages are prebuilt HTML, so there is no server to patch or database to back up, and hosting costs nothing at WeeCycle's traffic. Every edit is a commit, so you get a full history and can undo any change.

Payload CMS was the alternative. It needs a database and a running server, which brings patching, backups and hosting costs. That only pays off with member accounts or operational data, and this site has neither.

Money never touches this site. Every Donate, Give and Join Our Village button opens one of WeeCycle's existing Qgiv (Bloomerang) forms:

| Button | Form |
| --- | --- |
| Donate Today, Be A Difference Maker (`/donate/`) | https://secure.qgiv.com/for/weecycle/ |
| Join Our Village and the $12 / $25 / $50 / $100 tags | https://secure.qgiv.com/for/ourvillage/ |
| Donate today (holiday campaign band) | https://secure.qgiv.com/for/v5thab/ (End of Year Giving) |

Volunteer sign-ups stay on Bloomerang Volunteer, and event reservations stay on the food banks' reservation pages. The merchandise shop stays on Bonfire (https://www.bonfire.com/store/weecycle-shop/), linked as "Shop" in the header and footer. It opens in the same tab, as WeeCycle's main menu did.

The forms that WordPress and Bloomerang handled (contact, donation receipt, car seat, EZ tax credit, newsletter) are rebuilt with the same fields. They post to one small function, `/api/forms/<form>/`, which emails each submission to `info@weecycle.org`. Until a SendGrid key is set, they show WeeCycle's email and phone number instead of sending. That is the state on the preview.

## Brand rationale

The site follows [docs/art-direction.md](docs/art-direction.md) as amended on Dec 1 by [docs/art-direction-type-balance.md](docs/art-direction-type-balance.md); [docs/brief.md](docs/brief.md) summarizes how it was built. In short:

- **Type.** Bricolage Grotesque for headings, at weights 400 to 600 with its optical-size axis, and Atkinson Hyperlegible Next for everything you read: addresses, buttons, body text. Dates, amounts, times and the impact figures use a small narrow cut of Bricolage ("Bricolage Figures", about 19 KB) with a plain zero. All three are open source and served from the site itself. Nothing is heavier than 600.
- **Color and surface.** WeeCycle's photos on warm paper with a faint grain, in ink. Orange only ever means "give money" and teal only ever means "get help". Each page has one kraft band (the colour of the boxes in the warehouse photos), and the home page has one ink band for the impact figures and partners.
- **Layout.** Openings where a real WeeCycle photo runs to the edge of the screen, either beside the words or as a full-width band under them. Section titles stay in view beside long content. Everything else is plain rows on thin rules (the events timetable, the partner index, the Our Village ledger).
- **The journey.** On the home page, WeeCycle's own process sentences follow donated gear from the warehouse to a family, each with its facts listed underneath (the warehouse address and hours, "Over 160 partner organizations statewide", "No documentation is required."). It ends with Taysia's words and the two ways to give.
- **Motion.** Photos wipe on left to right, like the logo's arrow, as they scroll into view; the journey has a step rail; the impact figures count up once; the partner names drift as you scroll; pages cross-fade with the header held still. Nothing loops on its own, and visitors who turn on reduced motion see a still page with everything visible.

## Run it locally

You need Node.js 22 or newer and pnpm 12.

```sh
cd sites/weecycle          # or the root of your own copy
pnpm install
pnpm dev                   # http://localhost:4321
```

To edit content locally without signing in to GitHub, run the CMS's local server in a second terminal and open http://localhost:4321/admin/:

```sh
pnpm cms                   # starts decap-server on port 8081
```

Click "Login". Saving writes straight to the files on your computer. Commit and push them when you're done. Local editing only works on your own computer; production builds leave it switched off.

Other commands:

- `pnpm build` builds the site into `dist/`.
- `pnpm og` regenerates the share images in `public/og/` from `src/lib/og-cards.json`. Run it when a page title changes, check the images, and commit them. It is not part of the build.
- Fonts live in `public/fonts/` (Bricolage Grotesque and Atkinson Hyperlegible Next, SIL OFL, licenses alongside). They are subsets built with fonttools; the exact commands are in [docs/art-direction-type-balance.md](docs/art-direction-type-balance.md) §1.3. The share-image script uses the static TTF instances in `scripts/fonts/`, which never ship to the browser.
- `pnpm redirects` rebuilds the redirect rules in `vercel.json` from `docs/url-map.csv`.
- `pnpm check:redirects https://your-site` requests every old weecycle.org URL against a deployed site and writes `docs/redirect-check.md`.
- `pnpm check` type-checks the project.

## Edit content

Open `/admin/` on the live site and sign in with GitHub. Your GitHub account must have write access to the content repository. [docs/cms-editor-guide.md](docs/cms-editor-guide.md) is the staff guide: what can be edited, how to add a distribution or an event, and how logging in works on the demo and after cutover.

| In the CMS | What it changes | File |
| --- | --- | --- |
| Site settings → Home page | Headline (with the underlined words), sentence under it, the two cards, the distributions title, the four journey steps, the Our Village title and intro | `src/content/settings/home.json` |
| Site settings → Holiday / seasonal campaign | The teal campaign band on the home page. Turn it off with the first switch. | `src/content/settings/campaign.json` |
| Site settings → Impact numbers | Home page numbers and the year-by-year bars on About Us | `src/content/settings/impact.json` |
| Site settings → Gear donations | Collection hours, Saturday dates, closures, accepted items, drop-off locations | `src/content/settings/gear.json` |
| Site settings → Get Help page and FAQ | Get Help intro, "What you need to know", FAQ | `src/content/settings/help.json` |
| Site settings → Our Village | Monthly giving amounts and text | `src/content/settings/village.json` |
| Site settings → Team and board | Staff and board lists | `src/content/settings/team.json` |
| Site settings → Contact details and links | Address, phone, email, donation forms, volunteer and registry links, social links | `src/content/settings/site.json` |
| Distribution events | One entry per Mobile Baby Essentials distribution | `src/content/distributions/*.md` |
| Events | WeeCycle's own events (fundraisers, community events), listed on Get Involved under Upcoming Events. They hide after they end, or 12 hours after the start if no end is set. | `src/content/events/*.md` |
| News | News posts. `/news/` and the footer "News" link exist only once there is a post. | `src/content/news/*.md` |
| Partner organizations | The searchable partner directory (77 partners at handoff) | `src/content/partners/*.json` |
| Stories and quotes | Quotes from families and volunteers. "Feature on the home page" picks the home page story. | `src/content/stories/*.md` |

How publishing works:

1. Edit and click "Save". That saves a draft and opens a pull request in GitHub.
2. In the CMS "Workflow" tab, move the draft to "Ready", then "Publish".
3. Publishing merges the pull request. Your host rebuilds the site in about a minute (once the host is connected to your repository; see "Deploy").

Some notes from setting it up:

- Distribution events hide themselves after they end. You don't need to delete old ones, though the list gets long. Add new events at least a day ahead.
- To cancel an event, open it and switch on "Canceled". It stays listed with a "Canceled" label.
- New photos uploaded in the CMS land in `src/assets/photos/`. The build converts them to modern formats and sizes, so upload the largest original you have.
- Staff photos live in `src/assets/team/` as square JPGs named after the person (for example `morgan-seibel.jpg`). Put that name, without `.jpg`, in the staff entry's photo field.
- A bad edit fails the build instead of breaking the live site, and the last good version stays up. That covers a missing required field, text where a number belongs, a link that isn't `https://`, or a donation link that doesn't go to `secure.qgiv.com`, `*.bloomerang.co` or `weecycle.org`. The host's deployment log shows the error.

## Deploy

### The preview

The preview is a Vercel project named `elf-weecycle` on the rolln team, served at https://weecycle.elf.rolln.ai/ (a DNS-only CNAME in rolln.ai's Cloudflare zone; every Elf Day site follows `https://<slug>.elf.rolln.ai/`). `SITE_URL` there is `https://weecycle.elf.rolln.ai`, so canonical links, share images and the sitemap use it. `elf-weecycle.vercel.app` 301s to the same path and query on the demo host; that rule is generated by `scripts/redirects.mjs` (`DEMO_ORIGIN`, `OLD_PREVIEW_HOSTS`), ahead of every path redirect. It is **not connected to git**. It is deployed by hand from this folder with `vercel build --prod` then `vercel deploy --prebuilt --prod`, so nothing pushed to the shared `rolln-ai/elf` repository (the Elf Day hub or another nonprofit's site) can rebuild or overwrite it.

### Your own deployment

1. Move the code into a GitHub repository WeeCycle owns (next section).
2. In Vercel, choose "Add New → Project", import that repository, and keep the detected Astro settings. If the site is at the root of your repository, leave the root directory as it is. If it is in a subfolder, set Root Directory to that folder.
3. Add these environment variables (Project → Settings → Environment Variables):

| Variable | Value | Notes |
| --- | --- | --- |
| `SITE_URL` | `https://weecycle.org` (or the domain you use) | Canonical links, sitemap and share images |
| `PUBLIC_INDEXABLE` | unset while testing, `true` at cutover | Turns search indexing on. See "Domain and search". `NOINDEX=false` is the older spelling and still works. |
| `SENDGRID_API_KEY` | a SendGrid API key with only "Mail Send" access | Secret. The forms send nothing without it. weecycle.org is already authenticated in WeeCycle's SendGrid account. |
| `FORMS_FROM` | `WeeCycle website <forms@weecycle.org>` | Any address on the authenticated domain |
| `FORMS_TO` | `info@weecycle.org` | Where form submissions go |
| `CMS_REPO` | `your-org/weecycle-site` | The WeeCycle-owned repository the CMS commits to |
| `CMS_BRANCH` | `main` | |
| `CMS_PATH_PREFIX` | empty | Only set this if the site sits in a subfolder of the repo |
| `GITHUB_CLIENT_ID` | from your GitHub OAuth app | Secret. Never commit it. |
| `GITHUB_CLIENT_SECRET` | from your GitHub OAuth app | Secret. Never commit it. |
| `GITHUB_OAUTH_SCOPE` | leave unset (`public_repo`) | Set to `repo` only if the content repository is private |

`.env.example` lists the same variables. Netlify and Cloudflare Pages also work, but the security headers and redirects live in `vercel.json`, so on another host you would port them to that host's config.

### Move it to your own GitHub

```sh
git clone --branch t3/weecycle-custom-site https://github.com/rolln-ai/elf.git
cp -R elf/sites/weecycle weecycle-site
cd weecycle-site
git init && git add . && git commit -m "WeeCycle site"
git remote add origin git@github.com:YOUR-ORG/weecycle-site.git
git push -u origin main
```

In the new repository, go to Settings → Branches and protect `main` against force-pushes and deletion. If you want every edit reviewed by a second person, also require a pull request review. Editors without permission to bypass it will then need someone to approve before "Publish" goes through.

## Own the CMS and auth

Who can edit is decided by GitHub. Anyone with write access to the content repository can sign in to `/admin/` and publish. To add an editor, invite their GitHub account under the repository's Settings → Collaborators, or add them to a team in your GitHub organization. Remove them there to take access away.

**The preview's CMS sign-in is switched off on purpose.** `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` are not set on the preview, so `/api/auth/` answers "CMS sign-in is not configured" and nobody can sign in. The preview's CMS config also points at `weecycle/weecycle-site`, a placeholder for the repository WeeCycle will own, not at the shared `rolln-ai/elf` repository. Please don't invite WeeCycle staff to `rolln-ai/elf`: write access there would also cover the Elf Day hub and every other nonprofit's site.

Set up sign-in once, after the code is in your own repository:

1. In GitHub, go to your organization's Settings → Developer settings → OAuth Apps → New OAuth App.
2. Homepage URL: your site, for example `https://weecycle.org`.
3. Authorization callback URL: `https://weecycle.org/api/callback/` (note the trailing slash).
4. Copy the Client ID and generate a client secret. Put both in your host's environment variables as `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET`, then redeploy.

The sign-in asks GitHub for the `public_repo` scope, which only reaches public repositories. Keep the content repository public: it holds nothing private, and a public repo keeps editors' tokens narrow. If you must make it private, set `GITHUB_OAUTH_SCOPE=repo`, and ask editors to use GitHub accounts that only belong to the WeeCycle organization. A `repo` token reaches every private repository the editor can.

Rotate the client secret in the same GitHub screen at least once a year, or right away if it may have leaked. Update the environment variable and redeploy. Editors' existing sessions keep working until they sign out. Signing out of Decap clears the browser copy of the token but does not revoke it. To cut everyone off at once, revoke all user tokens on the OAuth app's page.

When you turn sign-in on, add a rate limit for `/api/` in your host's firewall (for example 30 requests per minute per IP on Vercel Firewall). The endpoints are safe without it, but the limit keeps bots from running up function calls.

## Maintain the site

- **Updates.** Every dependency version is pinned exactly in `package.json`, and pnpm refuses packages published in the last day (its `minimumReleaseAge` policy). Every few months, run `pnpm outdated`, update, run `pnpm audit` and `pnpm build`, and check the site before you publish. Turn on Dependabot or Renovate in your repository to get update pull requests.
- **The CMS admin script** is Decap CMS 3.18.0, copied into `public/admin/decap/` and pinned with an integrity hash in `src/pages/admin/index.astro`. Because it is served from the site itself, the admin page's security policy allows no outside scripts. To upgrade, follow `public/admin/decap/README.md`.
- **Backups.** The repository is the backup. Every content change is a commit, and GitHub keeps the full history. Clone it somewhere else now and then if you want a second copy.
- **Forms and spam.** The five rebuilt forms post to `/api/forms/<form>/`. Spam protection is a hidden honeypot field, a same-site check, and the Vercel Firewall rate limit in the cutover runbook. That limit must be in place before the SendGrid key goes in. A donor's emailed copy is skipped if any answer contains a link, so the copy can't carry spam. If spam still gets through, see F9 in [docs/security-review.md](docs/security-review.md). Donations still run through Qgiv and volunteer sign-ups through Bloomerang, and both handle their own spam protection.
- **Weekly upkeep.** Add the next distribution events, refresh the Saturday gear collection dates, and update the campaign band when the season changes.
- **Yearly upkeep.** Add the new year's impact numbers and annual report, and review the partner list. To add a report, copy the PDF into `public/wp-content/uploads/YYYY/MM/` and set its path in Impact numbers.

## Old URLs and redirects

Every published URL on weecycle.org is listed in [docs/url-map.csv](docs/url-map.csv). As of Dec 1, 2026 that is 709 paths, 708 from weecycle.org plus `/shop/`: pages, all 392 event pages, 77 partner pages, venues, partner taxonomies, PDFs, feeds, mixed-case variants, and the shortcut links your old navigation used. Each one has a status:

- `kept` (30): the same path serves the equivalent page here. That covers `/get-help/`, `/about-us/`, `/partner-login/`, `/weecycle-used-car-seat/`, the car seat and EZ tax credit forms, and all 15 PDFs.
- `301` (674): a permanent redirect to one specific page. The gear pick-up page goes to the new `#pick-up` section of Gear Drop Off, and the Colorado Gives Day pages go to More Ways to Give on `/donate/`. `/shop/` is the only redirect that leaves the site, straight to WeeCycle's Bonfire shop in one hop. Old distribution events go to the distribution calendar. Pop-up gear drives go to the pop-up section of Gear Donations. Each partner goes to its own entry in the partner directory. County and "families served" pages open the directory with that filter set. Nothing is redirected to the homepage except the old `/home/` alias.
- `410` (5): gone for good, with no honest equivalent. That covers the 2024 sweepstakes rules, three RSS feeds and an empty category archive.

[docs/redirect-check.md](docs/redirect-check.md) is the latest automated check. Every old path, with and without its trailing slash, answered 200, one 301 to a page that answers 200, or 410. `/shop/` answered one 301 with Bonfire's exact address.

The annual reports and sponsorship PDFs are copied to the same paths under `public/wp-content/uploads/`, so links to them keep working after cutover.

### Add or change a redirect

1. Edit `docs/url-map.csv`. Add a row with `old_path` (starting with `/`, ending with `/` for pages), `status` (`kept`, `301` or `410`), `new_path` (for 301s), and a short note.
2. Run `pnpm redirects`. It rewrites the `redirects` list in `vercel.json` and creates or removes the small 410 endpoints under `src/pages/`. It refuses to send a non-homepage URL to `/`.
3. Commit, deploy, then run `pnpm check:redirects https://weecycle.org` and commit the updated `docs/redirect-check.md`. For the demo, run `pnpm check:redirects https://weecycle.elf.rolln.ai --alias https://elf-weecycle.vercel.app`, which also checks that the old preview host 301s every path.

Vercel matches redirect paths case-sensitively. If an old link used capital letters (like `/upcoming-FUNdraising-events`), give that exact spelling its own row.

## Domain and search

The demo is noindexed in two places so it won't take search credit from weecycle.org:

1. A `<meta name="robots" content="noindex, nofollow">` tag on every page. It is on unless `PUBLIC_INDEXABLE=true` (`src/lib/indexing.ts`). The same switch removes the dark "Volunteer-built preview" bar and changes the comment at the top of `robots.txt`.
2. An `X-Robots-Tag: noindex, nofollow` response header, set in `vercel.json` with two host conditions: `^.+\.vercel\.app$` and a pattern that matches `<slug>.elf.rolln.ai` demo hosts but never the hub `elf.rolln.ai` or `www.elf.rolln.ai`. It is never sent on weecycle.org or www.weecycle.org, whatever `PUBLIC_INDEXABLE` says.

`robots.txt` is built with the site (`src/pages/robots.txt.ts`), so its `Sitemap:` line always follows `SITE_URL`. The form result pages under `/forms/` stay noindex even on the live site, and the sitemap leaves them out.

### The demo note

While the site is a demo, every page carries a short disclosure. The ink strip above the header reads "Volunteer-built preview. Official site: weecycle.org." On screens 600px and wider it adds "About this preview", which links to a note above the footer's copyright line. That note says the code is open source on GitHub (https://github.com/rolln-ai/elf/tree/t3/weecycle-custom-site/sites/weecycle, the branch tree, since the `main` path 404s until a merge). It offers help refining or improving the site at haydn@rolln.ai, and links "See the other Denver nonprofit sites in this series" to https://elf.rolln.ai/.

Both come from one component, `src/components/DemoNote.astro`, with settings in `src/lib/demo-note.json`: `org`, `officialUrl`, `officialLabel`, `repoUrl`, `helpEmail`, `seriesUrl` and `seriesLabel`. Another Elf Day site can copy the two files and change the settings. Base and Footer render the note only while `PUBLIC_INDEXABLE` is off, so it disappears at cutover with the banner.

The cutover itself is in [docs/cutover-runbook.md](docs/cutover-runbook.md): DNS at Cloudflare, the exact Vercel records, the Vercel project, environment variables, Search Console, CMS sign-in, form email, rollback and TTLs. Nothing has been attached or changed yet. The weecycle.org DNS, the preview's noindex and the shared `rolln-ai/elf` repository are as they were.

## Known gaps

The five forms that lived in WordPress or Bloomerang are rebuilt here ([docs/forms-inventory.md](docs/forms-inventory.md)). What still needs WeeCycle:

| What | State | What WeeCycle needs to do |
| --- | --- | --- |
| Form email (contact, donation receipt, car seat, EZ tax credit, newsletter) | Built. Shows WeeCycle's email and phone until a key is set | Create a SendGrid API key with only "Mail Send" access, then set `SENDGRID_API_KEY` and `FORMS_FROM`. Add the firewall rate limit first (runbook section 5, step 6). |
| EZ tax credit form | Rebuilt at `/get-involved/ezcp-tax-credit-form/`. Collects the last 4 of SSN/FEIN | Keep SendGrid as the provider (Resend stores message bodies). Confirm who at WeeCycle reads these emails. |
| Car seat form | Rebuilt at `/get-involved/gear-donations/car-seat-donations/`. The donor gets a plain-text copy to print | Confirm the plain copy is enough to tape to a car seat, compared with Bloomerang's old results email. |
| Newsletter sign-up | Rebuilt in the footer. Sign-ups arrive by email | Add them to Bloomerang by hand, or allow Bloomerang's widget script in the CSP and use it again. |
| Partner ordering portal | Password-protected WordPress page `/partner-login/` | Keep WordPress on a subdomain (for example `partners.weecycle.org`) or move ordering elsewhere, then update "Partner login" in the CMS. This is the one tool that cannot move without WeeCycle. |
| Diaper packing numbers | Get Involved says a $500+ donation covers "60 diaper packages"; the old Diaper Packing Project page says "120" | Confirm which is current. |

Also:

- Fundraising event pages, the Clothing for All calendar and the supporters logo wall were not rebuilt. Their old URLs redirect to the matching sections here (see the URL map). The 2026 sponsorship packets for WeeCycle's Whimsy, Together We(e) Rock and Birdies for Babies are linked from Get Involved.
- The home page shows WeeCycle's 2024 Year in Review numbers, matching weecycle.org's home. About Us also has 2025. If 2025 is final, update Impact numbers so the home page shows 2025.
- The 2024 pounds-of-gear figure differs between weecycle.org's home (945,577, "pounds of gear diverted from landfills") and its About page (945,576, "Gear Distributed (lbs)"). Both are shown here exactly as WeeCycle publishes them. Please confirm which is right.
- The home page journey shows WeeCycle's process in the order an item travels (Collect, Partner, Distribute). WeeCycle's own pages list Partner, Collect, Distribute. Please confirm the order.
- The only photo of donated gear before cleaning (`gear-drive-strollers.jpg`) is 600×600, so the journey shows it at that size rather than enlarging it. A larger photo of a gear drop-off would make that first chapter stronger.
- Which donation form each button uses: while **Holiday campaign** is on in the CMS, Donate today on home, the journey's Donate, and Donate Today and Be A Difference Maker on `/donate/` all go to the campaign link (now the year-end form, `/for/v5thab/`). Turn the campaign off after Dec 31 and they all return to the general form, `/for/weecycle/`, with no other edits. Our Village links always use `/for/ourvillage/`.
- The site is English only, as is weecycle.org without its machine-translation widget. Spanish needs a real translation from WeeCycle, not new copy from us.

## Design and security reviews

- [docs/design-review.md](docs/design-review.md): design review of the current art direction, with resolutions and the phone measurement method
- [docs/design-review-pre-art-direction.md](docs/design-review-pre-art-direction.md): the review of the earlier design system and its fixes
- [docs/security-review.md](docs/security-review.md): security review and the fixes made, with the Dec 1 addendum on the form endpoint
- [docs/design-review-modernization.md](docs/design-review-modernization.md): design review of the modernization pass
- [docs/forms-inventory.md](docs/forms-inventory.md): every form and embed on weecycle.org and where it went
- [docs/cutover-runbook.md](docs/cutover-runbook.md): the steps to move weecycle.org to this site
- [docs/cms-editor-guide.md](docs/cms-editor-guide.md): a short guide for WeeCycle's editors
- [docs/science-led-pass.md](docs/science-led-pass.md): how the evidence-led design brief applies to WeeCycle, and the proposals awaiting WeeCycle
- [docs/art-direction.md](docs/art-direction.md) and [docs/art-direction-build-notes.md](docs/art-direction-build-notes.md): the current art direction and how the build meets it
- [docs/brief.md](docs/brief.md): stack and design rationale
- [docs/before-after.md](docs/before-after.md): what was broken on the old homepage and what changed

## What the build cost

[usage.json](usage.json) records the model usage for this rebuild, priced at public API list rates as of Nov 30, 2026. It is not a bill. As of 8:18 PM America/Denver on Nov 30 it is $88.13: 271.2M tokens on Claude Opus 5.5 across six T3 threads. The build thread cost $63.63, plus $0.32 for an earlier build thread that was stopped and relaunched. Art direction cost $6.00, the first design review $9.35, the second design review $6.39 and the security review $2.45. Regenerate it with `elf-usage.py` from the repository root (see `token-tracking.md`).
