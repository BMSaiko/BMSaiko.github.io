# Lighthouse

Mobile profile, measured with Lighthouse 12 on the public site on 2026-12-22. Scores are performance, accessibility, best practices and SEO.

| Page | Before launch fixes |
|---|---|
| `/` | 100, 100, 96, 100 |
| `/en/` | 99, 100, 96, 100 |
| `/projects/` | 95, 100, 96, 100 |
| `/projects/food-lister/` | 100, 100, 96, 100 |

The fixes removed a layout shift caused by the project filter and a missing favicon.

```sh
npx lighthouse@12 https://bmsaiko.github.io/ --view
```
