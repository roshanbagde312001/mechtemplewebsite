# SEO Implementation Report: Phase 4 (9 December 2026)

Branch `seo-phase-4` (from `main` at `7b58faa`). Rollback tag: `seo-rollback-2026-12-09`. Earlier phases: `SEO_FINAL_REPORT.md`.

Phases 1–3 had already implemented most of the brief (prerendering, metadata, canonicals, sitemap, robots, llms files, structured data, guides, performance). This phase verified that work in production, fixed the defects found, added browser-level testing, prepared Bing/IndexNow and produced the missing reports. No new pages were published.

## Changes

### 1. Content visible without JavaScript
- **Before:** reveal-animated content started at `opacity: 0`; the home page was covered by the preloader until JavaScript ran.
- **Problem:** blank pages for visitors and preview tools without JavaScript (crawlers unaffected: the text was in the HTML).
- **Now:** `<noscript><style>` in `index.html` shows content and hides the preloader only when scripts are off.
- **Files:** `index.html`
- **Tests:** Playwright no-JS test on all 33 routes (H1 visible, preloader hidden): PASS.
- **Limitations:** none known; JavaScript visitors are unaffected.

### 2. Colour contrast (WCAG AA)
- **Before:** button fill `#ff0033` with white text, 3.96:1; inactive home service rows at 36% white (about 3:1); logo tile white on `#ff0033`.
- **Now:** `--accent-solid: #eb002e` (4.59:1) for button fills and the logo tile; inactive rows at 52% white. All other red accents unchanged.
- **Files:** `src/index.css`
- **Tests:** axe on 13 templates: 0 serious/critical (before: 13 pages failing). Lighthouse accessibility 100 on 3 pages (production before: 95/96).
- **Limitations:** a slightly darker red on buttons; review visually before deploying.

### 3. Sitemap lastmod
- **Before:** non-article pages took the date of the last commit touching `src`, `public` or `index.html`.
- **Problem:** CSS, image or font commits marked every page as changed.
- **Now:** only commits changing `src/site`, excluding `*.css` and the image manifest. Articles keep their own `updated` date.
- **Files:** `vite.config.ts`
- **Tests:** `npm run seo:test` (sitemap checks PASS); XML parse PASS.

### 4. Privacy policy accuracy
- **Before:** said fonts load from Google Fonts. **Now:** says fonts are served from the site itself (true since 29 November).
- **Files:** `src/site/content.ts`

### 5. End-to-end test suite (new)
- **Before:** HTTP-level SEO audit only.
- **Now:** Playwright + axe-core with the installed Chrome. 103 tests: every sitemap route with and without JavaScript, hydration errors, client routing, 404 and redirects, crawler files, contact form, keyboard, reduced motion, 3D home, accessibility, mobile layout; plus opt-in conversion-event tests.
- **Files:** `playwright.config.ts`, `e2e/routes.ts`, `e2e/site.spec.ts`, `e2e/quality.spec.ts`, `e2e/analytics.spec.ts`, `package.json` (scripts `test:e2e`, `test`; dev dependencies `@playwright/test`, `@axe-core/playwright`), `.gitignore`
- **Tests:** 103 passed; analytics 2 passed on a test-ID build.

### 6. IndexNow (Bing, Yandex and other engines)
- **Now:** key file `public/182495c502fd92823f5da2694a995450.txt`; `scripts/indexnow.ts` (dry run by default, `--submit` to send; refuses non-200 URLs or a missing key file); `npm run indexnow`.
- **Tests:** type check PASS; key file present in `dist/`. **Not submitted**: needs the deploy and your go-ahead.

### 7. Audit outputs renamed to the brief's names, plus a link CSV
- `SEO_PAGE_INVENTORY.csv` → `PAGE_LEVEL_SEO_AUDIT.csv`; `INTERNAL_LINK_REPORT.md` → `INTERNAL_LINKING_REPORT.md`; new `INTERNAL_LINKING_AUDIT.csv` (per page: depth, inbound, outbound, orphan, anchors); guides now typed "Article" in the CSV; `SEO_KEYWORD_MAPPING.csv` → `KEYWORD_TO_URL_MAPPING.csv` (references updated).
- **Files:** `scripts/seo-audit.ts`, `src/site/resources.ts` (comment), `seo-reports/*`

### 8. Measurements and research
- Lab CWV on production, first Lighthouse runs, SERP observations, competitor landscape. See `CORE_WEB_VITALS_REPORT.md`, `KEYWORD_RESEARCH.md`, `COMPETITOR_SEO_ANALYSIS.md`.

## Commands run (all on 9 December 2026)

| Command | Result |
| --- | --- |
| `npm run seo:audit:live` (start) | 33 pages, 983 PASS, 0 FAIL, 1 WARNING |
| `npx playwright test` (first run) | 89 passed, 14 failed → fixed |
| `npm test` (lint + seo:test + test:e2e, final) | lint PASS; 33 pages, 980 PASS, 0 FAIL, 0 WARNING; 103 passed, 2 skipped (opt-in analytics) |
| `E2E_ANALYTICS=1 npx playwright test e2e/analytics.spec.ts` (test-ID build) | 2 passed |
| `npx tsx scripts/cwv-lab.ts` (production, 4 URLs × 3 runs) | All LCP ≤ 1.75 s, CLS ≤ 0.002 |
| `npx lighthouse@12` (production: 2 pages; local: 3 pages) | See `CORE_WEB_VITALS_REPORT.md` |

## Not done in this phase

- Deploying (merge `seo-phase-4` into `main` and push; your decision).
- Bing Webmaster Tools, Search Console actions, GA4 property, Google Business Profile: need your accounts.
- Content-Security-Policy: needs testing on a Vercel preview.
- Home page TBT reduction and 3D model compression: design trade-offs for your review.
- New content (cost guide, case studies): need real prices and approved project details.
