# Accessibility Report

Updated 9 December 2026. Standard: WCAG 2.1 level A and AA.

## How it was tested

| Method | Scope | Result after this phase |
| --- | --- | --- |
| axe-core 4 (`@axe-core/playwright`), WCAG 2.0/2.1 A + AA rules, fails on any *serious* or *critical* violation | 13 pages, one of each template (`SAMPLE` in `e2e/routes.ts`) | **0 serious/critical** on all 13 |
| Lighthouse 12 accessibility | `/`, `/services/website-development`, `/contact` (local build) | **100** on all three (production before the fix: 95 and 96) |
| Keyboard tests (Playwright) | Skip link, menu dialog, contact form | PASS |
| Reduced-motion test (Playwright, `prefers-reduced-motion: reduce`) | `/process` | PASS: content shown immediately, animations off |
| JavaScript-disabled test (Playwright) | All 33 routes | PASS: content visible (fixed this phase) |
| Mobile layout (Playwright, Pixel 7) | 13 pages | PASS: no horizontal scrolling, H1 and Menu visible |

Automated tools find roughly a third to a half of real accessibility problems. A manual screen-reader pass (NVDA or VoiceOver) through the home page, one service page and the contact form is still recommended.

## Defects found and fixed

| # | Problem | WCAG | Fix | Files |
| --- | --- | --- | --- | --- |
| 1 | White text on the solid red buttons ("Contact us", "Prepare email", "Start a project"…): contrast **3.96:1**; normal-size text needs 4.5:1. On every page | 1.4.3 Contrast (AA) | Button fill `#ff0033` → `#eb002e` (**4.59:1**) through a new `--accent-solid` variable. The glow, links, progress bar and all other red accents keep `#ff0033` | `src/index.css` |
| 2 | Monogram tile in the home page's browser mock-up: same white-on-red issue | 1.4.3 | Same `--accent-solid` fill | `src/index.css` |
| 3 | Inactive rows of the home page's service list at 36% white: about 3:1 | 1.4.3 | 52% white (≈5:1); the active row is still pure white, so the highlight remains clear | `src/index.css` |
| 4 | With JavaScript disabled, reveal-animated text stayed transparent and the home page stayed covered by the preloader | 1.3.1 / robustness | `<noscript>` stylesheet shows the content and hides the preloader | `index.html` |

The colour change in #1 is slightly darker red on button fills only. Compare before deploying; to revert, set `--accent-solid: var(--accent)` (this reintroduces the contrast failure).

## Already in place (verified)

- One `<h1>` per page and logical H2/H3 order (SEO audit P8/P9 on all 33 pages).
- Skip link ("Skip to content") as the first focusable element, visible on focus, moves focus to `<main id="main">`.
- Visible focus ring (`:focus-visible` 2 px outline) on all interactive elements.
- The full-screen menu is a `role="dialog"` with `aria-modal`, is `inert` while closed, moves focus to its Close button when opened and closes on route change.
- Contact form: every control has a `<label for>`; required fields are marked; errors use `aria-invalid` and `aria-describedby` pointing at the message; the confirmation is a `role="status"` live region. Tested in `e2e/site.spec.ts`.
- Breadcrumbs: `<nav aria-label="Breadcrumb">` with `aria-current="page"`.
- Decorative canvases (3D stage, particles) are `aria-hidden`; photos have descriptive `alt` text from one map (`altFor` in `content.ts`); decorative images use `alt=""`.
- `prefers-reduced-motion` turns off reveal, hero and scroll animations and shows content immediately.
- `lang="en"` on `<html>`; the Maps iframe has a descriptive `title`.

## Not covered by automated tests

- Screen-reader announcement order in the home page's pinned and horizontally scrolling sections.
- Contrast of text placed over photos and video, which depends on the image behind it (axe reports these as "needs review", not as violations).
- The Google Maps iframe (third-party content; excluded from axe).
