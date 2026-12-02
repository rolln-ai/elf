# Lighthouse: Westside CARES preview, second direction

Run Wednesday, Dec 2, 2026, about 11:00 AM America/Denver, against https://elf-westsidecares-v2.vercel.app/ (deployment `elf-westsidecares-v2-e2jrcs7da-rolln.vercel.app`), Lighthouse 13.6.0 in headless Chrome. Mobile is Lighthouse's default (Moto G Power emulation, simulated slow 4G). Desktop uses `--preset=desktop`.

| Page | Mobile perf | Mobile LCP | Desktop perf | Desktop LCP | Accessibility | Best practices | SEO | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 99 | 1.9 s | 100 | 0.3 s | 100 | 100 | 69 | 0 |
| `/get-help/food/` | 100 | 1.0 s | 100 | 0.3 s | 100 | 100 | 69 | 0 |
| `/donate/financial/` | 100 | 1.0 s | 100 | 0.3 s | 100 | 100 | 69 | 0 |
| `/about/service-area-hours/` | 99 | 2.0 s | 100 | 0.4 s | 100 | 100 | 69 | 0 |

Total blocking time was 0 ms on every run. SEO is 69 on purpose: every page is `noindex` (robots meta and `X-Robots-Tag`), which Lighthouse counts against the page. At cutover (`PUBLIC_INDEXABLE=true`) that audit passes.

The first run of this direction, an hour earlier, measured layout shift on three pages: 0.106 on the desktop home page, and 0.053 (desktop) and 0.177 (mobile) on Food. Two causes, both fixed before this run:

- The live status sentence is shorter than the printed hours it replaces, so the line under it moved. The printed sentence now keeps its space (`.flip[data-static]` in `src/styles/global.css`), the address has its own line, and phones get the short form.
- The Food page moved today's pantry group to the top after first paint. It now marks today's group in place.

The first direction's numbers (draft PR #11, on https://westsidecares.elf.rolln.ai/) were 99 to 100 on the same pages.
