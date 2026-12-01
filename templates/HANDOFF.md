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
