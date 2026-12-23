import { expect, test } from '@playwright/test';

test('album', async ({ page }) => {
  await test.step('open', async () => {
    await page.goto('/albums/7');
    await expect(page.getByRole('heading', { name: 'Album 7', exact: true })).toBeVisible();
  });
});
