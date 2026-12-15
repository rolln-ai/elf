# Day 15 concept gallery (La Puente)

A private, noindexed page that shows each model's homepage concept for La Puente side by side, with links to the live prototypes.

- Source of each concept: `../concepts/<key>/` (index.html, assets, concept.json, screens/*.png).
- Build: `node build.mjs` writes `dist/` (gallery page, copies of each prototype, screenshots as WebP, the before captures). A model that delivered nothing is listed from `missing.json` with the reason; `notes.json` holds the intro notes.
- Deploy (Vercel project `elf-lapuente-concepts`, team rolln, Git-disconnected, served at https://elf-lapuente-concepts.vercel.app/), from this folder:
  `vercel build --prod && vercel deploy --prebuilt --prod`
- Every route sends `X-Robots-Tag: noindex, nofollow`, and every page has the robots meta tag.

This is a review page for choosing a direction, not the site. Once Haydn picks a concept, the real site gets its own build under `sites/lapuente/`, so the gallery moved to its own project, `elf-lapuente-concepts`, on Dec 15, 2026, and the site took over `elf-lapuente` and `lapuente.elf.rolln.ai` (Day 14 lesson).
