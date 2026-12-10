# Server and Hosting Configuration Report

Updated 9 December 2026. Measured with `curl` against https://www.primptech.com.

## Hosting

Production is **Vercel** (static files from `dist/`, configured by `vercel.json`), served from the Mumbai edge (`x-vercel-id: bom1::…`). There is no VPS, Nginx or Node process in production. `server.ts` (Express) is only used locally to test the production build (`npm run seo:test`, `npm run test:e2e`) and mirrors Vercel's behaviour: 404 page with status 404, 301 trailing-slash redirect, pre-compressed Brotli/gzip, the same cache rules.

## Measured production behaviour

| Item | Result | Status |
| --- | --- | --- |
| Protocol | HTTP/2 | OK |
| TLS / HSTS | `Strict-Transport-Security: max-age=63072000` (2 years) | OK |
| TTFB (home, from India) | 88 ms (one curl sample; cached at the edge, `x-vercel-cache: HIT`) | OK |
| Compression | Brotli on HTML, JS, CSS, XML, GLB models | OK |
| Hashed JS/CSS | `public, max-age=31536000, immutable` | OK |
| HTML | `public, max-age=0, must-revalidate` (always revalidated; new deploys appear immediately) | OK |
| Images, models, OG images | `max-age=604800, stale-while-revalidate=86400` (filenames are not hashed, so not immutable) | OK |
| Fonts | `max-age=2592000` | OK |
| robots.txt, sitemap.xml, llms.txt | 200, `text/plain` / `application/xml`, `max-age=3600, must-revalidate` | OK |
| GLB models | `model/gltf-binary` | OK |
| Unknown URL | **404** `text/html` (prerendered 404 page, `noindex`) | OK, no soft 404 |
| Query strings (`/?utm_source=x`) | 200, canonical stays the clean URL | OK |
| Trailing slash `/services/` | 308 → `/services` (one hop) | OK |
| `https://primptech.com/` | 308 → `https://www.primptech.com/` (one hop) | OK |
| `http://www.primptech.com/` | 308 → `https://www.primptech.com/` (one hop) | OK |
| `http://primptech.com/` | 308 → `https://primptech.com/` → 308 → `https://www.primptech.com/` | **2-hop chain (WARNING)** |
| Security headers | `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`, `Permissions-Policy: camera=(), microphone=(), geolocation=()` | OK |
| Content-Security-Policy | Not set | Recommended, see below |
| `/assets/aistudio/*` (legacy files) | `X-Robots-Tag: noindex, noimageindex` | OK until deleted |

## The http://primptech.com 2-hop redirect

Vercel upgrades HTTP to HTTPS on the same host before applying the domain redirect, so the bare-domain HTTP URL takes two hops. Impact is small: Google follows up to 10 hops, every canonical, sitemap and internal link already uses `https://www.`, and only old external links to `http://primptech.com` hit it. It cannot be fixed in `vercel.json` (the HTTPS upgrade happens first). Options, in Vercel → Project → Settings → Domains: keep as is (recommended), or check that `primptech.com` is set to "Redirect to www.primptech.com" with **308**, which it already is.

## Recommended next (not done; needs testing on a preview deployment)

A Content-Security-Policy, first as `Content-Security-Policy-Report-Only` on a Vercel preview so nothing breaks:

```
default-src 'self'; script-src 'self' https://www.googletagmanager.com; connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com; img-src 'self' data: https://*.google-analytics.com https://www.googletagmanager.com; style-src 'self' 'unsafe-inline'; font-src 'self'; frame-src https://www.google.com https://maps.google.com; media-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self' mailto:; frame-ancestors 'self'
```

`style-src 'unsafe-inline'` is needed for React `style` attributes. Check the browser console on every page type, the home page 3D scene and the Maps embed before switching to enforcing mode. Not applied in this phase because it can only be tested on Vercel, and a wrong policy would break the live site.

## Changes this phase

- `public/182495c502fd92823f5da2694a995450.txt`: IndexNow key file (public by design; proves ownership to IndexNow). Served at the site root after the next deploy.
- No change to `vercel.json`, DNS or Vercel settings.
