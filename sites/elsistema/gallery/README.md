# Day 17 concept gallery (El Sistema Colorado)

A private, noindexed page that shows each model's homepage concept for El Sistema Colorado side by side, with links to the live prototypes.

- Source of each concept: `../concepts/<key>/` (index.html, assets, concept.json, screens/*.png).
- Build: `node build.mjs` writes `dist/` (gallery page, copies of each prototype, screenshots as WebP, the before captures). A model that delivered nothing is listed from `missing.json` with the reason; `notes.json` holds the intro notes.
- Deploy (Vercel project `elf-elsistema-concepts`, team rolln, Git-disconnected, served at https://elf-elsistema-concepts.vercel.app/), from this folder:
  `vercel build --prod && vercel deploy --prebuilt --prod`
- Every route sends `X-Robots-Tag: noindex, nofollow`, and every page has the robots meta tag.

This is a review page for choosing a direction, not the site. It moved from `elf-elsistema` to its own project on Dec 17, 2026, when the full build started, so the site could take over `elf-elsistema` and https://elsistema.elf.rolln.ai/ (Day 14 lesson). Never deploy the site from this folder, and never deploy this folder to `elf-elsistema`.
