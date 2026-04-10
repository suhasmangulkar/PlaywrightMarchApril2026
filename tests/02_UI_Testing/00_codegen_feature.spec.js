import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.wikipedia.org/');
  await expect(page.getByRole('navigation', { name: 'Top languages' })).toBeVisible();

  await page.getByRole('heading', { name: 'Wikipedia 25 years of the' }).locator('span').click();
  await page.getByRole('link', { name: 'Deutsch 3.099.000+ Artikel' }).click();
  await page.goto('https://www.wikipedia.org/');
  await expect(page.getByRole('navigation', { name: 'Top languages' })).toBeVisible();

  await page.getByRole('link', { name: 'English 7,141,000+ articles' }).click();
  await expect(page.locator('#Welcome_to_Wikipedia')).toContainText('Welcome to Wikipedia');
});