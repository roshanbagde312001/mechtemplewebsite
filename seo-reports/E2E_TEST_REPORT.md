# End-to-End and Automated SEO Test Report

Updated 9 December 2026.

## Test suites

| Command | What it does | Result |
| --- | --- | --- |
| `npm run lint` | TypeScript type check (`tsc --noEmit`) | PASS |
| `npm run seo:test` | Builds the site, serves `dist/` with the production server, crawls every page over HTTP without JavaScript and runs ~30 checks per page plus site checks (`scripts/seo-audit.ts`). Exits 1 on any FAIL | **33 pages, 980 PASS, 0 FAIL, 0 WARNING** |
| `npm run seo:audit:live` | Same audit against https://www.primptech.com, plus domain/redirect checks | **33 pages, 983 PASS, 0 FAIL, 1 WARNING** (http://primptech.com 2-hop redirect, see `SERVER_CONFIGURATION_REPORT.md`) |
| `npm run test:e2e` | Playwright in real Chrome against the built site (new this phase) | **103 passed, 0 failed** (desktop + mobile projects) |
| `E2E_ANALYTICS=1 npx playwright test e2e/analytics.spec.ts` on a build with a test GA4 ID | Conversion events | **2 passed** |
| `npm test` | lint → seo:test → test:e2e | New script; runs all of the above |

The first Playwright run found **14 failures**: 13 colour-contrast violations (one cause: the solid button colour; then two more on the home page) and one test bug (the Menu button is hidden by design at ≥1100 px). All are fixed; see `ACCESSIBILITY_REPORT.md`.

## Test matrix

Routes come from the generated `sitemap.xml`, so a new page is tested automatically.

| Area | Test | Routes | File |
| --- | --- | --- | --- |
| Rendering | HTTP 200, exactly one H1, no hydration mismatch or uncaught error, title after hydration = prerendered title, canonical = route, not `noindex` | all 33 | `e2e/site.spec.ts` |
| No-JavaScript | H1 visible, >400 chars of main text, internal links in `<main>`, preloader hidden | all 33 | `e2e/site.spec.ts` |
| Client routing | Nav click changes URL, H1, title and canonical without a page reload; Back works | /about → /services | `e2e/site.spec.ts` |
| Status codes | Unknown URL → 404 HTML, `noindex`, link home; `/about/?ref=x` → 301 `/about?ref=x` | — | `e2e/site.spec.ts` |
| Crawler files | robots.txt, sitemap.xml, llms.txt, llms-full.txt → 200 with correct content type | — | `e2e/site.spec.ts` |
| Contact form | Empty submit → 3 errors with `aria-invalid`/`aria-describedby`; errors clear as fields are filled; `?interest=` preselects; valid submit → confirmation live region, no errors | /contact | `e2e/site.spec.ts` |
| Keyboard | First Tab = skip link → `#main`; menu dialog opens, focuses Close, closes | /services, /about | `e2e/site.spec.ts` |
| Motion | `prefers-reduced-motion` shows content immediately | /process | `e2e/site.spec.ts` |
| 3D | Home: WebGL stage canvas present, preloader leaves, hero H1 visible, no errors | / | `e2e/site.spec.ts` |
| Accessibility | axe WCAG 2.1 A/AA, no serious/critical | 13 templates | `e2e/quality.spec.ts` |
| Mobile | Pixel 7: no horizontal overflow, H1 and Menu visible; Contact reachable from the mobile menu | 13 templates | `e2e/quality.spec.ts` |
| Conversions | Consent default denied; `page_view` on load and on client navigation; `cta_click`, `email_click`, exactly one `generate_lead` per submitted enquiry | /about, /services/website-development, /contact | `e2e/analytics.spec.ts` (opt-in) |

Checks covered by the SEO audit rather than Playwright (all PASS): missing/duplicate/over-long titles and descriptions, invalid canonicals, Open Graph and Twitter tags, heading hierarchy, accidental `noindex`, sitemap omissions/duplicates/redirects/404s, broken internal links, important external links, redirect chains and loops, MIME types, image `alt` and dimensions, XML validity, JSON-LD syntax and `@id` graph, FAQ markup matching visible text, entity consistency.

## Performance tests

Not part of `npm test` (they need the network and take minutes). Run manually: `npx tsx scripts/cwv-lab.ts <urls> --runs 3` and Lighthouse. Results in `CORE_WEB_VITALS_REPORT.md`.

## How to run

```
npm run build && npm run test:e2e      # E2E only (uses the installed Google Chrome)
npm test                               # type check + build + SEO audit + E2E
E2E_BASE_URL=https://www.primptech.com npx playwright test e2e/site.spec.ts   # against production (after deploy)
```

Note: the trailing-slash test expects 301 from `server.ts`; Vercel answers 308 for the same redirect, so expect that one test to differ when run against production.

Results are written to `seo-reports/e2e-results.json`; failure traces go to `test-results/` (git-ignored).
