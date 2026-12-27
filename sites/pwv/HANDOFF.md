# Poudre Wilderness Volunteers: handoff

A volunteer-built rebuild of https://pwv.org/ for Elf Days, Day 27 (December 27, 2026). The preview is at **https://pwv.elf.rolln.ai/**, and it is noindexed. All 516 old addresses we found answer cleanly.

- **PWV's mailing address:** 2519 S. Shields St. Ste 1K #202, Fort Collins, CO 80526.
- **Donate destination:** PWV's own Colorado Gives page (`https://www.coloradogives.org/organization/PoudreWildernessVolunteers`), unchanged. The mail-in form is PWV's own PDF.
- **Hosting offer:** Haydn has offered to host this site for PWV for a year, free, at no cost to them. If they accept, cutover happens on this Vercel project.

## What changed

- **The first screen says what to do.** Volunteer, find a trail, or donate, each with one sentence and one action, under PWV's line "Hike and ride with a purpose."
- **62 trail pages.** The descriptions, rules, mileages, and maps were in PDFs. They are now pages that work on a phone, with the PDF still linked.
- **A Trail Finder.** Filter by name, area, interest, and difficulty. The result has its own address to share.
- **Safety notices sit with the trail.** A notice shows on the trail's page, in its row, and above the finder.
- **One menu.** Join, Find a trail, and Donate stay in the header. Everything else is grouped under Menu.
- **The crosscut saw.** Drawn from PWV's own saw photo. It moves as the page scrolls, uses CSS only, and stays still for anyone who asks for reduced motion.
- **PWV's own green and gold,** with Big Shoulders Display and Source Sans 3. Every text and background pair passes WCAG AA, and `scripts/contrast.mjs` fails the build otherwise.
- **PWV's own photos.** Readable names on badges and hats were blurred.
- **Private:** no cookies, analytics, embeds, or third-party scripts.

## Run it locally

```sh
cd sites/pwv
pnpm install          # pnpm 10, Node 24
pnpm dev              # http://localhost:4321
pnpm build            # url map, contrast check, astro build, headers, copy check, and link check
pnpm check:browser    # Playwright: 70 pages at 7 sizes, axe-core, menu, Trail Finder, videos, form, and every internal link
pnpm photos           # turn docs/photos/ into WebP in public/photos/
pnpm og               # regenerate public/og.jpg
node scripts/check-redirects.mjs https://pwv.elf.rolln.ai   # check every old address (writes docs/redirect-check.md)
```

`pnpm og` and `pnpm check:browser` use Playwright from the Elf Days repo root (`../../node_modules`). In PWV's own repo, add `playwright` as a dev dependency and change the `createRequire` path in those scripts.

`astro.config.mjs` turns CSS minifying off on purpose. The minifier breaks the saw's scroll motion.

## Edit content

**The editor is not active yet.** The Decap CMS settings are ready at `/admin/config.yml`, but `/admin/` is only a status page, and sign-in is off. See "Own the CMS and auth." Until then, the same files can be edited in GitHub.

| File in `src/content/` | What it controls |
| --- | --- |
| `site.json` | Address, outside links, and contact form topics |
| `events.json` | Events and board meetings. Past ones hide themselves |
| `trail-index.json` | The Trail Finder: names, areas, lengths, ratings, and each trail's `notice` |
| `trail-pages/*.json` | The full text of each trail |
| `news/*.md` | News posts |
| `topics.json` | Which posts appear under each Resources topic |
| `board.json`, `donors.json`, `documents.json`, `videos.json` | Board and committees, donors, minutes, and videos |

Everything else is plain text in `src/pages/`.

**To add or clear a trail notice,** set or remove `notice` for that trail in `trail-index.json`, with its date.

**Trail pages were imported once from PWV's PDFs** by `scripts/import-trail-pdfs.py`, then corrected by `scripts/fix-trail-pages.mjs` with `scripts/trail-fixes.json`. Edit the JSON from now on. Running the fix script twice without a fresh import would damage the text.

## Forms, embeds, and outside links

| Live item | On the rebuild | Notes |
| --- | --- | --- |
| Ten contact forms with a captcha | One form with ten topics. Each old address opens its own topic | It sends nothing on the preview, and says so |
| Newsletter sign-up (AcyMailing) | Its own page, using the same form | If PWV uses a mailing service, link its sign-up page instead |
| Donate online, donate by mail | Same destinations | Unchanged |
| Trail conditions script | Link to the reports on clrdvol.org | No third-party script |
| Vimeo and YouTube embeds | Links | Nothing loads from them here |
| PWV's own video files | Play in place when someone presses play | Served from PWV's storage on Amazon S3 |
| About 560 PDFs | Links to PWV's own copies | They need a new home at cutover |
| Member login | One footer link to `pwv.org/members` | It needs its own address at cutover |
| Site search | Not rebuilt | The Trail Finder covers trails |
| Facebook, Instagram, Form 990, Forest Service | Links | Unchanged |

`scripts/check-destinations.mjs` runs in every build. Every outside address must be in `scripts/approved-links.json`, and Donate must go to the giving pages. To approve a new address, open it in a browser first, then run `node scripts/check-destinations.mjs --approve <that exact address>`.

**What was and wasn't checked.** On December 27, 2026, the small-organization sites were on topic by page title. Six sites refuse automated checks, so please open them by hand: foothillsuu, lnt.org, fs.usda.gov, kingsoopers, natgeomaps, and propublica. The PDFs weren't opened one by one. Their addresses come from PWV's own pages. Repeat the check every quarter, because a lapsed domain can end up in someone else's hands.

## Turn on the message form

`/api/message/` sends one email to PWV and stores nothing. It's off until all of these are done:

1. **First,** add a rate limit for `POST /api/message/` in the Vercel Firewall, for example 5 in 10 minutes from one address, and a bot check such as Vercel BotID. The hidden field stops only simple bots.
2. Set `FORMS_TO`, `FORMS_FROM` (an address the provider has verified), and one key, `SENDGRID_API_KEY` or `RESEND_API_KEY`, in Vercel production. Use a send-only key limited to PWV's domain, with a daily limit, and turn on SPF, DKIM, and DMARC.
3. Set `SITE_URL` to PWV's own https address. The form sends from that address and nowhere else.
4. Confirm newsletter sign-ups by email before adding anyone, so nobody can sign up someone else.
5. All topics go to one inbox. Decide who reads it, or add a route for each topic.
6. Name the email provider in the privacy page.
7. Test one real message, one failure, and the rate limit.

## Deploy

The Vercel project is `elf-pwv` (team `rolln`). It is Git-disconnected and deployed by hand:

```sh
cd sites/pwv
vercel link --yes --project elf-pwv --scope rolln
vercel build --prod --yes --scope rolln       # runs pnpm build, including every check
vercel deploy --prebuilt --prod --yes --scope rolln
```

- **Custom domain:** `pwv.elf.rolln.ai`, a DNS-only CNAME in Cloudflare.
- **Node:** the Vercel project says Node 26 and `package.json` asks for 24. Set the project to 24.
- **Concept gallery archive:** separate project `elf-pwv-concepts`, from `sites/pwv/gallery/`. Deploy from that folder with `vercel build --prod` and `vercel deploy --prebuilt --prod`. Never deploy its `dist/` folder directly, which creates a new public project.
- **Headers:** `scripts/finalize-output.mjs` puts `X-Robots-Tag: noindex, nofollow` (unless `INDEXABLE=1`), HSTS, `nosniff`, `X-Frame-Options: DENY`, and a strict Content-Security-Policy ahead of every redirect and page.

## Old addresses

- [docs/url-map.csv](docs/url-map.csv): all 516 old addresses.
- [docs/redirect-check.md](docs/redirect-check.md): the live check: 1 kept, 515 single 301s to a 200, no 404s, no chains, and noindex on all 516.
- After cutover, run `node scripts/check-redirects.mjs https://pwv.org`.

## Own the CMS and auth

1. Copy `sites/pwv/` into PWV's own GitHub repository. The sign-in endpoints refuse the shared `rolln-ai/elf` repo and preview hosts.
2. Prefer a GitHub App installed only on PWV's repository. With a GitHub OAuth App, add PKCE to `/api/auth` and `/api/callback` first, because its `public_repo` scope covers every public repository the editor can write to.
3. Set `SITE_URL`, `CMS_REPO`, `CMS_BRANCH`, `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, and `CMS_PATH_PREFIX` in Vercel (see `.env.example`). Use the `auth.ts` origin check in `/admin/config.yml` and the callback too.
4. **Sanitize news posts** with a list of allowed tags in `src/lib/news.ts`, and limit uploads to images and PDFs. Markdown can hold raw HTML. The build already refuses frames, outside form addresses, and any script that isn't the site's own.
5. Replace `public/admin/index.html` with a pinned, self-hosted Decap CMS bundle, and give `/admin/` its own Content-Security-Policy. Don't loosen the site-wide one.
6. Connect the Vercel project to PWV's repository so a saved edit publishes, and protect the publish branch.
7. Test sign-in, an edit, an upload, and a publish before telling anyone it's ready.

## Cutover to pwv.org

Only with PWV's written go-ahead.

1. **Give the member site its own address first,** such as `members.pwv.org`. It lives on the same Joomla site. Moving `pwv.org` without this would lock members out. Then change `memberLogin` in `site.json`.
2. **Save PWV's files.** Have PWV check the board PDFs for private details (first table in [docs/suggested-edits.md](docs/suggested-edits.md)). Then copy the approved files to the same `/images/…` paths under `public/`. `scripts/redirects.mjs` then serves them at their old addresses. Keep a full backup of the Joomla site.
3. Ask PWV to confirm the donor list and giving levels, the memorial post, and permission for each photo that shows a child. Agree on how to remove one quickly.
4. Settle the first table in the suggested edits, starting with the trail rules.
5. Attach `pwv.org` and `www.pwv.org` to the Vercel project, and change only the website DNS records. Leave the email (MX) records alone.
6. Set `SITE_URL=https://pwv.org` and `INDEXABLE=1`, then build and deploy. That removes the noindex and the preview note.
7. HSTS starts at 30 days for this host only. Lengthen it, or add `includeSubDomains`, only after every `pwv.org` subdomain uses HTTPS.
8. Run the redirect check against the new domain, and submit `https://pwv.org/sitemap-index.xml` in Google Search Console.

## Maintain it

- **Each January:** check the application dates on Home and Join.
- **Photos:** add a JPEG to `docs/photos/`, blur any readable name in the file itself, add its name to `scripts/photos.mjs`, and run `pnpm photos`. Zoom in on every badge, hat, and name tag before committing, because the repository is public. Never use a photo with a child's name in it.
- **Updates:** versions are pinned and the lockfile is committed. On December 27, 2026, `pnpm audit` reported 34 advisories in `tar`, `domutils`, and `css-what`, through build tools. They run at build time on this repository's files. Update the parent packages when fixed versions ship.
- **Backups:** the content is the Git repository. PDFs and videos are not in it.

## Reviews

- [docs/design-review.md](docs/design-review.md): design red team and outcomes.
- [docs/security-review.md](docs/security-review.md): security red team and outcomes.
