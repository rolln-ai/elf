# Rio Grande Headwaters Restoration Project: handoff

A volunteer-built rebuild of https://riograndeheadwaters.org/ for Elf Days, Day 31 (December 31, 2026). The preview is at **https://riogrande.elf.rolln.ai/**, and search engines are told to skip it.

- **Donations** still go to the same ColoradoGives page, and the check address is the same.
- **Every page keeps its address.** All 32 pages on the old site open at the same path here.

## What changed

- **It opens with the mission and three things to do.** "Your part of the work" (give to flood recovery, landowners, volunteer) sits beside every page on a desktop and right after the page header on a phone. On a phone, Donate and Call stay in a bar at the bottom once that panel has scrolled away.
- **The repair record.** The home page lists the damage the Restoration Project repairs (eroding banks, failing diversions, trash in the river, wildfire, and the low head dam at the Rio Grande Canal), each with the repair and a real project. The one motion: the eroded bank at Alamosa Riparian Park wipes to the planted bank as it scrolls past. It stays still for anyone who asks for less motion.
- **Three new pages** gather what was spread across the site: [Landowners and irrigators](https://riogrande.elf.rolln.ai/landowners/) (streambanks, diversions, beavers), [Volunteer](https://riogrande.elf.rolln.ai/volunteer/), and [Contact](https://riogrande.elf.rolln.ai/contact/).
- **The diversion inventories** (Rio Grande, Conejos River, and Saguache Creek) list every report card by name, linked to the PDFs where they already live.
- **One typeface (Schibsted Grotesk), a few text sizes, and four colors** (sand, ink, blue, and white), all at the top of `src/styles/site.css`. Every color pair passes WCAG AA, and the build checks it.

## Edit content

Every page except the home page is one file in `src/content/pages/`. The file name is the address: `phase-5.yaml` is `/phase-5/`. The build checks each file, so a typo stops the build instead of breaking a page.

| File | What it controls |
| --- | --- |
| `src/content/site.json` | Name, phone, email, address, the Donate link, and Facebook |
| `src/content/pages/*.yaml` | Every inner page: title, the words under it, its photo, and its sections |
| `src/pages/index.astro` | The home page |
| `src/components/Order.astro` | "Your part of the work" |
| `src/lib/nav.ts` | The header links and the footer site map |

A page file looks like this:

```yaml
title: Phase 5
section: projects            # which header link is lit
description: For search results and share cards.
lead:
  - The words under the title.
photo:
  key: dozer-bank-shaping    # a photo in public/photos/
  alt: What the photo shows, for people who can't see it.
  pos: 50% 40%               # optional: where to keep the crop
contact:                     # optional: a "Who to contact" box under the lead
  name: Daniel Boyes
  role: Executive Director
  phone: 719.589.2230
  email: daniel@riograndeheadwaters.org
project:                     # optional: lists the page on Current or Past Projects
  status: past
  order: 1
  line: One line for the list.
blocks:
  - type: text
    heading: Overview
    body:
      - A paragraph.
  - type: rows               # label and value pairs, like the partners list
    heading: Partners
    rows:
      - label: Project Partners
        value: [Colorado Parks and Wildlife, Trout Unlimited]   # a list shows as bullets
      - label: Address
        lines: [623 4th Street, "Alamosa, CO 81101"]             # lines show one under another, no bullets
  - type: links
    heading: Documents
    links:
      - { text: The plan (PDF), href: "https://..." }
  - type: warn               # the ink box, for safety notes
    title: River safety
    body: [A paragraph.]
```

Other block types: `list`, `entries` (named entries with a tag, photo, paragraphs, and rows), `photo`, `photos`, and `projects` (the automatic project list). Any block can carry `until: 2027-03-01` and it stops showing on builds after that day, so event details hide themselves. `lang: es` marks a block in Spanish.

**Each year:** Rio Reels (date, place, tickets), the Water Leaders Course, staff and board on About Us, and the totals on the program pages.

## Run it

```sh
cd sites/riogrande
pnpm install                              # pnpm 10, Node 24
pnpm dev                                  # http://localhost:4321
pnpm build                                # old addresses, pages, headers, links, phone numbers, emails, and contrast
pnpm check:browser                        # every page at 7 sizes, axe, the menu, keyboard, no scripts, motion, 200% text
pnpm check:redirects                      # every old address on the live preview
pnpm photos                               # make web pictures from docs/photos
pnpm og                                   # the share pictures, one per page (run after pnpm build, then build again)
```

The browser check and the share pictures use Playwright from the Elf Days folder (`../../node_modules`). In the Restoration Project's own repository, add `playwright` as a dev dependency and change the `createRequire` path in those two scripts.

`pnpm check:copy` compares every sentence on the built pages with a copy of the old site that stays out of Git. It only runs where that copy exists. Labels and the one assembled line it allows are in `scripts/copy-allow.txt`.

## Forms, embeds, and outside links

| On the old site | Here |
| --- | --- |
| Donate (ColoradoGives) | Same page, from every page |
| Newsletter sign-up (GoDaddy form on Wildfire Action Plans) | An email link to info@riograndeheadwaters.org for now. See [docs/suggested-edits.md](docs/suggested-edits.md) |
| YouTube and Vimeo players (6 pages) | Links to the same videos. No players are embedded |
| The home page video | Not moved |
| Stream Management Plans story map (ArcGIS) | Same link |
| PDFs on GoDaddy (plans, the forest health report, 201 inventory report cards) | Same links. Nothing is copied here |
| Google Drive documents (the 2001 Study, the assessments) | Same links |
| Rio Reels tickets (Eventbrite) | Same link until the event date, then hidden |
| Water Leaders application (Word file) | Not moved, since the 2026 course is past |
| Strategic Plan (2007) | Left out: the old link answers "410 Gone" |
| Google Maps | The office address links to Google Maps |

`scripts/check-output.mjs` runs in every build. It pins the security headers, the low head dam warning on River Safety, the check address, the office phone, and the email addresses written on any page. Every outside link is saved in `scripts/links.json` as its page, its words, and its address. A new, moved, or swapped link stops the build, and so does a link to a page that isn't there, a phone number that isn't the office's, a Donate link that goes anywhere else, or HTML in the content files.

**To add or change an outside link:** open it in a browser, add the address to `scripts/approved-links.json` if it's new, run `pnpm build`, then `node scripts/check-output.mjs --approve`. Read what changed in `scripts/links.json` before you save it. **To add a phone number or email,** add it to `TEL` or `PEOPLE` in `scripts/check-output.mjs`.

## Deploy

Vercel project `elf-riogrande` (team `rolln`), not connected to Git:

```sh
cd sites/riogrande
vercel link --yes --project elf-riogrande --scope rolln
vercel pull --yes --environment production --scope rolln
vercel build --prod --yes --scope rolln
vercel deploy --prebuilt --prod --yes --scope rolln
rm -f .vercel/.env.*.local .env.local      # Vercel leaves a private token here
```

The homepage concepts are a separate project, `elf-riogrande-concepts`, deployed with `gallery/deploy.sh`. `/concepts/` on the preview sends visitors there. Keep it disconnected from Git.

## Old addresses

All 35 addresses found on the old site are covered in [docs/url-map.csv](docs/url-map.csv), decided in `scripts/redirects.mjs`. 32 stay where they were. `/rg-teacup` goes to Rio Grande Infrastructure Improvements, the page it was an older copy of, and the two old sitemap addresses go to `/sitemap-index.xml`. The live check is in [docs/redirect-check.md](docs/redirect-check.md).

## Cutover to riograndeheadwaters.org

Only with the Restoration Project's written go-ahead.

**Before the day**

1. Settle the first table in [docs/suggested-edits.md](docs/suggested-edits.md), especially the newsletter.
2. Download anything from the GoDaddy site that isn't linked elsewhere. **The PDFs on `img1.wsimg.com` belong to the GoDaddy site.** If it is cancelled, those links break. Before cancelling, move the PDFs (plans, the forest health report, and the inventory report cards) to a place you control and update the links.
3. Write down who can get into each account: the domain registrar, DNS, GoDaddy, ColoradoGives, Google Drive, ArcGIS, YouTube, Vimeo, and Facebook. Turn on two-step sign-in, and remove people who have left.
4. A day ahead, lower the wait time (TTL) on the website's DNS records, and save the old values so the change can be undone.

**The day**

5. Set `SITE_URL=https://riograndeheadwaters.org` and `INDEXABLE=1`, then build and deploy. `INDEXABLE=1` drops the noindex tag and header everywhere except `*.elf.rolln.ai` and `*.vercel.app`, which stay hidden from search. The build refuses `INDEXABLE=1` on any other `SITE_URL`.
6. Attach `riograndeheadwaters.org` and `www.riograndeheadwaters.org` to the Vercel project. Change only the website records. Leave the email (MX, SPF, DKIM, and DMARC) and verification records alone.
7. Run `node scripts/check-redirects.mjs https://riograndeheadwaters.org`. If anything fails, put the old DNS values back.
8. Submit `/sitemap-index.xml` in Google Search Console.
9. Delete the Vercel project `elf-riogrande-concepts`.

## Maintain it

- **Photos:** add one to `docs/photos/`, name it in `scripts/photos-site.mjs`, and run `pnpm photos`. Before adding one, zoom in on every sign, shirt, and name tag.
- **If someone asks to have a photo taken down,** remove it from `public/photos/`, `docs/photos/`, and `concepts/`, check `public/og/`, delete old deployments and the concepts project, and remember that Git keeps old versions.
- **Updates:** versions are pinned and the lockfile is committed. Run `pnpm audit` and `pnpm outdated` every few months.
- **Editing without code:** the page files can be edited on GitHub, and the build checks them. There's no editor or login on this site, so there's nothing to hack. If staff want forms to fill in, add Decap CMS the way [Day 28 describes](../picketwire/HANDOFF.md#turn-on-the-editor).
- **The Restoration Project should own:** its domain, its GitHub repository, and its Vercel project, each with two people who can get in. We'll host it free for a year; agree on who pays after that, and remove our access then.
- **Copying the project out:** leave `.vercel` behind. It can hold a private token.
- **Share pictures:** after changing a page's title or photo, run `pnpm build`, `pnpm og`, then `pnpm build` again.
- **Good to know:** browsers remember to use HTTPS on this address for 30 days. `/gone/` is the page for retired addresses; none use it today.
- **Backups:** the Git repository is the whole site.
- **Typeface:** Schibsted Grotesk, under the SIL Open Font License (`public/fonts/`).

## Suggested edits

What we noticed on the live site, the typos we kept as written, and every change the rebuild made to the words are in [docs/suggested-edits.md](docs/suggested-edits.md).
