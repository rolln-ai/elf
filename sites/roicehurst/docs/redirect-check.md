# Redirect check

Checked 2026-12-09 against https://elf-roicehurst.vercel.app. Source: `docs/url-map.csv`, which lists every URL in rhhumanesociety.org's sitemaps (pages, posts, tags, categories, events, and event categories) and the short links its menus used.

| Measure | Count |
| --- | --- |
| Old URLs checked | 890 |
| Kept: answer 200 at the same path | 151 |
| One 301 to a page that answers 200 | 618 |
| 410 Gone | 121 |
| 404 | 0 |
| Redirect chains | 0 |
| Redirects that land on the home page | 1 |
| Failures | 0 |
| Responses with `X-Robots-Tag: noindex` | 890 of 890 |

By kind: pages and posts, 151 kept, 7 redirected, 6 gone. Tags (`/tag/`), 0 kept, 437 redirected, 96 gone. Blog categories (`/category/`), 0 kept, 13 redirected, 0 gone. Events (`/event/`), 0 kept, 136 redirected, 19 gone. Event categories, 0 kept, 13 redirected, 0 gone. Short links, 0 kept, 12 redirected, 0 gone.

The only home page landing is an old copy of the home page itself: `/home1/` (an earlier copy of the home page).

A tag goes to the page for its subject or to the post it was about. A tag that only named a past event, a place, or a sponsor answers 410, and so does a one-time past event. The reason for each is in the notes column of the map.

Rerun: `node scripts/check-redirects.mjs https://elf-roicehurst.vercel.app`
