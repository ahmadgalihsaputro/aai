import { expect, test } from '@playwright/test';

test.describe('HTML statis', () => {
  test.use({ javaScriptEnabled: false });

  test('renders the Indonesian hero without JavaScript', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: 'Presisi di setiap komponen.' })).toHaveCount(1);
    await expect(page.getByText('Prototipe internal')).toBeVisible();
    await expect(page.getByRole('img', { name: 'Logo Auto Aska Indonesia' })).toBeVisible();
  });

  test('has no dead Gate 2 anchors', async ({ page }) => {
    await page.goto('/');
    const anchors = await page.locator('a[href^="#"]').evaluateAll((links) =>
      links.map((link) => link.getAttribute('href') ?? ''),
    );
    for (const anchor of anchors) {
      await expect(page.locator(`[id="${anchor.slice(1)}"]`)).toHaveCount(1);
    }
  });
});
