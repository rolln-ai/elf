# Handoff: WeeCycle website

This rebuild was made as a gift for WeeCycle on Giving Tuesday, Dec 1, 2026. Every word, photo and number on it comes from weecycle.org. The demo is noindexed so it never competes with your current site in search.

> Status: preview, waiting on the design and security red-team reviews. Sections marked "after review" get updated when those findings are fixed.

## What you received

- Demo: https://elf-weecycle.vercel.app/ (temporary preview, noindexed)
- Code: `sites/weecycle/` in https://github.com/rolln-ai/elf. Copy that folder into a repository WeeCycle owns (see "Move it to your own GitHub" below).
- CMS: [Decap CMS](https://decapcms.org/) at `/admin/`. It is open source and git-based. Content lives in the repo as Markdown and JSON files.
- Auth: GitHub sign-in, handled by two small functions in this project (`/api/auth/` and `/api/callback/`). No paid identity service.
- Hosting: any static host works. The preview runs on Vercel's free tier.

### Why this stack

WeeCycle needs to update a holiday campaign, impact numbers, distribution dates, a partner list and a few stories. None of that needs a database or user accounts for the public. A static site with a git-based CMS fits that. Pages are prebuilt HTML, so there is no server to patch or database to back up, and hosting costs nothing at WeeCycle's traffic. Every edit is a commit, so you get a full history and can undo any change.

Payload CMS was the alternative. It needs a database and a running server, which brings patching, backups and hosting costs. That only pays off with member accounts or operational data, and this site has neither.

Donations, volunteer sign-ups, the newsletter and event reservations stay on the systems you already use (Bloomerang and the food bank reservation links). The site links to them and does not replace them.

The design choices (Catamaran from your current site, the logo's plum and orange, the logo heart as a photo frame, stitched seams and gear tags) are explained in [docs/brief.md](docs/brief.md#design-rationale).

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

Click "Login". Saving writes straight to the files on your computer. Commit and push them when you're done.

Other commands:

- `pnpm build` regenerates the share images, then builds the site into `dist/`.
- `pnpm og` regenerates only the share images in `public/og/`.
- `pnpm redirects` rebuilds the redirect rules in `vercel.json` from `docs/url-map.csv`.
- `pnpm check:redirects https://your-site` requests every old weecycle.org URL against a deployed site and writes `docs/redirect-check.md`.
- `pnpm check` type-checks the project.

## Edit content

Open `/admin/` on the live site and sign in with GitHub. Your GitHub account must have write access to the repository.

| In the CMS | What it changes | File |
| --- | --- | --- |
| Site settings → Holiday / seasonal campaign | The teal campaign band on the home page. Turn it off with the first switch. | `src/content/settings/campaign.json` |
| Site settings → Impact numbers | Home page numbers and the year-by-year bars on About Us | `src/content/settings/impact.json` |
| Site settings → Gear donations | Collection hours, Saturday dates, closures, accepted items, drop-off locations | `src/content/settings/gear.json` |
| Site settings → Get Help page and FAQ | Get Help intro, "What you need to know", FAQ | `src/content/settings/help.json` |
| Site settings → Our Village | Monthly giving amounts and text | `src/content/settings/village.json` |
| Site settings → Team and board | Staff and board lists | `src/content/settings/team.json` |
| Site settings → Contact details and links | Address, phone, email, donate/volunteer/registry links, social links | `src/content/settings/site.json` |
| Distribution events | One entry per Mobile Baby Essentials distribution | `src/content/distributions/*.md` |
| Partner organizations | The searchable partner directory (77 partners at handoff) | `src/content/partners/*.json` |
| Stories and quotes | Quotes from families and volunteers. "Feature on the home page" picks the home page story. | `src/content/stories/*.md` |

How publishing works:

1. Edit and click "Save". That saves a draft and opens a pull request in GitHub.
2. In the CMS "Workflow" tab, move the draft to "Ready", then "Publish".
3. Publishing merges the pull request. Your host rebuilds the site in about a minute.

Some notes from setting it up:

- Distribution events hide themselves after they end. You don't need to delete old ones, though the list gets long. Add new events at least a day ahead.
- To cancel an event, open it and switch on "Canceled". It stays listed with a "Canceled" label.
- New photos uploaded in the CMS land in `src/assets/photos/`. The build converts them to modern formats and sizes, so upload the largest original you have.
- Staff photos live in `src/assets/team/` as square JPGs named after the person (for example `morgan-seibel.jpg`). Put that name, without `.jpg`, in the staff entry's photo field.
- A bad edit (a missing required field, text where a number belongs) fails the build instead of breaking the live site. The last good version stays up. Vercel's deployment log shows the error.

## Deploy

The preview is a Vercel project named `elf-weecycle` on the rolln team. To run it under WeeCycle's own account:

1. Move the code into a GitHub repository WeeCycle owns (next section).
2. In Vercel, choose "Add New → Project", import that repository, and keep the detected Astro settings. Set the root directory to the folder that holds `package.json`.
3. Add these environment variables (Project → Settings → Environment Variables):

| Variable | Value | Notes |
| --- | --- | --- |
| `SITE_URL` | `https://weecycle.org` (or the domain you use) | Canonical links, sitemap and share images |
| `NOINDEX` | `true` while testing, `false` at cutover | See "Domain and search" |
| `CMS_REPO` | `your-org/your-repo` | The repository the CMS commits to |
| `CMS_BRANCH` | `main` | |
| `CMS_PATH_PREFIX` | empty | Only set this if the site sits in a subfolder of the repo |
| `GITHUB_CLIENT_ID` | from your GitHub OAuth app | Secret. Never commit it. |
| `GITHUB_CLIENT_SECRET` | from your GitHub OAuth app | Secret. Never commit it. |

`.env.example` lists the same variables. Netlify and Cloudflare Pages also work, but the security headers live in `vercel.json`. On another host you'd copy them into that host's headers file.

### Move it to your own GitHub

```sh
git clone https://github.com/rolln-ai/elf.git
cp -R elf/sites/weecycle weecycle-site
cd weecycle-site
git init && git add . && git commit -m "WeeCycle site"
git remote add origin git@github.com:YOUR-ORG/weecycle-site.git
git push -u origin main
```

## Own the CMS and auth

Who can edit is decided by GitHub. Anyone with write access to the repository can sign in to `/admin/` and publish. To add an editor, invite their GitHub account under the repository's Settings → Collaborators (or a team in your GitHub organization). Remove them there to take access away.

Set up sign-in once:

1. In GitHub, go to your organization's Settings → Developer settings → OAuth Apps → New OAuth App.
2. Homepage URL: your site, for example `https://weecycle.org`.
3. Authorization callback URL: `https://weecycle.org/api/callback/` (note the trailing slash).
4. Copy the Client ID and generate a client secret. Put both in your host's environment variables as `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET`, then redeploy.

Until those two variables are set, `/api/auth/` returns "CMS sign-in is not configured" and nobody can sign in. That's how the public preview is set up on purpose.

Rotate the client secret in the same GitHub screen at least once a year, or right away if it may have leaked. Update the environment variable and redeploy. Editors' existing sessions keep working until they sign out. To cut everyone off at once, revoke all user tokens on the OAuth app's page.

The OAuth app asks for the `repo` scope, which GitHub requires for private repositories. If your repository is public, set `GITHUB_OAUTH_SCOPE=public_repo` to ask for less.

## Maintain the site

- **Updates.** Every dependency version is pinned exactly in `package.json`. Every few months run `pnpm outdated`, update, run `pnpm build`, and check the site before you publish. The Decap admin script loads from unpkg with a pinned version and an integrity hash in `src/pages/admin/index.astro`. Change both together when you upgrade Decap.
- **Backups.** The repository is the backup. Every content change is a commit, and GitHub keeps the full history. Clone it somewhere else now and then if you want a second copy.
- **Forms and spam.** The site has no forms of its own, so it has nothing to spam-protect. Donations, volunteer sign-ups and the newsletter run through Bloomerang, which handles its own spam protection.
- **Weekly upkeep.** Add the next distribution events, refresh the Saturday gear collection dates, and update the campaign band when the season changes.
- **Yearly upkeep.** Add the new year's impact numbers and annual report link, and review the partner list.

## Old URLs and redirects

Every published URL on weecycle.org is listed in [docs/url-map.csv](docs/url-map.csv). As of Nov 30, 2026 that is 708 paths: pages, all 392 event pages, 77 partner pages, venues, partner taxonomies, PDFs, feeds and the shortcut links your old navigation used. Each one has a status:

- `kept`: the same path serves the equivalent page here (for example `/get-help/`, `/about-us/`, the annual report PDFs).
- `301`: a permanent redirect to one specific page. Old distribution events go to the distribution calendar. Pop-up gear drives go to the pop-up section of Gear Donations. Each partner goes to its own entry in the partner directory. County and "families served" pages open the directory with that filter set. Nothing is redirected to the homepage except the old `/home/` alias.
- `410`: gone for good, with no honest equivalent. That covers 5 URLs: the 2024 sweepstakes rules, three RSS feeds and an empty category archive.

[docs/redirect-check.md](docs/redirect-check.md) is the latest automated check. Every old path, with and without its trailing slash, answered 200 or one 301 to a page that answers 200.

The annual reports and sponsorship PDFs are copied to the same paths under `public/wp-content/uploads/`, so links to them keep working after cutover.

### Add or change a redirect

1. Edit `docs/url-map.csv`. Add a row with `old_path` (starting with `/`, ending with `/` for pages), `status` (`kept`, `301` or `410`), `new_path` (for 301s), and a short note.
2. Run `pnpm redirects`. It rewrites the `redirects` list in `vercel.json` and creates or removes the small 410 endpoints under `src/pages/`. It refuses to send a non-homepage URL to `/`.
3. Commit, deploy, then run `pnpm check:redirects https://weecycle.org` (or the preview URL) and commit the updated `docs/redirect-check.md`.

Vercel matches redirect paths case-sensitively. If an old link used capital letters (like `/upcoming-FUNdraising-events`), give that exact spelling its own row.

## Domain and search

The demo is noindexed in two places so it won't take search credit from weecycle.org:

1. A `<meta name="robots" content="noindex, nofollow">` tag, controlled by the `NOINDEX` environment variable (`src/layouts/Base.astro`).
2. An `X-Robots-Tag: noindex, nofollow` response header on every path, set in `vercel.json`.

To cut over to weecycle.org:

1. Set `NOINDEX=false` and `SITE_URL=https://weecycle.org` in your host.
2. Delete the `{ "key": "X-Robots-Tag", "value": "noindex, nofollow" }` line from `vercel.json`.
3. Update the `Sitemap:` line in `public/robots.txt` to `https://weecycle.org/sitemap-index.xml`.
4. Point weecycle.org's DNS at the new host and add the domain in the host's settings.
5. Update the GitHub OAuth app's homepage and callback URLs to the new domain.
6. Submit `https://weecycle.org/sitemap-index.xml` in Google Search Console.
7. Old WordPress URLs that moved already redirect (see "Old URLs and redirects" above). After DNS points at the new site, run `pnpm check:redirects https://weecycle.org` to confirm them on the real domain.

The dark "Preview of a volunteer-built redesign" bar at the top disappears when `NOINDEX=false`.

## Known gaps

Before cutover, these WordPress forms and pages need a new home, because the new site links to them on weecycle.org:

- **Used car seat donation form** (`/get-involved/gear-donations/car-seat-donations/`) and the **gear donation receipt form**. Both are Gravity Forms on WordPress. Move them to Google Forms or Bloomerang, then paste the new links into Contact details and links (`carSeatFormUrl`, `donationReceiptUrl`).
- **EZ tax credit form** (`/get-involved/ezcp-tax-credit-form/`) for the Next Chapter Capital Campaign. It reports gifts to the state, so it must move before WordPress is retired. Until then its old URL redirects to Donate.
- **Partner portal** (`/partner-login/`). It is password-protected on WordPress. The new `/partner-login/` page keeps the address and links to the portal at whatever URL you set as `partnerLoginUrl`. Keep WordPress running on a subdomain (for example `partners.weecycle.org`) or move ordering elsewhere, then update that setting.
- **Contact form.** The new Contact page lists phone, email and address instead of a form, so there is nothing to spam.


- The WeeWords newsletter sign-up is a Bloomerang form embedded in WordPress. The new site has a `newsletterUrl` setting but no form yet. Paste a Bloomerang sign-up link there, or embed the form at cutover.
- Donate buttons point to the existing Bloomerang pages on weecycle.org. At cutover, either keep those WordPress pages alive under a subdomain or point `donateUrl`, `monthlyUrl` and `yearEndUrl` at Bloomerang-hosted donation forms.
- Pages that weren't rebuilt (fundraising events, Clothing for All calendar, Diaper Packing Project, supporters logos) still link to weecycle.org.
- The site is English only, as is weecycle.org without its machine-translation widget. Spanish needs a real translation from WeeCycle, not new copy from us.

## Design and security reviews

See [docs/design-review.md](docs/design-review.md) and [docs/security-review.md](docs/security-review.md) (after review).
