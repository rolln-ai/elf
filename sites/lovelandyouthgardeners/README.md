# Loveland Youth Gardeners (Elf Days, Day 7)

A volunteer-built rebuild of https://www.lovelandyouthgardeners.org/ in the "The Crew" design. Preview: https://lyg.elf.rolln.ai/ (noindexed). Handoff notes: [HANDOFF.md](HANDOFF.md).

```sh
fnm use            # Node 24
pnpm install
pnpm dev           # http://localhost:4321
pnpm build         # astro build, then scripts/copy-check.mjs
```

| Path | What it is |
| --- | --- |
| `src/content/pages/*.md` | LYG's pages, migrated from its site, at their old paths |
| `src/data/site.json` | Contact details, staff, donate, volunteer, and newsletter links, the Colorado Gives Day end date |
| `src/data/jobs.json` | The six farm jobs and their three paths each |
| `src/data/pages.ts` | Each page's opening, photo, sign-up boxes, and next steps |
| `src/data/nav.json` | Header links and the menu site map |
| `docs/` | Art direction, review, checks, URL map, captures, and LYG's crawled source text (`docs/crawl/`) |
| `concepts/` | The three concept pitches (A and B in `opus-1`, C in `opus-2`) |

Deploy (demo only, from this folder):

```sh
vercel build --prod --scope rolln
node scripts/finalize-output.mjs   # headers ahead of redirects, so 301s carry noindex
vercel deploy --prebuilt --prod --scope rolln
```
