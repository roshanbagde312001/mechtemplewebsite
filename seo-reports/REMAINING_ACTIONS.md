# Remaining Actions

Updated 9 December 2026 (phase 4). Ordered by impact. "You" means someone at PrimpTech; none of these can be completed from the codebase alone.

## Do now (deployment and setup)

| # | Action | Type | Why |
| --- | --- | --- | --- |
| 1 | Review branch `seo-phase-4` (button red is slightly darker: `#eb002e`; compare on `npm run dev`), then merge into `main` and push to deploy | Requires your approval | Accessibility, no-JS and privacy-text fixes, tests, IndexNow key |
| 2 | After deploying: follow `PRODUCTION_VALIDATION_REPORT.md` → "After deploying phase 4" | Requires deploy | Confirms the deployed build and the IndexNow key |
| 3 | **Bing Webmaster Tools**: import from Search Console, submit sitemap, then `npm run indexnow -- --submit --all` once (`BING_WEBMASTER_SETUP.md`) | Requires external configuration | Bing feeds Copilot and other assistants; not set up yet |
| 4 | Search Console: domain property, sitemap, coverage review (`GOOGLE_SEARCH_CONSOLE_SETUP.md`) | Requires external configuration | Status cannot be seen from here |
| 5 | Create GA4 and set `VITE_GA_MEASUREMENT_ID` in Vercel; mark `generate_lead` as a key event (`ANALYTICS_AND_CONVERSION_REPORT.md`) | Requires external configuration | Enquiries cannot be measured until then; event code is tested |
| 6 | Create or claim a **Google Business Profile** with exactly the name PrimpTech, the website address and the office address | Requires external configuration | A web search for "PrimpTech Nagpur" did not return the site; strongest local and entity signal |

## Business information needed

| # | Item | Where it goes | Impact |
| --- | --- | --- | --- |
| 7 | Official **LinkedIn company page** and other social/directory profiles (Clutch, GoodFirms, Crunchbase, GitHub) | `COMPANY.socials` in `src/site/content.ts` (schema `sameAs`, footer, contact page, llms files) | Entity recognition by Google and AI systems; directories own the local commercial results |
| 8 | **Phone number** and **WhatsApp** | `COMPANY.phone` (+ a `wa.me` link) | Click-to-call/WhatsApp conversions (tracked automatically), local SEO |
| 9 | **Business hours** | `COMPANY.hours` | Contact page, Business Profile consistency |
| 10 | Real **price ranges** ("starting from") | Enables the "Website development cost in India" guide | High-intent query, answered today by competitors' ₹ ranges |
| 11 | **Approved case studies** (EduPilot, SalonSphere, CityTwin Nagpur) | New `/resources` category | Proof of expertise |
| 12 | **Genuine client reviews** (on Google/Clutch) and testimonials with permission | Off-site; About/service pages (no rating markup) | Trust; competitors show verified reviews |
| 13 | **Technologies used** per service | Service pages | Technology-matched searches |
| 14 | Registered **legal entity name** (e.g. "… Private Limited"), if any | `legalName` in schema, privacy/terms pages | The brief mentions "Pvt. Ltd."; not used until confirmed |
| 15 | Named **authors** for guides, if wanted | `resources.ts` | E-E-A-T |
| 16 | Exact **map pin** | `COMPANY.mapEmbed` | The current search resolves to "Prism Tower, 323" |

## Content and code (can be done next)

| # | Action | Notes |
| --- | --- | --- |
| 17 | **Home page main-thread work** (Lighthouse Performance 65; TBT 1.5–2.1 s lab): start particle/3D loops after first input or idle time; compress the 19.5 MB desktop model with meshopt/WebP | Keeps the 3D design; needs visual review. `CORE_WEB_VITALS_REPORT.md` |
| 18 | **Form backend** (Vercel function + email API) instead of `mailto:` | Enquiries arrive even without an email app; exact lead counts |
| 19 | **Content-Security-Policy**, first as Report-Only on a preview deployment | Draft in `SERVER_CONFIGURATION_REPORT.md` |
| 20 | Decide the **AI training-crawler** policy (GPTBot, ClaudeBot, Google-Extended, CCBot) | Currently allowed; ready-made block in `ROBOTS_CRAWLER_POLICY.md` |
| 21 | Delete `public/assets/aistudio/` if unused; remove the unused `/api/generate-video` code from `server.ts` | Leftovers from an earlier prototype |
| 22 | Optional: `"vercel-build": "npm run seo:test"` so a failing audit blocks the deploy | Playwright needs Chrome, so keep E2E local or add it to CI |
| 23 | Manual screen-reader pass (NVDA/VoiceOver) on home, one service page, contact | Automated checks find only part of real issues |
| 24 | After 4–8 weeks of Search Console data: add impressions/positions to `KEYWORD_TO_URL_MAPPING.csv`; review queries that land on the wrong page | Replaces seed keywords with real demand data |

## Not recommended

- Country or city landing pages (USA, UK, UAE…) or hreflang: one English site with no country-specific offers; pages that only swap the country name are thin duplicates.
- Separate AI-only files (`company.json`, `ai.txt`): duplicate the schema and `llms.txt` without documented support.
- Buying links, directory spam, AI-generated articles without review, rating markup without real reviews, or `LocalBusiness` claims beyond the real office.
