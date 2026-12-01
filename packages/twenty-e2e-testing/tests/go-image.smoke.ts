import { expect, test } from '@playwright/test';

test('The Go-only image serves a login page that renders', async ({ page }) => {
  const pageErrors: Error[] = [];
  page.on('pageerror', (error) => pageErrors.push(error));

  await page.goto('/');

  await expect(page.getByPlaceholder('Email')).toBeVisible();
  expect(pageErrors).toEqual([]);
});
