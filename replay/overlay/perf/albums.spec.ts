import { expect, test } from '@playwright/test';

test('albums', async ({ page }) => {
  await test.step('open', async () => {
    await page.goto('/albums');
    await expect(page.locator('.c-card__body').filter({ hasText: 'Album 1' }).first()).toBeVisible();
  });
});
