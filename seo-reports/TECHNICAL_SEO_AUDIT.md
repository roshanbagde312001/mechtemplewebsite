# Technical SEO Audit and Issue Register

Audit date: 9 December 2026. Scope: repository (branch `seo-phase-4`, from `main` at `7b58faa`) and production https://www.primptech.com.

## Starting point (verified, not assumed)

- **Repository = production.** `main` is deployed to Vercel on push. The live site serves the same 33 routes, titles and asset hashes as a build of `main`; the live audit at the start of this phase gave 33 pages, 983 PASS, 0 FAIL, 1 WARNING.
- Phases 1–3 (26 and 29 November) are live: prerendering, canonical www URLs, sitemap, robots, llms files, structured data, 8 guides, self-hosted fonts, WebP images.
- **Legacy branding:** none in visible text. The audit's S27 check fails the build on "Primptech" (visible), "Korvantage" or "Preemptech"; PASS. The brand is written **PrimpTech** (decided 26 November); "PRIMPTECH" and "Primptech" exist only as schema `alternateName`. "PrimpTech Pvt. Ltd." is **not** used anywhere, because the registered legal name has not been confirmed.
- Outdated deployment references: `server.ts` still contains an `/api/generate-video` endpoint from an earlier prototype. It is not deployed (Vercel serves only `dist/`) and is disallowed in robots.txt.

## Issue register

Severity: CRITICAL, HIGH, MEDIUM, LOW, INFO. Status: FIXED (in this branch, tested locally), OPEN (needs action), ACCEPTED (by design).

| # | Issue | Affected | Severity | Explanation | Fix | Status |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | Content invisible with JavaScript disabled | All pages (`[data-rv]`, hero); home preloader | MEDIUM | Reveal animations start at opacity 0; the preloader covers the home page until JS removes it. Crawlers still get the text, but no-JS visitors and some preview tools saw blank pages | `<noscript>` stylesheet in `index.html` | FIXED |
| T2 | Button text contrast 3.96:1 (< 4.5:1) | Every page (primary CTAs) | MEDIUM | WCAG 1.4.3 failure; Lighthouse accessibility 95–96 | `--accent-solid: #eb002e` (4.59:1) for button fills | FIXED |
| T3 | Low-contrast inactive service rows and logo tile | Home | LOW | WCAG 1.4.3 | 52% white rows; `--accent-solid` tile | FIXED |
| T4 | Sitemap `lastmod` fallback moved on any commit (CSS, images, fonts) | 25 non-article URLs | LOW | Over-frequent `lastmod` makes it less trustworthy to Google | Fallback limited to commits that change `src/site` excluding stylesheets and the image manifest | FIXED |
| T5 | Privacy policy said fonts load from Google Fonts | `/privacy` | LOW | Untrue since fonts were self-hosted on 29 November | Text corrected | FIXED |
| T6 | No browser-level regression tests (hydration, no-JS, forms, accessibility, mobile) | Project | MEDIUM | The HTTP audit cannot catch hydration errors, visual hiding or keyboard traps | Playwright + axe suite, 103 tests (`npm run test:e2e`, `npm test`) | FIXED |
| T7 | No IndexNow / Bing setup | Bing, Copilot | MEDIUM | Bing discovers changes slowly; Bing feeds several AI assistants | Key file + `scripts/indexnow.ts`; setup guide | FIXED in code; Bing account setup OPEN |
| T8 | `http://primptech.com` → 2-hop redirect | Bare-domain HTTP links | LOW | Vercel upgrades to HTTPS before the domain redirect | Not fixable in `vercel.json`; no internal links use it | ACCEPTED |
| T9 | Home page main-thread blocking 1.5–2.1 s (lab) | `/` | MEDIUM | Three.js scene, particles and scroll effects; INP risk on mid-range phones; Lighthouse Performance 65 | Options in `CORE_WEB_VITALS_REPORT.md` (defer loops until idle/input, compress 19.5 MB model) | OPEN (design trade-off) |
| T10 | No Content-Security-Policy | All | LOW | Defence in depth against injected scripts | Draft policy in `SERVER_CONFIGURATION_REPORT.md`; test as Report-Only on a preview deploy | OPEN |
| T11 | Brand not found for "PrimpTech Nagpur" in a web search | Off-site | HIGH | Few third-party sources confirm the entity | Google Business Profile, LinkedIn, Bing, genuine directory profiles | OPEN (business action) |
| T12 | No phone/WhatsApp, testimonials, case studies or prices | Conversion, E-E-A-T | MEDIUM | Trust and conversion gaps vs competitors | Needs real business information | OPEN (business input) |
| T13 | Contact form depends on the visitor's email app | `/contact` | MEDIUM | Lost enquiries when no mail client is configured; `generate_lead` counts prepared, not sent, emails | Form backend (Vercel function + email API) | OPEN |
| T14 | GA4 not configured | Measurement | MEDIUM | No visit or conversion data yet | Set `VITE_GA_MEASUREMENT_ID` in Vercel | OPEN (external) |
| T15 | `public/assets/aistudio/` legacy files publicly reachable | `/assets/aistudio/*` | LOW | Marked `noindex` by header; unused | Delete after confirming they are not needed | OPEN |
| T16 | Search Console sitemap/indexing status unknown | GSC | INFO | Only visible inside Search Console | Follow `GOOGLE_SEARCH_CONSOLE_SETUP.md` | OPEN (external) |

## Checks that pass (summary)

From `npm run seo:audit:live` and `npm run test:e2e`: one canonical host (https://www), HTTPS + HSTS, self-referencing canonicals, unique titles and descriptions, one H1, no accidental `noindex`, 33/33 sitemap URLs return 200 with matching canonicals, real 404s, no redirect loops, no broken internal links, valid JSON-LD with a consistent `@id` graph, FAQ markup matching visible text, Open Graph and Twitter on every page, image `alt` and dimensions, robots.txt and llms files valid, 0 orphan pages, max click depth 3. Full evidence per page: `production/SEO_VALIDATION_REPORT.md`.
