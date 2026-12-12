
import { test, expect } from '@playwright/test';

test('user can add multiple products to cart', async ({ page }) => {

  // Login
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Add three products
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

  await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();

  // Verify cart badge
  await expect(page.locator('.shopping_cart_badge')).toHaveText('3');

  // Open cart
  await page.locator('[data-test="shopping-cart-link"]').click();

  // Verify three products
  await expect(page.locator('.cart_item')).toHaveCount(3);

});
