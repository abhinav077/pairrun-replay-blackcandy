import { expect, test as setup } from '@playwright/test';

// The first user the app's own seeds make, for a throwaway database only.
setup('log in', async ({ page }) => {
  await page.goto('/sessions/new');
  await page.locator('input[type="email"]').fill('admin@admin.com');
  await page.locator('input[type="password"]').fill('foobar');
  await page.locator('input[type="submit"], button[type="submit"]').first().click();
  await expect(page.getByText('Album 40').first()).toBeVisible();
});
