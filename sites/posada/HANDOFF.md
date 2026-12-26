# Posada: handoff

A volunteer-built rebuild of https://www.posadapueblo.org/ for Elf Days, Day 26 (December 26, 2026). The preview is at **https://posada.elf.rolln.ai/**, and it is noindexed. Every page on the old site has a home here, and all 19 old addresses answer cleanly.

- **Posada's public contact:** 501 Belmont Ave, Pueblo, CO 81004. 719-545-8776.
- **Donate destination:** Posada's own Colorado Gives page (`https://www.coloradogives.org/organization/Posada`), unchanged. The Back-to-School registry at Walmart is unchanged too.
- **Hosting offer:** Haydn has offered to host this site for Posada for a year, free, at no cost to them. If they accept, cutover happens on this Vercel project and only the domain moves.

## What changed

- **What to do comes first.** The home page opens with who Posada helps, then one section for each reason people come: get help, find housing, give, and volunteer. Every section has the same parts in the same places: a name, one sentence, and one action on the left, and the details in ruled rows on the right.
- **A Get Help page.** It gathers the phone number, office hours, the programs by who they're for, and Posada's Frequently Asked Questions. They were on different pages before.
- **Housing in one list.** The eight cards that opened "Read More" pop-ups are now seven communities on one page, each with its text, its upgrades, and Posada's own photo where there is one.
- **One message form.** The same form was on five pages. It's now on the home and Contact pages, and links from other pages choose the topic for the visitor.
- **Five drawings that move with the scroll.** An umbrella opens, a watering can pours, two mugs steam, a door opens, and a laundry basket fills. They're CSS only and stay still for anyone who asks for reduced motion.
- **Posada's own green and rust**, with a dark enough version of each for text. The typefaces are a deliberate change: DM Serif Display and Red Hat Text replace Playfair Display and Lato, which remain the fallbacks. Every text and background pair passes WCAG AA, and `scripts/contrast.mjs` fails the build otherwise.
- **Posada's own photos.** Children's first names on a sign in the winter coat photo were smoothed out before it was used.
- **Private:** no cookies, analytics, embeds, or third-party scripts.

## Run it locally

```sh
cd sites/posada
pnpm install          # pnpm 10, Node 24
pnpm dev              # http://localhost:4321
pnpm build            # url map, contrast check, astro build, headers, copy check, and link check
pnpm check:browser    # Playwright: 17 pages at 7 sizes, axe-core, keyboard menu, the form, links, and drawings
pnpm photos           # turn docs/photos/*.jpg into WebP, 480 to 1600 px wide, in public/photos/
pnpm og               # regenerate public/og.jpg (1200x630)
node scripts/check-redirects.mjs https://posada.elf.rolln.ai   # check every old address (writes docs/redirect-check.md)
```

`pnpm og` and `pnpm check:browser` use Playwright from the Elf Days repo root (`../../node_modules`). In Posada's own repo, add `playwright` as a dev dependency and change the `createRequire` path in those two scripts.

`astro.config.mjs` turns CSS minifying off on purpose. The minifier merges `animation-timeline` into the `animation` shorthand, which browsers reject, and every drawing stops moving. `pnpm check:browser` fails if that happens again.

## Edit content

**The editor is not active yet.** The Decap CMS settings are ready at `/admin/config.yml`, with GitHub sign-in through `/api/auth` and `/api/callback`, but `/admin/` is only a status page, sign-in is switched off on preview hosts, and this Vercel project has no Git connection. Turning it on is listed under "Own the CMS and auth." Until then, the same files can be edited in GitHub.

| File | What it controls |
| --- | --- |
| `src/content/site.json` | Phone, address, office hours, tax credit contact, outside links, message topics, and annual reports |
| `src/content/communities.json` | The housing communities, their upgrades, and photos |
| `src/content/events.json` | The five community events and the status line ("No events at the moment") |
| `src/content/items.json` | Cleaning, hygiene, and pantry items |
| `src/content/team.json` | Staff and board, with bios |

Everything else is plain text in `src/pages/*.astro`.

## Forms, embeds, and outside links

| Live item | Live page | On the rebuild | Notes |
| --- | --- | --- | --- |
| Message form (first name, last name, phone, email, message) | Home, Programs, Services, Housing, Contact | One form, on the home and Contact pages: topic, name, phone or email, and an optional message | It sends nothing on the preview, and says so. See "Turn on the message form" |
| Email list sign-up | Home | The "Joining the email list" topic on the form | If Posada uses a mailing service, link its sign-up page instead |
| Donate (Colorado Gives) | Donate, Get Involved | Same link | Unchanged |
| Back-to-School registry (Walmart) | Donate | Same link | Unchanged |
| State tax credit page | Get Involved | `https://cdola.colorado.gov/hctc` | Unchanged |
| Tax credit contact (Lili Avalos, ext. 5) | Get Involved | Phone and email links | Unchanged |
| Director's video | Our Team | Link to the video on Posada's own page | No embed. It needs a new home at cutover |
| Six annual report PDFs, 2020 to 2025 | Annual Reports | Links to Posada's own copies | They haven't been read in full, so they aren't copied here. They need a new home at cutover |
| Facebook | Footer | Link | Unchanged |
| Directions | (none) | Google Maps link to the office | New |

`scripts/check-destinations.mjs` runs in every build. Every outside link, phone number, and email address must match its approved address exactly, and the giving links must be on their own pages. Anything else fails the build. To change one, change it in that script and in `site.json`.

## Turn on the message form

`/api/message/` sends one email to Posada and stores nothing. It's off until all of these are done:

1. Set `FORMS_TO` (Posada's inbox), `FORMS_FROM` (an address the email provider has verified), and one key, `SENDGRID_API_KEY` or `RESEND_API_KEY`, in Vercel production.
   Use a send-only key limited to Posada's verified domain, set a daily limit with the provider, and turn on SPF, DKIM, and DMARC for that domain.
2. **Before adding the key,** add a rate limit for `POST /api/message/` in the Vercel Firewall, for example 5 in 10 minutes from one address. Allow for shared addresses, such as a library or shelter. Add Vercel BotID or a similar check. The form's hidden field stops only simple bots.
3. Set `SITE_URL` to Posada's own https address. The form sends from that address and nowhere else. Then test one real message, one failure, and the rate limit.
4. Decide who reads the inbox and how fast. The page tells people "We'll respond promptly," which is Posada's own wording.
5. Add a line by the form asking people not to send Social Security numbers, medical details, or immigration details.
6. Update the privacy policy to say what happens to a message.

People may write about their housing, health, or safety. Use an inbox only the right staff can open.

## Deploy

The Vercel project is `elf-posada` (team `rolln`). It is Git-disconnected and deployed by hand:

```sh
cd sites/posada
vercel link --yes --project elf-posada --scope rolln
vercel build --prod --yes --scope rolln       # runs pnpm build, including every check
vercel deploy --prebuilt --prod --yes --scope rolln
```

- **Custom domain:** `posada.elf.rolln.ai`, a DNS-only CNAME in Cloudflare.
- **Concept gallery archive:** separate project `elf-posada-concepts` (https://elf-posada-concepts.vercel.app/), deployed from `sites/posada/gallery/`.
- **Headers:** `scripts/finalize-output.mjs` puts `X-Robots-Tag: noindex, nofollow` (unless `INDEXABLE=1`), HSTS, `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and a strict Content-Security-Policy ahead of every redirect and page.

## Old addresses

- [docs/url-map.csv](docs/url-map.csv): all 19 old addresses: 12 pages, the events list, and six report PDFs.
- [docs/redirect-check.md](docs/redirect-check.md): the live check: 1 kept, 17 single 301s to a 200, 1 410, no 404s, no chains, and noindex on all 19.
- After cutover, run `node scripts/check-redirects.mjs https://www.posadapueblo.org`.

## Own the CMS and auth

1. Copy `sites/posada/` into Posada's own GitHub repository. The sign-in endpoints refuse the shared `rolln-ai/elf` repo and preview hosts.
2. Prefer a GitHub App installed only on Posada's repository. If you use a GitHub OAuth App instead, add PKCE to `/api/auth` and `/api/callback` first, because its `public_repo` scope covers every public repository the editor can write to. The callback URL is `https://www.posadapueblo.org/api/callback`.
3. Set `SITE_URL`, `CMS_REPO`, `CMS_BRANCH`, `GITHUB_CLIENT_ID`, and `GITHUB_CLIENT_SECRET` in Vercel, and set `CMS_PATH_PREFIX` to match where the files sit (see `.env.example`).
4. Replace `public/admin/index.html` with a pinned, self-hosted Decap CMS bundle, and add a Content-Security-Policy rule for `/admin/` that allows that script and `connect-src https://api.github.com`.
5. Connect the Vercel project to Posada's repository so a saved edit publishes, and protect the publish branch.
6. Test sign-in, an edit, an image upload, and a publish before telling staff it's ready.

## Cutover to posadapueblo.org

Only with Posada's written go-ahead.

1. **Before moving the domain, save the files that live on the Wix site.** Download the six report PDFs and the director's video. Read every page of each PDF, check it for personal details, host it here, and change its link in `site.json`. Then update `scripts/check-destinations.mjs` and the PDF rows in `scripts/redirects.mjs`. Until that's done, a public build (`INDEXABLE=1`) fails on purpose, because those links would point back at this site.
2. Ask Posada to confirm permission for each photo with a recognizable guest or child, and agree on how to remove one quickly. Posada's own site still shows the winter coat photo with children's first names on a sign, so mention that too.
3. Confirm the items at the top of [docs/suggested-edits.md](docs/suggested-edits.md), starting with the office hours.
4. Attach `www.posadapueblo.org` and `posadapueblo.org` to the Vercel project, and change only the website DNS records. Leave the email (MX) records alone.
5. Set `SITE_URL=https://www.posadapueblo.org` and `INDEXABLE=1` in Vercel production, then build and deploy. That removes the noindex tag and header and drops the preview note in the footer.
6. Start without `includeSubDomains` and `preload` in the HSTS header (`scripts/redirects.mjs`). Add them only after every `posadapueblo.org` subdomain is confirmed to use HTTPS.
7. The privacy policy describes Google Analytics. This site has none, so either add it back or change the policy.
8. Run the redirect check against the new domain, and submit `https://www.posadapueblo.org/sitemap-index.xml` in Google Search Console.

## Maintain it

- **Hours or phone:** change them once in `site.json`. A new phone number also needs its `tel:` address approved in `scripts/check-destinations.mjs`. The header, footer, and pages read from it. The share image (`public/og.jpg`) has the phone number in it, so run `pnpm og` after a change, and update its description in `src/layouts/Base.astro`.
- **Events:** put the next date in the status line in `events.json`.
- **Photos:** add a JPEG to `docs/photos/`, add its name to `scripts/photos.mjs`, run `pnpm photos`, and use it with `<Photo name="…" alt="…" />`. Check photos of children for names first.
- **Logo:** shown as Posada supplied it, and its tagline is too small to read in the header. A version without the tagline, as an SVG, would fix that.
- **Portraits:** save a WebP in `public/images/people/` and use its name in `team.json`.
- **Updates:** run `pnpm outdated` every few months. Versions are pinned and the lockfile is committed. As of December 26, 2026, `pnpm audit` reports 31 advisories in `tar` (through `@astrojs/vercel`), and `domutils` and `css-what` (through `astro`'s `svgo`). They run only at build time, on files in this repository. Update the parent packages when fixed versions ship.
- **Backups:** the content is the Git repository.

## Reviews

- [docs/design-review.md](docs/design-review.md): design red team and the fixes made.
- [docs/security-review.md](docs/security-review.md): security red team and the fixes made.
