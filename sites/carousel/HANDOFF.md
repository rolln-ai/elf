# Carousel of Happiness: handoff

A volunteer-built rebuild of https://carouselofhappiness.org/ for Elf Days, Day 29 (December 29, 2026). The preview is at **https://carousel.elf.rolln.ai/**, and search engines are told to skip it.

- **Tickets, the shop, gifts, memberships, and booking forms** still open on the Carousel's current WordPress site. Nothing about how money reaches the Carousel has changed.
- **Mailing address:** P.O. Box 1811, Nederland, CO 80466.

## What changed

- **It opens with the carving.** "Never carved before" starts as bare wood and turns to paint, over the unpainted bear. Below it are what the Carousel is, that rides are $3, and today's hours.
- **Hours are on the page.** They were in a pop-up. Now the home, Visit, and Contact pages say whether it's open today, on Nederland's clock.
- **A shorter menu.** It had about 40 items.
- **A page for each of 33 animals,** with its name filled in with its own paint.
- **Scott's shed diary in one place.** 48 short posts became one page about the Somewhere Else Wall.
- **One typeface (Bitter), a short set of text sizes, and one spacing scale,** all at the top of `src/styles/site.css`.

## Change the hours

Edit `src/content/hours.json`. `week` is the normal week. A day with no `open` is closed. Times are whole hours on a 24-hour clock, so 17 is 5pm.

For a holiday, add a line to `special`, and say it in words in `specialText`:

```json
"special": [
  { "from": "2027-03-15", "to": "2027-03-19", "open": 10, "close": 17 }
],
"specialText": "Spring break hours are 10am to 5pm, March 15 to 19, 2027."
```

Leave out `open` and `close` to say it's closed on those dates. A special date takes itself down when it passes.

**After January 3, 2027:** the winter break hours stop applying by themselves. Set `special` to `[]` and `specialText` to `""` when convenient.

## Edit the rest

| File | What it controls |
| --- | --- |
| `src/content/site.json` | Phone, email, address, and links to maps, volunteering, and giving |
| `src/content/animals.json` | Every animal's name, words, and picture description |
| `src/content/events.json` | Events through the year |
| `src/content/news/*.md` | News. The file name is the web address |
| `src/content/shed.json` | Scott's shed diary, on the Somewhere Else Wall page |
| `src/content/exhibit.json` | The history exhibition |
| `src/content/press.json` | Stories about the Carousel |
| `src/content/questions.json` | Membership questions |
| `src/pages/*.astro` | The words on every other page, including prices |

**Each year:** the board in `src/pages/board.astro`, prices on Visit, Party, and Join, and the dates in `events.json`.

## Run it

```sh
cd sites/carousel
pnpm install                              # pnpm 10, Node 24
pnpm dev                                  # http://localhost:4321
pnpm build                                # old addresses, pages, headers, links, copy, and contrast
node scripts/check-browser.mjs            # every kind of page at 8 sizes, and what visitors do (add "webkit" for Safari's engine)
node scripts/check-redirects.mjs          # every old address on the live preview
pnpm photos                               # make web pictures from docs/photos
pnpm og                                   # the share picture
```

The browser check and the share picture use Playwright from the Elf Days folder (`../../node_modules`). In the Carousel's own repository, add `playwright` as a dev dependency and change the `createRequire` path in those two scripts.

## Forms, embeds, and outside links

| On the old site | Here |
| --- | --- |
| Tickets, punch cards, gift certificates, and the shop | Links to the same shop |
| One-time and monthly donation forms | Links to the same forms |
| Memberships (four levels, online and at the register) | Links to the same sign-up forms |
| Account, cart, checkout, login, and donation history | Old addresses, and everything below them, go to the same place on the store |
| Thank-you, confirmation, and cancelled-order pages | Old addresses go to the same pages on the store |
| Group visit and rental forms | Links to the same forms |
| Painting (rounding board) adoption form | Link to the same form |
| Animal adoption and memorial bench forms | Their old addresses still go there, but no page links to them. The site says every animal is adopted |
| Newsletter sign-up | Link to the same sign-up page |
| Feedback form | Link to the same form |
| Volunteer form (Google Forms) | Link to the same form |
| Hours pop-up | Hours on the page |
| Coloring pages (PDF) | Links to the Carousel's own files |
| Annual reports and board papers (PDF) | Links to the Carousel's own files |
| Podcast player | Links to Apple Podcasts, Spotify, YouTube, and Amazon Music |
| Guestbook | Not moved |

`scripts/check-output.mjs` runs in every build. Every outside link is saved in `scripts/links.json` as its page, its words, and its address. A new, moved, or swapped link stops the build, and so does a link to a page that isn't there, a wrong phone number or P.O. box, or HTML in a news post.

**To add or change an outside link:** open it in a browser, add the address to `scripts/approved-links.json` if it's new, run `pnpm build`, then `node scripts/check-output.mjs --approve`. Read what changed in `scripts/links.json` before you save it.

## Deploy

Vercel project `elf-carousel` (team `rolln`), not connected to Git:

```sh
cd sites/carousel
vercel link --yes --project elf-carousel --scope rolln
vercel build --prod --yes --scope rolln
vercel deploy --prebuilt --prod --yes --scope rolln
rm -f .vercel/.env.*.local .env.local      # Vercel leaves a private token here
```

The homepage concepts are a separate project, `elf-carousel-concepts`, deployed with `gallery/deploy.sh`. Keep it disconnected from Git, or a merge to `main` could replace the gallery.

## Old addresses

All 353 addresses found on the old site are covered in [docs/url-map.csv](docs/url-map.csv), decided in `scripts/redirects.mjs`. 35 stay where they were, 196 go straight to the page that replaced them, 114 go to the shop, forms, and accounts on the current site, and 8 are gone. The live check is in [docs/redirect-check.md](docs/redirect-check.md).

## Cutover to carouselofhappiness.org

Only with the Carousel's written go-ahead. **The order matters,** because the shop, gifts, and memberships live on the same address today.

**Before the day**

1. Keep a full backup of the WordPress site: files, database, and media library. Export every DNS record.
2. Settle the first table in [docs/suggested-edits.md](docs/suggested-edits.md), and the private notes sent with it.
3. Write down who can get into each account: the domain registrar, DNS, WordPress hosting, WordPress itself, the payment services, the volunteer Google Form, Every.org, the podcast, and social media. Turn on two-step sign-in, and remove people who have left.
4. List every address the payment services report to, every page donors return to, and every link in receipts. If any of them uses the main address, a gift or renewal could be charged and never recorded once the site moves.
5. A day ahead, lower the wait time (TTL) on the website's DNS records, and save the old values so the change can be undone.

**Move WordPress first**

6. Give WordPress its own address, such as `shop.carouselofhappiness.org`, with its own HTTPS certificate. **Change both address settings inside WordPress** (WordPress Address and Site Address) and any links saved with the old one. If they still say `carouselofhappiness.org`, every ticket and gift link will go around in a circle, and this site's build can't see it.
7. Move every payment notice address, return page, and receipt link from step 4 to the new address.
8. In a private window, open the shop, a donation form, a membership, a booking form, the cart, and the sign-in page on `shop.`. Each must open without passing through the main address.
9. Make one small gift, one renewal, one refund, and one cancelled order. Check that each is recorded. Send a receipt and a password reset to an outside mailbox, and check that both arrive.
10. Give staff the new WordPress sign-in address. `/wp-admin/` on the main address will stop working.

**Then this site**

11. Set `STORE_ORIGIN=https://shop.carouselofhappiness.org`, `SITE_URL=https://carouselofhappiness.org`, and `INDEXABLE=1`, then build and deploy. This was test-built on December 29, 2026, and passed.
12. Attach `carouselofhappiness.org` and `www.carouselofhappiness.org` to the Vercel project. Change only the website records. Leave the email (MX, SPF, DKIM, and DMARC) and verification records alone.
13. Run `node scripts/check-redirects.mjs https://carouselofhappiness.org` with `STORE_ORIGIN` set. Repeat step 8 from the live site, and buy one ticket. If anything loops, put the old DNS values back.
14. Submit `/sitemap-index.xml` in Google Search Console. Hide the old pages on the WordPress address from search, except the shop, so there aren't two of everything.
15. Delete the Vercel project `elf-carousel-concepts`.

WordPress, its plugins, customer accounts, and payment data still need updates and backups. This site doesn't make them safer.

## Maintain it

- **Photos:** add one to `docs/photos/`, name it in `scripts/photos.mjs`, and run `pnpm photos`.
- **If someone asks to have a photo taken down,** remove it from `public/photos/`, `docs/photos/`, and `concepts/`, check `public/og.jpg`, delete old deployments and the concepts project, and remember that Git keeps old versions.
- **Updates:** versions are pinned and the lockfile is committed. Run `pnpm audit` and `pnpm outdated` every few months.
- **Editing without code:** the files above can be edited on GitHub. There's no editor or login on this site, so there's nothing to hack. If staff want forms to fill in, add Decap CMS the way [Day 28 describes](../picketwire/HANDOFF.md#turn-on-the-editor).
- **The Carousel should own:** its domain, its GitHub repository, and its Vercel project, each with two people who can get in. Agree on who pays for hosting after the free year, and remove our access then.
- **Copying the project out:** leave `.vercel` behind. It can hold a private token.
- **Good to know:** browsers remember to use HTTPS on this address for 30 days. `/gone/` opens as a normal page when visited directly, and search engines are told to skip it.
- **Backups:** the Git repository is the whole site.
- **Typeface:** Bitter, under the SIL Open Font License ([docs/bitter-OFL.txt](docs/bitter-OFL.txt)).
