# Core Web Vitals Report

## How it was measured

Lab measurements with `scripts/cwv-lab.ts`, which drives the local Google Chrome through the DevTools protocol with a mobile profile similar to Lighthouse's: 412×823 viewport, 4× CPU slowdown, ~1.6 Mbps download and 150 ms latency, cache disabled, median of 3 runs. Raw data: `cwv-lab-production-before.json` and `cwv-lab-local-after.json`.

Phases 2–3: Lighthouse was not run (downloading it was not permitted then); phase 4 adds Lighthouse 12 results. **These are lab numbers, not field data.** Google ranks on field data (Chrome UX Report), which appears in Search Console once the site has enough traffic. **INP cannot be measured in the lab**; total blocking time (TBT) is shown as a proxy for main-thread responsiveness.

Thresholds (good): LCP ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200 ms.

## Phase 4 (9 December 2026): production, after phase 3 went live

**Lab, `scripts/cwv-lab.ts`** (same mobile profile, median of 3 runs, production). Raw data: `cwv-lab-production-2026-12-09.json`.

| Page | LCP | CLS | TBT | FCP | TTFB | Transferred |
| --- | --- | --- | --- | --- | --- | --- |
| Home `/` | 1.75 s (good)* | 0 | **1.52 s** | 1.75 s | 343 ms | 775 KB |
| `/services/website-development` | 1.46 s (good) | 0 | 0 | 1.36 s | 199 ms | 390 KB |
| `/contact` | 1.50 s (good) | 0.001 | 0 | 1.21 s | 57 ms | 404 KB |
| `/resources/ai-automation-for-small-businesses` | 1.34 s (good) | 0.002 | 0 | 1.21 s | 99 ms | 391 KB |

\* On the home page the LCP element is the preloader counter (`span.loader__count`), so LCP measures when the preloader appears, not the hero. That is how Chrome (and therefore field data) counts it.

**Lighthouse 12** (mobile preset, production, one run each; first time Lighthouse could be run):

| Page | Performance | Accessibility | Best practices | SEO | LCP | TBT | Speed Index |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home `/` | 65 | 95 | 100 | 100 | 2.5 s | 2.14 s | 4.7 s |
| `/services/website-development` | 97 | 96 | 100 | 100 | 2.4 s | 0 ms | 1.7 s |

The only accessibility failure in both was colour contrast, fixed in this phase (see `ACCESSIBILITY_REPORT.md`). Lighthouse on the **local build after the fix**: Accessibility, Best practices and SEO **100** on `/`, `/services/website-development` and `/contact`.

**Reading the results:** inner pages are fast (Lighthouse 97, no blocking time). The home page's score is held down entirely by main-thread work from the Three.js scene, particles and scroll animation (Lighthouse: 7.4 s main-thread work, 1.6 s script evaluation at 4× CPU slowdown). LCP and CLS are fine; **INP is the metric at risk on the home page** on mid-range phones. No field data (CrUX) is available for this site yet: Search Console's Core Web Vitals report will show it once there is enough Chrome traffic. Do not read the lab numbers as field results.

Not changed in this phase: the 3D experience is part of the brand and the brief requires preserving it. The options in "Recommended next steps" below reduce TBT without removing it.

## Phase 2 results (26 November 2026)

| Page | Before (production, 26 Nov) | After (local build) | Change |
| --- | --- | --- | --- |
| Home `/` | LCP 1.23 s · CLS 0.018 · TBT 1.37 s · 1,211 KB | LCP 0.79 s · CLS 0.018 · TBT 0.90 s · 922 KB | −289 KB on mobile, ~240 KB of it from the responsive WebP hero (local build before that change: 1,162 KB) |
| `/services/website-development` | LCP 1.20 s · **CLS 0.709** · TBT 0 | LCP 1.52 s · **CLS 0.001** · TBT 0 | Layout shift fixed |
| `/contact` | LCP 2.37 s · **CLS 0.690** · TBT 0 | LCP 2.40 s · **CLS 0.001** · TBT 0 | Layout shift fixed; LCP close to the limit |
| `/resources/custom-software-vs-off-the-shelf-software` | (new page) | LCP 2.16 s · CLS 0.004 · TBT 0 | |

Production TTFB was ~55 ms (Vercel edge) against ~3 ms locally, so small LCP differences between the columns are not meaningful; the CLS and byte changes are.

## Phase 3 (29 November 2026): fonts and photos

Same method, median of 3 runs. Raw data: `cwv-lab-production-2026-11-29.json` (production, which is phase 2) and `cwv-lab-local-2026-11-29.json` (local build with phase 3).

| Page | Production (phase 2) | Local build (phase 3) | Image bytes |
| --- | --- | --- | --- |
| Home `/` | LCP 1.61 s · CLS 0.018 · TBT 1.26 s · 985 KB | LCP 0.92 s · CLS 0 · TBT 0.88 s · 715 KB | 538 → 316 KB |
| `/contact` | LCP **2.64 s** (needs improvement) · CLS 0.001 · 456 KB | LCP 1.63 s · CLS 0.001 · 379 KB | 187 → 121 KB |
| `/services/website-development` | LCP 1.53 s · CLS 0.001 · 403 KB | LCP 1.33 s · CLS 0.001 · 365 KB | 132 → 106 KB |
| `/resources/custom-software-vs-off-the-shelf-software` | LCP 2.33 s · CLS 0.003 · 443 KB | LCP 1.59 s · CLS 0.003 · 379 KB | 171 → 120 KB |

Production TTFB was ~110–140 ms against ~3 ms locally, so part of the LCP difference is the server, not the changes. The byte reductions are directly caused by the changes. Verify with `npx tsx scripts/cwv-lab.ts https://www.primptech.com/contact` after deploying.

| Problem | Fix | Files |
| --- | --- | --- |
| Fonts came from `fonts.googleapis.com` + `fonts.gstatic.com`: a render-blocking third-party stylesheet and two extra connections before text could render | Self-hosted the same variable fonts (Latin and Latin Extended subsets, including ₹), `font-display: swap`, Latin files preloaded; 30-day cache header | `public/fonts/`, `src/index.css`, `index.html`, `vercel.json` |
| Photos served only as JPEG, at full size on phones | WebP copies of all 46 photos (30–65% smaller) plus 800 px versions of photos wider than 1000 px, served through `<picture>` with the JPEG as fallback; `sizes` set per layout | `scripts/generate-webp.py` (re-run after adding photos), `src/site/webp-manifest.ts` (generated), `<Img>` in `src/site/pages/media.tsx`, used in `Layout.tsx`, `ServicePages.tsx`, `CompanyPages.tsx`, `Site.tsx`; `picture { display: contents }` in `src/index.css` |
| Home hero WebP only at 1200 px | 800 / 1200 / 2400 px WebP set | `src/site/Site.tsx` |

Design is unchanged: same fonts and photos, same quality to the eye (WebP quality 78), same layout. Verified with side-by-side screenshots against production (mobile and desktop), and the 3D scene still renders.

## Phase 2 changes

| Problem | Fix | Files |
| --- | --- | --- |
| **CLS ~0.7 on all inner pages**: prerendered HTML painted before `pages.css`, which only arrived with the lazy JavaScript chunk, so the whole layout jumped | The build reads the bundle graph and links each page type's CSS in `<head>` (after the entry CSS, keeping the cascade order), plus `modulepreload` for its JavaScript chunks so hydration starts without a request waterfall | `vite.config.ts` (`writeBundle`, route loop) |
| Home hero: 2400 px / 300 KB JPEG on phones | 1200 px WebP (62 KB) via `srcset`/`sizes`, original JPEG kept for large screens; explicit `width`/`height` | `public/assets/hero/hero-circuit-1200.webp`, `src/site/Site.tsx` |
| Logos without dimensions | `width`/`height` on footer and loader logos (phase 1) | `src/site/chrome.tsx`, `src/site/Site.tsx` |
| Analytics weight | GA4 code is a separate chunk loaded only when a measurement ID is configured; nothing extra otherwise | `src/App.tsx`, `src/site/analytics.ts` |
| Caching | Hashed JS/CSS cached for a year (immutable); images, video and 3D models for a week | `vercel.json` (phase 1) |

## Preserved, not changed

- The Three.js scene, preloader, scroll effects and animations are unchanged. They are the main source of the home page's TBT (~0.9 s lab), which is the biggest INP risk. Visual checks confirmed WebGL still renders.
- The desktop 3D model (`protector_nemesis__the_fallen_seraph.glb`, ~19.5 MB) still loads after the page appears, only on large screens with a mouse. It does not affect LCP, but it is a large download.

## Recommended next steps (not done; trade-offs need your review)

1. **Compress the desktop 3D model** without simplifying it: `npx @gltf-transform/cli optimize in.glb out.glb --compress meshopt --texture-compress webp` (no `--simplify`), then compare visually. This can cut its size several times over.
2. ~~Contact page LCP: WebP page-hero photos~~ (done in phase 3).
3. ~~Self-host the two Google Fonts~~ (done in phase 3).
4. **Home TBT**: defer starting the particle and 3D loops until after first input or idle time; check INP in Search Console field data once available.
