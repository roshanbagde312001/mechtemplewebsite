# AIO Report (AI Optimization / AI readiness)

Updated 9 December 2026. AIO here means: can AI systems (assistants, AI search, agents) read, understand and correctly describe PrimpTech from its own sources? It complements `AEO_IMPLEMENTATION_REPORT.md` (answer-shaped content) and `GEO_IMPLEMENTATION_REPORT.md` (entity and citation readiness). Nothing here guarantees that any AI product mentions or cites PrimpTech.

## Readiness checklist

| Layer | Implementation | Verified |
| --- | --- | --- |
| Content in plain HTML | All 33 pages prerendered; AI crawlers that do not run JavaScript get the full text | Audit P27; Playwright no-JS test, 33/33 |
| Crawler access | Search and AI crawlers allowed; policy per crawler documented | `ROBOTS_CRAWLER_POLICY.md` |
| Machine-readable company facts | Organization JSON-LD on every page: legal-style name, alternate spellings, logo, description, address, email, founder (Person), areas served, `knowsAbout`, service catalog | Audit JSON-LD checks; `STRUCTURED_DATA_REPORT.md` |
| Machine-readable offer | One `Service` entity per service page (provider = the Organization `@id`), `Article` per guide, `FAQPage` matching visible FAQs | Audit |
| Plain-language site map for LLMs | `/llms.txt` (company facts, services, solutions, industries, projects, guides, page index) and `/llms-full.txt` (full text of every service and guide) | Audit S10, S11, S28; Playwright content-type test |
| One source of truth | Pages, schema, llms files and sitemap are generated from the same data (`content.ts`, `resources.ts`, `seo.ts`), so they cannot contradict each other | Audit S27 entity consistency, PASS |
| Clear definitions | Every service opens with "What is …?" and a direct answer; comparison tables in real `<table>` markup | AEO report |
| Source attribution | Guides cite primary sources where they state outside facts; publication and update dates visible and in schema | Audit Article checks |
| Freshness | Guide `updated` dates and sitemap `lastmod` reflect real content changes only (fallback tightened this phase) | `SITEMAP_VALIDATION_REPORT.md` |

## Decision: no extra AI-specific files

A separate `company.json`, `ai.txt` or "AI-only" pages were considered and **not created**. No major AI system documents support for them, and they would duplicate the Organization JSON-LD and `llms.txt`, creating a second copy that can drift out of date. The brief asks not to add AI-specific content that duplicates the site.

## How AI systems currently see PrimpTech (observed 9 December 2026)

A web search for "PrimpTech Nagpur" did **not** return primptech.com and suggested a different company. AI assistants that search the web (ChatGPT search, Copilot, Perplexity) rely on the same kind of indexes, so the main gap is **outside the website**: few or no third-party pages confirm the entity. See `COMPETITOR_SEO_ANALYSIS.md`.

## Actions that would change this

1. Bing Webmaster Tools + IndexNow (prepared this phase; `BING_WEBMASTER_SETUP.md`). Bing's index feeds Copilot and several other assistants.
2. Google Business Profile, LinkedIn company page and directory profiles with identical name, address and website. Add the profile URLs to `COMPANY.socials` (they become `sameAs` in the schema and appear in `llms.txt`).
3. Re-check monthly by asking ChatGPT, Perplexity, Copilot and Gemini "What is PrimpTech?" and "software development companies in Nagpur". Record the answers and cited URLs. This is a manual spot check, not a metric.
