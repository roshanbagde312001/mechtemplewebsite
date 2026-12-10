# Analytics and Conversion Measurement Report

Updated 9 December 2026.

## Status

| Component | Status |
| --- | --- |
| GA4 tracking code | **Built and tested, switched off.** It loads only when `VITE_GA_MEASUREMENT_ID` is set in Vercel. No ID is set, so production currently sends **nothing** to Google Analytics |
| Google Tag Manager | Not used. gtag.js directly is enough for the events below and avoids a second container to maintain |
| Google Search Console | Verification meta tag live. Property, sitemap and data access: see `GOOGLE_SEARCH_CONSOLE_SETUP.md` (status can only be confirmed in Search Console) |
| Conversion events | Implemented and verified in a browser this phase (below) |

## Events

Code: `src/site/analytics.ts` (loaded as a separate chunk only when an ID is configured), `src/App.tsx` (page views), `src/site/pages/ContactPage.tsx` (lead).

| Event | Fires when | Parameters | Conversion? |
| --- | --- | --- | --- |
| `page_view` | Every page load and every in-app navigation | `page_location`, `page_path`, `page_title` | No |
| `generate_lead` | Contact form passes validation and the email is prepared | `interest`, `timeline` | **Yes: mark as key event** |
| `cta_click` | Any link to `/contact` (service CTAs carry `?interest=`) | `link_text`, `link_url` | Secondary (micro-conversion) |
| `email_click` | Any `mailto:` link | `link_text` | Yes, if you treat direct email as an enquiry |
| `phone_click` | Any `tel:` link (none yet: no phone number on the site) | `link_text` | Yes, once a number is added |
| `whatsapp_click` | Any `wa.me` / WhatsApp link (none yet) | `link_text` | Yes, once added |
| `map_click` | Google Maps link | `link_text` | No |

Page views are never counted as conversions.

**Limitation:** the contact form has no server backend. It opens the visitor's email app with the enquiry filled in, so `generate_lead` means "enquiry prepared", not "email sent". A real form backend (`REMAINING_ACTIONS.md`) would make it an exact count.

## Verification (this phase)

The site was built with a dummy ID (`G-E2ETEST`), Google's script was blocked, and Playwright read the queued events (`e2e/analytics.spec.ts`):

| Check | Result |
| --- | --- |
| Consent defaults to `denied` for analytics and ads storage before any event | PASS |
| `page_view` sent on load and again on client-side navigation, with the right paths (`/about`, `/services`) | PASS |
| Service-page "contact" CTA → `cta_click`; email link → `email_click`; valid form → exactly one `generate_lead` with `interest` set | PASS |
| The normal build (no ID) contains no analytics code in the initial bundle | PASS (analytics chunk loaded only behind the ID check) |

Rebuilt without the dummy ID afterwards; it is not in `dist/`.

## Privacy and consent

- Consent mode defaults every storage type to `denied`, so GA4 runs **without cookies** and Google models aggregate numbers. No consent banner is shown because no cookies or personal identifiers are stored.
- If you want full (cookie-based) GA4 data, add a consent banner and call `grantAnalyticsConsent()` after opt-in. The privacy policy switches automatically: with an ID configured, `/privacy` describes the cookieless GA4 measurement; without one it says the site uses no analytics. Review the wording once it is live.
- No credentials or API keys are in the code. The GA4 measurement ID is public by design.

## Switching it on

1. Create a GA4 property and web data stream for `https://www.primptech.com`; copy the measurement ID (`G-…`).
2. Vercel → Project → Settings → Environment Variables: `VITE_GA_MEASUREMENT_ID = G-…` (Production), then redeploy.
3. Check that `/privacy` now describes cookieless Google Analytics (it switches automatically with the ID).
4. GA4 → Admin → Events: mark `generate_lead` (and optionally `email_click`, `phone_click`) as **key events**.
5. GA4 → Admin → Product links → link Search Console, so organic queries and landing pages appear in GA4 (Reports → Search Console).
6. Check GA4 → Reports → Realtime while clicking through the site.

## Reporting

| Question | Where |
| --- | --- |
| Which searches show the site, clicks, CTR, position | Search Console → Performance (by query and page) |
| Which organic landing pages lead to enquiries | GA4 → Reports → Engagement → Landing page, filtered to Session default channel group = Organic Search, with `generate_lead` as the key event |
| Enquiries by service | GA4 → Explore → `generate_lead` broken down by the `interest` parameter (register it as a custom dimension first) |
| AI search referrals | GA4 → Traffic acquisition, Session source containing `chatgpt.com`, `perplexity.ai`, `copilot.microsoft.com`, `gemini.google.com` |
