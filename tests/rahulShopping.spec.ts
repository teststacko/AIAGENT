import { test, expect } from '@playwright/test';

test('login and add Samsung Note 8 to cart', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'Learning@830$3mK2');
  await page.check('#terms');
  await page.click('#signInBtn');

  await page.waitForURL('**/shop', { timeout: 15000 });

  const productCard = page.locator('.card:has-text("Samsung Note 8")');
  await expect(productCard).toBeVisible({ timeout: 10000 });
  await productCard.locator('button:has-text("Add")').click();

  // Click the checkout / cart link if available, then verify product is present.
  const checkoutButton = page.locator('a:has-text("Checkout"), button:has-text("Checkout")');
  if (await checkoutButton.count()) {
    await checkoutButton.first().click();
  }

  await expect(page.locator('text=Samsung Note 8')).toBeVisible({ timeout: 10000 });
});
