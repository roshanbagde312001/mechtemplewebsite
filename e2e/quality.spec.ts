// Accessibility (axe-core, WCAG 2 A/AA rules) and mobile layout checks on one page of each template.
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { SAMPLE } from './routes';

test.describe('accessibility (axe, WCAG 2.1 A/AA)', () => {
  test.use({ reducedMotion: 'reduce' }); // content fully shown, so contrast is checked on the final state
  for (const route of SAMPLE) {
    test(`${route} has no serious or critical violations`, async ({ page }) => {
      await page.goto(route, { waitUntil: 'load' });
      await page.waitForTimeout(route === '/' ? 4000 : 800);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .exclude('iframe') // third-party Google Maps embed
        .analyze();
      const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      const summary = serious.map((v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`);
      test.info().annotations.push({ type: 'axe', description: `${results.violations.length} violations, ${serious.length} serious/critical` });
      expect(summary, summary.join('\n')).toEqual([]);
    });
  }
});

test.describe('mobile layout @mobile', () => {
  for (const route of SAMPLE) {
    test(`${route} fits the screen with no horizontal scrolling @mobile`, async ({ page }) => {
      await page.goto(route, { waitUntil: 'load' });
      await page.waitForTimeout(600);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(1);
      await expect(page.locator('h1')).toBeVisible({ timeout: 15_000 });
      await expect(page.getByRole('button', { name: /menu/i })).toBeVisible();
    });
  }

  test('the contact call to action is reachable from the mobile menu @mobile', async ({ page }) => {
    await page.goto('/services');
    await page.getByRole('button', { name: /menu/i }).click();
    const contact = page.getByRole('dialog', { name: 'Site menu' }).locator('a[href="/contact"]');
    await expect(contact).toBeVisible();
    await contact.click();
    await expect(page).toHaveURL(/\/contact$/);
  });
});
