# Handoff — {site name}

This rebuild was made as a gift for {organization}. It uses their existing content. The public demo is a preview and is noindexed so it does not compete with their current site.

## What you received

- Demo:
- Repo:
- CMS:
- Auth:

## Run it locally

## Edit content

How to change pages, stories, photos, and impact numbers in the CMS (or in the repo if there is no CMS).

## Deploy

How to deploy, which host is used, and what environment variables are required.

## Own the CMS and auth

Who can sign in, how to add or remove editors, where accounts live, and how to rotate credentials. This stack is open source and can move with you; there is no paid lock-in required to keep the site.

## Maintain the site

Dependency updates, backups, forms and spam controls, and what to watch after launch.

## Before and after

Screenshots of your previous site (before) and this rebuild (after) are kept in the Elf Day hub repo under `src/content/days/{slug}/captures/`, at desktop 1440×900 and phone 390×844, both the first screen and the full page. `captures.json` records when and from which URL each one was taken.

- Before captured: {date}, from {live URL}
- After captured: {date}, from {final preview URL}

Build checklist:

- [ ] Before set captured on day one from the live site and committed (`pnpm capture {slug} before {live URL}`)
- [ ] After set captured from the final noindexed preview after both reviews closed (`pnpm capture {slug} after {preview URL}`)
- [ ] Day page slider, parcel peek, and share card checked on the hub preview

## Old links and redirects

Every public path on your previous site was mapped before launch. The map is in `docs/url-map.csv`: each old path is either `kept` (same address on the new site), `301` (permanently redirected to one specific new page), or `410` (intentionally retired, with the reason). Nothing is redirected to the homepage as a catch-all.

- Where the redirects live: {vercel.json `redirects` / Astro `redirects` / other}.
- How to add one: add a row to `docs/url-map.csv`, add the matching rule, deploy, then re-run the check.
- How to check: {command}, which requests every old path and fails on any 404 or redirect chain. The last run is recorded in `docs/redirect-check.md`.
- After you point your domain at the new site, run the check again against your real domain.

## Domain and search

The demo is noindexed (`noindex, nofollow` meta tag and `X-Robots-Tag` header) so it will not take search credit from your current site. If you adopt this rebuild on your own domain, remove those noindex rules, point DNS, and resubmit the sitemap.

## Design and security reviews

See `docs/design-review.md` and `docs/security-review.md`.
