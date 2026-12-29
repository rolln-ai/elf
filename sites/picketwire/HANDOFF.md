# Picketwire Players: handoff

A volunteer-built rebuild of https://www.picketwireplayers.org/ for Elf Days, Day 28 (December 28, 2026). The preview is at **https://picketwire.elf.rolln.ai/**, and search engines are told to skip it.

- **Tickets, gift certificates, and online gifts** still go to Picketwire's own ThunderTix pages. Nothing about how money reaches Picketwire has changed.
- **Mailing address:** P.O. Box 912, La Junta, CO 81050.

## What changed

- **It opens with people.** The first screen says "New faces are always welcome" over a line of cast members from four shows. Press a group, and the same people walk onto that show's page. The blank figure is you, and it opens Get involved.
- **Four things in the menu:** See a show, Get involved, Become a Patron, and Visit. On a phone they stay under your thumb.
- **Pick a job, and it goes up on the sign.** The button opens an email to Picketwire that already says what you picked.
- **A page for each of 45 shows since 2014,** with the story, dates, news, and photos.
- **One typeface (Anek Latin), four text sizes, four colors, and one spacing scale,** all at the top of `src/styles/site.css`. `pnpm check:browser` fails if a page uses a fifth size or a second typeface.

## Put the next show on the site

Edit `src/content/season.json`:

```json
{
  "quiet": "Nothing is on sale right now.",
  "soon": { "text": "The 2027 season will be announced on January 30, after the Mickie Awards.", "until": "2027-01-31T00:00:00-07:00" },
  "next": [
    {
      "title": "Name of the show",
      "dates": "April 15 to 18, 2027. Thursday, Friday, and Saturday at 7:30 PM, and Sunday at 2:30 PM",
      "until": "2027-04-18T18:00:00-06:00",
      "about": "One sentence about it.",
      "tickets": "https://picketwireplayers.thundertix.com/events/123456"
    }
  ]
}
```

It appears on the home page and on See a show with a Get tickets button. It comes down by itself after `until`, and the "quiet" words come back. `soon` is one sentence of news that also takes itself down. `soon`, `about`, and `tickets` can be left out.

**On January 31, 2027:** announce the season here, and update Auditions on `src/pages/get-involved.astro`, Show times on `src/pages/visit.astro`, and the next date on `src/pages/awards.astro`.


## The curtain

The red header is drawn in `src/styles/site.css` (look for "The curtain's top edge"). The opening on the home page is in the same file, under "The curtain opens". `public/js/curtain.js` keeps it open for people coming back from another page. To turn the opening off, delete the `curtain` line in `src/pages/index.astro`.

Point at anyone in the lineup and a spotlight comes up behind them. That's in the same file, under "Point at someone".

The three production photos on the home page are in `src/pages/index.astro`, under "On our stage". The three newest posts appear there by themselves.

## Edit the rest

| File | What it controls |
| --- | --- |
| `src/content/site.json` | Phone, email, address, ticket price, and links to tickets, gifts, and maps |
| `src/content/shows.json` | Every past show. Add one with `"page": true` to give it a page |
| `src/content/news/*.md` | News. The file name is the web address |
| `src/content/board.json` | The board and the committees |
| `src/pages/*.astro` | The words on every other page |

**Each year:** update the board, the awards night date in `src/pages/awards.astro` and `src/pages/shows/index.astro`, and the show times on `src/pages/visit.astro`.

The shows and news were copied once from Picketwire's old site on December 28, 2026. The copy isn't kept in this repository.

## Run it

```sh
cd sites/picketwire
pnpm install                          # pnpm 10, Node 24
pnpm dev                              # http://localhost:4321
pnpm build                            # old addresses, contrast, pages, headers, copy, and links
node scripts/check-browser.mjs        # every kind of page at 8 sizes, and what visitors do (add "webkit" for Safari's engine)
pnpm og                               # the share picture
```

The browser check and share picture use Playwright from the Elf Days folder (`../../node_modules`). In Picketwire's own repository, add `playwright` as a dev dependency and change the `createRequire` path in those two scripts.

## Forms, embeds, and outside links

| On the old site | Here |
| --- | --- |
| ThunderTix tickets and gift certificates | Links to the same pages |
| Donation form (ThunderTix campaign 3270, embedded) | Link to the same form |
| Colorado Gives | Link |
| Contact form with reCAPTCHA | Phone and email, plus buttons that start an email |
| Newsletter sign-up (Jetpack) | An email asking to join the list. If Picketwire keeps a mailing service, link its sign-up page on Visit instead |
| Facebook box | Link. Instagram and TikTok aren't linked yet |
| Mickie Awards ballot (SurveyMonkey, closed) | The old address goes to Mickie Awards. Add the next ballot link there |
| Class registration | An email asking about the next class |
| Google Map | A directions link |
| TikTok videos in posts, and clue files from the 2025 hunt | Left out. The hunt is over |
| Participation list, 1968 to 2023 (PDF) | Link to Picketwire's copy. Move it here at cutover |

`scripts/check-destinations.mjs` runs in every build. An outside address that isn't on its list, or a "Give online" button that goes anywhere but Picketwire's giving pages, stops the build. Open a new address in a browser first, then add it to `scripts/approved-links.json`.

## Deploy

Vercel project `elf-picketwire` (team `rolln`), not connected to Git:

```sh
cd sites/picketwire
vercel link --yes --project elf-picketwire --scope rolln
vercel build --prod --yes --scope rolln
vercel deploy --prebuilt --prod --yes --scope rolln
```

The homepage concepts are a separate project, `elf-picketwire-concepts`, deployed the same way from `sites/picketwire/gallery/`. Keep it disconnected from Git: linking the folder can connect it, and then a merge to `main` would replace the gallery.

## Old addresses

All 402 addresses found on the old site are covered in [docs/url-map.csv](docs/url-map.csv), decided in `scripts/redirects.mjs`. 164 stay where they were, 237 go straight to the page that replaced them, and 1 is gone. (Five posts about one cast share a single line, so the file has 398.) The live check is in [docs/redirect-check.md](docs/redirect-check.md). After cutover, run `node scripts/check-redirects.mjs https://www.picketwireplayers.org`.

129 old posts aren't republished because they are mostly names, and some cast members are minors. Their addresses go to the show's page. They're listed in `src/content/held-posts.json`.

## Turn on the editor

Until this is done, edit the files on GitHub. [docs/cms/config.yml](docs/cms/config.yml) has Decap CMS settings for What's on and News.

1. Copy only `src/`, `public/`, `scripts/`, the files in the top folder, `docs/url-map.csv`, and `docs/cms/` into Picketwire's own GitHub repository, without this repository's history. Connect the Vercel project to it so a saved change publishes.
2. Create a GitHub App installed only on that repository, with read and write access to its contents and pull requests.
3. Add a small sign-in function at `/api/auth` and `/api/callback` that keeps the App's secret on the server and checks `state`. Without it, Decap sends people through another company and asks for access to every repository they have.
4. Host a pinned copy of Decap CMS at `/admin/`, with a Content-Security-Policy of its own. Don't loosen the site-wide one.
5. Protect the main branch, so a second person has to approve each change.
6. News posts can hold raw HTML. Before more people can write posts, keep only a list of allowed tags, as the last step in `tidy()` in `src/lib/content.ts`.

## Cutover to picketwireplayers.org

Only with Picketwire's written go-ahead.

1. Keep a full backup of the WordPress site, including its media library.
2. Settle the first table in [docs/suggested-edits.md](docs/suggested-edits.md), starting with permission from the people in the cut-outs.
3. The site links to the participation list and past award winners on the old site, so the build stops until that changes. Both may name people who were minors. Have Picketwire review them before moving them here, or remove the links. If the PDF moves to `public/`, also remove its line from `MOVED` in `scripts/redirects.mjs`.
4. Attach `www.picketwireplayers.org` and `picketwireplayers.org` to the Vercel project. Change only the website records, and leave the email (MX) records alone.
5. Set `SITE_URL=https://www.picketwireplayers.org` and `INDEXABLE=1`, then build and deploy. That removes the noindex and the preview note.
6. Run the redirect check, then submit `/sitemap-index.xml` in Google Search Console.
7. Delete the Vercel project `elf-picketwire-concepts`, which shows the same people's photos.

## Maintain it

- **Photos:** add a JPEG to `docs/photos/`, name it in `scripts/photos.mjs`, and run `pnpm photos`. Cut-outs are made with `scripts/trim-cast.py` and `scripts/make-groups.py`.
- **If someone asks to have a photo taken down,** remove it from `public/photos/`, `public/cast/`, `docs/photos/`, `docs/cutouts/`, and `concepts/`, check `public/og.jpg`, delete old deployments and the concepts project, and remember that Git keeps old versions.
- **Updates:** versions are pinned and the lockfile is committed. Run `pnpm audit` and `pnpm outdated` every few months. On December 28, 2026, the audit listed problems in `tar`, `domutils`, and `css-what`. They come with the build tools and aren't on the live site. Update the parent packages when fixes are out.
- **Backups:** the Git repository is the whole site.
