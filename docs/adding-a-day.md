# Adding a day to the hub

Each day on the wall is one JSON file in `src/content/days/`, named `NN-slug.json` (for example `01-weecycle.json`). The build validates every file against the schema in `src/content.config.ts` and fails loudly if something is missing or malformed.

Only use facts from the nonprofit's own site, the rebuild's repo, and its `usage.json`. Do not write new copy about the organization.

## The three states

| `status`    | On the wall                                   | Day page |
| ----------- | --------------------------------------------- | -------- |
| `upcoming`  | Wrapped parcel, not clickable                 | none     |
| `building`  | Glowing parcel with sparks, links to its page | Name, org link, "before" screenshot, "still on the workbench" |
| `published` | Lid off, the new site peeking out             | Demo, repo, before/after slider, token tally, what changed |

Days with no file are `upcoming` automatically.

## Fields

```jsonc
{
  "day": 1,                          // 1–31, must be unique
  "slug": "weecycle",                // URL: /days/weecycle/
  "status": "published",
  "org": { "name": "WeeCycle", "url": "https://weecycle.org/" },
  "about": "Connecting wee ones to baby essentials.",   // quoted from their site
  "aboutSource": "https://weecycle.org/",
  "demoUrl": "https://…",            // the noindexed demo
  "repoUrl": "https://github.com/rolln-ai/…",
  "stack": ["Astro", "Decap CMS"],
  "changes": ["…"],                  // from the rebuild's README/HANDOFF, one line each
  "before": { "src": "./weecycle/before.png", "alt": "…", "caption": "weecycle.org homepage, captured Nov 30, 2026" },
  "after":  { "src": "./weecycle/after.png",  "alt": "…", "caption": "Rebuild preview, captured Dec 1, 2026" },
  "usageSource": "sites/weecycle/usage.json",          // or an https URL to a raw usage.json
  "publishedAt": "2026-12-01T18:00:00-07:00"
}
```

Screenshots go in `src/content/days/<slug>/`. Use the same viewport for before and after (1440×900 at 2x works well) so the slider lines up. Astro converts them to WebP at several sizes; commit the PNG.

## Steps for a build thread

1. While the build is in progress, set `"status": "building"` (WeeCycle already has this).
2. When the rebuild has passed both red teams and has a `usage.json`, fill in `demoUrl`, `repoUrl`, `stack`, `changes`, the `after` screenshot, and `publishedAt`, and set `"status": "published"`.
3. Run `pnpm days:sync <slug>`. It reads `usageSource` and writes a `usage` block into the day file. The hub never reads `usage.json` at build time; it reads this committed copy.
4. Run `pnpm build` (it also runs the CSP/JSON-LD guard) and check `/days/<slug>/` and its `/og/days/<slug>-<hash>.png` card in `dist/`.
5. Commit the day file and screenshots, deploy the hub (see `HANDOFF.md`), and run `pnpm check:links https://elf-day-hub.vercel.app`.

## WeeCycle (day one)

`src/content/days/01-weecycle.json` already exists with `status: "building"`, the org name and URL, its homepage headline as `about`, and a "before" screenshot of weecycle.org taken Nov 30, 2026. Its `usageSource` points at `sites/weecycle/usage.json`, which is where the WeeCycle thread will write it. If WeeCycle moves to its own repo, change `usageSource` to that file's raw GitHub URL.
