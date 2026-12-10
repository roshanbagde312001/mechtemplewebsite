# Sitemap Validation Report

Updated 9 December 2026. Production URL: https://www.primptech.com/sitemap.xml

## Generation

`sitemap.xml` is written by the build (`sitemapXml()` in `vite.config.ts`) from the route registry `ROUTES` in `src/site/seo.ts`, the same list that is prerendered. A page cannot exist without being in the sitemap or vice versa, unless it is deliberately `noindex`.

Included: every route for which `isIndexable()` is true (home, services hub and 13 service pages, solutions, industries, work, process, about, careers, contact, resources hub and 8 guides, privacy, terms).
Excluded by construction: the 404 page, `noindex` routes, redirects (they live in `vercel.json`, never in `ROUTES`), `/api/`, development URLs, query strings and fragments.

The build **fails** instead of writing a sitemap if: the origin is not `https://www.`, a path is not lowercase/hyphenated/without trailing slash, a path is duplicated, a `lastmod` is malformed, or there are more than 50,000 URLs (then a sitemap index is required).

## lastmod policy

| Page type | lastmod source |
| --- | --- |
| Guides (`/resources/...`) and the resources hub | The article's own `updated` date in `src/site/resources.ts`, changed by hand only when the text changes |
| All other pages | Date of the last git commit that changed page text or page code (`src/site`, **excluding stylesheets and the image manifest**) |

Changed this phase: the fallback previously counted any commit under `src`, `public` or `index.html`, so a CSS, image or font change marked every page as modified. Dates are never the build date unless git is unavailable.

`changefreq` and `priority` are kept for other consumers; Google ignores both.

## Validation results

| Check | Local build | Production |
| --- | --- | --- |
| Well-formed XML (`xml.dom.minidom` parse) | — | PASS, 33 `<loc>` |
| Served as `application/xml`, HTTP 200, `Cache-Control: max-age=3600, must-revalidate` | Playwright PASS | curl PASS |
| Listed in robots.txt as `Sitemap: https://www.primptech.com/sitemap.xml` | Audit S2 PASS | Audit S2 PASS |
| Every URL absolute, https, www, no trailing slash | Audit PASS | Audit PASS |
| Every URL returns 200 directly (no redirect) | Audit PASS | Audit PASS (33/33) |
| Every URL's canonical equals the sitemap URL | Audit PASS | Audit PASS |
| No sitemap URL is `noindex` | Audit PASS | Audit PASS |
| Every crawlable page is in the sitemap; no orphans | Audit PASS | Audit PASS |
| Every sitemap URL has meaningful content (H1 + >400 chars of main text, no JavaScript) | Playwright 33/33 PASS | — |

Commands: `npm run seo:test`, `npm run seo:audit:live`, `npm run test:e2e`.

## Submission status

| Engine | Status |
| --- | --- |
| Google Search Console | Verification meta tag is live (`google-site-verification`). Whether the sitemap has been submitted, and its processing status, can only be seen in Search Console: **not verified from here**. Steps in `GOOGLE_SEARCH_CONSOLE_SETUP.md`. |
| Bing Webmaster Tools | Not set up yet. Steps in `BING_WEBMASTER_SETUP.md` (fastest route: import from Search Console). |
