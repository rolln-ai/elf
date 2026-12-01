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
  "people": {                        // lead with people (docs/science-led-design.md, rule 1)
    "src": "./weecycle/people/lead.webp",              // the org's own photo, in src/content/days/<slug>/people/
    "alt": "A smiling baby held by a parent at a WeeCycle event",   // reuse the org's own alt text
    "credit": "Photo: WeeCycle"
  },
  "demoUrl": "https://<slug>.elf.rolln.ai/",   // the noindexed demo on its clean host
  "repoUrl": "https://github.com/rolln-ai/elf/tree/<branch>/sites/<slug>",   // branch tree until merged, so it never 404s
  "stack": ["Astro", "Decap CMS"],
  "changes": ["…"],                  // from the rebuild's README/HANDOFF, one line each
  "alts": {                          // optional alt text: first screens (before/after) and whole pages (beforeFull/afterFull); a string, or { "desktop", "mobile" }
    "before": "The weecycle.org homepage before the rebuild: …",
    "after": "The rebuilt WeeCycle homepage: …"
  },
  "usageSource": "sites/weecycle/usage.json",          // or an https URL to a raw usage.json
  "publishedAt": "2026-12-01T18:00:00-07:00"
}
```

## Screenshots come from the capture script

Screenshots don't go in the day file. Capture them with the script, which writes eight WebP files and a manifest to `src/content/days/<slug>/captures/` (the full spec is in "Before-and-after captures" in `BUILD_STANDARD.md`):

```sh
pnpm capture <slug> before https://<org-live-site>/       # day one, before the live site can drift
pnpm capture <slug> after  https://<slug>.elf.rolln.ai/   # only after both reviews close
pnpm capture <slug> compare                              # handoff image → handoff/<slug>-before-after.png
```

When a day has a `repoUrl`, its page shows the open-source note (`src/components/OpenSourceNote.astro`): the GitHub link, the demo, an offer to help at haydn@rolln.ai, and the series link.

Files are named `<phase>-<device>-<frame>.webp`, for example `before-mobile-full.webp`. The hub finds them by name (`src/lib/captures.ts`). Until the after set exists, the day page shows the before with a "still on the workbench" tag. Once it exists, the slider and the before/after share card turn on, even before the day is `published`.

## Steps for a build thread

1. On day one, run `pnpm capture <slug> before <live-url>` and commit the captures right away. Then create the day file with `"status": "building"`.
2. When the rebuild has passed both red teams and has a `usage.json`, run `pnpm capture <slug> after <final-preview-url>`, fill in `demoUrl`, `repoUrl`, `stack`, `changes`, `alts.after`, and `publishedAt`, and set `"status": "published"`.
3. Run `pnpm days:sync <slug>`. It reads `usageSource` and writes a `usage` block into the day file. The hub never reads `usage.json` at build time; it reads this committed copy.
4. Run `pnpm build` (it also runs the CSP/JSON-LD guard) and check `/days/<slug>/` (slider on desktop and phone, the whole-page view) and its `/og/days/<slug>-<hash>.png` card in `dist/`.
5. Commit the day file and captures, deploy the hub (see `HANDOFF.md`), and run `pnpm check:links https://elf-day-hub.vercel.app`.

## WeeCycle (day one)

`src/content/days/01-weecycle.json` already exists with `status: "building"`, the org name and URL, its homepage headline as `about`, and an `alts.before` description. Its before set (four WebP captures) was captured from weecycle.org on Nov 30, 2026, about 7:45 pm Denver time, and lives in `src/content/days/weecycle/captures/`. Its after set is captured from https://weecycle.elf.rolln.ai/, and `pnpm capture weecycle compare` makes its handoff-email image. Its `usageSource` points at `sites/weecycle/usage.json`, which is where the WeeCycle thread will write it. If WeeCycle moves to its own repo, change `usageSource` to that file's raw GitHub URL.
