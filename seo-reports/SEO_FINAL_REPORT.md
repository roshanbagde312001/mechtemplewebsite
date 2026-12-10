# SEO Final Report: primptech.com

## Phase 4, 9 December 2026

Branch `seo-phase-4`, rollback tag `seo-rollback-2026-12-09`. Brief: the 25-phase "complete search optimization" prompt. Start state (verified): phases 1–3 live, production audit 33 pages / 0 FAIL.

Result (local build): `npm test` → type check PASS; SEO audit 33 pages, 980 PASS, 0 FAIL, 0 WARNING; Playwright 103 passed (plus 2 conversion tests passed on a test-ID build). Lighthouse accessibility/best practices/SEO 100 on the pages tested.

Changes: content visible without JavaScript; WCAG AA button and text contrast; sitemap `lastmod` tied to content commits only; privacy text corrected (self-hosted fonts); Playwright + axe E2E suite (`npm run test:e2e`, `npm test`); IndexNow key and script; audit outputs renamed to the brief's report names plus `INTERNAL_LINKING_AUDIT.csv`; 17 new reports. Details: `SEO_IMPLEMENTATION_REPORT.md`; overview and quality gates: `MASTER_SEO_AUDIT.md`.

Not done: deployment, Bing/GSC/GA4/Business Profile (accounts), CSP (needs a preview deploy), home-page TBT (design trade-off), new content (needs business input). See `REMAINING_ACTIONS.md`.

## Phase 3, 29 November 2026

Rollback point: git tag `seo-rollback-2026-11-29` (commit `65f5b68`, the phase-2 code that is live now).

### Starting point (verified, not assumed)

`npm run seo:audit:live` on 29 November: production already runs phase 2 (27 pages, 809 PASS, 0 FAIL, 1 WARNING). The warning is Vercel's two-hop `http://primptech.com` redirect (http → https → www), which can't be changed in the repository. The technical SEO work from phases 1–2 was therefore complete and live. This phase worked through the open items in `REMAINING_ACTIONS.md` that could be done in code without business input.

### Result

| Measure | Production (phase 2) | Local build (phase 3) |
| --- | --- | --- |
| Pages | 27 | 33 (+6 guides) |
| Automated checks | 809 PASS · 0 FAIL · 1 WARNING | 980 PASS · 0 FAIL · 0 WARNING |
| Orphan pages / broken internal links / pages deeper than 3 clicks | 0 / 0 / 0 | 0 / 0 / 0 |
| Lab LCP on `/contact` (mobile) | 2.64 s (needs improvement) | 1.63 s |
| Home page transfer (mobile, lab) | 985 KB | 715 KB |
| Third-party requests before first render | 2 (Google Fonts) | 0 |

### Changes

| What was wrong | What changed | Files | Benefit | How tested | Status |
| --- | --- | --- | --- | --- | --- |
| Only 2 of the 10 roadmap guides were published; informational queries around 5 clusters had no page | 6 new guides: AI automation for small businesses, SaaS application development explained, web application development process, business website checklist, AI integration in business applications, how to choose a software development company. Each starts with a direct answer and includes a comparison table or step list, FAQs, related services, and cited sources where it states outside facts | `src/site/resources.ts`, `public/og/resources-*.jpg` (6 share images) | Topical authority, AEO question coverage, GEO-citable content; routes, sitemap dates, Article/FAQPage schema, llms files and service-page links are all generated | Full audit on each page (titles 50–62 chars, descriptions ≤160, schema, links); visual check mobile + desktop | Tested locally |
| Guide paragraphs could only link internally (external URLs went through the client router) | `[text](https://…)` renders as a normal external link | `src/site/pages/ResourcePages.tsx` | Inline source citations | S29 external links PASS | Tested locally |
| SaaS guide keyword would collide with the SaaS service page | Guide targets "SaaS application development explained"; the service page keeps the commercial terms | `resources.ts`, `KEYWORD_TO_URL_MAPPING.csv` | No keyword cannibalisation | Mapping review | Implemented |
| Fonts loaded from Google: render-blocking third-party CSS and two extra connections | Self-hosted Archivo and Space Grotesk (same variable fonts, Latin + Latin Extended, including ₹), Latin files preloaded, cache header | `public/fonts/`, `src/index.css`, `index.html`, `vercel.json` | Faster first render; no visitor IPs sent to Google before consent | No `googleapis`/`gstatic` in build output; screenshots identical to production | Tested locally |
| Photos served only as full-size JPEG | WebP for all 46 photos (30–65% smaller) + 800 px versions, via `<picture>` with JPEG fallback | `scripts/generate-webp.py`, `src/site/webp-manifest.ts`, `src/site/pages/media.tsx` (`<Img>`), `Layout.tsx`, `ServicePages.tsx`, `CompanyPages.tsx`, `Site.tsx`, `src/index.css` | LCP and mobile data use (Core Web Vitals) | Lab: contact LCP 2.64 → 1.63 s, home −270 KB; no hydration errors; parallax still works | Tested locally |

### Commands run

| Command | Result |
| --- | --- |
| `npm install` | Not re-run: no dependencies added or changed |
| `npm run lint` | Pass |
| `npm run build` (inside `seo:test`) | Pass |
| `npm run seo:test` | 33 pages, 980 PASS, 0 FAIL, 0 WARNING |
| `npm run seo:audit:live` | 27 pages, 809 PASS, 0 FAIL, 1 WARNING (production = phase 2; phase 3 is not deployed) |
| `scripts/cwv-lab.ts` | Production vs local, 4 pages × 3 runs (`CORE_WEB_VITALS_REPORT.md`) |
| Headless Chrome (DevTools protocol, real time) | Production build and `npm run dev`: no console errors or hydration warnings on home, a service, contact, a new guide; reveal animations run; WebGL renders on home; mobile and desktop screenshots match production |

Note: screenshots taken with Chrome's `--virtual-time-budget` showed the inner-page headings as blank locally. That was an artifact of virtual time (the reveal observer never fired), not a site problem. Real-time checks show the headings revealing normally.

### Not done in this phase

- **Website development cost in India** guide: still needs PrimpTech's real price ranges.
- **Case studies**: still need approved project details.
- **3D model compression** (19.5 MB): needs a download tool and a visual sign-off, so it is left as a recommendation.
- Business details (LinkedIn, phone, hours, testimonials), Search Console, GA4 and Google Business Profile: external or business input, unchanged. See `REMAINING_ACTIONS.md`.

---

## Phase 2, 26 November 2026

Rollback point: git tag `seo-rollback-2026-11-26` (the deployed commit `3009e9e`).

### Result

| Measure | Production (deployed phase 1) | Local build (phase 2) |
| --- | --- | --- |
| Pages audited | 23 | 27 (+ SaaS service, guide hub, 2 guides) |
| Automated technical SEO checks | 690 PASS · 0 FAIL · 1 WARNING (`seo-reports/production/`) | 806 PASS · 0 FAIL · 0 WARNING (`seo-reports/SEO_AUDIT_REPORT.md`) |
| Score (applicable PASS/FAIL checks) | 100% | 100% |
| Lab CLS on inner pages (mobile) | 0.69–0.71 | 0.001–0.004 |
| Home page transfer (mobile) | 1,211 KB | 922 KB |

The 100% is technical compliance against the 30+ checks in `scripts/seo-audit.ts`, not a ranking or traffic prediction. 31 checks are NOT VERIFIED and excluded from the score: Google Rich Results eligibility (27, needs Google's tool) and the domain/HTTPS redirect checks (4, run only against production). The production warning is Vercel's 2-hop `http://primptech.com` redirect (http → https → www), which can't be changed from the repository.

## Status key

**Implemented** = in the code. **Tested locally** = passed `npm run seo:test` and browser checks on a local production build. **Verified in production** = passed `npm run seo:audit:live`. **External** = needs an account or setting outside the code. **Business input** = needs information only PrimpTech has.

## Changes in this phase

| What was wrong | What changed | Files | SEO / AEO / GEO benefit | How tested | Status |
| --- | --- | --- | --- | --- | --- |
| Brand spelled 3 ways | "PrimpTech" everywhere visible; "Primptech"/"PRIMPTECH" only as schema alternateName; legacy "Korvantage" README title and comment removed | `content.ts`, `seo.ts`, `index.html`, `site.webmanifest`, `metadata.json`, `server.ts`, `README.md`, `CompanyPages.tsx`, `materials.ts` | One consistent entity name for Google and AI systems | Audit S27 (fails on any legacy name or mismatch) PASS | Tested locally |
| Home title did not lead with the main commercial term | "PrimpTech \| Software Development, AI & Automation Company"; new description mentioning India and worldwide | `seo.ts` | Matches the "software development company" cluster | P3/P5 PASS | Tested locally |
| No SaaS page; SaaS terms in the web-app title | New `/services/saas-application-development` (scope, definition, FAQs, comparison table, share image); web-app title narrowed to CRM/ERP/portals | `content.ts`, `seo.ts`, `public/og/` | Dedicated URL for the SaaS cluster, no cannibalisation | Full audit on the page PASS | Tested locally |
| Titles lacked commercial-intent wording | "Website Development Company…", "AI Development Company…", "Business Process Automation & AI Workflow Services", "SaaS Application Development Company" | `content.ts` | Keyword-to-URL map in `KEYWORD_TO_URL_MAPPING.csv` | Unique titles 30–65 chars, P3/P4 PASS | Tested locally |
| Brief questions unanswered | New FAQs: why a business needs a website, website cost, AI implementation steps, what BPA is, AI vs automation, web-app timeline, SaaS MVP | `content.ts` | Answer-engine coverage | FAQ markup matches visible text (P19) | Tested locally |
| No comparison content | 6 comparison tables on service pages + 1 in a guide (semantic `<table>`) | `content.ts`, `ServicePages.tsx`, `pages.css` | Extractable "X vs Y" answers | Visual check desktop/mobile | Tested locally |
| Service pages did not link to industries or guides | "Where this service is often used" industry links; guides listed with solutions and work | `ServicePages.tsx` | Entity relationships and internal linking | Internal link report: 0 orphans, max depth ≤ 3 | Tested locally |
| No content hub | `/resources` hub and guide pages with table of contents, dates, FAQs, related services; 2 published guides; draft support | `resources.ts`, `pages/ResourcePages.tsx`, `pages/index.tsx`, `chrome.tsx` (footer "Guides"), `pages.css` | Topical authority, informational queries | Article schema checks (P19) PASS; no hydration errors | Tested locally |
| No market signals | `areaServed` (India + 5 markets) on Organization, ProfessionalService, ContactPoint, Services; `og:locale en_IN`; description says Nagpur, India | `content.ts` (MARKETS), `seo.ts`, `index.html` | Geographic relevance without fake country pages | Schema check PASS | Tested locally |
| No Article markup | Article with dates, author/publisher (Organization), image, about → Services; ItemList on the hub; `dateModified` on WebPage | `seo.ts` | Eligibility for article features; clear authorship | P19 PASS | Tested locally |
| Sitemap used one date for all URLs | Per-route `lastmod` (guides use their real updated date) | `vite.config.ts`, `seo.ts` | Accurate freshness signal | S6–S9 PASS | Tested locally |
| `llms.txt` only | `llms.txt` gains markets and guides; new `llms-full.txt` with full service, FAQ and guide text | `vite.config.ts` | AI-readable reference generated from the same data as the pages | S10, S11, S28 PASS | Tested locally |
| **CLS ~0.7 on inner pages** (regression from phase-1 prerendering) | Page-chunk CSS and modulepreloads written into each prerendered `<head>`, after the entry CSS | `vite.config.ts` | Core Web Vitals (CLS) | Lab CLS 0.001–0.004 (`cwv-lab-local-after.json`) | Tested locally |
| 300 KB hero image on phones | 1200 px WebP via `srcset` | `Site.tsx`, `public/assets/hero/hero-circuit-1200.webp` | LCP and data use on mobile | Lab home transfer −289 KB vs production | Tested locally |
| No analytics or conversion tracking | GA4 module, cookieless consent mode, page views + `generate_lead`, `cta_click`, `email_click`, `phone_click`, `whatsapp_click`, `map_click`; privacy policy text switches automatically | `analytics.ts`, `App.tsx`, `ContactPage.tsx`, `content.ts`, `seo.ts` | Measure organic enquiries | Build with test ID loads gtag; without ID loads nothing | Implemented; **External** (measurement ID) |
| Audit coverage | New checks: entity consistency (S27), `llms-full.txt` (S28), external links (S29), Article requirements; new `INTERNAL_LINKING_REPORT.md` (click depth, inbound links, anchors) | `scripts/seo-audit.ts` | Regression protection | Runs in `npm run seo:test` | Tested locally |
| No Core Web Vitals tooling | `scripts/cwv-lab.ts` (mobile throttling via local Chrome) | `scripts/cwv-lab.ts` | Repeatable performance checks | Used for this report | Tested locally |

Phase-1 work (www canonicals, prerendering, heading spacing, `vercel.json` redirects and headers, service definitions and FAQs, schema graph, 404, address and map) is **verified in production**: 690 PASS, 0 FAIL on 26 November.

## Commands run

| Command | Result |
| --- | --- |
| `npm install` | Not re-run; dependencies already installed and unchanged (no new dependencies added) |
| `npm run lint` (`tsc --noEmit`) | Pass |
| `npm run build` (via `seo:test`) | Pass |
| `npm run seo:test` | 27 pages, 806 PASS, 0 FAIL, 0 WARNING |
| `npm run seo:audit:live` | 23 pages, 690 PASS, 0 FAIL, 1 WARNING (production still runs phase 1 until you deploy) |
| Headless Chrome: production build | No hydration or app console errors on /, a service, SaaS, /resources, a guide, /contact; WebGL 3D active on home |
| Headless Chrome: dev server (`npm run dev`) | All tested routes render; only Vite hot-reload websocket messages |
| Crawler user agents against production | Googlebot, Bingbot, GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended: HTTP 200 with full HTML |
| Lighthouse | Not run (npm download not permitted); replaced by `scripts/cwv-lab.ts` |

## Reports

| File | Content |
| --- | --- |
| `SEO_INITIAL_AUDIT.md` | Findings with severity before each phase |
| `SEO_IMPLEMENTATION_PLAN.md` | Architecture, stages, editorial roadmap |
| `SEO_AUDIT_REPORT.md`, `SEO_VALIDATION_REPORT.md`, `PAGE_LEVEL_SEO_AUDIT.csv`, `INTERNAL_LINKING_REPORT.md` | Generated by the audit (local build) |
| `production/`, `baseline-production/` | Live audits: after phase 1, and the original baseline |
| `KEYWORD_TO_URL_MAPPING.csv` | Keyword clusters → one URL each (seed keywords; volumes not measured) |
| `AEO_IMPLEMENTATION_REPORT.md`, `GEO_IMPLEMENTATION_REPORT.md` | Answer and generative engine work, crawler policy |
| `CORE_WEB_VITALS_REPORT.md` | Lab measurements and performance changes |
| `STRUCTURED_DATA_REPORT.md` | Every schema entity and why others were not used |
| `GOOGLE_SEARCH_CONSOLE_SETUP.md` | Search Console, GA4, conversion and monitoring steps |
| `REMAINING_ACTIONS.md` | What needs deployment, external setup or business input |

## Separating technical SEO from rankings

Technical compliance is measured and complete for every page on the site. Rankings, traffic, AI citations and rich results depend on competition, links from other sites, brand mentions, content depth over time and Google's own systems; none of these can be verified or promised from this work. Track them in Search Console after deploying.
