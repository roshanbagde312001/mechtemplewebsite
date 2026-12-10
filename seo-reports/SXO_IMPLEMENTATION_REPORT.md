# SXO Report (Search Experience Optimization)

Updated 9 December 2026. SXO = getting the click (search result) and then turning the visit into an enquiry (landing page, trust, contact).

## 1. Search result

| Element | Implementation | Verified |
| --- | --- | --- |
| Titles | Unique per page, keyword first, brand last; 40–65 characters across the 33 pages | Audit P3 (length) and P4 (unique) |
| Descriptions | Unique, 133–160 characters, says who it is for and what they get; no clickbait | Audit P5 (length) and uniqueness check |
| Breadcrumbs | Visible breadcrumb trail plus `BreadcrumbList` schema on every inner page (Google shows the path instead of the raw URL) | Audit, schema checks |
| Social previews | Per-page 1200×630 Open Graph image, title and description; Twitter `summary_large_image` | Audit P18 |
| Rich result eligibility | FAQ, Article and Breadcrumb markup matching visible content. Google shows FAQ rich results only for a few government and health sites, so FAQ markup helps understanding, not snippets | Not verifiable without Search Console |

## 2. Landing pages answer the seven questions

Each of the 13 service pages follows the same structure, so a visitor from search finds the answers in the same order:

| Visitor question | Where on the service page |
| --- | --- |
| What does PrimpTech offer? | H1 + intro, then "In short": a 2–3 sentence direct answer |
| Who is it for? | "Industries: where this service is often used" + "Solutions built with this service" |
| What problem does it solve? | Intro and "Scope: what this covers" |
| How is it delivered? | "How we deliver: from discovery to support" (and service-specific "Our approach" / "Anatomy" sections) |
| Which capabilities are involved? | Scope list and comparison table ("Compared") |
| Why PrimpTech? | Approach and process sections; the About and Process pages. **Gap:** no testimonials or case studies yet (none invented) |
| What next? | "Discuss this service" button in the hero (pre-fills the service on the contact form via `?interest=`), closing "Talk to us about …" band, FAQs |

Guides open with an "In short" answer, then a table of contents, and end with links to the related service and the contact page.

## 3. Navigation

| Element | State |
| --- | --- |
| Desktop header | Crawlable `<a href>` links to the main sections; active page marked |
| Menu (mobile and below 1100 px) | Full-screen dialog listing all pages and services; keyboard and focus handled; tested on Pixel 7 |
| Footer | Company, Services (all 13), Explore and Contact columns on every page |
| Breadcrumbs | Every inner page |
| Related links | Service pages → related services, solutions, industries, guides; guides → related services and guides |
| Internal-link health | 0 orphan pages, every page ≤ 3 clicks from home, every page linked from ≥ 3 other pages (`INTERNAL_LINKING_REPORT.md`) |

## 4. Conversion path

| Element | State |
| --- | --- |
| Primary CTA | Solid red "Contact us" / "Discuss this service" / "Start a project" on every page (hero, closing band, header) |
| Contact form | Name, email, message required; company, phone, service and timeline optional; inline accessible errors; confirmation message. **Opens the visitor's email app** (no backend), as stated next to the button |
| "What happens next" | Three steps shown beside the form, so the visitor knows what to expect |
| Direct email | `contact@primptech.com` on every page (footer, menu, contact page) |
| Phone / WhatsApp | **Not shown: no number provided.** Adding one is the cheapest conversion improvement for Indian SMEs (click-to-call and WhatsApp are tracked automatically once added) |
| Trust signals | Office address and map, founder on the About page, published process, honest content rules. **Missing:** reviews, client logos, case studies (need real ones) |
| No intrusive patterns | No pop-ups, no interstitials, no countdowns, no pre-ticked consent |

## Changes in this phase

| Change | Why | Files |
| --- | --- | --- |
| Button contrast raised to WCAG AA (fill `#eb002e`) | The main CTA text was below AA contrast (3.96:1), hurting readability for some visitors | `src/index.css` |
| Content visible without JavaScript | Visitors with scripts blocked saw blank sections and, on the home page, the preloader only | `index.html` |
| Privacy policy corrected: fonts are self-hosted, not loaded from Google Fonts | Stated something no longer true | `src/site/content.ts` |
| Conversion path tested end to end: CTA → pre-filled contact form → validation → confirmation, on desktop and mobile | Prove it works on every deploy | `e2e/site.spec.ts`, `e2e/quality.spec.ts` |
| Conversion events verified (`cta_click`, `email_click`, `generate_lead`) | Make enquiries measurable once GA4 is on | `e2e/analytics.spec.ts` |

## Recommended next (need business input)

1. Phone number and WhatsApp link (`COMPANY.phone`, plus a `wa.me` link).
2. A real form backend (e.g. a Vercel function sending email), so enquiries arrive even if the visitor has no email app set up, and `generate_lead` counts sent enquiries.
3. Two or three approved case studies and genuine testimonials.
4. "Starting from" prices or typical budget ranges per service.
