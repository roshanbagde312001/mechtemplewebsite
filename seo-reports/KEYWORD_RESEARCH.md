# Keyword Research

Updated 9 December 2026. Mapping file: `KEYWORD_TO_URL_MAPPING.csv` (one primary keyword per URL).

## Data available, and what is missing

- **No search volumes, keyword difficulty or ranking positions are given anywhere in these reports.** No keyword tool (Google Keyword Planner, Ahrefs, Semrush) or Search Console query data was available. The CSV marks these columns `not measured`. Do not read the priority order as demand data.
- What was used: the brief's seed keywords, the questions customers ask (from the services' scope), and **SERP observations** from web searches run on 9 December 2026. The search tool returns US-located results rather than Google India, so the observations show which *kinds* of pages win each query, not exact positions.
- Next step for real data: after 4–8 weeks of Search Console data, export Performance → Queries and add impressions, clicks and average position to the CSV. Google Keyword Planner (free with a Google Ads account) gives India volume ranges.

## Keyword-to-URL architecture (no cannibalisation)

| Cluster (brief) | Primary keyword → page | Secondary keywords on the same page |
| --- | --- | --- |
| Software development | software development company → `/` | software development company in India / Nagpur |
| | software development services → `/services` | IT / software engineering services |
| | custom software development → `/services/custom-software-development` | business software solutions, enterprise software development |
| Website development | website development company → `/services/website-development` | business, custom and e-commerce website development |
| AI development | AI development company → `/services/artificial-intelligence-development` | AI development services, AI application development, AI integration |
| Automation | business process automation → `/services/intelligent-process-automation` | AI automation services, workflow automation, intelligent business automation |
| SaaS | SaaS development company → `/services/saas-application-development` | SaaS application / product development, MVP |
| Web applications | web application development → `/services/web-application-development` | custom web application development, CRM/ERP/portal development |
| Mobile | mobile app development → `/services/mobile-app-development` | Android, iOS, cross-platform app development |
| Supporting services | ML, data analytics, cloud, UI/UX, API integration, digital transformation → one service page each | see CSV |
| Informational | 8 guides, each targeting one question (e.g. "custom software vs off-the-shelf software", "AI automation for small business") | see CSV |

Rules applied:
- One primary keyword per URL. Guides target the **informational** form of a topic ("SaaS application development explained") and link to the service page that targets the **commercial** form ("SaaS development company"), so they do not compete.
- No country or city doorway pages. India-first wording ("in India", ₹ where relevant) sits on the existing pages, and international markets are declared in `areaServed`.
- Titles carry the primary keyword once, naturally; no keyword lists in copy.

## SERP observations (9 December 2026)

| Query | What ranks | Implication for PrimpTech |
| --- | --- | --- |
| software development company Nagpur | Mostly **directories and marketplaces** (IndiaMart, GoodFirms, Clutch, TechBehemoths, DesignRush), plus LinkedIn company pages and a few local firms' sites | For local commercial queries, a **genuine** listing on 2–3 of these directories and a LinkedIn company page are as important as the website itself. They also give consistent NAP (name, address, phone) data |
| AI development company India custom software | Dominated by **Clutch category pages** listing many firms with reviews | Directory profiles with real client reviews are how firms appear; reviews must be genuine |
| website development cost in India 2026 | **Informational guides** (Hostinger, agency blogs, dev.to posts) with price ranges by site type | High-intent query in the primary market. PrimpTech's planned cost guide needs **real price ranges from PrimpTech** to be credible (still pending, see REMAINING_ACTIONS #9) |
| PrimpTech Nagpur (brand) | **primptech.com did not appear**; the engine suggested a different company (PrimaThink) | Brand recognition is weak in at least this index. Priority: Google Business Profile, LinkedIn company page, consistent listings, and Bing Webmaster Tools (Bing powers several AI assistants). Check the brand query in Search Console → Performance once data exists |

## Opportunities (in order)

1. **Brand/entity**: make "PrimpTech" resolvable (Google Business Profile, LinkedIn, Bing Webmaster Tools, `sameAs` links). Cheapest and most certain win.
2. **Local commercial**: "software / website / app development company Nagpur" is winnable for a Nagpur firm; the home page and service pages already name Nagpur. Add genuine directory profiles.
3. **Cost and comparison questions** in India ("website development cost in India", "custom software cost"): needs PrimpTech's real price ranges.
4. **Case studies**: "CRM for coaching institute", "salon booking software", "smart city platform" style queries, once EduPilot, SalonSphere and CityTwin Nagpur have approved write-ups.
