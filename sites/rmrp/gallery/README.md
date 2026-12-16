# Day 16 concept gallery (Rocky Mountain Raptor Program)

A private, noindexed page that shows each model's homepage concept for the Rocky Mountain Raptor Program side by side, with links to the live prototypes.

- Source of each concept: `../concepts/<key>/` (index.html, assets, concept.json, screens/*.png).
- Build: `node build.mjs` writes `dist/` (gallery page, copies of each prototype, screenshots as WebP, the before captures). A model that delivered nothing is listed from `missing.json` with the reason; `notes.json` holds the intro notes.
- Deploy (Vercel project `elf-rmrp`, team rolln, Git-disconnected, served at https://rmrp.elf.rolln.ai/ and https://elf-rmrp.vercel.app/), from this folder:
  `vercel build --prod && vercel deploy --prebuilt --prod`
- Every route sends `X-Robots-Tag: noindex, nofollow`, and every page has the robots meta tag.

This is a review page for choosing a direction, not the site. When the full site is built, move the gallery to its own project, `elf-rmrp-concepts`, before the site's first deploy, so the site can take over `elf-rmrp` and `rmrp.elf.rolln.ai` (Day 14 lesson).
