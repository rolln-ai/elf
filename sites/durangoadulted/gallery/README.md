# Day 14 concept gallery (Durango Adult Education Center)

A private, noindexed page that shows each model's homepage concept for the Durango Adult Education Center side by side, with links to the live prototypes.

- Source of each concept: `../concepts/<key>/` (index.html, assets, concept.json, screens/*.png).
- Build: `node build.mjs` writes `dist/` (gallery page, copies of each prototype, screenshots as WebP, the before captures). A model that delivered nothing is listed from `missing.json` with the reason.
- Deploy (Vercel project `elf-durangoadulted-concepts`, team rolln, Git-disconnected, served at https://elf-durangoadulted-concepts.vercel.app/), from this folder. Until Dec 14, 2026 the gallery was on `elf-durangoadulted`, which now serves the full site:
  `vercel build --prod && vercel deploy --prebuilt --prod`
- Every route sends `X-Robots-Tag: noindex, nofollow`, and every page has the robots meta tag.

This is a review page for choosing a direction, not the site. Once Haydn picks a concept, the real site gets its own build under `sites/durangoadulted/`.
