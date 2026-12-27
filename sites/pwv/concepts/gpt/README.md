# Crosscut

PWV’s photo of two volunteers pulling a crosscut saw across a fallen tree gave this page its shape. The two handles mark opposite ends of each decision, with the job on the left, the practical details in the middle, and a direct way to act on the right.

## Try it

Open [index.html](index.html) in a browser, signed out. No build, server, account, network access, or JavaScript is needed to view the page. The controls link to real destinations, so following them needs a connection. The prototype has no submission or payment handling.

- **Volunteer ranger.** Join and Put me on the list open PWV’s [request for membership information](https://pwv.org/contact-us/3-recruitmentvolunteering). The first row spells out the months and patrol commitment. How to join explains the notification list, interviews, and required training. Public workdays offer a shorter commitment with no experience required.
- **Find a trail.** The header and first screen open the [Trail Finder](https://pwv.org/trails/find-a-trail). [Member reports](https://pwv.org/trails/trail-conditions) are a separate link. Each of the seven areas farther down links directly to the matching PWV page.
- **Donate.** The only filled header button and both online giving links go to [Colorado Gives](https://www.coloradogives.org/organization/PoudreWildernessVolunteers). The bridge photo and restoration figures show work the organization does. PWV names training, tools, and supplies in its operating fund description but gives no cost per item. The mail option opens PWV’s PDF.

## Type, color, and layout

Big Shoulders Display Black 900 fits the full commitment from PWV’s Join page on one desktop line. Its tall, close-set capitals leave room for the decisions and both patrollers. Source Sans 3 shares the open humanist forms of PWV’s Trebuchet MS and keeps dates, place names, and long links easy to distinguish. Both are local Latin WOFF2 files with SIL Open Font Licenses in [assets](assets/). Body type runs from 18 to 20 px.

One 12-column grid sits inside a centered container up to 1,100 px wide. The opening rows use 3, 6, and 3 columns at desktop and 750 px. On phones the label and action share the top line, with the explanation beneath. The header keeps all three links and drops the separate wordmark below 581 px. The gold field continues from the headline through recruitment so the first scroll keeps the two patrollers beside their work. The next blocks pair an action with a photo, a packing list, a place directory, or evidence from 2025. The headline uses container width and viewport height. The short laptop crop favors the patrollers’ faces.

The following WCAG ratios use linearized sRGB relative luminance, rounded to two decimals. Focus outlines, dividers, and arrows use the same high-contrast pairs as the text.

| Role | Colors | Ratio |
| --- | --- | ---: |
| Forest display, links, and focus on badge gold, also reversed on workdays | #174314 / #D4BC4E | 6.00:1 |
| Ink copy on gold | #252525 / #D4BC4E | 8.10:1 |
| Forest actions on cream, also reversed in the footer | #174314 / #F6EFDC | 9.89:1 |
| Ink copy on cream | #252525 / #F6EFDC | 13.36:1 |
| White text on forest buttons | #FFFFFF / #174314 | 11.36:1 |
| White text on ink hover | #FFFFFF / #252525 | 15.33:1 |

## Motion and photography

The first saw stays still. At Public workdays, the gold saw moves one short stroke in each direction as the reader scrolls past the two people clearing a tree. Only the tool moves. The view timeline and link hover movement require a motion preference that permits them. Reduced motion and browsers without view timelines get a complete, stationary saw. The inline SVG uses repeating pairs of teeth and forked rakers. Its reference was [the river crew](../../docs/photos/crosscut-saw-by-river.jpg). The reference photo stays out of the prototype because a name is visible on a helmet.

From the [PWV inventory](../../docs/photos.md), the page uses the original badge and four WebP conversions at source dimensions.

| Original | Placement |
| --- | --- |
| brand/pwv-badge.png | Header and favicon |
| patrol-rock-wall-canyon.jpg | Two patrollers under the three choices |
| sawyers-big-log.jpg | Public workdays |
| wildflower-trail-hiker.jpg | Trails by area |
| bridge-little-beaver-finished.jpg | Donation and restoration |

## Extending the site

These are proposals for a future build. This concept implements the homepage only.

- **What We Do** would pair Trail Patrols with reporting and visitor questions, Mounted Patrols with hauling tools, Restoration with crew work, and Kids in Nature with a school or group request. Each program would have its own photo and action.
- **Get Involved** would put the patrol commitment beside the shorter workday option. **Join** would expand the three application steps with eligibility, gear, costs, and non-patrolling roles. **Public Workdays** would put duration, gear, and participation rules next to registration and company requests.
- **Trails** would keep the seven area links and add interest filters. **Trail Finder** would give the 63 descriptions readable HTML pages with the source PDFs alongside maps and regulations. **Trail Conditions** would show reports by trail, report dates, and the USFS Visitor Center number when reports are unavailable.
- **Events** would pair each date and location with registration and calendar download. **Donate** would explain operating costs, matching, online gifts, and mail instructions alongside work photos.
- **About Us and History** would lead with the Forest Service partnership and keep the Rawah account in the history text. **Contact** would route each topic to its own form. **Member login** would stay in the footer and lead to the existing private area.

## Sources and suggested edits

The [brief](../../docs/brief.md) and local copies of [Join](../../docs/crawl/body/gi9__join.md), [Public Workdays](../../docs/crawl/body/gi9__public-workdays.md), [Trails](../../docs/crawl/body/trails.md), [Donate](../../docs/crawl/body/gi9__donate.md), and the [2025 fact sheet](../../docs/crawl/body/news-and-information__news__649-pwv-2025-fact-sheet.md) supply the facts. Task descriptions condense these sources. No quotes or identifiable names accompany the photos.

Reconcile the membership counts of over 250 and over 300, verify the printed “650,00 acres,” and check the Endowment Fund link before including those items. Review “Trail Descriptons,” “princlples,” “aslo,” and “All Righs Reserved” in the source pages. This homepage omits the disputed figures and affected passages.

## Verification

From the repository root, use the pinned Node and pnpm versions. After committing changes, run the capture script in the foreground.

```sh
eval "$(fnm env)" && fnm use
pnpm install --frozen-lockfile
timeout 180 node sites/pwv/concepts/gpt/screens/shoot.mjs
```

The [script](screens/shoot.mjs) uses local Chrome through Playwright with external requests blocked. It checks 13 viewport settings, including 1440×900, 1440×1110, 1280×720, 1024×768, 768×900, 750×900, and 390×844. It checks overflow, task visibility, font loading, target sizes, desktop keyboard focus, saw movement, and reduced motion. The optional `--inspect` flag writes additional review JPEGs. The phone is emulated. The first phone capture uses 2× pixels. Both full pages use CSS pixels with reduced motion after scrolling through and decoding every photo. The desktop full page uses indexed PNG compression to keep the folder small.

[Desktop first screen](screens/desktop-first.png) · [Desktop full page](screens/desktop-full.png) · [Phone first screen](screens/mobile-first.png) · [Phone full page](screens/mobile-full.png)
