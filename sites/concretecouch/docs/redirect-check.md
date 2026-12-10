# Redirect check

Checked 2026-12-10 against https://elf-concretecouch.vercel.app. Source: `docs/url-map.csv`, which lists every URL in concretecouch.org's sitemaps (pages, Wix Events registration pages, store products and categories, blog posts, and member profiles) and the three PDFs its pages link to.

| Measure | Count |
| --- | --- |
| Old URLs checked | 694 |
| Kept: answer 200 at the same path | 29 |
| One 301 to a page that answers 200 | 623 |
| 410 Gone | 42 |
| 404 | 0 |
| Redirect chains | 0 |
| Redirects that land on the home page | 0 |
| Failures | 0 |
| Responses with `X-Robots-Tag: noindex` | 694 of 694 |

By kind: pages, 26 kept, 18 redirected, 9 gone. Event registration pages (`/event-details-registration/`), 0 kept, 605 redirected, 12 gone. Store products and categories, 0 kept, 0 redirected, 13 gone. Blog posts, 0 kept, 0 redirected, 3 gone. Member profiles, 0 kept, 0 redirected, 5 gone. PDFs, 3 kept, 0 redirected, 0 gone.

No redirect lands on the home page.

An event registration page goes to the page for its program, project, or festival, where upcoming dates are listed. A one-off event that is over and has no page to carry it answers 410, and so do the Wix template pages, the placeholder store, the three generic blog posts, and member profiles. The reason for each is in the notes column of the map.

Rerun: `node scripts/check-redirects.mjs https://elf-concretecouch.vercel.app`
