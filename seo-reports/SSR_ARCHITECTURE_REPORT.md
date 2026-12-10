# Rendering Architecture Report (SSR / SSG / prerendering)

Updated 9 December 2026. Verified on the local production build and on https://www.primptech.com.

## Decision: build-time static generation (SSG) plus hydration, no runtime SSR

| Option | Fit for this site | Verdict |
| --- | --- | --- |
| Runtime SSR (render on every request) | Content changes only when the code changes; no per-user pages; hosting is static Vercel | Not needed: adds a server, latency and failure modes for no SEO gain |
| **Build-time prerendering (SSG)** | All 33 public pages are known at build time from one route registry | **In use.** Every page ships as complete HTML from the CDN |
| Dynamic rendering for bots (user-agent switching) | — | Not used: it is cloaking-adjacent and Google no longer recommends it |
| New framework (Next.js, Astro…) | Would mean rewriting a working React + Three.js site | Not justified |

## How it works

1. **One route registry**: `ROUTES` in `src/site/seo.ts` lists every public page with its title, description, canonical, breadcrumbs, schema type, `lastmod` and index rule. Routing, prerendering, metadata, JSON-LD, `sitemap.xml`, `robots.txt`, `llms.txt` and `llms-full.txt` are all generated from it, so they cannot drift apart.
2. **Prerender at build** (`seoPages()` plugin in `vite.config.ts`): after `vite build`, each route is rendered with React's `prerenderToNodeStream` (`src/entry-server.tsx`), loaded through Vite's SSR loader from the same source as the browser bundle. The result is written to `dist/<route>/index.html` together with that route's `<head>` (title, description, canonical, robots, Open Graph, Twitter, JSON-LD) and `<link>` preloads for the page's own CSS/JS chunks.
3. **Build guards**: the build fails if a prerendered page has no `<h1>`, if a route renders the 404 page (soft 404), or if the sitemap would contain a duplicate, non-canonical or malformed URL.
4. **Hydration** (`src/main.tsx`): when `#root` already contains prerendered markup the browser calls `hydrateRoot`; the dev server (empty root) uses `createRoot`.
5. **Browser-only code**: `window`, `matchMedia`, `IntersectionObserver` and Three.js are only touched inside effects. Three.js (`stage` chunk, 672 KB) is loaded only on the home page, after first paint. Values that differ between server and browser (e.g. `?interest=` on /contact) are read after mount so the first client render matches the HTML.
6. **404**: `dist/404.html` is prerendered with `noindex` and no canonical; Vercel and `server.ts` serve it with HTTP 404 for unknown paths.
7. **No secrets**: the prerender reads only public content. The only build-time environment value is the optional public GA4 measurement ID.

## Verification (this phase)

| Check | Method | Result |
| --- | --- | --- |
| Title, description, canonical, robots, OG, Twitter, JSON-LD in the served HTML of all 33 pages | `npm run seo:audit:live` (raw HTTP, no JavaScript) | PASS, 0 FAIL |
| H1, main text and internal links present **with JavaScript disabled** | Playwright, `javaScriptEnabled: false`, all 33 routes | 33/33 PASS |
| Content **visible** (not just present) with JavaScript disabled | Same test: H1 visible, preloader hidden | Fixed this phase (below), now PASS |
| No hydration mismatch or uncaught error on any route | Playwright, console/pageerror watch, all 33 routes | 33/33 PASS |
| Title after hydration equals the prerendered title | Playwright, all 33 routes | 33/33 PASS |
| Client-side navigation updates URL, title and canonical without a reload; Back works | Playwright | PASS |
| Unknown URL → HTTP 404, `noindex` | Playwright (local) + live audit S12/S13 | PASS |

## Defect fixed this phase: invisible content without JavaScript

**Before:** scroll-reveal blocks (`[data-rv]`), headline words and the home hero start hidden (`opacity: 0` or translated out of their mask) and are revealed by JavaScript. The home page also shows a full-screen black preloader that JavaScript removes. With JavaScript off, the text was in the HTML (so crawlers were unaffected) but a visitor saw blank sections, and on the home page only the preloader.

**After:** a `<noscript><style>` block in `index.html` shows all reveal content and hides the preloader when scripts are disabled. Browsers with JavaScript never apply it, so the animations are unchanged. No user-agent detection is involved.

**Test:** `e2e/site.spec.ts` "shows its content without JavaScript": the H1 must be visible and the preloader hidden on all 33 routes.

## Limitations

- Pages are rebuilt only on deploy. That is correct for this site; a CMS or user-generated content would need incremental regeneration or SSR.
- Search engines render JavaScript too, but they no longer need to: everything they index is in the first response.
