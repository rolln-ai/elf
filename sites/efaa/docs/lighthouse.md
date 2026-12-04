# Mobile Lighthouse (Dec 3, 2026)

Lighthouse 12.8.2, mobile preset, headless Chrome, run against https://efaa.elf.rolln.ai/ after the final deploy (`elf-efaa-jzv0jydqv-rolln.vercel.app`). Raw reports: `lighthouse/*.json`.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | --- | --- | --- |
| [/](https://efaa.elf.rolln.ai/) | 100 | 100 | 100 | 69 | 1.9 s | 0 | 0 ms |
| [/get-help/food-bank/](https://efaa.elf.rolln.ai/get-help/food-bank/) | 100 | 100 | 100 | 69 | 1.5 s | 0 | 0 ms |
| [/donate/](https://efaa.elf.rolln.ai/donate/) | 100 | 100 | 100 | 69 | 1.2 s | 0 | 0 ms |
| [/get-help/](https://efaa.elf.rolln.ai/get-help/) | 100 | 100 | 100 | 69 | 1.6 s | 0 | 0 ms |
| [/es/](https://efaa.elf.rolln.ai/es/) | 100 | 100 | 100 | 69 | 1.8 s | 0 | 0 ms |

SEO is capped at 69 by one audit, `is-crawlable`, because every demo page is `noindex` on purpose (BUILD_STANDARD, "Noindex on demo sites"). Every other SEO audit passes; the food bank's "Learn More" link text was fixed before this run. With `PUBLIC_INDEXABLE=true` at cutover the noindex goes away.
