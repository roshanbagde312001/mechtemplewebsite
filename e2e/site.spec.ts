// Rendering, routing, status codes, forms and keyboard tests for every public route.
import { expect, test, type Page } from '@playwright/test';
import { FATAL_CONSOLE, ORIGIN, ROUTES } from './routes';

/** Collects uncaught errors and hydration warnings while a page loads. */
function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
  page.on('console', (message) => { if (message.type() === 'error' && FATAL_CONSOLE.test(message.text())) errors.push(`console: ${message.text()}`); });
  return errors;
}

const attr = (page: Page, selector: string, name: string) => page.locator(selector).first().getAttribute(name);

test.describe('every sitemap route, with JavaScript', () => {
  for (const route of ROUTES) {
    test(`${route} renders, hydrates and keeps its metadata`, async ({ page }) => {
      const errors = watchErrors(page);
      const response = await page.goto(route, { waitUntil: 'load' });
      expect(response?.status()).toBe(200);
      const prerenderedTitle = (await response!.text()).match(/<title>([^<]*)<\/title>/)?.[1];
      await page.waitForTimeout(800); // let hydration and effects finish
      expect(errors, errors.join('\n')).toEqual([]);
      expect(await page.locator('h1').count()).toBe(1);
      expect(await page.title()).toBe(prerenderedTitle?.replace(/&amp;/g, '&'));
      expect(await attr(page, 'link[rel="canonical"]', 'href')).toBe(ORIGIN + (route === '/' ? '/' : route));
      expect(await page.locator('meta[name="robots"][content*="noindex"]').count()).toBe(0);
    });
  }
});

test.describe('every sitemap route, without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  for (const route of ROUTES) {
    test(`${route} shows its content without JavaScript`, async ({ page }) => {
      await page.goto(route);
      const h1 = page.locator('h1');
      await expect(h1).toHaveCount(1);
      await expect(h1).toBeVisible();
      expect((await h1.innerText()).trim().length).toBeGreaterThan(3);
      const text = await page.locator('main').innerText();
      expect(text.length, 'main content length').toBeGreaterThan(400);
      expect(await page.locator('main a[href^="/"]').count(), 'internal links in main').toBeGreaterThan(0);
      await expect(page.locator('.loader')).toBeHidden();
    });
  }
});

test('client-side navigation changes the page without a full reload', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/about');
  await page.evaluate(() => { (window as unknown as { __marker: number }).__marker = 1; });
  await page.locator('nav[aria-label="Main"] a[href="/services"]').click();
  await expect(page).toHaveURL(/\/services$/);
  await expect(page.locator('h1')).toContainText(/./);
  await expect.poll(() => page.title()).toMatch(/services/i);
  expect(await page.evaluate(() => (window as unknown as { __marker?: number }).__marker)).toBe(1);
  expect(await attr(page, 'link[rel="canonical"]', 'href')).toBe(`${ORIGIN}/services`);
  await page.goBack();
  await expect(page).toHaveURL(/\/about$/);
  expect(errors, errors.join('\n')).toEqual([]);
});

test('unknown URLs return a real 404 page that is not indexable', async ({ page }) => {
  const response = await page.goto('/this-page-does-not-exist');
  expect(response?.status()).toBe(404);
  expect(response?.headers()['content-type']).toContain('text/html');
  expect(await page.locator('meta[name="robots"]').first().getAttribute('content')).toContain('noindex');
  await expect(page.locator('a[href="/"]').first()).toBeAttached();
});

test('trailing slashes redirect permanently to the canonical URL', async ({ request }) => {
  const response = await request.get('/about/?ref=x', { maxRedirects: 0 });
  expect(response.status()).toBe(301);
  expect(response.headers()['location']).toBe('/about?ref=x');
});

test('robots.txt, sitemap.xml and llms.txt are served with the right types', async ({ request }) => {
  for (const [path, type] of [['/robots.txt', 'text/plain'], ['/sitemap.xml', 'xml'], ['/llms.txt', 'text/plain'], ['/llms-full.txt', 'text/plain']]) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    expect(response.headers()['content-type'], path).toContain(type);
  }
});

test.describe('contact form', () => {
  test('shows accessible errors for missing fields', async ({ page }) => {
    await page.goto('/contact');
    await page.getByRole('button', { name: 'Prepare email' }).click();
    await expect(page.locator('.field__error')).toHaveCount(3);
    await expect(page.getByLabel('Your name')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.getByLabel('Email')).toHaveAttribute('aria-describedby', /error/);
    await page.getByLabel('Your name').fill('Test');
    await expect(page.locator('.field__error')).toHaveCount(2);
  });

  test('a valid enquiry opens a pre-filled email and confirms it', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('/contact?interest=Website%20development');
    await expect(page.getByLabel('What are you interested in?')).toHaveValue('Website development');
    await page.getByLabel('Your name').fill('E2E Test');
    await page.getByLabel('Email').fill('e2e@example.com');
    await page.getByLabel('How can we help?').fill('We need a new website for our business.');
    // Headless Chrome has no email app, so the mailto: navigation is a no-op and the page stays put.
    await page.getByRole('button', { name: 'Prepare email' }).click();
    await expect(page.getByRole('status')).toContainText('email app');
    expect(errors, errors.join('\n')).toEqual([]);
  });
});

test.describe('keyboard and motion', () => {
  test('the first Tab focuses the skip link, which moves to the main content', async ({ page }) => {
    await page.goto('/services');
    await page.keyboard.press('Tab');
    const skip = page.locator('a.skip');
    await expect(skip).toBeFocused();
    await expect(skip).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#main$/);
  });

  test('the menu opens as a dialog, focuses its close button and closes with the button', async ({ page }) => {
    await page.setViewportSize({ width: 1000, height: 800 }); // the Menu button replaces the link bar below 1100px
    await page.goto('/about');
    await page.getByRole('button', { name: /menu/i }).click();
    const dialog = page.getByRole('dialog', { name: 'Site menu' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('button', { name: /close/i })).toBeFocused();
    await dialog.getByRole('button', { name: /close/i }).click();
    await expect(dialog).toBeHidden();
  });

  test('reduced-motion preference shows content immediately', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto('/process');
    await expect(page.locator('html')).toHaveClass(/reduced/);
    const opacity = await page.locator('[data-rv]').last().evaluate((el) => getComputedStyle(el).opacity);
    expect(opacity).toBe('1');
    await context.close();
  });
});

test('home page keeps its 3D stage and hero after the preloader', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/', { waitUntil: 'load' });
  await expect(page.locator('canvas[data-stage]')).toBeAttached();
  await expect(page.locator('.loader')).toBeHidden({ timeout: 20_000 });
  await expect(page.locator('h1')).toBeVisible();
  expect(errors, errors.join('\n')).toEqual([]);
});
