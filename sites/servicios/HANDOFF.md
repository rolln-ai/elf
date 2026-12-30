# Servicios de La Raza: handoff

A volunteer-built rebuild of https://serviciosdelaraza.org/ for Elf Days, Day 30 (December 30, 2026). The preview is at **https://servicios.elf.rolln.ai/**, and search engines are told to skip it.

- **Donations** still go to the same Colorado Gives page. Every form, sign-up, and registration link goes where it went before.
- **The Spanish site** (`/es/`) stays on the current WordPress site for now. The Español link in the header goes there.

## What changed

- **It opens with what Servicios does.** The home page is a gold poster built on the Comida es vida truck, then every service as a row: what it is, when and where, and the one thing to do (call, walk in, or register).
- **Phone and Donate on every screen.** The header keeps the main number, Español, Get help, Volunteer, and Donate in view on phones too. On the old site, a phone's first screen had no logo, menu, phone number, or Donate button.
- **No accordions.** Services, groups, and hours that were folded away are on the page.
- **Victim Support** keeps the 24/7 crisis line at the top and a Quick Exit button on screen. Quick exit now replaces the page, so Back doesn't return to it, and Google isn't told where the visitor came from. Earlier pages stay in the browser's history.
- **A Community Calendar page** lists the weekly groups. It replaces 212 single-date event pages.
- **Two typefaces (Dela Gothic One and Rubik), five text sizes, and four colors** from the seal and the truck, all at the top of `src/styles/site.css`. The one motion is the "print" band: maroon ink pulls across a teal band as it scrolls into view. It stays still for anyone who asks for less motion.

## Edit content

| File | What it controls |
| --- | --- |
| `src/content/site.json` | Main phone, crisis line, email, Donate, volunteer, newsletter, jobs, and youth sign-up links, and the crisis text |
| `src/content/locations.json` | The five offices: address, phone, and what happens at each |
| `src/content/directory.json` | The service rows on the home and Network of Services pages |
| `src/content/groups.json` | The four free support groups |
| `src/content/calendar.json` | The weekly series and regular events on the Community Calendar |
| `src/content/people.json` | Our Team and the Board |
| `src/content/gala.json` | The gala page and the six award pages (each award's address comes from its `slug`) |
| `src/content/reports.json` | Annual reports and news features |
| `src/content/faqs.json` | Frequently asked questions |
| `src/content/partners.json` | Partners on About |
| `src/pages/*.astro` | The words on every other page |

**Each year:** the gala page, the youth conference page, annual reports, and the board.

## Run it

```sh
cd sites/servicios
pnpm install                              # pnpm 10, Node 24
pnpm dev                                  # http://localhost:4321
pnpm build                                # settings from the shell or .env (see .env.example); old addresses, pages, headers, links, phone numbers, and contrast
node scripts/check-browser.mjs            # every page at 7 sizes, the menu, quick exit, keyboard, no scripts, motion, 200% text
node scripts/check-redirects.mjs          # every old address on the live preview
pnpm photos                               # make web pictures from docs/photos
pnpm og                                   # the share pictures, one per page (run after pnpm build)
```

The browser check and the share picture use Playwright from the Elf Days folder (`../../node_modules`). In Servicios' own repository, add `playwright` as a dev dependency and change the `createRequire` path in those two scripts.

`scripts/check-copy.mjs` compares every sentence on the built pages with a copy of the old site that stays out of Git. It only runs where that copy exists.

## Forms, embeds, and outside links

| On the old site | Here |
| --- | --- |
| Donate (Colorado Gives) | Same page, from every page |
| Youth conference donations (Colorado Gives story) | Same page |
| Newsletter sign-up (Mailchimp, embedded on many pages) | Link to the same Mailchimp sign-up page. No form on this site |
| Volunteer form (Google Forms) | Same form |
| Youth Initiatives sign-up (Microsoft Forms) | Same form |
| Financial coaching, digital skills, and employment forms (Microsoft Forms) | Same forms |
| Legal Resource Nights and Know Your Rights registration (Google Forms) | Same forms |
| PrEP/PEP "Get connected" form (Google Forms) | Same form |
| Healthy Food for Denver's Kids sign-up (Google Forms, closed) | Same form, with the phone number |
| Find Help scheduler (findhelp.com) | Same link |
| Zoom registration for Tougher Together and Juntos Somos Más Fuertes | Same links |
| Events calendar plugin (212 event pages) | One Community Calendar page. Old event addresses go to their series on it |
| YouTube videos (12, embedded on 8 pages) | Links to the same videos. No players are embedded. The four on the 2023 Caring Corazón campaign page are left out, since that address now goes to Partner with us |
| Annual reports and the cookbook (Issuu, one PDF) | Links to the same files |
| Google Maps embeds (the three Denver offices, on every page) | Each address links to Google Maps |
| Impact counters (showing 0) | Left out. See [docs/suggested-edits.md](docs/suggested-edits.md) |
| Video gallery (empty) | Gone (410) |
| Gala sponsor logos | Not moved |
| Quick exit (to a BuzzFeed page) | Quick exit to Google, replacing the page and sending no referrer |

`scripts/check-output.mjs` runs in every build. It also pins the security headers, the crisis words ("call 9-1-1 immediately" and "text “TALK” to 38255"), the walk-in testing hours and addresses, and every phone number and email address written on a page. Every outside link is saved in `scripts/links.json` as its page, its words, and its address. A new, moved, or swapped link stops the build, and so does a link to a page that isn't there, a phone number that isn't one of Servicios' own, a Donate or Quick Exit link that goes anywhere else, or HTML in the content files.

**To add or change an outside link:** open it in a browser, add the address to `scripts/approved-links.json` if it's new, run `pnpm build`, then `node scripts/check-output.mjs --approve`. Read what changed in `scripts/links.json` before you save it. **To add a phone number,** add it to `TEL` in `scripts/check-output.mjs`.

## Deploy

Vercel project `elf-servicios` (team `rolln`), not connected to Git:

```sh
cd sites/servicios
vercel link --yes --project elf-servicios --scope rolln
vercel pull --yes --environment production --scope rolln
vercel build --prod --yes --scope rolln
vercel deploy --prebuilt --prod --yes --scope rolln
rm -f .vercel/.env.*.local .env.local      # Vercel leaves a private token here
```

The homepage concepts are a separate project, `elf-servicios-concepts`, deployed with `gallery/deploy.sh`. Keep it disconnected from Git, or a merge to `main` could replace the gallery.

## Old addresses

All 310 addresses found on the old site are covered in [docs/url-map.csv](docs/url-map.csv), decided in `scripts/redirects.mjs`. 35 stay where they were, 269 go straight to the page that replaced them, 1 (`/es/`) goes to the Spanish site on WordPress, and 5 are gone. The live check is in [docs/redirect-check.md](docs/redirect-check.md).

## Cutover to serviciosdelaraza.org

Only with Servicios' written go-ahead. **The order matters,** because the Spanish pages and every uploaded file live on the same address today.

**Before the day**

1. Keep a full backup of the WordPress site: files, database, and media library. Export every DNS record.
2. Settle the first table in [docs/suggested-edits.md](docs/suggested-edits.md).
3. Write down who can get into each account: the domain registrar, DNS, WordPress hosting, WordPress itself, Colorado Gives, Mailchimp, the Google and Microsoft forms, Issuu, and social media. Turn on two-step sign-in, and remove people who have left.
4. A day ahead, lower the wait time (TTL) on the website's DNS records, and save the old values so the change can be undone.

**Move WordPress first**

5. Give WordPress its own address, such as `wp.serviciosdelaraza.org`, with its own HTTPS certificate. **Change both address settings inside WordPress** (WordPress Address and Site Address) and any links saved with the old one. If they still say `serviciosdelaraza.org`, the Spanish pages and old files will go around in a circle.
6. In a private window, open `/es/`, a Spanish service page, and an old PDF on the new WordPress address. Each must open without passing through the main address.
7. Give staff the new WordPress sign-in address. `/wp-admin/` on the main address will stop working.

**Then this site**

8. Set `SITE_URL=https://serviciosdelaraza.org`, `WP_ORIGIN=https://wp.serviciosdelaraza.org` (or the address from step 5), and `INDEXABLE=1`, then build and deploy. `INDEXABLE=1` drops the noindex tag and header everywhere except `*.elf.rolln.ai` and `*.vercel.app`, which stay hidden from search. The build refuses `INDEXABLE=1` on any other `SITE_URL`, and refuses a `WP_ORIGIN` that is this site. This was test-built on December 30, 2026, and passed.
9. Attach `serviciosdelaraza.org` and `www.serviciosdelaraza.org` to the Vercel project. Change only the website records. Leave the email (MX, SPF, DKIM, and DMARC) and verification records alone.
10. Run `WP_ORIGIN=https://wp.serviciosdelaraza.org node scripts/check-redirects.mjs https://serviciosdelaraza.org`. Repeat step 6 from the live site. If anything loops, put the old DNS values back.
11. Submit `/sitemap-index.xml` in Google Search Console. Hide the English pages on the WordPress address from search, so there aren't two of everything.
12. Delete the Vercel project `elf-servicios-concepts`.

**Later:** rebuild the Spanish pages here, then point `/es/` at them instead of WordPress.

## Maintain it

- **Photos:** add one to `docs/photos/`, name it in `scripts/photos-site.mjs`, and run `pnpm photos`. Before adding one, zoom in on every sign, shirt, and name tag. Don't use a photo from a sensitive program (counseling, testing, victim support, re-entry) that could suggest a person in it is a client.
- **If someone asks to have a photo taken down,** remove it from `public/photos/` or `public/people/`, `docs/photos/`, and `concepts/`, check `public/og/`, delete old deployments and the concepts project, and remember that Git keeps old versions.
- **Updates:** versions are pinned and the lockfile is committed. Run `pnpm audit` and `pnpm outdated` every few months.
- **Editing without code:** the files above can be edited on GitHub. There's no editor or login on this site, so there's nothing to hack. If staff want forms to fill in, add Decap CMS the way [Day 28 describes](../picketwire/HANDOFF.md#turn-on-the-editor).
- **Servicios should own:** its domain, its GitHub repository, and its Vercel project, each with two people who can get in. We'll host it free for a year; agree on who pays after that, and remove our access then.
- **Copying the project out:** leave `.vercel` behind. It can hold a private token.
- **Share pictures:** after changing a page's title or poster photo, run `pnpm build`, `pnpm og`, then `pnpm build` again.
- **Good to know:** browsers remember to use HTTPS on this address for 30 days. `/gone/` opens as a normal page when visited directly, and search engines are told to skip it.
- **Backups:** the Git repository is the whole site.
- **Typefaces:** Dela Gothic One and Rubik, under the SIL Open Font License (`public/fonts/`).
