# Bing Webmaster Tools and IndexNow Setup

Updated 9 December 2026. **Status: prepared in code, not yet set up.** No Bing account access was available, so nothing has been submitted.

Why Bing matters: Bing's index powers Bing search, Microsoft Copilot, DuckDuckGo, Ecosia and Yahoo results, and is used by several AI assistants for web results.

## 1. Verify the site (5 minutes)

Fastest: **import from Google Search Console**.

1. Go to https://www.bing.com/webmasters and sign in (Microsoft, Google or Facebook account).
2. Choose **Import your sites from GSC**, allow access, select `https://www.primptech.com/` (or the domain property). Bing verifies it automatically and imports the sitemap.

If the site is not in Search Console yet, use manual verification instead:
- **DNS (preferred)**: add the CNAME record Bing shows at your domain registrar. Covers the whole domain and survives site changes.
- **Meta tag**: Bing gives `<meta name="msvalidate.01" content="…">`. Add it to `index.html` next to the Google verification tag, deploy, then click Verify.

## 2. Submit the sitemap

Sitemaps → Submit sitemap → `https://www.primptech.com/sitemap.xml`. Expect "Success" and 33 discovered URLs within a few days.

## 3. IndexNow (implemented this phase)

IndexNow lets the site tell Bing (and Yandex, Seznam, Naver) that a page changed, instead of waiting for a recrawl. **Google does not use IndexNow**; for Google, the sitemap in Search Console is the mechanism.

| Part | Location |
| --- | --- |
| Key file | `public/182495c502fd92823f5da2694a995450.txt` → served at `https://www.primptech.com/182495c502fd92823f5da2694a995450.txt` after the next deploy. The key is public by design; it proves the submitter controls the site |
| Script | `scripts/indexnow.ts` (`npm run indexnow -- …`) |

Usage, **after** a deploy is live:

```
npm run indexnow -- /resources/new-guide /services/website-development   # dry run: checks the key file and that each URL returns 200
npm run indexnow -- --submit /resources/new-guide                          # sends the notification
```

The script refuses to send if the key file is not live, a URL is not on www.primptech.com or does not return 200 directly. Responses: 200/202 accepted, 403 key not valid, 422 URL does not match the host.

Use it only for pages that actually changed or were added. Do not resubmit the whole sitemap on every deploy; `--all` exists for the first submission only. It was **not run** in this phase (the key file is not deployed yet, and submitting needs your go-ahead).

## 4. After setup: what to check

| Report | Look for |
| --- | --- |
| Site Explorer / URL Inspection | Each important URL "Indexed"; no "Discovered but not crawled" building up |
| Sitemaps | Status Success, 33 URLs |
| Search Performance | Brand query "PrimpTech" impressions (see `KEYWORD_RESEARCH.md`: the brand currently does not surface) |
| Recommendations / SEO reports | Should be clean; compare with `npm run seo:audit:live` |
| IndexNow | Submitted URLs and their status |
| Copilot / AI performance (where available) | Citations of primptech.com pages |

Do not spoof Bingbot or use URL submission to force indexing of unchanged pages.
