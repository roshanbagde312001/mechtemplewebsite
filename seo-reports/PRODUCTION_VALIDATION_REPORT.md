# Production Validation Report

Production: https://www.primptech.com (Vercel). Validated 9 December 2026, **before** phase 4 is deployed (production = `main` at `7b58faa`).

## Current production (phases 1–3)

| Area | Method | Result |
| --- | --- | --- |
| Full SEO audit, 33 pages | `npm run seo:audit:live` | 983 PASS, 0 FAIL, 1 WARNING (http://primptech.com 2-hop redirect) |
| Redirects | curl | apex → www, HTTP → HTTPS, trailing slash → none: all single 308 except the bare-domain HTTP case |
| 404 | curl | `/does-not-exist` → 404 `text/html` |
| robots.txt / sitemap.xml / llms.txt / llms-full.txt | curl | 200, correct content types |
| Sitemap | XML parse | Valid, 33 URLs, all 200 with self-canonicals |
| Headers | curl | HTTP/2, HSTS 2 years, Brotli, immutable hashed assets, HTML revalidated, security headers present |
| Lab Core Web Vitals | `scripts/cwv-lab.ts`, 4 pages | LCP 1.34–1.75 s, CLS ≤ 0.002; home TBT 1.52 s |
| Lighthouse | 2 pages | Home 65/95/100/100, service page 97/96/100/100 (Perf/A11y/BP/SEO) |
| Google verification | HTML | `google-site-verification` meta tag present |
| Brand discoverability | Web search "PrimpTech Nagpur" | primptech.com **not** returned (see `KEYWORD_RESEARCH.md`) |

Not verifiable from here: Search Console indexing status, sitemap processing, field Core Web Vitals (CrUX), rich result eligibility, rankings, Bing index status.

## After deploying phase 4: verification steps

Run these once `seo-phase-4` is merged and Vercel shows the deployment as Ready:

```
npm run seo:audit:live                                      # expect 33 pages, 0 FAIL (the 1 redirect WARNING remains)
E2E_BASE_URL=https://www.primptech.com npx playwright test  # expect all to pass except the trailing-slash test (Vercel answers 308, server.ts 301)
curl -s https://www.primptech.com/182495c502fd92823f5da2694a995450.txt   # expect the key, as plain text
npm run indexnow -- --all                                   # dry run: confirms the key file and every URL are live
```

Then, with your go-ahead:
1. `npm run indexnow -- --submit --all` once, for the first IndexNow submission.
2. Bing Webmaster Tools: import from Search Console, submit the sitemap (`BING_WEBMASTER_SETUP.md`).
3. Search Console: URL Inspection → Request indexing for `/privacy` (text changed). Other pages changed only in styling; no request needed.

Record the results in this file under a dated heading.
