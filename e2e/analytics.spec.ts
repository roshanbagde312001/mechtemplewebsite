// Conversion tracking. Runs only on a build made with a GA4 ID:
//   VITE_GA_MEASUREMENT_ID=G-E2ETEST npx vite build && E2E_ANALYTICS=1 npx playwright test e2e/analytics.spec.ts
// Google's gtag.js is blocked, so nothing is sent; the test reads the events queued in window.dataLayer.
import { expect, test, type Page } from '@playwright/test';

test.skip(!process.env.E2E_ANALYTICS, 'needs a build with VITE_GA_MEASUREMENT_ID (see file header)');

const events = (page: Page) => page.evaluate(() =>
  (window.dataLayer ?? []).map((entry) => Array.from(entry as ArrayLike<unknown>)).filter((a) => a[0] === 'event').map((a) => ({ name: a[1] as string, params: a[2] as Record<string, string> })));

test.beforeEach(async ({ page }) => {
  await page.route(/googletagmanager\.com/, (route) => route.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
});

test('consent defaults to denied and page views are sent on every route change', async ({ page }) => {
  await page.goto('/about');
  await expect.poll(async () => (await events(page)).filter((e) => e.name === 'page_view').length).toBe(1);
  const consent = await page.evaluate(() => (window.dataLayer ?? []).map((e) => Array.from(e as ArrayLike<unknown>)).find((a) => a[0] === 'consent'));
  expect(consent?.[2]).toMatchObject({ analytics_storage: 'denied', ad_storage: 'denied' });
  await page.locator('nav[aria-label="Main"] a[href="/services"]').click();
  await expect.poll(async () => (await events(page)).filter((e) => e.name === 'page_view').map((e) => e.params.page_path)).toEqual(['/about', '/services']);
});

test('contact CTA, email clicks and a submitted enquiry are tracked; page views are not leads', async ({ page }) => {
  await page.goto('/services/website-development');
  await page.waitForTimeout(500);
  await page.locator('main a[href^="/contact"]').first().click();
  await expect(page).toHaveURL(/\/contact/);
  await page.locator('main a[href^="mailto:"]').first().evaluate((a) => a.addEventListener('click', (e) => e.preventDefault()));
  await page.locator('main a[href^="mailto:"]').first().click();
  await page.getByLabel('Your name').fill('E2E Test');
  await page.getByLabel('Email').fill('e2e@example.com');
  await page.getByLabel('How can we help?').fill('We need a new website for our business.');
  await page.getByRole('button', { name: 'Prepare email' }).click();
  await expect.poll(async () => (await events(page)).map((e) => e.name)).toEqual(expect.arrayContaining(['cta_click', 'email_click', 'generate_lead']));
  const leads = (await events(page)).filter((e) => e.name === 'generate_lead');
  expect(leads).toHaveLength(1);
  expect(leads[0].params.interest).toBeTruthy();
});
