# Day 18 concept gallery (Mt. Carmel Wellness & Community Center)

A private, noindexed page that shows each model's homepage concept for Mt. Carmel side by side, with links to the live prototypes.

- Source of each concept: `../concepts/<key>/` (index.html, assets, concept.json, screens/*.png).
- Build: `node build.mjs` writes `dist/` (gallery page, copies of each prototype, screenshots as WebP, the before captures). A model that delivered nothing is listed from `missing.json` with the reason; `notes.json` holds the intro notes.
- Deploy (Vercel project `elf-mtcarmel`, team rolln, Git-disconnected, served at https://elf-mtcarmel.vercel.app/ and https://mtcarmel.elf.rolln.ai/), from this folder:
  `vercel build --prod && vercel deploy --prebuilt --prod`
- Every route sends `X-Robots-Tag: noindex, nofollow`, and every page has the robots meta tag.

This is a review page for choosing a direction, not the site. When the full build starts, move the gallery to its own project (`elf-mtcarmel-concepts`) first so the site can take over `elf-mtcarmel` and its demo host (Day 14 lesson).
